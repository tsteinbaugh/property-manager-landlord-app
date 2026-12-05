# Independent check, round 1: Baca County Court and its Small Claims Division (15th JD)

Staging file: `legal-tracker/research/staging/court-baca.csv` (8 rows, all NEEDS_REVIEW): seven Baca County Court rows and one Small Claims Division row; no district row. I also checked the 6 proposed contacts in `~/court-corpus-build/CO/courts/baca/CONTACTS-PROPOSED.csv`.

I checked from disk only on 2026-12-05. I fetched nothing, ran no git and no backend tests, and edited nothing but this report. I didn't draft the rows. I read every row whole (`rule`, `quote`, `citation`, `source_url`, `notes`) and the drafter's "Baca: drafting (2026-12-05)" section.

**Counts: 8 checked. OK 8, MINOR 0, SERIOUS 0.**
- Row edits: 0.
- Contact edits: 0.

## What I did

### Quotes
My own checker (`python3 -I`, paths as arguments: `/tmp/claude-1000/s/688424418302/scratchpad/bacachk/qc.py`).
- **Normalizing:** NFKC; curly quotes and dashes folded; soft hyphens, zero-width spaces, BOMs, no-break spaces and form feeds handled; whitespace collapsed; HTML stripped by my own regex. Each quote split on `[...]`; each piece tried as is, with a line-break hyphen dropped, and with all whitespace removed (reported separately).
- **Sources:** every `baca/txt/` file; `prowers/txt/` transcript handout (media/6588), Sherlocks page and 2024 contact list; `eagle/txt/e-filing-non-attorneys.txt`; every `rules/lexis/` file cut at "Annotations"; the 2026 C.R.S. titles 13, 24, 30 and 38 from `~/local-corpus-build/CO/_state/statutes/`, ANNOTATION blocks cut and page headers removed.

**Result: 151 pieces, 0 missing.** Two matched only with spaces removed: the victim-survivor pieces of 13-40-110(3.5) and 13-40-122(1)(a.5), where my hyphen folding joined "victim-" and "survivor" across a line break; I read both in title 13 (lines 58585 and 59628) and the words are there.

**Single quotes in `rule`:** 47 passages by my pattern (the drafter counted 48 with a different one). Every one is in that row's own quote.

**Planted negatives: 25.** 23 caught: an 8:00 a.m. opening on the location page; a 5:00 p.m. window; transposed fax, phone, pay-by-phone and meeting-code digits; a $35 plan fee; the prior-approval and livestream lines reversed; "civil cases" for eviction cases in the e-filing line; the fee-waiver e-filing line reversed; "five" and "ten" days in 13-40-111(1); "will be provided" in the handout; a "reasonable fee" in 13-6-410; "twice per location" and "three hours" in 30-1-104(1)(gg); Columbus Day as "commonly called"; "court closures" added to 13-40-112(4); "a deputy" in 30-1-104(1)(h.5)(II); 719-361-7021; Suite 6; Division B. The two found were expected: "Closed 12 p.m. - 1 p.m. for lunch" is Prowers' window on the same collections page (no row says it of Baca), and "the first Monday in October, commonly called Frances Xavier Cabrini day" is the statute's own text (I had planted it wrongly).

**No process notes in landlord-facing fields:** none of Drafted, checker, tools/, .py, VERIFIED, NEEDS_REVIEW, Claude, builder, scratch, SOP or "unit" in any `rule`. Row ids in `rule` are cross-references, as in the VERIFIED Prowers and Bent rows.

**Diff against the VERIFIED rows** (word-level, `bacachk/diff.py`): the returns row differs from `crt-co-bent-returns` only by the Baca page facts, the new counts sentence and money sentence, the clerk-set eviction and money steps, the dropped 13-6-501(5) magistrate sentence, the dropped December 4, 2026 and July 4, 2029 examples and the 15th JD pointer. The clerk, remote, self-help, mediation, sheriff service, sheriff writ and small claims rows differ from the `crt-co-prowers-*` rows only by court facts, "clerk's office" for "counter", the mail-filing and case-number steps from `crt-co-bent-clerk-filing`, the court's-papers fallback from `crt-co-bent-remote`, and the JDF 4 and handout lines. Nothing else moved; every statute piece is unchanged.

### Pages read
The county page (Highlights, Quick Links, Important Links), the location page (phone, fax, hours), the Judges and Staff page (Johnson J, Davidson D, Gibson A, an empty Magistrate heading, Crow, Camp, Chandler at 719-336-8929), the virtual page (Courtrooms A, D and J, their codes, 720-650-7664, the prior-approval and livestream lines), the collections page (Baca window 8 a.m. - 4:30 p.m., closed 12-12:30; Prowers' 8-5, closed 12-1), the empty order and Cases of Interest pages, the 15th JD - Baca page (Saturday 4:00 p.m. bond hearings), the 2027 holiday closure page, JDF 4 (the $35 small claims audio line and its 13-6-410 note), the 15th JD handout (Prowers copy; it lists the Baca clerk), the Sherlocks page and the 2024 list (719-336-8928 at the Lamar address).

### Dates and counts (recomputed independently)
`/tmp/claude-1000/s/688424418302/scratchpad/bacachk/cal.py`, Python's datetime. Holidays: 24-11-101(1) with (2)'s Sunday rule (Cabrini Day closed); Columbus Day a filing day but a holiday for Rule 306(a) counting; the 2027 Friday closures (June 18, December 24, December 31, from the saved 2027 page) and an assumed Friday closure before each later Saturday holiday (only Friday, November 10, 2028 in range; Saturday, January 1, 2028 is covered by December 31, 2027). Filing days Monday, December 7, 2026 through December 31, 2030: **1,017, 4 of them Columbus Days.**

**Eviction (window 7 to 14 days after issue, 13-40-111(1); service at least 7 days before, counted back under 306(a)):**
- Open days in the window: 4 on 5 filing days (December 18, 2026; December 17, 2027; December 18, 2028, 2029 and 2030), 5 on 257, 6 on 755. No window is empty.
- Latest open day: 7 days to serve on 937, 6 on 31 (Tuesday to Friday filings), 4 on 49 (all Mondays).
- Earliest open day: 0 (the issue day only) on 972, 1 on 37, 3 on 4, and on the 4 Columbus Days (October 11, 2027; October 9, 2028; October 8, 2029; October 14, 2030) the return 7 days out is an open Monday whose count falls back to the Friday before the issue day: no day to serve.

**Money (latest open day 14 to 63 days out whose fourteenth day before, counted back, is on or after the issue day):** 49 days on 927, 48 on 32, 47 on 2, 46 on 53, 45 on 3; every filing day has one.

All match the drafter's notes exactly. **Dated examples, all right:** Monday, October 18, 2027 return, served by Friday, October 8; Friday, June 25, 2027, by Thursday, June 17; the continuance from Friday, December 24, 2027 to Monday, December 27, 2027; the small claims trial on Tuesday, October 26, 2027, by Friday, October 8 (fifteenth day before is Columbus Day); Veterans Day on Saturday, November 11, 2028.

### Legal statements
**Read whole against the text:** C.R.S. 13-40-111(1), 13-40-112, 13-6-410, 13-6-411.5, 24-11-101, 24-11-110; C.R.C.P. 303.1, 306(a).
- **Return dates set by the clerk:** 303.1(b) has the clerk issue all process (an attorney issues it for a represented plaintiff); the course has the landlord file at the clerk's office and use the date, time, place and judge on the summons as issued. The county page's "Please contact the court" line is quoted, not relied on; no step has the landlord phone or ask the clerk anything. Right.
- **What is left to serve:** the latest-day sentence ("7 days ... in most weeks and 4 or 6 days after it in some holiday weeks") and the earliest-day sentence ("only the issue day is left in most weeks") are at the right width; the course (a server ready from the issue day) is safe under either.
- **Columbus Day case:** under 306(a)(1)-(2), which reaches periods set by "an applicable statute" and lists Columbus Day, a return 7 days after a Columbus Day issue leaves no day. The course (serve at once, alias summons if the return doesn't show timely service, and avoid filing on Columbus Day) is safe under every reading.
- **13-40-112(2), (4) mailing:** "business days" exclude only Saturdays, Sundays and legal holidays. The 2027 Fridays are stated both ways (24-11-101(2) moves only a Sunday holiday), and "mail that day or at the latest the Friday" is safe under both; the course also covers any other weekday closure that isn't a legal holiday (training, weather, a later Friday before a Saturday holiday), the gap found in Bent round 1. Columbus Day isn't in 24-11-101(1) (Cabrini Day is) but is in 306(a)(2), and "mail that day or at the latest the Monday" is safe under both. Right.
- **24-11-110 and 24-11-101(2):** a return on a closed day stands continued to the next full business day at the same time and place (24-11-101(2) alone says "next succeeding day", but 24-11-110 also continues a Saturday to the next full business day, so the row's reading is right). Lincoln's partial-day fallback is kept.
- **Hours:** the location page's 8:30-12:00 and 12:30-4:30 sits inside the collections page's 8:00-4:30 (closed 12-12:30); the course uses the hours both give, the safe window.
- **Sheriff rows:** no official page read links or names the Baca County Sheriff (the county page's Quick Links are Collections, Jury, Probation and Virtual Courtrooms), so the rows state only title 30, 13-40-112, -115, -122 and title 38, unchanged from the VERIFIED Prowers rows, and never send the landlord to research or ask anyone; the course has a process server serve from the issue day. Right.
- **Small claims transcript (13-6-410 read whole):** a record is made of every small claims proceeding, and a tape recording satisfies any transcript requirement on appeal "upon the payment of a nominal fee by the appellant". JDF 4's "$35 ... For Small Claims Appeals only" with its note citing 13-6-410, and the handout's "will not be provided" line, are both stated; the course (ask that the recording serve on the nominal fee, and unless the court's papers accept it, request a transcript at once) is safe whatever the $35 is and matches the VERIFIED `crt-co-15jd-transcript-requests` reading.
- **Venue (13-6-411.5 read whole):** (1) and (2) are stated with the cautious course; part 1 of article 12 of title 38 is 38-12-101 to -106. Right.
- **15th JD VERIFIED rows:** neither `crt-co-15jd-which-orders-govern` nor `crt-co-15jd-transcript-requests` is contradicted. The small claims row repeats the 13-6-410 pairing, as the VERIFIED Prowers small claims row does beside the transcript row; not a harmful duplicate.

## Answers to the drafter's questions
1. **Counts:** all right, exactly (above). "4 or 6 days ... in some holiday weeks" (80 of 1,017 filing days) and "45 to 48 days in some holiday weeks" (90) are at the right width.
2. **Clerk-set course:** right when no day or time is published, and the money step's two options (the clerk's date, or an open day 14 to 63 days out where the date is the landlord's to fill in) are both safe. Everything the Bent course carried is kept: mailing both ways for the 2027 Fridays, other weekday closures, Columbus Day, the victim-survivor steps, the alias summons and its mailing, 24-11-110 with the partial-day fallback.
3. **Hours:** both stated at the right width ("half an hour earlier in the morning", same lunch close); 8:30-12:00 / 12:30-4:30 is the safe window.
4. **JDF 4 and the handout under 13-6-410:** stated right, with the statute controlling on a small claims appeal and the course not turning on the $35. Citing the Prowers copy is acceptable: it is the same district document (media/6588), it names the Baca clerk, and the row doesn't claim the Baca page links it.
5. **No district row:** right; Baca's pages add no district document. One follow-up, outside these rows: the Baca rows point to `crt-co-15jd-which-orders-govern` for "the order page for Baca County lists no orders", but that VERIFIED row speaks only of the Prowers order page (and tells the landlord to follow "the Prowers County pages"). The drafter's lead (a notes-only fix after merge) records Baca's empty listing; consider also a targeted `rule` fix there naming each county's own pages once Cheyenne and Kiowa are done.

## Row results

### crt-co-baca-clerk-filing: OK
### crt-co-baca-returns-not-published: OK
### crt-co-baca-remote: OK
### crt-co-baca-self-help: OK
### crt-co-baca-mediation-not-published: OK
### crt-co-baca-sheriff-service-not-published: OK
### crt-co-baca-sheriff-writ-not-published: OK
### crt-co-baca-sc-not-published: OK

## Contacts
All 6 OK; no edits. Addresses, phones, fax, hours (both stated), the Clerk of Court's email kept out of the email column and the filing routes, the coordinator's 719-336-8929 (with the 2024 list's 8928 noted), and the Courtroom A, D and J codes all match the saved pages. The district court's Baca location rests on the virtual page's "Baca County Court - Courtroom D" and "- Courtroom J" listings and the handout's Baca clerk address. No sheriff_civil row, rightly (no sheriff source).
