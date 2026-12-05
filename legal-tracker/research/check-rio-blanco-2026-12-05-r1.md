# Independent check, round 1: Rio Blanco County Court (Meeker and Rangely) and its Small Claims Division

Staging file: `legal-tracker/research/staging/court-rio-blanco.csv` (9 rows, all NEEDS_REVIEW): eight Rio Blanco County Court rows and one Small Claims Division row. There are no district rows. I also checked the 7 proposed contacts in `~/court-corpus-build/CO/courts/rio-blanco/CONTACTS-PROPOSED.csv`, and (Task B) the proposed fix to the VERIFIED `crt-co-9jd-ao-05-07-recordings`.

I checked from disk only on 2026-12-05. I fetched nothing, ran no git and no backend tests, and edited nothing but this report. I didn't draft the rows. I read every row whole (`rule`, `quote`, `citation`, `source_url`, `notes`) and the drafter's "Rio Blanco: drafting (2026-12-05)" section.

**Counts: 9 checked. OK 7, MINOR 2, SERIOUS 0.**
- Row edits: 4 (2 in `rule`, 2 in `notes`).
- Contact edits: 0.
- Task B: MINOR, 4 edits to `crt-co-9jd-ao-05-07-recordings` (rule, quote, citation, notes), to apply when these rows merge.

## What I did

### Quotes
My own checker (`python3 -I`, paths as arguments: `/tmp/claude-1000/s/688424418302/scratchpad/rbchk/qc.py`).
- **Normalizing:** NFKC; curly quotes and dashes folded; soft hyphens, zero-width spaces, BOMs, no-break spaces and form feeds handled; whitespace collapsed. HTML stripped by my own regex. Each quote split on `[...]`; each piece tried as is, with a line-break hyphen joined, and with all whitespace removed (reported separately).
- **Sources:** every `rio-blanco/txt/` file and every `rio-blanco/*.html` (stripped); `eagle/txt/e-filing-non-attorneys.txt`, `grand/txt/holidays.txt`, `garfield/txt/location-glenwood.txt`; every `rules/lexis/` file cut at "Annotations"; the 2026 C.R.S. titles 13, 24, 30 and 38, page headers removed and each ANNOTATION block cut to the next section heading.

**Result: 174 pieces, 0 missing.** Two pieces matched only with spaces removed: the victim-survivor pieces of 13-40-110(3.5) and 13-40-122(1)(a.5), where my hyphen join turned "victim- survivor" into one word; the words are in the text (as in Bent and Pitkin).

**Single quotes in `rule`:** 50 single-quoted passages by my pattern (the drafter counted 56 with a different one); every one is in that row's own quote.

**Planted negatives: 31, all caught:** the Meeker and Rangely transcript addresses swapped both ways; P.O. Box 1105; Rangely's phone as 970-675-2324; Rangely open Monday-Wednesday; Thursday until 5:00; an October 12, 2026 Rangely closure; "opt 2"; judges with "no discretion" in 2025-04; Rangely "closed" in 2025-03; Meeker county court litigants sent to Glenwood Springs; transposed Courtroom A and Courtroom 2 codes; coordinator 970-928-3016; Juneteenth observed June 11, 2027; "Indigenous Peoples Day" in Rule 306(a)(2); Saturdays dropped from 13-40-112(4); five days in 13-40-111(1); a $25 audio recording; a district that "will copy"; e-filed requests that "get" to the transcriber; forty-five days in 13-40-115(3); $300 in (gg); the plaintiff's property in 13-6-411.5(2); ten days in Rule 504(a); 49 days in Rule 312(a); Columbus Day as the first Monday in October in 24-11-101(1); 2025-03 lasting 60 days; 2025-03 effective August 18; CI phone 970-878-6140; and the annotation-only "An actual appearance always cures a" (present once in raw title 13, gone after the cut).

**No process notes in landlord-facing fields:** none of Drafted, checker, tools/, .py, VERIFIED, NEEDS_REVIEW, Claude, builder, scratch, Taylor or staging in any `rule`, `court` or `citation`. Row ids in `rule` are cross-references, as in the VERIFIED Pitkin rows.

**Diff against the VERIFIED sources (word diff, `.../rbchk/diff.py`):** remote, self-help, mediation, both sheriff rows and small claims differ from Pitkin's only as the notes say (court facts, codes, phones, 54 items, the 2025-04 sentence, the Rangely count-back clause, the dropped Pitkin audio and Thursday-returns lines); returns differs from Baca's only by the Rio Blanco facts, the two-location counts and the Rangely sentences, examples and closure step. The sheriff rows are word for word Pitkin's apart from names, 54 and the returns pointer.

### Pages and orders read
The county page whole (two locations, Highlights with both transcript mailtos, hours, "Operating as normal. Closed on State Holidays. The Court will be closed on Friday, November 27th.", Important Links); both location pages (address, phone, email, hours, closures: Meeker November 11, 26, 27, 2026; Rangely October 13, November 11, 26, 2026 and 9-4 on October 14, 2026; Rangely lists no November 27, a Friday it is closed anyway); Judges and Staff (Norrdin A, Myer C, Ryan F, Edwards J, the empty Magistrate heading, Mackin, Smith, Billings, Davis); the virtual page (Courtroom A 25982249554, Courtroom B 25901700379, Rangely Courtroom 2 25911206642, 720-650-7664, prior approval); Collections & Payments D09 (Meeker 8-5 closed 12-1, opt 1; Rangely Tuesday/Wednesday 8-5 closed 12-1, Thursday 8-12, 970-625-2342 as printed; CI 970-878-6104; no cash by mail; the $25 fee for fines at sentencing); the order index (54 items); 2025-03 and 2025-04 whole; the 2027 holiday page; JDF 4; the Garfield location page's e-filing line; and, from the Garfield unit, 08-03 (`garfield/txt/media-5705.ocr.txt`; see the clerk and returns notes fixes).

Saved HTML: the county page has exactly two mailtos, `RBCtyMeeker@judicial.state.co.us` on the Meeker transcript line and `RBCtyRangely@judicial.state.co.us` on the Rangely one.

### Dates and counts (recomputed independently)
`/tmp/claude-1000/s/688424418302/scratchpad/rbchk/cal.py` (my own script, Python's datetime and calendar), run for Meeker (`M`) and Rangely (`R`). Holidays: 24-11-101(1) with (2)'s Sunday rule (Cabrini Day closed); Columbus Day for Rule 306(a) counting only (306(a)(2) lists it; the courts are open; the 2027 page closes October 4, not October 11); closures: June 18, December 24 and December 31, 2027, the Friday before each later Saturday holiday (only November 10, 2028 in range), and each Friday after Thanksgiving. Rangely run: Monday and Friday also not countable and not return days. Filing days: Meeker open days, Monday, December 7, 2026 through December 31, 2030.

| | Meeker | Rangely |
|---|---|---|
| Filing days (Columbus Days among them) | 1,013 (4) | 1,013 (4) |
| Open return days 7-14 days out (count: filing days) | 4: 23, 5: 243, 6: 747; never none | 2: 28, 3: 412, 4: 573; never none |
| Days to serve, latest open day | 7: 926, 6: 31, 5: 7, 4: 49 | 7: 601, 6: 208, 5: 11, 3: 176, 2: 17 |
| Days to serve, earliest open day | 0: 964, 1: 33, 3: 8, 4: 4, none on the 4 Columbus Days | 0: 612, 1: 186, 2: 4, 4: 195, 5: 10, none on 6 days |
| Money, latest day leaving the most days | 49: 916, 48: 31, 47: 10, 46: 53, 45: 3 | Mon 45/44/43 (176/10/1); Tue 49/44 (201/8); Wed 49/48/43 (201/7/1); Thu 49/48/47 (195/10/1); Fri 48/47/46 (191/10/1) |

The six Rangely no-day filing days are Friday, June 30 and Monday, July 3, 2028; Friday, June 15 and Monday, June 18, 2029; Friday, December 28 and Monday, December 31, 2029 (each the Friday or Monday before a Tuesday holiday). The Columbus Days are October 11, 2027; October 9, 2028; October 8, 2029; October 14, 2030. **Every figure matches the notes and `calc/meeker.out`, `rangely.out`,** and the rule's prose (four to six and two to four open days; 7 days in most weeks at Meeker, 4 to 6 in holiday weeks; 2 to 7 at Rangely, 3 or fewer for a Monday; the issue day only in most weeks with the earliest; 49 / 45-48 at Meeker; 49 Tuesday-Thursday, 48 Friday, 45 Monday, 43-48 in holiday weeks at Rangely).

By hand from the weekday pattern: a Monday filing's latest Rangely return is Thursday +10, served by Thursday +3; a Friday filing's is Thursday +13, served by Thursday +6; a Tuesday-Thursday filing's is +14, served by +7. Earliest: Tuesday-Thursday +7 (issue day only), Monday Tuesday +8 (1 day), Friday Tuesday +11 (4 days). All agree with the table.

**Dated examples, all right:** Monday, October 18, 2027 eviction return, served by Friday, October 8 (October 11 is Columbus Day); Friday, June 25, 2027, by Thursday, June 17; a Rangely return on Tuesday, July 11, 2028 (July 4 a Tuesday): by Monday, July 3 on Meeker's days, by Thursday, June 29 if Rangely's closed days count; Friday, December 24, 2027 continued to Monday, December 27, 2027; Veterans Day on Saturday, November 11, 2028; small claims trial Monday, January 10, 2028, served by Thursday, December 23, 2027 (Rangely's reading gives the same day).

### Legal statements
**Read against the official text:** C.R.S. 13-6-410 (whole), 13-40-111(1), 13-40-112 (whole), 13-40-117, 13-40-118, 24-11-101(1)-(2), 24-11-110; C.R.C.P. 306(a).
- **The location rule:** 13-40-111(1) has the summons "command the defendant to appear before the court at a place named in the summons". With no page or order saying which location takes a case, relying on the place, date and time on the summons the clerk issues at the counter is right, and the course never has the landlord phone anyone to learn a return date.
- **Rangely's closed days, both ways:** right and safe under every reading. Counting back, treating a Monday or Friday as a day "the court is closed" under 306(a)(2) can only move the service deadline earlier (or leave it where it is), so serving by that deadline is on time whether or not those days count. For the mailing, 13-40-112(4) defines business days as every day but "Saturdays, Sundays, and legal holidays", so a Rangely Monday or Friday (a Meeker open day, no legal holiday) is a business day; treating it as one can only make the mailing deadline earlier. Each choice takes the earlier deadline, which satisfies every reading.
- **Friday after Thanksgiving:** right to assume it closed for counting back (it can only move a deadline earlier); for the mailing it isn't a legal holiday, and the course's "closed on the weekday after you file for any other reason" covers it.
- **Mailing:** the 2027 Fridays both ways, other weekday closures, the Friday after a Thursday filing at Rangely, and Columbus Day (not in 24-11-101(1), in 306(a)(2)) each with "mail that day or at the latest" the next day: safe under every reading.
- **24-11-110:** "next succeeding full business day at such public office at the same time and place". Right for Meeker. One gap at Rangely (Thursday afternoons), fixed below.
- **2025-03 / 2025-04 (Question 2):** both read whole. The returns row's summary (closed Meeker for the Lee and Elk Fires; appearances virtual unless a party with a right to an in-person proceeding insisted on it; Meeker county court parties to the Rifle staff; Rangely open; rescinded August 13, 2025) is accurate, and it is only an example of a chief judge's closure order. The remote row puts 2025-04's discretion sentence in the past tense, and the course doesn't rest on it. No district row is needed.
- **13-6-410 (Question 4):** a record of every small claims proceeding; appeals under county court rules; "A tape recording of the trial proceedings shall satisfy any requirements of a transcript for appeal, upon the payment of a nominal fee by the appellant." The transcripts and small claims rows state 05-07's "for dissemination" bar both ways, let the statute control for small claims appeals, and add the written-transcript fallback. Right width. Citing the Garfield location page's e-filing line is right because the row says it is the Garfield page's and that the Rio Blanco pages are silent; the course (email the address on the county page rather than only e-filing) is safe either way.
- **Sheriff rows:** word for word the VERIFIED Pitkin text; nothing new to measure.
- **Clerk row (Question 3):** mailing a complaint to the Meeker address with the P.O. box is right (the only P.O. box published, a location open every weekday, one court). Stating both Rangely numbers and paying by phone on the Meeker number is right.
- **No row sends the landlord to the clerk with questions:** contacts are used for filing, paying, self-help, transcripts and reconnecting. "Ask the court in writing ... for approval to appear virtually" outside an eviction is a request, in the VERIFIED Pitkin wording.
- **No conflict with VERIFIED rows:** nothing contradicts or duplicates `crt-co-9jd-*` (which-orders-govern, 05-07, 10-03, 16-01, 23-02, 20-02), the Garfield rows or the Pitkin rows. 16-01's "call the clerk after 6:30 a.m." is Garfield's course; the Rio Blanco returns row relies on 24-11-110 and the court's notices instead.

## Answers to the drafter's questions
1. Yes to both ways of treating Rangely's closed days (the reason is above). Yes, the counts are right: every figure was recomputed (table above). Yes, assuming each Friday after Thanksgiving is closed is the cautious course. Two gaps, both fixed below: a Rangely afternoon return continued to a Thursday, and a money-case appearance date the landlord fills in for Rangely.
2. Yes (above).
3. Yes (above).
4. Yes to both (above).
5. Yes, with the exact block under Task B. The addresses match the saved county page and its two mailtos.

## Rows

### crt-co-rio-blanco-clerk-filing: MINOR (notes only: 08-03 is on Rio Blanco's listing)
Every fact matches the county, location, Judges and Staff and collections pages and the statewide e-filing page; 13-40-112(2) and 13-40-113.5(1)(b), (e) are right. The notes' parenthetical implies that no ZIP-code assignment order is on Rio Blanco's listing. In fact 08-03, "Assignment of County Court Cases", is listed there and tagged for all three counties. It assigns only Garfield County's civil cases (Glenwood Springs or Rifle by the defendant's ZIP code), so the rule's "No page or order read says which location takes a county civil case" stands.

Replace (notes):
> (the Garfield ZIP-code order 23-06 isn't on Rio Blanco's listing)

with:
> (the Garfield ZIP-code order 23-06 isn't on Rio Blanco's listing; 08-03, "Assignment of County Court Cases", is on it, tagged for all three counties, but assigns only Garfield County's civil cases between Glenwood Springs and Rifle by the defendant's ZIP code: read from the Garfield unit's copy, garfield/txt/media-5705.ocr.txt)

The old text occurs once in this field.

### crt-co-rio-blanco-returns-not-published: MINOR (a Rangely afternoon return continued to a Thursday; a filled-in money appearance at Rangely; the same 08-03 note)
The rule's facts, statute and rule pieces, the counts, the Rangely count-back sentence and example, the mailing course, the alias-summons step and every dated example are right. Three fixes:

1. Under 24-11-110, a return continues "to the next succeeding full business day ... at the same time and place". At Rangely, which closes at noon on Thursdays, an afternoon return (on a Wednesday the courthouse turns out to be closed, for example) can't be held on Thursday at the same time. The course's "the next day the Rangely courthouse is open" could send the landlord to a closed courthouse on Thursday afternoon. Being there on the next day Rangely is open at that time is safe under every reading.

Replace (rule):
> for a return at Rangely, the next day the Rangely courthouse is open);

with:
> for a return at Rangely, the next day the Rangely courthouse is open at that time, which for an afternoon return is a Tuesday or Wednesday, since Rangely closes at noon on Thursdays);

2. In the money-case course, "choose a day the court is open" doesn't say that a Rangely appearance needs a day Rangely is open. The count-back clause after it already counts Mondays and Fridays as closed for Rangely.

Replace (rule):
> choose a day the court is open,

with:
> choose a day the court is open (for an appearance at the Rangely Associate Court, a Tuesday or Wednesday, or a Thursday morning),

3. The same notes parenthetical as the clerk row:

Replace (notes):
> (the Garfield ZIP-code order 23-06 isn't on Rio Blanco's listing)

with:
> (the Garfield ZIP-code order 23-06 isn't on Rio Blanco's listing; 08-03, "Assignment of County Court Cases", is on it, tagged for all three counties, but assigns only Garfield County's civil cases between Glenwood Springs and Rifle by the defendant's ZIP code: read from the Garfield unit's copy, garfield/txt/media-5705.ocr.txt)

Each old text occurs once in its field (and the two `rule` ones once in the file). No single-quoted passage is added.

### crt-co-rio-blanco-remote: OK
The virtual page's prior-approval sentence, the three courtrooms and codes, the livestream lines, 2025-04's sentence, 13-40-113(4)(c), 113.5(1)(a), (2) and Rule 343(i) all match. The statute controls in residential county court evictions, and the course is safe under every reading.

### crt-co-rio-blanco-self-help: OK
### crt-co-rio-blanco-mediation-not-published: OK
I checked the 54 listing titles: none names mediation. 13-40-110(1)(a), (d) are as in the VERIFIED Pitkin row.

### crt-co-rio-blanco-sheriff-service-not-published: OK
### crt-co-rio-blanco-sheriff-writ-not-published: OK
Neither the pages nor the listing link a sheriff (no listing title names service, process or the sheriff). The text is the VERIFIED Pitkin text, with only the stated changes.

### crt-co-rio-blanco-transcripts: OK
The two Highlights lines and their mailtos, JDF 4's terms, the Garfield e-filing line (attributed to Garfield), 05-07's sentence, 13-6-410, 13-40-117(1), 13-40-118 and Rule 411(b) are right. The course (email the location's address at once, the small claims audio option with 13-6-410, a written transcript as the fallback, ADA copies, and the rent deposit) is safe.

### crt-co-rio-blanco-sc-not-published: OK
13-6-411.5(1)-(2), Rules 504(a)-(c), 507, 511(b), 515(a) and 519, the Rangely count-back addition and the January 10, 2028 example are right.

## Task B

The addresses check out. The saved county page (`rio-blanco/rio-blanco-county.html`, Highlights) reads "Transcript Requests for Rio Blanco County – Meeker can be emailed to RBCtyMeeker@judicial.state.co.us" and "Transcript Request for Rio Blanco County - Rangely can be emailed to RBCtyRangely@judicial.state.co.us". Each address is linked to its own matching mailto, the page has no other mailto, and both are the location pages' contact emails. The quote piece below passed my checker; it is the same piece as in `crt-co-rio-blanco-transcripts`. 05-07 itself names no Rio Blanco address, so nothing in the order conflicts. Apply this when the Rio Blanco rows merge.

### crt-co-9jd-ao-05-07-recordings: MINOR (fill in Rio Blanco County's two transcript addresses)

Replace (rule):
> for a Rio Blanco County case, the transcript address the Rio Blanco County court pages give;

with:
> for a Rio Blanco County case, RBCtyMeeker@judicial.state.co.us for a case heard in Meeker and RBCtyRangely@judicial.state.co.us for one heard in Rangely;

Replace (quote):
> Email for Transcript Requests for Pitkin County: PCAspen@judicial.state.co.us [...]

with:
> Email for Transcript Requests for Pitkin County: PCAspen@judicial.state.co.us [...] Transcript Requests for Rio Blanco County – Meeker can be emailed to RBCtyMeeker@judicial.state.co.us Transcript Request for Rio Blanco County - Rangely can be emailed to RBCtyRangely@judicial.state.co.us [...]

Replace (citation):
> Pitkin County Courthouse location page;

with:
> Pitkin County Courthouse location page; Rio Blanco County page (Highlights);

Replace (notes):
> Rio Blanco County's pages are a later unit.

with:
> Targeted fix (Rio Blanco unit, check-rio-blanco-2026-12-05-r1.md): the Rio Blanco County page's Highlights give RBCtyMeeker@judicial.state.co.us for Meeker transcript requests and RBCtyRangely@judicial.state.co.us for Rangely, each linked to its own mailto (saved rio-blanco/rio-blanco-county.html; crt-co-rio-blanco-transcripts); the two location pages give the same addresses as their contact emails but carry no transcript line.

Each old text occurs once in its field. The resulting course reads "...for a Pitkin County case, typed in, since the Pitkin County page's first link to that address opens a different one; for a Rio Blanco County case, RBCtyMeeker@judicial.state.co.us for a case heard in Meeker and RBCtyRangely@judicial.state.co.us for one heard in Rangely; e-filing it into the case isn't enough) and arrange payment". It gives plain addresses and no row id. Leaving `last_checked` (2026-12-04) as the Pitkin fix did is consistent; set it to 2026-12-05 if the merge convention updates it for targeted fixes.

## Contacts
I checked all 7 against the county, location, Judges and Staff, virtual courtroom and collections pages and 10-03. These all match:
- the Meeker address with P.O. Box 1150, 970-878-5622 and RBCtyMeeker@ (noted as not a filing address);
- Rangely's 209 E. Main Street, 970-675-2342, RBCtyRangely@, its hours and closures, and the 970-625-2342 collections mismatch (notes only);
- the Meeker closures;
- the payments details and the CI phone;
- Alysha Smith;
- Judge Edwards (Division J);
- the Courtroom A, B and Rangely Courtroom 2 codes and the phone bridge;
- the coordinator (Amy Davis, 970-928-3061);
- Norrdin (A), Myer (C), Ryan (F) and Mackin (970-928-3080);
- the 10-03 filing line;
- the 2025-03/2025-04 note.

The hours fields tie the eviction return date to the summons issued at filing and send no one to the clerk with questions. The small claims contact puts Rangely in its notes, which is right for one clerk row. No sheriff_civil row, rightly. No edits.

Not in this unit, for the merge: the drafter's leads stand. The `crt-co-9jd-which-orders-govern` notes still call Rio Blanco a later unit and don't list 25-03/25-04 under "Read, no row"; the same goes for the 9th JD queue line in `courts-CO.csv` and the Garfield clerk contact. The Rio Blanco County Sheriff still needs to be read in Chrome.
