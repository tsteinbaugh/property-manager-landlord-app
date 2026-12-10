# [Local law] Durango (GEOID 0822035): independent check, round 3 (the last) (2026-12-10)

Checker: a fresh Claude Code agent, working read-only. I checked the whole unit, with most attention on round 2's edits. Sources:
- the saved corpus (`~/local-corpus-build/CO/durango/`), including the Chrome transcript of the online Article 5-4 (`derived/chrome-ludc-article-5-4-2026-12-10.txt`);
- the saved 2026 C.R.S. (titles 6, 29, 30, 31 and 38);
- the DR 1003 transcript;
- the joined library (`library.py join` to a scratch file, deleted afterward).

Nothing was fetched from the web. No repo file other than this report was written. Status and last_checked were not touched.

## Counts
- **Rows.** All 13 `-durango` rows: ADDS, inactive, NEEDS_REVIEW, jurisdiction 0822035, 20 fields each. The local CSV is LF.
- **Citation lines.** All 53 lines: 41 READ and 12 LEAD, 10 fields each. The file is CRLF with no bare LF. READ vs LEAD is right on every line: every LEAD is a Municode chapter, O-2026-0045, or Durango's MPO status.
- **Parents.** All 13 exist in the joined library, are VERIFIED and are tagged CO. The four parent sentences quoted in notes for the flags and the reused wording are found word for word.
- **Findings.** 0 serious, 2 minor. Both are on `edu-fair-share-homes-durango`.
- **Fixes.** The apply script makes 5 field edits on that 1 row (1 bodyText, 4 notes) and 2 edits to 1 citation line (its LUDC line). No line is added.
- **Script test.** I ran it on a scratch copy of the five files `check-local.py` reads (places, local clauses, citations, topics, subjects):
  - Only that row's bodyText and notes changed. The file still has 619 records × 20 fields, LF, with no CR.
  - Only citation line 2390 changed. The file is still CRLF with no bare LF, and all 53 Durango lines still have 10 fields.
  - `check-local.py` OK.
  - `--dry-run` wrote nothing (`cmp` identical). `--bogus` and a missing directory argument were refused. A second run was refused because the old text wasn't found.
  - Status and last_checked are unchanged (NEEDS_REVIEW, 2026-12-10).
  - The scratch copy was deleted. The live files have grown since round 2 (other units are appending), but the script finds its targets by text, not by line number.
- **Hashes.**
  - All 159 `raw/` files match their SHA-256 in `SOURCES.txt` (the four "saved as" files read under their real names).
  - `MANIFEST.sha256`: 392 of 393 match. The one failure is still `tools/rows.py`; regenerate the manifest at sync.
  - The Chrome transcript matches its manifest hash (2a0d62a5...).
  - The five C.R.S. title PDFs match their manifest.
- **Quotes.** I used a fresh tool (`dg3/tools/qc3.py`). It checked every double-quoted passage of 12 or more characters in titles and bodies, and every single-quoted passage of 12 or more in notes, split at ellipses. Matching ignored case and punctuation, and folded curly quotes, dashes and ﬁ/ﬂ ligatures. It searched `txt/`, `ocr/`, the Chrome transcript, the DR 1003 transcript and the five C.R.S. titles.
  - Result: 111 passages, 99 found.
  - The 12 misses are all in notes, and none is a source quote:
    - the parent rows' own sentences, found in the joined library;
    - the flag wordings;
    - drafting phrases ("Follow those hours at every rental", "promptly after every snowfall", "So a lease ...", "more than 30 days").
  - After the fixes: 112 passages, 100 found, the same 12 misses.
- **Planted near-miss negatives.** I planted 25 pairs. Every true text was found and every negative was absent. Round 2's sources:
  - 9.3.4: "tenancy less than one year" vs "more than".
  - Part 1: "no more than 90% AMI" vs "80%".
  - 5-4-4-1(G): "pricing table" vs "rent table".
  - 4-6-1-2(A)(1): "Division 6-1-4" vs "6-1-5".
  - 4-5-4-1(B)(1): "multifamily, nonresidential, and mixed-use" vs "multifamily, residential, and mixed-use".
  - 4-5-4-1(E): "campground or RV park" vs "mobile home park".
  - 4.3.2: "70% AMI" vs "60%".
  - 3.1.1: utility allowance by "Department of Local Affairs" vs "Housing and Finance Authority".
  - 5.1: "twelve (12) months" vs "six (6)".
  - 9.3.1: "30 hours" vs "32".
  - Old 5-4-4-3(A)(2)(c): "80 percent" vs "70".
  - The transcript: "10/1/2024 or 3/20/2026" vs "12/3/2026".
  - Part 1: "not intended to replace or modify" vs that phrase with a word added.

  Other rows, against the code text:
  - "$750" vs "$500".
  - "Three persons per parking space" vs "two".
  - "between 6:00 AM and 6:00 PM" vs "7:00 AM".
  - "no greater than 24 hours" vs "48".
  - "within 15 days" vs "10".

  Read by eye:
  - "more than five separate residential parcels";
  - "January 31st";
  - "at least 70 sf";
  - "March 1st of every odd-numbered year";
  - "550 square feet";
  - "$4.35" for four and a half years;
  - 25-33's "Written warning / $50.00 / $100.00 / $300.00 fine and disconnection".

## Round 2's edits, read against their sources
All of round 2's edits are in place word for word: five bodyText edits, three notes edits and four citation-line edits. Each holds, apart from what m1 and m2 add.

- **Fair Share, rent level (5-4-4-1(G), 5-4-4-3, Manual Parts 1 and 3).**
  - 5-4-4-1(G) (effective 10/1/2024) reads "Applicants may use sales prices and rental rates at any of the income levels shown in the pricing table, provided that the average sales prices and rental rates for Fair Share Homes within the development comply with the average Area Median Income levels required by Section 5-4-4-3 below". The body's sentence is a fair rendering.
  - 5-4-4-3 (effective 3/20/2026 in the PDF) caps each rental home at 100% AMI (Moderate) or 80% (Deep), with averages of 80% and 60%. The notes state this correctly.
  - Manual Part 1 reads "the maximum rent of any FSH affordable for households earning no more than 90% AMI" (Moderate) and "70% AMI" (Deep), with averages of 70% and 50%. Part 1 also says it is "a high-level summary ... not intended to replace or modify any specifications outlined in the Fair Share Ordinance". "The Manual's summary says" attributes it correctly.
  - Manual 3.1 and 3.1.1 (the CHFA LIHTC rents, less DOLA's utility allowance and non-optional fees) match.
  - **Gap (m1):** income gets "the lowest limit that applies", but rent gets only "Use the rent level set ... in its Fair Share Agreement or recorded instrument". That leaves an older agreement's higher level as the answer.
- **The published-code sentence and "lowest limit that applies".**
  - The transcript shows 5-4-5-1(A)(2) at 100 percent and (B)(2) at 80 percent. (B)(2) says "Moderate" under the Deep heading, as in the PDF.
  - Every Article 5-4 "Effective on" date is 10/1/2024 or 3/20/2026. This matches the PDF: 5-4-4-2, 5-4-4-3 and 5-4-4-6 are 3/20/2026.
  - "May still show the earlier limits, 100 and 80 percent" is right, and the hedge is fair for a page that will change.
  - Manual 4.3 ("The Fair Share Ordinance requires that") gives renters 90% in 4.3.1 and 70% in 4.3.2.
  - "The lowest limit that applies", certified before signing, satisfies every reading: the Manual's figures, the uncodified text and a stricter recorded instrument.
- **Manual 9.3.4.** It reads "At the discretion of the City or City's designee, the potential tenant may be required to agree to use the FSH as their primary residence for 300 days a year or a pro-rated amount for a tenancy less than one year". "May be required ... at least 300 days a year (prorated for a tenancy of less than a year)" is right.
- **4-6-1-2(A)(1).**
  - It reads "applies to new development, redevelopment, and substantial improvements to property, and may apply to other development in accordance with Division 6-1-4, Incremental Compliance. However, individual residential lots are subject only to the applicable requirements of Section 4-6-4-3, Private Lots." (A)(2) and (A)(3) list the city-wide sections, and 4-6-6-3 isn't among them.
  - The new clause is right. The rest of the scope sentence still holds, and so does the cautious course.
- **4-5-4-1(B)(1) and (E)** (effective 4/30/2019).
  - (B)(1)'s "parking areas of multifamily, nonresidential, and mixed-use developments", with its three conditions joined by "and", matches the bullet text.
  - The new label leaves out "nonresidential", which is fine for a landlord, and the text keeps it.
  - (E)'s quote matches word for word.
- **The 4 citation lines.**
  - The vehicles line now cites (E).
  - The Manual line reads "Parts 1, 3-5 and 9".
  - The O-2026-0045 LEAD line records the Chrome read and stays LEAD (the ordinance itself is unread).
  - The LUDC line records the Chrome read with the transcript path. Its notes repeat the transcript's findings correctly, but the line doesn't list 5-4-4-3, which the row's notes now rely on (m2).

## Serious findings
None.

## Minor findings

**m1. `edu-fair-share-homes-durango`: there is no cautious course for a rent level above the Manual's current figure.**
- **The gap.** The income paragraph tells the landlord to use the lowest limit that applies, but the rent sentence sends them to the Fair Share Agreement or recorded instrument alone.
  - A home restricted before O-2026-0045 may carry the old code's per-home maximum: 100% AMI Moderate or 80% Deep (5-4-4-3(A)(1)(c), (2)(c)).
  - The Manual's summary now gives 90% and 70%.
  - What was read doesn't settle whether the amendment reaches homes already restricted (O-2026-0045 is unread), and Part 1 calls itself a summary that doesn't modify the ordinance.
- **Why a lower rent is the cautious course.** Charging less than a maximum never breaks it, and it only lowers the development's average. So it satisfies every reading, as "the lowest limit that applies" does for income.
- Old: `Use the rent level set for the home in its Fair Share Agreement or recorded instrument.`
- New: `Use the rent level set for the home in its Fair Share Agreement or recorded instrument; if that level is above the Manual's figure for the home's standard, the cautious course is to charge no more than the rent at the Manual's figure.`
- **Notes.** One sentence recording the reason, quoting Part 1's "not intended to replace or modify any specifications outlined in the Fair Share Ordinance".

**m2. `edu-fair-share-homes-durango`: the notes and the LUDC citation line lag the round 2 sources.** Three gaps:
- **5-4-4-3.** The notes now rely on it (the old 100% and 80% per-home rent caps and the 80% and 60% averages), but neither the notes' "read in part" list nor the LUDC citation line names it. It is effective 3/20/2026, not 10/1/2024 like the sections already on the line.
- **The Manual parts read.** The notes' list says "Parts 3-5 and 9", but the row also relies on Part 1 (the rent summary) and on 2.2.5 (the designees, already quoted in the notes).
- **The Basis boilerplate.** It still says "so the PDF wasn't compared with the online text (LEAD)" with no exception, although the same notes record the Chrome read of Article 5-4.

Edits:
- **Notes:** the "LUDC Article 5-4 read in part" list gains `5-4-4-3 (effective 3/20/2026)` after 5-4-4-1.
- **Notes:** `read: How to Use, Parts 3-5 and 9 (found by` becomes `read: How to Use, Part 1, section 2.2.5 and Parts 3-5 and 9 (Part 9 found by`. The search found Part 9, per the drafting log.
- **Notes:** the boilerplate sentence gains `, except Article 5-4, read in Chrome as above`.
- **Notes:** the round 3 sentence above.
- **Citation line** (the LUDC line, located by its prefix):
  - After `5-4-5-5 (Fair Share homes, effective 10/1/2024),` it adds `5-4-4-3 (required number and affordability levels, effective 3/20/2026),`.
  - `5-4-5-1 line added at check round 2.` becomes `5-4-5-1 added at check round 2, 5-4-4-3 at check round 3.`

## Other checks, no finding
- **Fair Share, the rest of the row** (read afresh against the PDF, the transcript and the Manual):
  - 5-4-5-3: the recorded instrument.
  - 5-4-5-4(A), (B), (D), (E): certification, each change of tenant, at least 30 years. (D) names Homes Fund, and the body's "City or its designee" rests on (A).
  - 5-4-5-4(F): home-rule powers and recapture. 6-4-3-3(D): specific performance.
  - 5-4-5-5(A), (B) quoted.
  - Manual 4.1: good faith marketing.
  - Manual 5.1 to 5.4: sole discretion, written application and approval, conditions, twelve months unless the deed restriction says otherwise, the signed contract before occupancy, never a short-term rental, non-compliance.
  - Manual 9.3.1 to 9.3.5, 9.5, 9.7 and 9.9.1 to 9.9.2: residency or employment, 30 hours, real estate, documents, 300 days prorated, "Exceptions may be made", recertification, the interest list by documentation date, no mid-tenancy monitoring, the documented and approved swap.
  - The state paragraph against C.R.S. 38-12-301(1), (2) and 29-20-104(1)(e.5), (e.7), read in titles 38 and 29: the voluntary-agreement and deed-restriction exclusions, the choice of options with at least one alternative to on-site units, the prior housing steps, and no control of rent on existing units.
- **Watering.**
  - 4-6-6-3(E)(1), (2) (effective 1/1/2026): hours, dates and every exemption.
  - 25-33 as printed in Attachment A of the April 10, 2026 memo (John Harris, Public Works Director): the city manager's order "by order published in a daily newspaper", council confirmation, and the 12-month penalty schedule.
  - The 1874 page: "Restrictions below are in effect as of 4/10/26"; Stage 1's days, hours, drought-tolerant plantings, no hard-surface washing and fountains 9 to 7; "Each drought stage includes all restrictions from previous stages".
- **Vehicles.**
  - 3-5-1-3(A), (B) (effective 7/1/2014).
  - 4-5-4-1(B)(3)(a), (b): the body's "none may be parked overnight on any street" is (b).
  - The Common Complaints and Snow Removal lines and the fine schedule match.
- **Vacation rentals.**
  - Read afresh: 2-2-3-4.G's opening (the EN-MF, RM and RH nonconforming permits; no vacation rental with an ADU), G.2, G.3.b.i and ii, G.4, G.7, G.8, G.10 to G.12 and G.15.a.i, plus 2-3-2-5(B) to (G) and 6-4-3-2(B).
  - The figures all match: 22 and 17; more than five parcels; January 31st; three per space or two plus two per bedroom; 70 sf; 6 AM to 6 PM; odd-numbered years; 5 people; one vehicle and one space; three failures in six consecutive months.
- **ADU.**
  - 2-3-2-3(A), (C), (D)(1)-(4), (E) and (G)(1)-(2) match, including the alternative compliance exception, and the July 2026 form's "every two years" matches too.
  - The waiver form's "non-transferable" matches.
  - The state paragraph matches C.R.S. 29-35-402(9), (21)(a) and 403(2)(b), (4).
- **Chickens.** 3-5-1-5(C)(1)-(10) and 6-4-3-2(C) match.
- **Lodgers' tax.**
  - The 1524 page matches: "As a home rule municipality"; 5.25% and 3.5%; the April 6, 2021 vote, 2.0% and June 1, 2021; 9.4% = 2.9 + 3 + 3.5; monthly lodgers' tax, the 20th, 10% plus interest; "point of sale or rental".
  - The 1872 page's zero return and platform lines match.
  - C.R.S. 30-11-107.5(1) and DR 1003 match.
- **Fire.** The 1886 page's Stage 1, 2 and 3 text matches the body, including "at least 3 feet in diameter" and the Stage 3 fire pits and spark arrestors. The wood fire pit cautious course still answers the undefined "recreational fires".
- **Utility, snow, recycling, wildlife trash, noise.** No new issue. The quotes are found, and the 665 penalty ladder ($100, $4.35 for four and a half years, $100, $200) matches.
- **ADDS only.** No row edits or contradicts a state row. Each says a state rule still controls where the two meet: the ADU state law, the rent-control ban, habitability, and 31-15-401(1)(c).
  - Both proposed flags (on the single-family lease-limit row and the recycling-notice row) mark only a sentence stating state silence. Neither marks a requirement, prohibition, deadline or penalty.
  - Both stay proposals in notes; the state library isn't edited.
- **Nothing beyond the sources, titles included.**
  - All 13 titles say no more than their bodies.
  - The Fair Share title's "Without City Approval" is narrower than "the City or City's designee", not wider.
  - The chickens title's "Everyone's Written Consent on a Lot With More Than One Home" is 3-5-1-5(C)(1).
- **For the courts.** Each "for the courts" point has a cautious course that answers it:
  - the home-rule nuisance sentence (trash, snow, vehicles, noise);
  - the trash charge under 6-1-737(4)(f);
  - the watering scope;
  - Fair Share against the rent-control ban.
- **Plain landlord text.** I scanned titles and bodies for process words: unread, not read, saved, Municode, LEAD, fetch, corpus, shell, SOP, rule numbers, Claude, Taylor, "for example", e.g., checker, drafting, research, row, citation, enCodePlus, PDF, flipbook, check round, status words, other places' names, row ids and brackets. The only hit is "revocation of the ADU approval", which is the code's own word. Notes carry sourcing and LEADs only.

## VERIFIED recommendation
Once m1 and m2 are applied and the rule 80 reads below are done, all 13 rows can be VERIFIED now (inactive), as partial on the Municode code. This is the Brighton precedent (round 3, item 41) and Summit County's. The 41 READ citation lines go VERIFIED with them, and the 12 LEAD lines stay LEAD.

- **Why the unread Municipal Code (item 43, folded into 38) doesn't hold them.**
  - Every rule taken from the Municipal Code is attributed in the body to the city page or document that prints it: O-2018-6 (the Wildlife & Garbage page), 16-8 (the Police Department's page), 21-36 and 21-38 (the Snow Removal page), 25-33 (the April 10, 2026 memo), the multi-unit recycling requirement (its page), 8-2 and 21-112 (the fire page), and junk vehicles (Common Complaints).
  - No row states a code deadline, penalty or duty it hasn't read. Where the code might say more (the snow deadline, the noise penalty, a utility lien, sales tax on rent, the business license), the row says nothing or gives the cautious course.
- **Fair Share and O-2026-0045.**
  - The row rests on the Manual (December 3, 2026, binding "as if" set out in Article 5-4), the LUDC PDF and the Chrome read of the online Article 5-4.
  - Ordinance O-2026-0045 itself is unread (LEAD). With "the lowest limit that applies" for income and, after m1, the lower rent, the cautious course satisfies every reading. Only an unreadable primary source would keep the row open, and the ordinance's effect is already bounded on both sides.
  - Recheck at the next pass: whether the online code has taken in the ordinance, or the agenda pages answer.
- **None needs to stay NEEDS_REVIEW.** The closest calls:
  - **Multi-unit recycling.** It rests wholly on the city page's statement that the code mandates the requirement. It is stated as the page states it, with no claim about who is cited or the penalty, as with Brighton's page-based rows.
  - **Noise.** It rests on the code as the police page prints it, with "owner of tenant" handled by a cautious course.

## Spot-check: five high-stakes rules
1. **ADU owner occupancy.** LUDC 2-3-2-3(D)(1)(c): "Only one of the units is allowed to be rented to a non-owner, unless an exception is granted pursuant to the provisions of this Section", with (D)(2)'s 2 years, one more year, and 5 years by the Commission.
2. **Fair Share.**
   - 5-4-5-5(A): "Ownership Fair Share Homes shall not be rented to a third party".
   - Manual 5.1: the twelve-month exception.
   - Manual 4.3.1 and 4.3.2 (90% and 70% for renters) against the transcript's 5-4-5-1 (100 and 80 percent).
3. **Vacation rentals.**
   - Article 7-3's "not less than one day and not more than 29 days".
   - 2-2-3-4.G's opening sentence on the EN-MF, RM and RH permits, and "not permitted on properties with Accessory Dwelling Units".
   - The fee table's "Vacation Rental Permit $750".
4. **Lodgers' tax.** The 1524 page's "temporary lodging of 30 days or less" at 5.25% plus the 3.5% sales tax, and DR 1003's "La Plata County limits (Durango omitted)".
5. **Watering penalties.** 25-33 as printed in the memo's Attachment A (`txt/dc-37552.txt`): "1st Offense Written warning", $50.00, $100.00, and "$300.00 fine and disconnection from water system", within a 12-month period.

## Rule 80 reads due at sync
**This round's passages, if the script is applied:**
1. **Fair Share body, m1's new clause** ("if that level is above the Manual's figure ... charge no more than the rent at the Manual's figure"). Read it against:
   - Manual Part 1 (`txt/dc-37413.txt`: "maximum rent of any FSH affordable for households earning no more than 90% AMI" and "... 70% AMI", plus the "not intended to replace or modify" line);
   - 5-4-4-3(A)(1)(c), (2)(c) in `txt/ludc-hflip.txt`.
2. **Fair Share notes and the LUDC citation line (m2).** Read against:
   - 5-4-4-3's "Effective on: 3/20/2026" in `txt/ludc-hflip.txt`;
   - Manual 2.2.5 ("The City's current designees are HomesFund and Housing Solutions of the Southwest").

**Round 2's passages, all read this round and holding:**
- Fair Share's rent level sentence;
- the published-code sentence and "the lowest limit that applies";
- 9.3.4's proration;
- watering's incremental compliance clause;
- the vehicles label and (E);
- the four citation lines.

Round 1's passages were read by round 2 and hold. I re-read the ones in Fair Share, watering and vehicles and found them unchanged.

## Leads (no change this round)
- **Municode (item 43, folded into 38).** Chapters 4, 8, 10, 16, 21, 23, 24 and 25. Read them when Chrome or a download allows, then recheck the page-based rows against the code.
- **O-2026-0045.** Check whether it changed 5-4-4-1, 5-4-4-3 or 5-4-5-3 to 5-4-5-5, and whether it reaches homes already restricted.
- **Durango's MPO status (C.R.S. 29-35-402(21)(a)).** It is still a LEAD. If Durango is a subject jurisdiction, the ADU row and the proposed single-family flag need a second look; the 550 sq ft cap may also count as a restrictive dimension standard under 402(18)(b).
- **Stage 1 watering.** Recheck whether the April 10, 2026 declaration has ended.
- **Fire.** The page doesn't say whether a gas fire pit with a shut-off valve is a "recreational fire" in Stage 1. The body bars wood fire pits and says a propane grill or fire pit can't be used in Stage 3. That is accurate, and the open question is left to the code read.
- **Home-rule citation.** As round 2 noted, only the lodgers' tax row has a citation line for the 1524 page's "As a home rule municipality". A READ line for the four nuisance-sentence rows is optional.
- **Corpus manifest.** Regenerate `MANIFEST.sha256` at sync (`tools/rows.py`).

## Files
- **Apply script:** `/tmp/claude-1000/s/073765674145/scratchpad/dg3/tools/apply_durango_r3.py`.
  - Usage, from the repo root: `python3 -I /tmp/claude-1000/s/073765674145/scratchpad/dg3/tools/apply_durango_r3.py lease-clause-library/local [--dry-run]`
  - It works against the live files and finds its targets by text.
  - It refuses everything if:
    - an old text isn't found exactly once (in its field and in the row's raw bytes, or once in its citation line);
    - a citation line's prefix isn't found exactly once;
    - a field count would change, or any unnamed field or row would change;
    - a bare LF would appear;
    - an unrecognized argument is given.
- **Quote check:** `/tmp/claude-1000/s/073765674145/scratchpad/dg3/tools/qc3.py <local-clauses-CO.csv> [negatives...]`.
- **Scratch copies:** the test copy and the joined library were deleted after use.
