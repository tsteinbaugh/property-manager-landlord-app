# Independent check, round 2: Pitkin County Court and its Small Claims Division

Staging file: `legal-tracker/research/staging/court-pitkin.csv` (9 rows, all NEEDS_REVIEW, with round 1's 9 edits applied). Eight rows are for Pitkin County Court and one is for its Small Claims Division. I also checked the 6 proposed contacts in `~/court-corpus-build/CO/courts/pitkin/CONTACTS-PROPOSED.csv` and (Task B) round 1's proposed fix to the VERIFIED `crt-co-9jd-ao-05-07-recordings` row.

I checked from disk only on 2026-12-05. I fetched nothing, ran no git and no backend tests, and edited nothing but this report. I didn't draft or check these rows before. I read every row whole (`rule`, `quote`, `citation`, `source_url`, `notes`) as if new, the drafter's "Pitkin: drafting (2026-12-05)" and "Pitkin: round 1" sections, and round 1's report, and formed my own view. I took extra care with the three rows round 1 edited (clerk-filing, remote and transcripts).

**Counts: 9 checked. OK 8, MINOR 1, SERIOUS 0.**
- Row edits: 1 (in `rule`).
- Contact edits: 0.
- Task B: round 1's fix is right in substance. I give a corrected Replace block that names Rio Blanco instead of "another county".

## What I did

### Quotes
I wrote my own checker (`/tmp/claude-1000/s/688424418302/scratchpad/r2pk/tools/q.py`, run with `python3 -I`, paths as arguments) and didn't reuse round 1's scripts.
- **Normalizing:** NFKC; curly quotes and dashes folded; soft hyphens, zero-width spaces, BOMs, no-break spaces and form feeds handled; whitespace collapsed. Each quote was split on `[...]`, and each piece was tried as is, with a line-break hyphen joined, and with the hyphen kept.
- **Sources:**
  - every `pitkin/txt/` file;
  - `eagle/txt/e-filing-non-attorneys.txt` and `grand/txt/holidays.txt`;
  - every `rules/lexis/` file, cut at "Annotations";
  - the 2026 C.R.S. titles 13, 24, 30 and 38, with page headers removed and each ANNOTATION block cut to the next section heading.
- **A checker fix of my own:** my first run missed 13-40-113.5 pieces because I had matched section headings indented by exactly two spaces. 113.5's heading is indented three, so 113's annotation cut ran on into it. Once I fixed the heading match, everything was found.

**Result: 163 pieces (round 1's 162 plus the JDF 4 piece added in round 1), 0 missing.**

**Single quotes in `rule`:** every single-quoted passage in a `rule` field is in that row's own quote: 11 in clerk-filing, 5 in returns, 7 in remote, 6 and 7 in the two sheriff rows, 9 in transcripts and 4 in small claims. My script flagged none. I checked 122(4)'s full-sentence quote, which contains apostrophes, by hand against the quote.

**Planted negatives: 27, all caught.** They were near misses on the edited rows and the counts:
- a 12-2 payments closing, a 12:00 Wednesday close, a 4:30 Friday close, the location page at 12:30, Suite D;
- JDF 4's "check with the court" and "official use", a $45 audio recording, 7-day expedited, $3.50 ordinary, 72 hours to download, 04TranscriptRequest@ as the location page's transcript email, a "reasonable fee" in 13-6-410, 35 days in 411(b);
- a transposed phone bridge, Makar's code transposed, Andrews's code transposed;
- "Indigenous Peoples Day" in 306(a)(2), Columbus Day as 24-11-101's first Monday, Sundays only in 112(4), five days in 111(1), Juneteenth observed June 25, Thanksgiving November 18, 2027, 60 days in 312(a), "any return, hearing" in 113.5(1)(a);
- two annotation-only pieces (title 13's "An actual appearance always cures a", title 30's "This section is penal and must be"). Each is present once in its raw file and was not found after the cut.

Two negatives I first wrote were invalid and were replaced: "within 35 days after the filing of the notice of appeal" is real text in 411(a), and one contained a literal "[...]".

### Dates and counts
I recomputed every count and dated example independently with `/tmp/claude-1000/s/688424418302/scratchpad/r2pk/tools/cal.py`.
- **Holidays used:** the 24-11-101(1) holidays with the Sunday rule (Cabrini Day, the first Monday in October, included).
- **Columbus Day** (the second Monday in October) counts as a holiday only when counting back under Rule 306(a). It is a filing day, since the courts are open.
- **Closures:** the 2027 Friday closures (June 18, December 24 and December 31) and the assumed Friday, November 10, 2028 closure.
- **Method:** for each issue day, I took the latest Thursday 63 days or less out that isn't a holiday or closure and whose fourteenth day before, counted back under 306(a), isn't before the issue day.

**Money case (Thursday 11:00 a.m. appearances)**, for every open weekday from Monday, December 7, 2026 through December 31, 2030:

| Issue day | Days to serve (number of dates) |
|---|---|
| Thursday | 49 (195), 48 (5), 42 (6) |
| Friday | 48 (195), 47 (5), 41 (6) |
| Monday | 45 (176), 44 (5), 38 (6) |
| Tuesday | 44 (198), 43 (5), 37 (6) |
| Wednesday | 43 (198), 42 (5), 36 (6) |

**Total: 1,017 dates.**
- **Columbus Days:** October 11, 2027, October 9, 2028, October 8, 2029 and October 14, 2030, each with 44 days to serve.
- **Week-less dates (30):** September 9-15 and 23-29, 2027; September 21-27, 2028; September 20-26, 2029; May 2-8, 2030; September 26-October 2, 2030.
- **Day-less dates (25):** October 7-13, 2027; October 5-11, 2028; October 4-10, 2029; May 16-22, 2030; October 10-16, 2030.
- **Thursday holidays:** November 11 and 25, 2027; November 23, 2028; November 22, 2029; July 4 and November 28, 2030.
- No date fell outside the three figures for its weekday.

All of this matches the row and its notes.

**Dated examples, all right:**
- A Thursday, December 9, 2027 money appearance: service by Wednesday, November 24, 2027.
- A Friday, June 25, 2027 eviction return: service by Thursday, June 17.
- A Monday, October 18, 2027 eviction return: service by Friday, October 8 (October 11 is Columbus Day).
- A return set on Friday, December 24, 2027 is continued under 24-11-110 to Monday, December 27, 2027.
- A small claims trial on Monday, January 10, 2028: service by Thursday, December 23, 2027.

**The no-day-to-serve case:** I checked every open issue day for a 7-day return that leaves no day to serve. Only the four Columbus Days do, so the row's "a return 7 days after a summons issued on Columbus Day" worst case and its advice not to file then are exact.

### Legal statements
- **Read against the official text:** C.R.S. 13-6-410 (whole), 13-6-501(5), 13-40-111(1), 13-40-112 (whole), 13-40-113.5 (whole), 13-40-117, the start of 118, 13-40-122(1), 24-11-101 (whole) and 24-11-110; C.R.C.P. 306 (whole) and 411(a)-(b); 9th JD AO 05-07 and 10-03 (paragraph 5); JDF 4. Each matches the rows, with its exceptions kept.
- **Count-back (306(a)(1)):** "The 'next day' is determined by ... backward when measured before an event", and (a)(2) lists Columbus Day plus "any other day except Saturday or Sunday when the court is closed". The rows apply both correctly. Treating Columbus Day as a holiday only moves a deadline earlier, so it is the safe course.
- **24-11-110 and 24-11-101(2):**
  - 101(2) continues a holiday return to "the next succeeding day" (the next business day after a Sunday). 110 continues a closed-office return to "the next succeeding full business day".
  - In every case in range the two land on the same day, Thanksgiving followed by a Friday closure included, so the row's "next full business day" is right.
  - The December 24, 2027 example rests on 110, which is correct, and the partial-day course is safe.
- **Next-business-day mailing (13-40-112(2), (4)):**
  - **2027 Fridays:** stated both ways. 24-11-101(2) moves only a Sunday holiday, and the Judicial Branch page calls the three Fridays "legal holidays". The course (mail that day or at the latest the Friday) meets the earlier deadline under either reading.
  - **Columbus Day:** right that 24-11-101(1) lists Cabrini Day, not Columbus Day, and that the courts are open. Whether 306(a)(2)'s list reaches 112(4) is left "for the courts", and mailing by the Monday is safe either way.
- **Eviction return dates:** set on the summons when the clerk issues it at filing (13-40-111(1); C.R.C.P. 303.1(b): "All process shall be issued by the clerk"). No row has the landlord phone for a date. The alias step is also at the counter.
- **Practice vs. statute (13-6-410, read whole):**
  - The section makes a record of every small claims proceeding, applies county court appeal rules, and lets "a tape recording of the trial proceedings ... satisfy any requirements of a transcript for appeal, upon the payment of a nominal fee".
  - The transcripts row now quotes both readings of the page's "audio recordings are not available" (copies for other uses only, as JDF 4's "for unofficial use" line and 05-07's "for dissemination" suggest, or appeals too). Under either, the statute controls a small claims appeal.
  - The course falls back to the written transcript if the recording is still refused. It is safe under both readings.
- **"For the courts" items:** each has a course safe under every reading:
  - 113.5(1)(b) and the fee-waiver e-filing line;
  - the 2027 Fridays and Columbus Day for the mailing;
  - 411.5(2) for a landlord's own claim;
  - the 30-1-105.5(2) zone fee, the (h.5)(II) co-tenant readings and the notice to quit under (a.5);
  - (gg)'s $200;
  - 38-20-102(3)(a) for a whole house;
  - whether $35 is 13-6-410's "nominal fee" (notes; the course doesn't turn on it).
- **Clerk questions and process notes:**
  - No row sends the landlord to the clerk with questions. The only "ask the court" or "call the court" lines are written requests for virtual approval outside evictions, an ADA request, a motion to go ahead on the judgment, and a call after a remote disconnection.
  - No `rule` field carries process notes (searched for staging, round, rule 80, machine, drafted, checker, SOP, status words, "lead for" and Claude).
- **The edited rows:**
  - **Clerk-filing:** the hours are safe under both pages (Monday and Tuesday 8:30-12:00 and 1:00-4:30; Wednesday through Friday 8:30-12:00 and 1:30-3:00 fall inside both). Paying at Suite E "within the courthouse hours but not between noon and 1:00 p.m." fits the collections page's "closed 12 - 1 p.m.".
  - **Remote:** the notes now match the page. Only Andrews's and Makar's listings say "press #, and then press # again"; Makar is Division G, Courtroom A, 2599 607 6081.
  - **Transcripts:**
    - The page's first visible PCAspen@ links `mailto:04TranscriptRequest@judicial.state.co.us`, and the second links PCASPEN@ (`pitkin-county.links` lines 59-60), so "typing the address in" is the right course.
    - The new JDF 4 piece is on the form's page 1.

### Contacts
I checked all 6 against the county, location, Judges and Staff, virtual courtroom and collections pages and 10-03.
- The address, phone, emails and hours (as of October 1, 2026), with the older location-page hours in the notes.
- The clerk, Luquin-Andrade, with her phone printed 9704296631.
- The Court Executive, Mackin, 970-928-3080, for all three counties.
- The coordinator, Amy Davis, 970-928-3061, for all three counties.
- The district judges: Norrdin, chief, Division A; Haynes B; Makar G; Myer C; Ryan F.
- The virtual codes: Courtroom A for Divisions A (922 835 897) and B (920 849 792) and Judge Makar (G, 2599 607 6081); Division C 25959523625 and Division F 922 382 732 at the courthouse, as printed.
- 10-03 paragraph 5: "Parties without an attorney may file documents in paper form without charge."
- The eviction return date tied to the summons at filing.

No edits.

## Rows

### crt-co-pitkin-clerk-filing: OK
Every fact and quoted passage matches the county, location, Judges and Staff and collections pages and the statewide e-filing page. Round 1's two course edits are applied, and both are safe under both hours pages and the payments window. Mailing a money or small claims complaint to the one published address, a new eviction at the counter, and e-filing later eviction papers except with a fee waiver are all safe courses.

### crt-co-pitkin-returns: OK
The facts, the statute and rule statements, the count-back, Cabrini and Columbus Days, 24-11-110, the partial-day course, the 2027 Friday and Columbus Day mailing (each stated both ways with a safe course), the eviction return date set at filing with no phone call, the Columbus Day worst case and the alias step, the money-case course and every dated example are right. The notes' tally matches my independent recount exactly.

### crt-co-pitkin-remote: OK
The rule matches the virtual page, 13-40-113(4)(c), 113.5(1)(a), (2) and Rule 343(i). The statute controls in residential county court evictions, and the course is safe under every reading. Round 1's notes edit is applied and correct.

### crt-co-pitkin-self-help: OK
The coordinator, the facilitator (in the notes), the Important Links, the Highlights' JDF 4 link and the statewide pointers are right. Calling the coordinator is for forms and procedure, not clerk questions.

### crt-co-pitkin-mediation-not-published: OK
13-40-110(1)(a), (d) and their exceptions are kept. The listing's titles name no mediation order, and the course is right.

### crt-co-pitkin-sheriff-service-not-published: OK
The statutes match (30-1-104(1)(a.5), (b.5), (h.5), (2), 105.5, 106, 108, 109, 116, 30-10-515; 13-40-112; C.R.C.P. 304(c), (d)(1)). The open questions are kept "for the courts" with safe courses, and no sheriff practice is assumed.

### crt-co-pitkin-sheriff-writ-not-published: OK
13-40-122(1)(a)-(c), including (a.5) and its separate 30 days without the SSI exceptions, matches the text I read. The rest matches its pieces, and the "for the courts" items have safe courses.

### crt-co-pitkin-transcripts: OK (round 1's four rule edits, the quote edit and the notes edit are applied)
The page and location-page facts, JDF 4's terms ($3.60 a page in 30 days, $4.35 in 10 days, the $35 audio recording for small claims appeals only, the 13-6-410 note and the "unofficial use" line), 05-07's "for dissemination", 13-6-410 read whole, 13-40-117(1), 13-40-118 and Rule 411(b) all match.
- **The audio line:** stated both ways, with the statute controlling.
- **The address:** "typing the address in" guards against the 04TranscriptRequest@ mailto.
- **The fallback:** ordering the written transcript if the recording is refused keeps the course safe.

One remark, not a fix: an appellant could put a second JDF 4 for the written transcript in with the audio request rather than waiting for a refusal. Under 411(b) the record's transcription is the clerk's to prepare within 42 days, so the course as written is safe.

### crt-co-pitkin-sc-not-published: MINOR (05-07's qualifier "for dissemination" dropped)
05-07 says the district "will not copy all or parts of tapes or digital records of judicial proceedings for dissemination". The row says "The district doesn't copy recordings", which is wider than the order. It also sits poorly beside the transcripts row's narrower reading and JDF 4's own $35 small claims audio option. The rest is right:
- the filing place;
- the judge and magistrate (with 511(b));
- the money-returns exclusion;
- 13-6-410 controlling;
- venue (411.5(2) "for the courts", with the cautious course);
- Rules 504, 507, 515(a) and 519;
- the January 10, 2028 count-back.

Replace (rule):
> The district doesn't copy recordings (crt-co-9jd-ao-05-07-recordings), and the county page says

with:
> The district won't copy recordings for dissemination (crt-co-9jd-ao-05-07-recordings), and the county page says

The old text occurs once in this field and once in the file. No single-quoted passage is added. (The VERIFIED `crt-co-garfield-sc-not-published` has the same wording, "the district doesn't copy recordings". That is a possible targeted fix later, noted as a lead, not a finding here.)

## Task B

### crt-co-9jd-ao-05-07-recordings: MINOR (round 1's fix is right; one wording correction)
Round 1's finding stands. The VERIFIED course sends every landlord's transcript request to Courtreporter09@judicial.state.co.us:
- The row's own quote ties that address to "Garfield County".
- Both Garfield location pages say "Email for Transcript Requests for Garfield County", so it covers Rifle too.
- Pitkin's pages give PCAspen@judicial.state.co.us.
- 05-07 itself (paragraph 3) still sends all three counties' orders to named Garfield staff, which the row already says the location pages supersede.

Each old text occurs once in its field, and the proposed rule adds no single-quoted passage and no fact needing a new quote piece. One correction: the district has exactly three counties, and Rio Blanco is NOT_STARTED in `courts-CO.csv`. So "for another county, the address its court pages give" should name Rio Blanco rather than leave an open "another county". Apply this block in place of round 1's, at merge, since it names `crt-co-pitkin-transcripts`.

Replace (rule):
> For a landlord: on an appeal by either side, email the JDF 4 request to Courtreporter09@judicial.state.co.us at once (e-filing it into the case isn't enough) and arrange payment;

with:
> For a landlord: on an appeal by either side, email the JDF 4 request at once to the transcript address for the county where the case was heard (Courtreporter09@judicial.state.co.us for a Garfield County case; for a Pitkin County case, the address in crt-co-pitkin-transcripts; for a Rio Blanco County case, the transcript address the Rio Blanco County court pages give) (e-filing it into the case isn't enough) and arrange payment;

Replace (notes):
> new quote pieces machine-checked against the saved sources.

with:
> new quote pieces machine-checked against the saved sources. Targeted fix (Pitkin unit, check-pitkin-2026-12-05-r1.md, wording corrected in check-pitkin-2026-12-05-r2.md): the course's transcript address is Garfield County's (the quoted location-page line says so); Pitkin County's pages give PCAspen@judicial.state.co.us (crt-co-pitkin-transcripts); Rio Blanco County's pages are a later unit.

Optional, as round 1 said: the Pitkin row's small claims fallback ("order the written transcript anyway") would fit this row's course too. I haven't written it as a fix.

## Leads (not findings)
- **Federal observed holidays** (already a lead from the Gunnison round 2; not checkable from disk): June 18, December 24 and December 31, 2027 are probably federal observed holidays with post offices closed. The returns row's mailing course already puts "that day" first.
- **`crt-co-garfield-sc-not-published`'s "the district doesn't copy recordings"** drops 05-07's "for dissemination" (see the small claims row above). This is a possible targeted fix.

## Contacts
All 6 match the sources (see "Contacts" under "What I did"). No edits.
