#!/usr/bin/env python3
"""Checks the court contacts file (legal-tracker/research/court-contacts-<ST>.csv).

Usage: python3 scripts/legal-tracker/check-court-contacts.py [ST ...]   (default: every court-contacts-<ST>.csv)

- the header is exactly the expected columns;
- every `court` is in courts-<ST>.csv;
- contact_type is clerk, self_help, courthouse or sheriff_civil;
- each phone is NNN-NNN-NNNN, optionally with " ext. N"; several are separated by " ; ";
- each email has one @ and a domain with a dot; an empty email needs "No email published" or another
  stated reason in notes only for clerk and sheriff_civil rows (warning, not error);
- source_url, source_file and checked_date (YYYY-MM-DD) are filled;
- every RESEARCHED court in courts-<ST>.csv has at least one clerk row;
- where the saved corpus (~/court-corpus-build/<ST>/) exists: every source_file exists there, and
  every phone and email in the row appears in one of its source files (text or HTML/PDF text).
Prints counts and "OK"; exit 1 on any problem.
"""
import csv
import glob
import os
import re
import subprocess
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
RESEARCH = os.path.join(ROOT, "legal-tracker", "research")
CORPUS = os.path.expanduser("~/court-corpus-build")

HEADER = ["court", "contact_type", "name", "street_address", "mailing_address", "phone", "email",
          "hours", "how_to_file", "source_url", "source_file", "checked_date", "notes"]
TYPES = {"clerk", "self_help", "courthouse", "sheriff_civil"}
PHONE = re.compile(r"^\d{3}-\d{3}-\d{4}( ext\. \d{1,5})?$")
EMAIL = re.compile(r"^[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}$")
DATE = re.compile(r"^\d{4}-\d{2}-\d{2}$")

_text_cache = {}


def source_text(path):
    """Plain text of a saved source file (HTML tags stripped, PDF through pdftotext or txt/)."""
    if path in _text_cache:
        return _text_cache[path]
    text = ""
    if path.lower().endswith(".pdf"):
        d, base = os.path.split(path)
        for cand in sorted(glob.glob(os.path.join(d, "txt", glob.escape(base[:-4]) + "*.txt"))):
            text += open(cand, encoding="utf-8", errors="replace").read()
        try:
            text += subprocess.run(["pdftotext", "-layout", path, "-"], capture_output=True,
                                   text=True, timeout=60).stdout
        except (OSError, subprocess.SubprocessError):
            pass
    else:
        raw = open(path, encoding="utf-8", errors="replace").read()
        text = re.sub(r"<[^>]+>", " ", raw)
    _text_cache[path] = text
    return text


def digits(s):
    return re.sub(r"\D", "", s)


def check_state(st, problems, warnings):
    path = os.path.join(RESEARCH, f"court-contacts-{st}.csv")
    courts_path = os.path.join(RESEARCH, f"courts-{st}.csv")
    raw = open(path, "rb").read()
    if b"\r\n" in raw:
        problems.append(f"{st}: file must use LF line endings")
    with open(courts_path, newline="", encoding="utf-8") as f:
        courts = list(csv.DictReader(f))
    court_names = {c["court"] for c in courts}
    researched = {c["court"] for c in courts if c["status"] == "RESEARCHED"}

    with open(path, newline="", encoding="utf-8") as f:
        reader = csv.reader(f)
        header = next(reader, [])
        rows = [dict(zip(header, r)) for r in reader]
    if header != HEADER:
        problems.append(f"{st}: header is {header}, expected {HEADER}")
        return 0, {}

    corpus = os.path.join(CORPUS, st)
    have_corpus = os.path.isdir(corpus)
    if not have_corpus:
        warnings.append(f"{st}: no saved corpus at {corpus}; source files and values not checked")

    per_court = {}
    for i, r in enumerate(rows, start=2):
        where = f"{st} line {i} ({r.get('court', '')} / {r.get('contact_type', '')})"
        if len(r) != len(HEADER):
            problems.append(f"{where}: wrong number of columns")
            continue
        if r["court"] not in court_names:
            problems.append(f"{where}: court not in courts-{st}.csv")
        if r["contact_type"] not in TYPES:
            problems.append(f"{where}: contact_type must be one of {sorted(TYPES)}")
        per_court.setdefault(r["court"], []).append(r["contact_type"])
        if not r["name"].strip():
            problems.append(f"{where}: name is empty")
        phones = [p.strip() for p in r["phone"].split(";") if p.strip()]
        for p in phones:
            if not PHONE.match(p):
                problems.append(f"{where}: bad phone '{p}' (want NNN-NNN-NNNN or NNN-NNN-NNNN ext. N)")
        emails = [e.strip() for e in r["email"].split(";") if e.strip()]
        for e in emails:
            if not EMAIL.match(e):
                problems.append(f"{where}: bad email '{e}'")
        if not emails and r["contact_type"] in ("clerk", "sheriff_civil") and "email" not in r["notes"].lower():
            warnings.append(f"{where}: no email and notes don't say why")
        if not r["source_url"].strip():
            problems.append(f"{where}: source_url is empty")
        if not r["source_file"].strip():
            problems.append(f"{where}: source_file is empty")
        if not DATE.match(r["checked_date"].strip()):
            problems.append(f"{where}: checked_date must be YYYY-MM-DD")

        if have_corpus and r["source_file"].strip():
            files = [os.path.join(corpus, s.strip()) for s in r["source_file"].split(";") if s.strip()]
            missing = [f for f in files if not os.path.exists(f)]
            for m in missing:
                problems.append(f"{where}: source_file not found: {os.path.relpath(m, corpus)}")
            text = " ".join(source_text(f) for f in files if os.path.exists(f))
            text_digits = digits(text)
            text_lower = text.lower()
            for p in phones:
                if digits(p.split(" ext.")[0]) not in text_digits:
                    problems.append(f"{where}: phone {p} not found in its source files")
            for e in emails:
                if e.lower() not in text_lower:
                    problems.append(f"{where}: email {e} not found in its source files")

    for court in sorted(researched):
        if "clerk" not in per_court.get(court, []):
            problems.append(f"{st}: RESEARCHED court has no clerk row: {court}")

    by_type = {}
    for r in rows:
        by_type[r["contact_type"]] = by_type.get(r["contact_type"], 0) + 1
    print(f"{st}: {len(rows)} rows, {len(per_court)} courts "
          f"({', '.join(f'{k} {v}' for k, v in sorted(by_type.items()))}); "
          f"RESEARCHED courts {len(researched)}")
    for court in sorted(per_court):
        print(f"  {court}: {len(per_court[court])} ({', '.join(per_court[court])})")
    return len(rows), per_court


def main(states):
    if not states:
        states = sorted(os.path.basename(p)[len("court-contacts-"):-4]
                        for p in glob.glob(os.path.join(RESEARCH, "court-contacts-*.csv")))
    if not states:
        print("no court-contacts-<ST>.csv files found")
        return 1
    problems, warnings = [], []
    for st in states:
        check_state(st, problems, warnings)
    for w in warnings:
        print("warning:", w)
    for p in problems:
        print("ERROR:", p)
    if problems:
        print(f"{len(problems)} problem(s)")
        return 1
    print("OK")
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
