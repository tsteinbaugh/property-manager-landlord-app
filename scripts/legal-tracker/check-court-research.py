#!/usr/bin/env python3
"""Checks the court research files (docs/court-research.md, "Files").

Usage: python3 scripts/legal-tracker/check-court-research.py [ST ...]   (default: every courts-<ST>.csv)

- courts-<ST>.csv: valid type and status; RESEARCHED needs a checked date.
- court-rules-<ST>.csv (and staging/*.csv): valid layer and verification status, every row has
  an id (unique), topic, rule, quote, citation and source URL; a court-layer row names a court
  that is in the queue; lease_row, when given, is an existing id in lease-clauses.csv; topic, when
  topics-court-<ST>.csv exists, is one of its topic_keys.
Exit 1 on any problem.
"""
import csv
import glob
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
RESEARCH = os.path.join(ROOT, "legal-tracker", "research")
sys.path.insert(0, os.path.join(ROOT, "scripts", "clause-library"))
import library  # the clause library, split by row (2026-12-08)

COURT_TYPES = {"district", "county", "Denver County", "small claims division"}
COURT_STATUSES = {"NOT_STARTED", "CHECKING", "RESEARCHED", "COULD_NOT_CHECK"}
LAYERS = {"federal", "state-statute", "statewide-rule", "statewide-form", "district", "court"}
COURT_LAYERS = {"district", "court"}
VERIFICATION = {"VERIFIED", "NEEDS_REVIEW", "UNVERIFIED"}
REQUIRED = ["id", "topic", "rule", "quote", "citation", "source_url"]


def read(path):
    with open(path, newline="", encoding="utf-8") as f:
        return list(csv.DictReader(f))


def main(states):
    problems = []
    lib_ids = {r["id"] for r in csv.DictReader(library.open_text())}
    if not states:
        states = sorted(os.path.basename(p)[7:-4] for p in glob.glob(os.path.join(RESEARCH, "courts-*.csv")))
    for st in states:
        queue_path = os.path.join(RESEARCH, f"courts-{st}.csv")
        if not os.path.exists(queue_path):
            problems.append(f"{st}: no courts-{st}.csv")
            continue
        courts = read(queue_path)
        names = set()
        for i, c in enumerate(courts, 2):
            names.add(c["court"])
            if c["type"] not in COURT_TYPES:
                problems.append(f"courts-{st}.csv:{i}: type {c['type']!r}")
            if c["status"] not in COURT_STATUSES:
                problems.append(f"courts-{st}.csv:{i}: status {c['status']!r}")
            if c["status"] == "RESEARCHED" and not c["checked_date"]:
                problems.append(f"courts-{st}.csv:{i}: RESEARCHED without a checked date")
        topics_path = os.path.join(RESEARCH, f"topics-court-{st}.csv")
        topics = {t["topic_key"] for t in read(topics_path)} if os.path.exists(topics_path) else None
        files = [os.path.join(RESEARCH, f"court-rules-{st}.csv")] + sorted(glob.glob(os.path.join(RESEARCH, "staging", "*.csv")))
        seen = {}
        for path in files:
            if not os.path.exists(path):
                continue
            label = os.path.relpath(path, RESEARCH)
            for i, r in enumerate(read(path), 2):
                where = f"{label}:{i}"
                for col in REQUIRED:
                    if not (r.get(col) or "").strip():
                        problems.append(f"{where}: no {col}")
                if r["id"] in seen:
                    problems.append(f"{where}: id {r['id']} also at {seen[r['id']]}")
                seen[r["id"]] = where
                if r["layer"] not in LAYERS:
                    problems.append(f"{where}: layer {r['layer']!r}")
                if r["verification_status"] not in VERIFICATION:
                    problems.append(f"{where}: verification_status {r['verification_status']!r}")
                if r["layer"] in COURT_LAYERS and r["court"] not in names:
                    problems.append(f"{where}: court {r['court']!r} isn't in courts-{st}.csv")
                if r["layer"] not in COURT_LAYERS and r["court"]:
                    problems.append(f"{where}: a {r['layer']} row names a court")
                for lr in filter(None, (x.strip() for x in re.split(r"[|;]", r.get("lease_row") or ""))):
                    if lr not in lib_ids:
                        problems.append(f"{where}: lease_row {lr} isn't in lease-clauses.csv")
                if topics is not None and r["topic"] not in topics:
                    problems.append(f"{where}: topic {r['topic']!r} isn't in topics-court-{st}.csv")
        print(f"{st}: {len(courts)} courts, {len(seen)} rule rows")
    for p in problems:
        print("PROBLEM", p)
    print("OK" if not problems else f"{len(problems)} problem(s)")
    return 1 if problems else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
