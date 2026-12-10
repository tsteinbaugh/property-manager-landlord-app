# [Local law] Louisville city (GEOID 0846355): independent check, round 3 of 3 (the last; SOP rule 80)

*Checked 2026-12-10 by Claude Code, a fresh agent that didn't draft the rows or check rounds 1 and 2. Read-only on the repo apart from this report. The fixes are in an apply script in the checker's scratchpad (see the end); nothing has been applied.*

## Result

- **Serious findings: 0.**
- **Minor findings: 4** (m1 to m4). All four are fixed by the apply script.
- **Is the round clean?** No. Three findings change what a row tells a landlord, in small ways:
  - m1: the property maintenance code row's notice sentence covers only an uninhabitable condition, and its course ("act on it within the time it gives") can be looser than the state's 24 or 72 hours. This is the log's lead l2 (Alamosa round 2's p1), which names Louisville's row.
  - m2: the contractor row's entry paragraph lets the tenant deny the entry time without the statute's exception for the no-notice cases.
  - m4: the utility row drops the reconnect fees' hours and the reconnect charge after a rejected payment.
  - m3 is notes only.
- **Round 2's edits** to `edu-contractor-license-louisville` all hold against their sources (below). None brought in a new fault.
- **Flags:** none needed. No finding touches a state sentence of silence.
- **Status:** every row stays NEEDS_REVIEW and inactive until its Municode sections and the council's records are read (needs-taylor item 52; table below).

## What was checked

- **Rows:** the 9 rows ending `-louisville` in `local-clauses-CO.csv`, found by id. All are LANDLORD_EDUCATION, NEEDS_REVIEW, inactive, ADDS, jurisdiction 0846355, last_checked 2026-12-10. The file is LF (no CR).
- **Citation lines:** the rows' lines in `citations-local-CO.csv`. The file is CRLF throughout (3,238 lines, no bare LF).
- **Decision log:** the four Louisville sections (drafting; round 1 applied; m17 row and m18 correction; round 2 applied), and the Alamosa round 2 section's lead l2.
- **Round 1's and round 2's reports**, and Alamosa's round 2 and 3 reports for the notice sentence's fix.
- **Ordinance No. 1895, Series 2025, read whole on page images** I rendered from `raw/doc-ordinance-20251895-contractor-licensing.pdf` (9 PDF pages at 110 dpi; images deleted):
  - page 1, the affidavit of publication of the second-reading text, May 23, 2025;
  - pages 2 to 8, the ordinance (its pages 1 to 7), headed "Second Reading Amendments";
  - page 9, the first-reading affidavit, May 9, 2025.
- **Ordinance No. 1921, page 7, on the image:** 3.22.020(A)(1)'s lodging definition carries no strike or underline (its text layer splits the "1." numbering into the sentence).
- **Statutes, read whole in the saved 2026 C.R.S.:**
  - 12-155-118 (all of it) and 12-155-102(8)'s definition of plumbing;
  - 12-115-116(1) to (6);
  - 38-12-503(1) to (4)(b) and (6) to (8)(b);
  - 31-15-401(1)(c).
- **City pages read again:** the contractor license, permit requirements, permit fees, learn about utility bills, ADU, snow removal, trees on private property and city-licensed arborists pages.
- **Parents:** all present in a scratch `library.py join` (deleted). `no-sublet-assign`, `snow-removal` and `landscaping-irrigation` say what the rows say they say.
- **Quote check:** my own `tools/qc3.py` (lowercase alphanumerics, over the Louisville `txt/` and `ocr/` and saved C.R.S. titles 12, 13, 29, 31 and 38).
  - All 52 double-quoted passages in the 9 bodies were found except one: the 3.22.020 lodging definition, which is split by the text layer's numbering. I read it on the page 7 image, and it matches word for word.
  - The scanned text of Ordinance 1895 isn't in the corpus text. I read its passages on the images.
- **Planted near-misses: 30, all absent.** They include:
  - the homeowner sentence without "personal," or without "primary";
  - "The City shall assess a fee";
  - "less than thirty (30) days" without "consecutive";
  - "the twenty-eight day period";
  - snow "within 48 hours", and "owners and occupants";
  - a 4% lodging tax;
  - "a sales tax license" without "/use";
  - "Planting of any species of juniper" without "or installation";
  - the ground cover list without "bare earth";
  - "600 square feet", and the ADU parking sentence without "only";
  - "January 1, 2026" for the Certificate of Exception;
  - "not in the name of the tenant" (true: "any tenant"), and "shall diminish";
  - "the more restrictive shall apply";
  - "before they can apply for a building permit";
  - "Some may not."
- **Research wording:** a scan of titles and bodies for LEAD, Municode, 403, unread, corpus, shell, OCR, SOP, rule 80, Claude, drafted, saved, research, Cloudflare, "not read" and "check round" found none. "The library's ... clause" appears in three rows, as in VERIFIED rows elsewhere.
- **Guard:** `check-local.py` passes on a scratch copy after the apply script.
- **Background work:** none was started.

## Round 2's edits to `edu-contractor-license-louisville`

All hold.

- **Title.** "Most Projects Need a City Permit, and a Contractor on a Permit Needs a City License" is no wider than its sources:
  - the permit page's "Most projects require a permit. Some do not.";
  - the license page's "Contractors working in Louisville must have a City of Louisville contractor license before they can be listed on a building permit."
- **The 1895 sentence** holds against the image:
  - the ordinance amends "Louisville Municipal Code Chapter 5.12 Concerning Contractor Licenses";
  - it was "PASSED AND ADOPTED ON SECOND AND FINAL READING, THIS 20th DAY OF MAY 2025";
  - the license page's line is "June 23, 2025: Click here to read the ordinance passed by City Council. It is not yet incorporated into the Louisville Municipal Code."
- **The new permit bullet** holds: the permit page's table has "Foundation Repair: Yes" and "Sewer & Water Repair (private property): Yes". The street and right-of-way repair is "Contact Public Works", and the row doesn't claim it.
- **The owner paragraph** holds against Ordinance 1895, Section 1 (its page 1):
  - 5.12.010(C)'s definition reads "who, by themselves or through others, and for a fixed fee, sum, price, percentage, bonus or compensation of any kind other than actual wages paid by a licensed contractor authorized to perform the work involved, undertakes or offers to undertake or purports to have the capacity to undertake any work requiring a building permit." "requiring a building permit." is underlined (added). The old reference to section 15.17.070 is struck.
  - The homeowner sentence is unmarked existing text and matches the row's quote exactly.
  - **"not on a rental you don't live in"** is no wider than the text. The exemption needs both "residing onsite" and "their personal, primary residence", and a rental the owner doesn't live in meets neither.
    - The row doesn't speak to the rented unit of a home the owner lives in, such as the other half of a duplex. It goes on to say the code doesn't say whether an owner doing unpaid work on their own rental is a contractor, and gives the cautious course.
    - That is fair. The definition turns on "compensation of any kind", and the code doesn't apply it to an owner.
  - **The stop work order and fee** hold against Section 9 (its pages 5 and 6), headed "Sec. 5.12.135. Stop work order.":
    - "The building official or designee may issue a stop work order to any contractor who is in violation of any provision of this chapter."
    - "The City may assess a fee for working without a permit in accordance with the fee schedule adopted by resolution of the City Council."
    - The row's paraphrase leaves out "or designee", and also leaves out that after an order no work starts until the licenses, permits, inspections or insurance proof are in hand. Neither changes what a landlord does, so there is no finding.
  - **Section 9's mismatch** is as the notes record: it adds "15.12.135" to "Chapter 15.12" under a "Sec. 5.12.135" heading. Section 8 has the same mismatch for 5.12.115.
- **The state sentence** holds against 12-155-118(2) and (6)(a), read whole:
  - (2) puts rental property "occupied or is to be occupied by tenants" under the article's licensing provisions "unless specifically exempted therein".
  - (6)(a) needs no "plumbing license, registration, or permit" for:
    - (I), "The installation, extension, alteration, or maintenance, including the related water piping and the indirect waste piping", of the listed items, among them "water heating appliances; building heating appliances and systems; ... air conditioning installations";
    - (II), the sinks to dishwashers items.
  - **One reading point.** The row lists "water heating appliances" without "domestic appliances equipped with backflow preventers". The semicolons make each item its own entry. "building heating appliances and systems" and "air conditioning installations" can't be domestic appliances with backflow preventers, so the row's reading is the natural one. No finding.
  - "those are exemptions from the state's plumbing law only, not from the city's permit and contractor license rules" is right. The permit page says "Water Heater: Yes".
  - The electrical half matches 12-115-116(2) and (4). (4) says "the maintenance or repair of existing property"; the row's "existing facilities" is (2)'s phrase, as in the VERIFIED rows.
- **The notes' 1895 fragment and the three citation lines** (the 1895 READ line, the chapter 5.12 LEAD line, and the 12-155-118 line's notes) match the images and the statute. The notes still carry three stale fragments (m3).

## Findings

### m1 (minor). Property maintenance code row: the notice sentence covers only an uninhabitable condition, and the course can be looser than the state's clock.

- **What the row says:** "A city notice about a condition that makes the home uninhabitable under that law ... starts its time to begin repairs (C.R.S. 38-12-503(2)(b), (3)(e)(I))". It ends: "act on it within the time it gives."
- **What the statute says:**
  - (3)(e) is notice "of a condition described in subsection (2)(a)", which has two conditions: (I) uninhabitable and (II) "materially interferes with the tenant's life, health, or safety".
  - (2)(b)(I) gives "(A) Twenty-four hours, where the condition materially interferes with the tenant's life, health, or safety; or (B) Seventy-two hours, where the residential premises are uninhabitable as described in section 38-12-505 or otherwise".
  - A city notice giving 30 days doesn't stretch those times.
- **This is the log's lead l2,** which names Louisville's row. The applied Alamosa fix was checked in Alamosa round 3.
- **Fix:** Alamosa's wording.
  - The notice sentence names both conditions and the 24 and 72 hours, cited "(C.R.S. 38-12-503(2)(a), (b), (3)(e)(I))".
  - The course reads "act on it within the time it gives or the state's time to begin repairs, whichever ends first."
  - The notes and the 38-12-503 citation line's notes record round 3.
  - The rest of the sentence ((4)(a)(II), the comparable unit or hotel room) is unchanged and right.

### m2 (minor). Contractor row: the tenant's denial of the entry time is stated without its exception.

- **What the row says:** after the two no-notice cases, "The tenant may reasonably deny the date and time you ask for, and you must then propose another".
- **What the statute says:** 38-12-503(6)(b)(II) begins "Except as provided in subsection (6)(a)(III) of this section, a tenant may reasonably deny entry". Read in that order, the row lets a tenant refuse in an imminent threat to life, health or safety, or in active ongoing damage.
- **Fix:** "Except in those two cases, the tenant may reasonably deny the date and time you ask for, ...". Alamosa's row puts the denial before the exceptions, so it doesn't have this problem.

### m3 (minor, notes only). Contractor row: three stale fragments in the notes.

1. "(6)(a)(I) appliances with backflow preventers, not stated" contradicts the body, which has stated (6)(a)(I) since round 2.
2. "follows Englewood's VERIFIED wording, with (6)(a)(II) named" should name (I) as well.
3. "Not stated: ... whether an owner may pull a permit or do the work" is now partly stated: the owner paragraph gives 5.12.010(C).

- **Fix:**
  - (6)(a)(I) is "stated since check round 2";
  - "(6)(a)(I) and (II) named";
  - "whether an owner may pull a permit for a rental ..., and whether an owner doing unpaid work on their own rental is a contractor (5.12.010(C) as Ordinance 1895 prints it doesn't say)".
- The trailing "Check round 3 (at most) pending" sentence becomes round 3's record.

### m4 (minor). Utility row: two qualifiers from the fee table are dropped.

- **The reconnect fees.** The Learn about utility bills page lists them as "First occurrence - $25, 8am-4pm", "Second occurrence - $50, 8am-4pm" and "Subsequent occurrences - $75, 8am-4pm". The row gives the three figures without the hours, and the page gives no after-hours figure.
- **A rejected payment.** After "your account will still be subject to immediate shut off", the page adds "A reconnect charge will also be charged." The row stops at the shut-off.
- **Fix:**
  - "Reconnecting between 8 a.m. and 4 p.m. after the past-due amount is paid costs $25 ...";
  - "... still subject to immediate shut-off, with a reconnect charge as well";
  - the notes and the page's citation line record round 3.

### Considered, no finding

- **Snow:** "asks residents to clear snow and ice around storm sewer inlets and fire hydrants" is the page's "Residents can help by clearing". It is stated as a request, not a rule. The duty sentence is the page's own "City code requires".
- **Trees:**
  - the owner's list matches the page, including "when required by the City Forester" on both removal and control;
  - the arborist sentence is the page's "should be performed", stated as advice.
- **31-15-401(1)(c):** "only if the municipality notifies the property owner and tenant of the nuisance before a fine or other liability is imposed" matches the snow and trees rows. "is for the courts" covers the home rule question.
- **ADU:**
  - the sizes, the 75 percent rule, the "500 square feet ... in all cases" quote and the basement footnote match the page;
  - the three 1,000/1,200 square foot cases match the page;
  - so do the $200 Certificate of Exception fee and its three items;
  - the guest house quote matches.
- **STR:** the civil citation amounts ($150, $300, 14 days), the 14 days' notice before revocation, the 24-hour inspection notice and the platform insurance sentence match Ordinance 1921's text. The "only" in the title and bullets rests on 5.28.040 and 5.28.030(A), (C).
- **"only" and "allows":** every use in the nine bodies was read in place. Each is the source's own word, or follows from it (5.28.040; the ADU page's "allowed in all cases"; 15.70.050's "shall be allowed"; 12-155-118's exemptions).
- **The contractor row's "and says it 'is not yet incorporated ...'":** the subject is the page, as the parenthesis "(same page)" shows. It reads a little loosely, but it isn't wrong.

## Which rows can be VERIFIED

**None yet.** Every row rests on posted ordinance copies or city pages, and later amendments can't be ruled out. Each waits on the Louisville Municipal Code on Municode (refuses the shell; to be read in Taylor's Chrome) and on the council's records on Laserfiche WebLink or CivicClerk (needs-taylor item 52). The later read must confirm:

| Row | What a later read must confirm |
|---|---|
| All seven with the penalty paragraph (STR, ADU, maintenance, snow, fire, trees, contractor) | 1.28.010 as codified (the $2,650 with the yearly inflation adjustment, 364 days), and the municipal court chapter: is the court of record? If it is, the paragraph can drop (1.5) and 13-10-103. |
| Short-term rentals | Chapter 5.28 as codified, with no amendment since April 21, 2026 (5.28.020 to .090 as the row states them); 17.08.130's "dwelling unit" (the monthly-or-longer rule); Ordinance 1939's text (hearing officer for licensing determinations, effective January 3, 2027) and whether it changes 5.28.030(D) or .090; the 2027 dates and fees resolution still in force. |
| Lodging tax | Chapter 3.22: the 3% rate and 3.22.020's lodging definition as codified. Chapter 3.20: who needs a sales/use tax license (owners and managers of rental property), the license per location, and the $25 fee and January 1 renewal. |
| ADU | 17.16.035 as codified (the posted copy is second-reading text; the page's parking sentence differs from the ordinance's), including (G)'s December 31, 2026 date; 17.08.011 to .013 and .130 (definitions of ADU and guest house). |
| Utility | 13.12.100 itself (the owner's name and the lessee proviso); Title 13's delinquency, red tag, shut-off, reconnect and lien sections; the fee schedule's source and any after-hours reconnect fee. |
| Property maintenance | Chapters 15.21 and 15.23 as codified (IPMC 2024 in full, no appendices; "most restrictive"; UHC 1997; code official as health officer; the unlawful-use sections), with any amendment since Ordinance 1907. |
| Snow | The code's sidewalk snow and ice section: the 24 hours from the last accumulated snowfall; owner, occupant or both; any penalty of its own. |
| Fire hardening | Chapter 15.70 as codified (15.70.020(D) fences, .030 historic exemption, .040 junipers, .050 subdivisions list and the 5-foot zone), including Ordinances 1891, 1913 and 1916. Chapter 15.80 as codified, or Ordinance 1918's adoption record and final text (the WUI triggers and exemptions in 15.80.020). |
| Trees | The code's tree and forestry sections: the owner's duty, the 8 and 16 feet, the Forester's orders, and arborist licensing. |
| Contractor | Chapter 5.12 as codified: whether Ordinance 1895 is now in it; 5.12.010(C)'s definition and homeowner sentence; the stop work order section's number (5.12.135 or 15.12.135) and text; any later amendment; the license fee. Also: the building permit chapter (what needs a permit, as the page's table states it); the fee schedule resolution (the fee for work without a permit); the May 12, 2026 expired-license policy (a linked file not saved). |

## Rule 80: passages the apply script edits (for Claude Code's read against their sources)

- **`edu-property-maintenance-code-louisville`:**
  - the notice sentence from "A city notice about a condition that makes the home uninhabitable, or that materially interferes ..." to "... (3)(e)(I));", against 38-12-503(2)(a), (2)(b)(I)(A) and (B), and (3)(e)(I);
  - "act on it within the time it gives or the state's time to begin repairs, whichever ends first.";
  - the notes' round 3 sentence;
  - the 38-12-503(2), (3)(e), (4)(a) citation line's notes.
- **`edu-contractor-license-louisville`:**
  - "Except in those two cases, the tenant may reasonably deny ...", against 38-12-503(6)(a)(III) and (6)(b)(II);
  - the three corrected notes fragments and the round 3 sentence;
  - the notes of the 38-12-503(6) citation line and the Ordinance 1895 citation line (5.12.135's first sentence, against the ordinance's page 6 image, PDF page 7).
- **`edu-utility-billing-louisville`:**
  - "Reconnecting between 8 a.m. and 4 p.m. ...";
  - "... with a reconnect charge as well";
  - the notes' round 3 sentence;
  - the Learn about utility bills citation line's notes, against `txt/pg-departments__finance__learn-about-utility-bills.txt`.
- **Not changed:**
  - status, last_checked, id, topic key, parent and jurisdiction everywhere;
  - the other six rows and their lines.
  - The untouched rows' notes still say "Check rounds 2 and 3 (at most) pending"; updating them is the closing step's job.

## Apply script

- **Location:** `/tmp/claude-1000/s/073765674145/scratchpad/lv3/tools/apply-louisville-r3.py`. The quote check is `tools/qc3.py` in the same folder.
- **What it does:**
  - 11 field edits (bodyText and notes) in three rows of `local-clauses-CO.csv` (LF);
  - 4 line edits (notes field only) in `citations-local-CO.csv` (CRLF).
  - It works against the live files and finds rows and lines by id and prefix, not by line number.
- **Safeguards.** It refuses:
  - a file with the wrong line endings;
  - a row outside 0846355;
  - an old text not found exactly once (in the field and in the raw record, or in the line);
  - a change to any other field or row (checked by re-parsing both files);
  - a protected field (id, status, last_checked, jurisdiction, is_active, topic, parent, relation);
  - a line prefix not found exactly once;
  - a changed record or line count;
  - an unrecognized argument.

  It writes nothing unless every edit applies.
- **Tested on a scratch copy (since deleted):**
  - All 11 field edits and 4 line edits applied.
  - A re-parse diff shows only the three rows changed (bodyText and notes only), and 4 citation lines changed with CRLF kept.
  - `local-clauses-CO.csv` stays LF, and its count of non-ASCII bytes is unchanged (none added).
  - `check-local.py` passes.
  - The quote check on the edited file gives the same result as before.
  - A second run refuses (old text no longer found), and `--bogus` is refused.
  - `--dry-run` against the live files passes.

Usage (from any folder):

```
python3 -I /tmp/claude-1000/s/073765674145/scratchpad/lv3/tools/apply-louisville-r3.py --dry-run
python3 -I /tmp/claude-1000/s/073765674145/scratchpad/lv3/tools/apply-louisville-r3.py
```

(`--root DIR` points it at another copy of the repo; it defaults to /home/tsteinbaugh/property-manager-landlord-app.)
