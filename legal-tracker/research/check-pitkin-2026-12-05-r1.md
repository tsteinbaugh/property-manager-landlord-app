# Independent check, round 1: Pitkin County Court and its Small Claims Division

Staging file: `legal-tracker/research/staging/court-pitkin.csv` (9 rows, all NEEDS_REVIEW). Eight rows are for Pitkin County Court (two of them statute-only sheriff rows, one a new transcripts row) and one is for its Small Claims Division. There are no district rows: the `crt-co-9jd-*` rows are VERIFIED from Garfield. I also checked the 6 proposed contacts in `~/court-corpus-build/CO/courts/pitkin/CONTACTS-PROPOSED.csv`, and (Task B) the VERIFIED `crt-co-9jd-ao-05-07-recordings` row.

I checked from disk only on 2026-12-05. I fetched nothing, ran no git and no backend tests, and edited nothing but this report. I didn't draft the rows. I read every row whole (`rule`, `quote`, `citation`, `source_url`, `notes`) and the drafter's "Pitkin: drafting (2026-12-05)" section.

**Counts: 9 checked. OK 6, MINOR 3, SERIOUS 0.**
- Row edits: 9 (6 in `rule`, 1 in `quote`, 2 in `notes`).
- Contact edits: 0.
- Task B: one targeted fix to `crt-co-9jd-ao-05-07-recordings` (rule and notes), to apply when the Pitkin rows merge.

## What I did

### Quotes
I checked the quotes with my own script (`python3 -I`, paths as arguments: `/tmp/claude-1000/s/688424418302/scratchpad/pchk/qc.py`).
- **Normalizing:** NFKC; curly quotes and dashes folded; soft hyphens, zero-width spaces, BOMs, no-break spaces and form feeds handled; whitespace collapsed. Each quote was split on `[...]`, and each piece was tried as is, with a line-break hyphen joined, and with the hyphen kept.
- **Sources:** every `pitkin/txt/` file; `eagle/txt/e-filing-non-attorneys.txt` and `grand/txt/holidays.txt`; every `rules/lexis/` file, cut at "Annotations"; the 2026 C.R.S. titles 13, 24, 30 and 38, with page headers removed and each ANNOTATION block cut to the next section heading.

**Result: 162 pieces, 0 missing.**

**Single quotes in `rule`:** `.../pchk/sq.py` found 58 single-quoted passages; every one is in that row's own quote.

**Planted negatives: 22, all caught:** 10am money returns; Suite F; a 4:30 Wednesday close; hours "As of October 1st, 2025"; Andrews code 2590 703 5909; coordinator 970-928-3016; a $25 audio recording; expedited in 30 days; audio recordings "are available"; 24 hours to download; the district "will copy"; a November 28th closure; Courtreporter09 as the Pitkin transcript email; Rule 306(a)(2)'s Columbus Day as "Indigenous Peoples Day"; five days in 13-40-111(1); Columbus Day as the first Monday in October in 24-11-101(1); 35 days in Rule 312(a); a "reasonable fee" in 13-6-410; JDF 4 dated 2023; Judge Roff in Division H; and two annotation-only pieces (title 13's "An actual appearance always cures a", title 30's "This section is penal and must be"), each present once in its raw file and not found after the cut.

### Listing and orders
The Pitkin listing's 45 linked media ids are all in the Garfield listing's 60 (compared from the saved `.links` files; 26-02 has no file). `media-5702`, `21788`, `5714`, `5755`, `5635`, `21468` and `21469` are byte-identical (`cmp`) to the Garfield copies. No listing title names mediation, service, process or the sheriff.

### Dates and counts
I recomputed every count and dated example independently (`.../pchk/money.py`, Python's calendar).
- **Holidays used:** the 24-11-101(1) holidays with the Sunday rule (Cabrini Day, the first Monday in October, included); Columbus Day (the second Monday in October) for Rule 306(a) counts only (306(a)(2) lists it; 24-11-101(1) doesn't); the Judicial Branch's 2027 Friday closures (June 18, December 24, December 31); and the assumed Friday, November 10, 2028 closure.

**Money case (Thursday 11:00 a.m. appearances).** For every weekday from Monday, December 7, 2026 through December 31, 2030 that isn't a closure (Columbus Days included, since the courts are open), I took the latest Thursday 63 days or less out that isn't a holiday or closure, then counted its fourteenth day before back under Rule 306(a).

| Issue day | Days to serve (number of dates) |
|---|---|
| Thursday | 49 (195), 48 (5), 42 (6) |
| Friday | 48 (195), 47 (5), 41 (6) |
| Monday | 45 (176), 44 (5, the 4 Columbus Days among them), 38 (6) |
| Tuesday | 44 (198), 43 (5), 37 (6) |
| Wednesday | 43 (198), 42 (5), 36 (6) |

**Total: 1,017, 30 week-less and 25 day-less.** All match the drafter's notes, including the week-less ranges (September 9-15 and 23-29, 2027; September 21-27, 2028; September 20-26, 2029; May 2-8, 2030; September 26-October 2, 2030) and the day-less ranges (October 7-13, 2027; October 5-11, 2028; October 4-10, 2029; May 16-22, 2030; October 10-16, 2030). No date fell outside the three figures for its weekday. The Thursday holidays named (November 11 and 25, 2027; July 4, 2030; Thanksgiving each year) are right.

**Dated examples, all right:**
- A Thursday, December 9, 2027 money appearance: service by Wednesday, November 24, 2027 (the fourteenth day before is Thanksgiving).
- A Friday, June 25, 2027 eviction return: service by Thursday, June 17 (June 18 is a closure).
- A Monday, October 18, 2027 eviction return: service by Friday, October 8 (October 11 is Columbus Day). A summons issued on Columbus Day with that return has its deadline before the day it issued; this is the only open-court issue day for which a 7-day return leaves no day to serve. The row's worst-case sentence and the alias step cover it.
- A return set on Friday, December 24, 2027: continued under 24-11-110 (closed office, "next succeeding full business day") to Monday, December 27, 2027.
- A small claims trial on Monday, January 10, 2028: service by Thursday, December 23, 2027.

### Legal statements
- **Read against the text:** 13-6-410 (whole), 411.5, 501(5); 13-40-110, 111, 112(1)-(4), 113(4), 113.5, 115, 117, 118, 122; 24-11-101 (whole) and 24-11-110; C.R.C.P. 303.1(b), 304, 306(a) (whole), 312(a), 355, 411 (whole), 504, 507, 511(b), 515(a), 519; title 30 and 38-20 as quoted. Each matches, with its exceptions kept.
- **24-11-110 and the partial-day course:** right. 24-11-101(2) continues a holiday return to "the next succeeding day" (or the next business day after a Sunday), and 24-11-110 continues a closed-office return to "the next succeeding full business day". The row's example rests on 24-11-110, which is the right section for a Friday closure.
- **Next-business-day mailing (13-40-112(2), (4)):**
  - **2027 Fridays:** stated both ways, with 24-11-101(2) moving only a Sunday holiday, and the question left "for the courts". The course (mail that day or at the latest the Friday) is safe either way.
  - **Columbus Day:** right that it isn't a 24-11-101(1) legal holiday (the statute lists Cabrini Day) and that the courts are open. Whether 306(a)(2)'s list reaches 112(4) is left "for the courts". The course (mail by the Monday) meets the earlier of the two deadlines.
- **Rows adapted from VERIFIED rows:** I diffed the remote, mediation, both sheriff and small claims rows word by word against `crt-co-huerfano-*`. Only the court facts, pointers and order sentences change, and every changed fact is on the Pitkin pages.
- **Process notes and clerk questions:** no row sends the landlord to the clerk with questions. One landlord-facing sentence in the transcripts row talks about another row's course; it is fixed below.

## Answers to the drafter's questions

### 1. Eviction return dates and the money counts
Yes, that is the right course. The county page excludes evictions from the Thursday money returns and publishes no eviction day. For a landlord without an attorney, the clerk issues the summons ("All process shall be issued by the clerk", C.R.C.P. 303.1(b)), and the summons sets the return 7 to 14 days out (13-40-111(1)). So the date is fixed at the counter as part of filing, with no phone call.

The rest of the course works for any date set:
- a server is ready the day the summons issues;
- service is counted back under Rule 306(a);
- the Columbus Day worst case goes to the alias step;
- the landlord mails by the next business day, with the 2027 Fridays and Columbus Day each stated both ways;
- the return is filed, and the 24-11-110 and partial-day steps follow.

The money counts and every dated example are right (see "Dates and counts").

### 2. The hours
Planning on the county page's dated, newer hours is right. The course isn't safe under both pages, though. The two pages' windows differ only on Wednesday through Friday from 12:00 to 12:30, when the county page has the courthouse open and the location page has it closed. The Collections window also closes from 12 to 1 every weekday, but the course says to pay "within the courthouse hours". I give a MINOR fix that keeps the county page's hours and avoids both gaps.

### 3. The transcripts row
- **A separate row:** right, since the Pitkin pages give their own address and JDF 4 terms.
- **PCAspen@ over 04TranscriptRequest@:** right. The visible text, the second mention's link and the location page all give PCAspen@. But a landlord who clicks the county page's first link sends the request to a 4th JD address, so the course should say to type the address (fixed below).
- **13-6-410 width:** read whole, 13-6-410 makes a tape recording satisfy the transcript requirement on a small claims appeal, for a nominal fee. It doesn't speak to copies for other uses. Two things favor a narrower reading of the page's "audio recordings are not available" (copies for other uses, not the appeal record): 05-07's ban is on copying "for dissemination", and JDF 4 itself says to check the district's policy on audio "for unofficial use". "The statute controls" is right for a small claims appeal, but the row should state both readings.
- **Safety of the course:** citing the statute isn't enough on its own if the court still refuses the audio. An appellant whose record lacks a transcription risks the appeal, so the course needs a fallback of ordering the written transcript anyway. MINOR.

### 4. Judge Roff and Magistrate McConaughy
Listing them as the virtual page shows them is right. The page does list both at the Pitkin County Courthouse, and the summons and the court's papers control. The 13-6-501(5) waiver sentence and Rule 511(b) cover a magistrate.

### 5. No district row
That is right. The listing is a subset of Garfield's plus 26-02 (no file), and the refetched orders are byte-identical. The one district-level gap is the 05-07 row's transcript address (Task B).

## Rows

### crt-co-pitkin-clerk-filing: MINOR (plan on hours open under both pages; pay outside the payment window's noon closing)
The address, phone, email, Clerk of Court, hours as of October 1, 2026, the security line, the collections details (Suite E, hours, payment types, no cash by mail, the mailing address, the $25 fee being for fines at sentencing), the e-filing lines and 13-40-113.5(1)(b), (e) all match. Two course fixes make the hours safe under both pages and the payments window:

Replace (rule):
> in the hours the county page gives (Monday and Tuesday 8:30 a.m. to noon or 1:00 to 4:30 p.m.; Wednesday through Friday 8:30 a.m. to 12:30 p.m. or 1:30 to 3:00 p.m.), leaving time for security screening;

with:
> in the hours the county page gives (Monday and Tuesday 8:30 a.m. to noon or 1:00 to 4:30 p.m.; Wednesday through Friday 8:30 a.m. to 12:30 p.m. or 1:30 to 3:00 p.m., arriving before noon for a morning visit, since the location page's older hours close at noon), leaving time for security screening;

Replace (rule):
> pay in person at Suite E within the courthouse hours,

with:
> pay in person at Suite E within the courthouse hours but not between noon and 1:00 p.m., when the payments window is closed,

Each old text occurs once in this field and once in the file. No single-quoted passage is added.

### crt-co-pitkin-returns: OK
The facts, statute and rule pieces, the count-back, Cabrini and Columbus Days, the 24-11-110 and partial-day course, the 2027 Friday and Columbus Day mailing (each both ways, each with a safe course), the Columbus Day worst case, the eviction return-date step, the money-case course and every dated example are right. The notes' tally (1,017; 4 Columbus Days; the week-less and day-less ranges) matches my recount.

### crt-co-pitkin-remote: MINOR (notes only: Judge Makar's listing also says to press # twice)
The rule matches the virtual page, 13-40-113(4)(c), 113.5(1)(a), (2) and Rule 343(i). The statute controls in residential county court evictions, and the course is safe. The notes misstate the page: District Court Judge Laura Makar's listing (Division G, Courtroom A) also says "press #, and then press # again".

Replace (notes):
> Only Judge Andrews's listing tells callers to press # twice; the others say to enter the meeting code.

with:
> Only Judge Andrews's listing and District Court Judge Laura Makar's (Division G, Courtroom A) tell callers to press # twice; the others say to enter the meeting code.

### crt-co-pitkin-self-help: OK
The coordinator, the facilitator, the Important Links (the Transcript Request link goes to the statewide page; Highlights' "Transcript Request Form" goes to media/1526, JDF 4) and the statewide pointers are right.

### crt-co-pitkin-mediation-not-published: OK
This is the VERIFIED Huerfano wording with the order sentence and county changed. No listing title addresses mediation, and 13-40-110(1)(a), (d) match.

### crt-co-pitkin-sheriff-service-not-published: OK
This is the VERIFIED Huerfano and Gunnison wording with only the first sentence, the court names and the pointer changed. The statutes match, and the open questions are kept "for the courts" with safe courses.

### crt-co-pitkin-sheriff-writ-not-published: OK
This is the VERIFIED Huerfano wording with only the court names changed. The quote is unchanged.

### crt-co-pitkin-transcripts: MINOR (state the page's audio line both ways; add a fallback if the audio is refused; say to type the address; drop the cross-row remark)
The page and location-page facts, JDF 4's terms, 05-07, 13-6-410, 13-40-117(1), 13-40-118 and Rule 411(b) match. Four fixes:

Replace (rule):
> The district's order 05-07 says the district won't copy recordings for dissemination (crt-co-9jd-ao-05-07-recordings); that row's course sends transcript requests to the Garfield address, and for a Pitkin case the Pitkin pages give PCAspen@judicial.state.co.us.

with:
> The district's order 05-07 says the district won't copy recordings for dissemination (crt-co-9jd-ao-05-07-recordings); for a Pitkin County case, send transcript requests to the Pitkin address above.

Replace (rule):
> the page's 'Please note that audio recordings are not available.' can't take that away, the statute controls, and JDF 4's own small claims audio option fits it.

with:
> the page's 'Please note that audio recordings are not available.' may mean only that copies aren't given out for other uses (JDF 4 says to check with the district for its policy on audio recordings for unofficial use, and 05-07 bars copying for dissemination) or may reach appeals too; either way, for a small claims appeal the statute controls, and JDF 4's own small claims audio option fits it.

Replace (rule):
> complete JDF 4 and email it to PCAspen@judicial.state.co.us at once (e-filing it into the case isn't enough)

with:
> complete JDF 4 and email it to PCAspen@judicial.state.co.us at once, typing the address in (the county page's first link to it opens a different address; e-filing it into the case isn't enough)

Replace (rule):
> in a small claims appeal, mark the audio recording on JDF 4 and cite 13-6-410 if told only a written transcript will do;

with:
> in a small claims appeal, mark the audio recording on JDF 4 and cite 13-6-410 if told only a written transcript will do, and if the court still won't provide the recording, order the written transcript anyway so the record on appeal isn't left without one;

Replace (quote):
> On appeal, an audio recording can only work in place of a written transcript for Small Claims cases. C.R.S. § 13-6-410.

with:
> On appeal, an audio recording can only work in place of a written transcript for Small Claims cases. C.R.S. § 13-6-410. [...] Check with the district for its policy on ordering audio recordings of public hearings for unofficial use.

Replace (notes):
> JDF 4 also says 'Check with the district for its policy on ordering audio recordings of public hearings for unofficial use' (CJD 05-03(V)(D)(2)); not restated.

with:
> JDF 4 also says 'Check with the district for its policy on ordering audio recordings of public hearings for unofficial use' (CJD 05-03(V)(D)(2)); the rule paraphrases it for the narrower reading of the page's audio line, and the piece is in the quote (checked against txt/media-1526.txt, round 1).

Each old text occurs once in its field. The quote's old text also occurs once in the rule, but the replacement is in the quote field only. The new quote piece matches `txt/media-1526.txt` (machine-checked, with a near-miss negative caught). The new rule text adds no single-quoted passage: the existing 'Please note that audio recordings are not available.' is kept, and it is in the quote.

### crt-co-pitkin-sc-not-published: OK
The filing place, judge and magistrate, the money-returns exclusion, the recordings sentence with 13-6-410 controlling and the pointer to the transcripts row, venue (411.5(2) "for the courts", with the cautious course), Rules 504, 507, 511(b), 515(a), 519 and the January 10, 2028 count-back are right. Following the notice of trial is the safe course. The appeal detail and its fallback are in the transcripts row, which the course points to.

## Task B

Yes, the row needs a targeted fix. `crt-co-9jd-ao-05-07-recordings` is a district row, so it reaches Pitkin County cases. Its course sends every landlord's transcript request to Courtreporter09@judicial.state.co.us, which its own quote ties to "Garfield County". The Pitkin pages give PCAspen@judicial.state.co.us. The descriptive sentence ("the current Garfield location pages instead say...") is accurate as written; only the course needs a fix. Apply this when the Pitkin rows merge, since it names `crt-co-pitkin-transcripts`.

### crt-co-9jd-ao-05-07-recordings: MINOR (the transcript address is the county's, not the district's)

Replace (rule):
> For a landlord: on an appeal by either side, email the JDF 4 request to Courtreporter09@judicial.state.co.us at once (e-filing it into the case isn't enough) and arrange payment;

with:
> For a landlord: on an appeal by either side, email the JDF 4 request at once to the transcript address for the county where the case was heard (Courtreporter09@judicial.state.co.us for a Garfield County case; for a Pitkin County case, the address in crt-co-pitkin-transcripts; for another county, the address its court pages give) (e-filing it into the case isn't enough) and arrange payment;

Replace (notes):
> new quote pieces machine-checked against the saved sources.

with:
> new quote pieces machine-checked against the saved sources. Targeted fix (Pitkin unit, check-pitkin-2026-12-05-r1.md): the course's transcript address is Garfield County's (the quoted location-page line says so); Pitkin County's pages give PCAspen@judicial.state.co.us (crt-co-pitkin-transcripts).

Each old text occurs once in its field. No new quote piece is needed, since the Garfield address is already quoted with "for Garfield County". The small claims fallback added to the Pitkin course would fit here too ("order the written transcript anyway"). That is optional, and I haven't written it as a fix.

## Contacts
I checked all 6 against the county, location, Judges and Staff, virtual courtroom and collections pages. These all match:
- the address, phone, PCAspen@ email (noted as not a filing address) and the mailing-address note;
- the hours as of October 1, 2026, with the older location-page hours in the notes;
- the Clerk of Court and her printed phone;
- the payment details;
- the Andrews, Roff and McConaughy codes;
- the district judges and divisions (Norrdin A, Haynes B, Makar G, Myer C, Ryan F), and the Courtroom A, C and F codes, including "25959523625" as printed;
- the coordinator;
- the 10-03 filing line.

The clerk row's hours field gives the money-returns line and ties the eviction return date to the summons at filing, with no clerk questions. The contacts' hours are the page's published hours, which is right for contact data; the arrive-before-noon point belongs to the row's course. No edits.
