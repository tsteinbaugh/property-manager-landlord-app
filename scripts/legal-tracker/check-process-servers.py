#!/usr/bin/env python3
"""Checks the Colorado process server list (legal-tracker/research/process-servers-CO.csv) and its
court links (process-servers-by-court-CO.csv), built from the NAPPS directory by
scripts/legal-tracker/checkProcessServers.js.

Usage: python3 scripts/legal-tracker/check-process-servers.py

- both headers are exactly the expected columns;
- napps_id is digits and unique (a blank id is a warning: the member's id wasn't found);
- name, cities_listed, source_url and listed_on (YYYY-MM-DD) are filled;
- every counties_served entry is a Colorado county (the counties in courts-CO.csv);
- statewide is "Yes" or blank, and every member lists a county or the state;
- every email has an @;
- every court in the by-court file is in courts-CO.csv, and every court in courts-CO.csv is there;
- every napps_id in the by-court file is in the main file, with the same name;
- a by-court row with no napps_id says no member lists the county.
Prints counts and "OK"; exit 1 on any problem.
"""
import csv
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
RESEARCH = os.path.join(ROOT, "legal-tracker", "research")

MAIN_HEADER = ["napps_id", "name", "firm", "member_since", "counties_served", "statewide", "counties_as_listed",
               "mailing_address", "phone", "email", "website", "services", "cities_listed", "source_url", "listed_on"]
COURT_HEADER = ["court", "napps_id", "name", "why"]
DATE = re.compile(r"^\d{4}-\d{2}-\d{2}$")


def read(name):
    with open(os.path.join(RESEARCH, name), newline="", encoding="utf-8") as f:
        r = csv.reader(f)
        header = next(r)
        return header, [dict(zip(header, row)) for row in r]


def main():
    errors, warnings = [], []
    _, courts = read("courts-CO.csv")
    court_names = {c["court"] for c in courts}
    counties = {n for c in courts for n in c["counties_served"].split("|") if n}

    header, members = read("process-servers-CO.csv")
    if header != MAIN_HEADER:
        errors.append(f"process-servers-CO.csv header is {header}, expected {MAIN_HEADER}")
    ids = {}
    for i, m in enumerate(members, start=2):
        where = f"process-servers-CO.csv line {i} ({m.get('name', '')})"
        nid = m.get("napps_id", "")
        if not nid:
            warnings.append(f"{where}: no napps_id")
        elif not nid.isdigit():
            errors.append(f"{where}: napps_id {nid!r} isn't a number")
        elif nid in ids:
            errors.append(f"{where}: napps_id {nid} repeats")
        else:
            ids[nid] = m["name"]
        for field in ("name", "cities_listed", "source_url", "listed_on"):
            if not m.get(field, "").strip():
                errors.append(f"{where}: {field} is empty")
        if m.get("listed_on") and not DATE.match(m["listed_on"]):
            errors.append(f"{where}: listed_on {m['listed_on']!r} isn't YYYY-MM-DD")
        for c in filter(None, m.get("counties_served", "").split("|")):
            if c not in counties:
                errors.append(f"{where}: {c!r} isn't a Colorado county")
        if m.get("statewide", "") not in ("", "Yes"):
            errors.append(f"{where}: statewide is {m['statewide']!r}")
        if not m.get("counties_served") and m.get("statewide") != "Yes":
            warnings.append(f"{where}: lists no whole Colorado county name and not the state ({m.get('counties_as_listed', '')!r})")
        for e in filter(None, (x.strip() for x in m.get("email", "").split("||"))):
            if "@" not in e:
                errors.append(f"{where}: email {e!r} has no @")

    header, links = read("process-servers-by-court-CO.csv")
    if header != COURT_HEADER:
        errors.append(f"process-servers-by-court-CO.csv header is {header}, expected {COURT_HEADER}")
    seen_courts = set()
    blank = 0
    for i, r in enumerate(links, start=2):
        where = f"process-servers-by-court-CO.csv line {i}"
        if r["court"] not in court_names:
            errors.append(f"{where}: court {r['court']!r} isn't in courts-CO.csv")
        seen_courts.add(r["court"])
        if r["napps_id"]:
            if r["napps_id"] not in ids:
                errors.append(f"{where}: napps_id {r['napps_id']} isn't in process-servers-CO.csv")
            elif ids[r["napps_id"]] != r["name"]:
                errors.append(f"{where}: name {r['name']!r} doesn't match {ids[r['napps_id']]!r}")
            if not r["why"].startswith("serves "):
                errors.append(f"{where}: why {r['why']!r} should start \"serves \"")
        elif r["name"]:
            warnings.append(f"{where}: {r['name']} has no napps_id")
        else:
            blank += 1
            m = re.match(r"^No NAPPS member lists this county \((.+)\)$", r["why"])
            if not m or m.group(1) not in counties:
                errors.append(f"{where}: a row with no member needs why \"No NAPPS member lists this county (<county>)\"")
    for c in sorted(court_names - seen_courts):
        errors.append(f"court {c!r} from courts-CO.csv has no row in process-servers-by-court-CO.csv")

    for w in warnings:
        print("WARNING", w)
    for e in errors:
        print("ERROR", e)
    print(f"{len(members)} members ({sum(1 for m in members if m['statewide'] == 'Yes')} statewide), "
          f"{len(links)} court rows for {len(seen_courts)} courts, {blank} county rows with no member listing it by name.")
    if errors:
        sys.exit(1)
    print("OK")


if __name__ == "__main__":
    main()
