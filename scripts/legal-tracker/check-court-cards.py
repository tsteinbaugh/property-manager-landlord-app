#!/usr/bin/env python3
"""Checks the court cards (legal-tracker/research/court-cards-README.md).

Usage: python3 scripts/legal-tracker/check-court-cards.py ST [--partial FILE]
Every card has the fields, its rows exist, its phones, street addresses and dollar
figures appear in that county's rows or contacts, and (without --partial) every
county court in courts-<ST>.csv has exactly one card. Exit 1 on any problem.
"""
import csv
import json
import os
import re
import sys

R = os.path.join(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))), "legal-tracker", "research")
FIELDS = ["court", "county", "locations", "closedWeekdays", "openWeeks", "closedDates", "closesEarly", "file", "attend", "pickDate", "wants",
          "remote", "serving", "evicting", "selfHelp", "differs", "rowIds", "checked"]
DAYS = ["MON", "TUE", "WED", "THU", "FRI"]


def read(name):
    with open(os.path.join(R, name), newline="", encoding="utf-8") as f:
        return list(csv.DictReader(f))


def main():
    st = sys.argv[1]
    partial = sys.argv[3] if len(sys.argv) > 3 and sys.argv[2] == "--partial" else None
    rules = {r["id"]: r for r in read(f"court-rules-{st}.csv")}
    contacts = read(f"court-contacts-{st}.csv")
    courts = [c["court"] for c in read(f"courts-{st}.csv") if c["type"] in ("county", "Denver County")]
    cards = json.load(open(partial or os.path.join(R, f"court-cards-{st}.json"), encoding="utf-8"))
    bad = []
    digits = lambda s: re.sub(r"\D", "", s)
    for c in cards:
        n = c.get("court")
        say = lambda m: bad.append(f"{n}: {m}")
        if list(c) != FIELDS:
            say(f"fields {list(c)}")
            continue
        if n not in courts:
            say("not a county court in the queue")
        missing = [i for i in c["rowIds"] if i not in rules]
        if missing or not c["rowIds"]:
            say(f"rowIds {missing}")
            continue
        src = " ".join(" ".join(v for v in k.values() if v) for k in contacts if n.split(" County")[0] in str(k))
        src += " ".join(" ".join(rules[i].values()) for i in c["rowIds"])
        flat, text = digits(src), json.dumps({k: v for k, v in c.items() if k != "rowIds"}, ensure_ascii=False)
        for p in re.findall(r"\b\d{3}-\d{3}-\d{4}\b", text):
            if digits(p) not in flat:
                say(f"phone {p} not in its sources")
        for m in re.findall(r"\$[\d,.]*\d", text):
            if m.replace(".00", "") not in src.replace(".00", ""):
                say(f"{m} not in its sources")
        if re.search(r"crt-co-|VERIFIED|the row|not researched", text):
            say("a research note in the text")
        for v in ("eviction", "money"):
            if c["attend"].get(v) not in ("YES", "NO", "UNKNOWN"):
                say(f"attend.{v}")
        open_days = set()
        for loc in c["locations"]:
            if digits(loc["address"].split()[0]) and loc["address"].split()[0] not in src:
                say(f"address {loc['address']}")
            for d, spans in loc["hours"].items():
                if d not in DAYS or not spans or any(a >= b for a, b in spans):
                    say(f"hours {d} {spans}")
                open_days.add(d)
        closed = sorted(i for i, d in enumerate(DAYS, 1) if d not in open_days)
        if closed != sorted(c["closedWeekdays"]):
            say(f"closedWeekdays {c['closedWeekdays']}, hours leave {closed}")
    names = [c.get("court") for c in cards]
    bad += [f"{n}: more than one card" for n in {x for x in names if names.count(x) > 1}]
    if not partial:
        bad += [f"{n}: no card" for n in courts if n not in names]
    print("\n".join(bad) or f"{st}: {len(cards)} court cards OK")
    sys.exit(1 if bad else 0)


main()
