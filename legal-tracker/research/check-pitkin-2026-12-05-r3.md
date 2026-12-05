# Independent check, round 3 (last): Pitkin County Court and its Small Claims Division

Staging file: `legal-tracker/research/staging/court-pitkin.csv` (9 rows, all NEEDS_REVIEW, with round 1's 9 edits and round 2's 1 edit applied). Eight rows are for Pitkin County Court and one is for its Small Claims Division. I also checked the 6 proposed contacts in `~/court-corpus-build/CO/courts/pitkin/CONTACTS-PROPOSED.csv` and (Task B) the block in `task-b-05-07-proposed.md` against the VERIFIED `crt-co-9jd-ao-05-07-recordings` row.

I checked from disk only on 2026-12-05. I fetched nothing, ran no git and no backend tests, and edited nothing but this report. I didn't draft or check these rows before. I read every row whole (`rule`, `quote`, `citation`, `source_url`, `notes`) as if new, then the decision log's "Pitkin: drafting", "round 1" and "round 2" sections and round 2's report. I took extra care with the transcripts, clerk-filing, remote and sc-not-published rows.

**Counts: 9 checked. OK 9, MINOR 0, SERIOUS 0.**
- Row edits: 0.
- Contact edits: 0.
- Task B: MINOR. The proposed block is right in substance. I give a corrected block that adds the Pitkin quote piece and citation, says why the address is typed in, and fixes one imprecise notes phrase.

## What I did

### Quotes
I wrote my own checker (`/tmp/claude-1000/s/688424418302/scratchpad/r3pk/tools/qc.py`, run with `python3 -I`, paths as arguments). I didn't reuse earlier rounds' scripts.
- **Normalizing:** NFKC; curly quotes and dashes folded; soft hyphens, zero-width spaces, BOMs, no-break spaces and form feeds handled; whitespace collapsed. Each quote was split on `[...]`, and each piece was tried as is, with a line-break hyphen joined, and with the hyphen kept.
- **Sources:**
  - every `pitkin/txt/` file;
  - `eagle/txt/e-filing-non-attorneys.txt` and `grand/txt/holidays.txt`;
  - every non-statute `rules/lexis/` file, cut at its "Annotations" heading;
  - the 2026 C.R.S. titles 13, 24, 30 and 38 from `~/local-corpus-build/CO/_state/statutes/`, with page headers removed and each ANNOTATION block cut to the next section heading.

**Result: 163 pieces, 0 missing.**

**Single quotes in `rule`:** I found every single-quoted passage in each `rule` field with a regex that skips possessives ("306(a)(2)'s"). There were 55: 12 in clerk-filing, 5 in returns, 7 in remote, 7 in sheriff-service, 10 in sheriff-writ, 9 in transcripts and 5 in small claims. Every one is in that row's own quote, including 122(4)'s full two-sentence passage.

**Planted negatives: 30, all caught.** They were near misses on the rows:
- 04TranscriptRequest@ as the location page's transcript address;
- JDF 4 at $3.65 ordinary, 7-day expedited, a $25 audio recording, and "check with the court";
- 72 hours to download;
- a "reasonable fee" in 13-6-410;
- 10am money returns;
- a 4:30 Friday close;
- a payments window closed 12-2;
- Suite D;
- e-filing allowed with a fee waiver;
- 60 days in 312(a);
- ten days in 304(b)(2);
- Indigenous Peoples Day in 306(a)(2);
- Columbus as 24-11-101's first Monday in October;
- Juneteenth observed June 25, 2027;
- 35 days in 411(b);
- a transposed phone bridge and a transposed Roff code;
- a district that "will copy";
- $25 in (b.5) and $40 in (a.5);
- forty-two days in 115(3);
- seven days in 122(1)(b);
- five days in 111(1);
- five days in 112(3);
- the clerk's phone transposed;
- two annotation-only pieces (title 13's "An actual appearance always cures a", title 30's "This section is penal and must be"), each present once in its raw file.

One negative I first wrote was invalid and was replaced: "actual expenses, but not more than forty dollars" is real text elsewhere in 30-1-104(1). I replaced it with the full (a.5) lead-in at $40, which was caught.

### Dates and counts
I recomputed every count and dated example independently with `/tmp/claude-1000/s/688424418302/scratchpad/r3pk/tools/cal.py`.
- **Holidays:** the 24-11-101(1) holidays with the Sunday rule, Cabrini Day included.
- **Columbus Day:** a holiday only when counting back under Rule 306(a)(2). It is a filing day, since the 2027 Judicial Branch list doesn't close the courts then.
- **Closures:** the 2027 Friday closures (June 18, December 24 and December 31). I derived a Friday closure before each later Saturday holiday through 2031, which gives only Friday, November 10, 2028.

**Money case.** The latest Thursday 63 days or less out that isn't a holiday or closure and whose fourteenth day before, counted back, is on or after the issue day:

| Issue day | Days to serve (number of dates) |
|---|---|
| Thursday | 49 (195), 48 (5), 42 (6) |
| Friday | 48 (195), 47 (5), 41 (6) |
| Monday | 45 (176), 44 (5), 38 (6) |
| Tuesday | 44 (198), 43 (5), 37 (6) |
| Wednesday | 43 (198), 42 (5), 36 (6) |

- **Total:** 1,017 filing days, 4 of them Columbus Days (all at 44). This matches the notes and `pitkin/calc/pitkin-calendar.out`.
- **Week-less and day-less date lists:** exact.
- **Thursday holidays:** November 11 and 25, 2027; November 23, 2028; November 22, 2029; July 4 and November 28, 2030.

**Dated examples, all right:**
- December 9, 2027 money appearance: service by Wednesday, November 24.
- Monday, October 18, 2027 return: service by Friday, October 8 (October 11 is Columbus Day).
- Friday, June 25, 2027 return: service by Thursday, June 17.
- Friday, December 24, 2027 return: continued to Monday, December 27, 2027.
- Small claims trial on Monday, January 10, 2028: the fifteenth day before is Sunday, December 26, so service is by Thursday, December 23, 2027.
- The filings on Thursday, June 17, December 23 and December 30, 2027 are each followed by the Friday the row names.

The only open issue days where a 7-day return leaves no day to serve are the four Columbus Days, as the row says.

### Legal statements
- **Read against the official text:**
  - C.R.S. 13-6-410 (whole), 13-6-501(5), 13-40-111(1), 13-40-112 (whole), 24-11-101 (whole) and 24-11-110;
  - C.R.C.P. 303.1(b), 304(b)(2), 306(a) (whole), 312(a), 355(b) and 511(b);
  - 9th JD AO 05-07 (text layer) and 10-03 paragraph 5;
  - JDF 4;
  - the county, location, Judges and Staff and virtual pages and their links files.

  Each matches the rows, with its exceptions kept.
- **Count-back (306(a)(1)):** "backward when measured before an event", and (a)(2) adds Columbus Day and "any other day except Saturday or Sunday when the court is closed". The rows apply both. Counting Columbus Day as a holiday only moves a deadline earlier, so it is safe. (a)(2) doesn't list Juneteenth or Cabrini Day, but the rows count them through 24-11-101 and the court closure, which is also only earlier.
- **24-11-110 and 101(2):**
  - The two combine to the next full business day in every case in range, including a Friday holiday (101(2) continues it to Saturday, and 110 then continues it to Monday).
  - The December 24, 2027 example rests on 110.
  - The partial-day course is safe.
- **Next-business-day mailing (13-40-112(2), (4)):**
  - The 2027 Fridays are stated both ways: the Judicial Branch page calls them "legal holidays", and 24-11-101(2) moves only a Sunday holiday. The course mails that day or at the latest the Friday, which meets the earlier deadline either way.
  - Columbus Day: 24-11-101(1) lists Cabrini Day, not Columbus Day, and the courts are open. Mailing by the Monday is safe whether or not 306(a)(2) reaches 112(4).
- **Eviction return dates:** set on the summons the clerk issues at the counter at filing (13-40-111(1); C.R.C.P. 303.1(b), "All process shall be issued by the clerk"), never by a phone call. The alias step is also at the counter.
- **Practice vs. statute (13-6-410, read whole):**
  - The page's "audio recordings are not available" is stated both ways (copies for other uses only, or appeals too).
  - The statute controls a small claims appeal, and JDF 4's $35 small claims audio option fits it.
  - The fallback to a written transcript is safe under both readings.
  - The small claims row now keeps 05-07's "for dissemination".
- **"For the courts" items:** each has a course safe under every reading:
  - the fee-waiver e-filing line vs. 113.5(1)(b);
  - the 2027 Fridays and Columbus Day for the mailing;
  - 411.5(2) for a landlord's own claim;
  - the 105.5(2) zone fee, the (h.5)(II) co-tenant readings and a notice to quit under (a.5);
  - (gg)'s $200;
  - 38-20-102(3)(a) for a whole house;
  - the "nominal fee" (notes only).
- **Clerk questions and process notes:**
  - No row sends the landlord to the clerk with questions. A regex over every `rule` found only a call after a remote disconnection, a written request for virtual approval outside evictions, an ADA request, a motion to go ahead on the judgment, and the virtual page's own quoted sentence.
  - No `rule` field carries process words (searched for staging, round, checker, drafted, VERIFIED, NEEDS_REVIEW, Claude, machine, lead for, SOP, unit, Taylor, corpus, saved and fetched).

## Rows

### crt-co-pitkin-clerk-filing: OK
The address, phone, emails, clerk (phone printed 9704296631), both sets of hours, 26-02's title and date, the security line, the Suite E payments (8-5, closed 12-1; the payment types; "Cash not accepted by mail."), the $25 fee for fines, the statewide e-filing lines and 13-40-113.5(1)(b), (e) all match. The course is safe:
- It uses only the hours inside both pages.
- The payment window avoids noon to 1:00.
- A new eviction is filed at the counter, which ties the next-business-day mailing to a known day.
- Mail filing is only for money and small claims complaints.
- No email or fax filing.
- E-filing later eviction papers, except with a fee waiver.

### crt-co-pitkin-returns: OK
Everything matches:
- the Thursday 11am line and its exclusion;
- Judge Andrews as the only county court judge on the Judges and Staff page, under an empty Magistrate heading;
- Roff (K) and McConaughy (D) on the virtual page;
- 13-6-501(5);
- 13-40-111(1), 112(1)-(4) and 113(4)(a);
- C.R.C.P. 303.1(b), 304(b)(2), (c), 306(a), 312(a) and 355(a)-(b);
- the holiday list and the Sunday rule;
- 24-11-110.

My independent recount matches the money-case counts and every dated example. The eviction return-date step, the Columbus Day worst case and its avoidance, the mailing both ways and the alias and closure steps are safe under every reading.

### crt-co-pitkin-remote: OK
The prior-approval sentence, the livestream lines, the three Pitkin county-court listings (Andrews H, 2590 730 5909, press # twice; Roff K, 2592 988 1332; McConaughy D, 2595 243 4242) and 113(4)(c), 113.5(1)(a), (2) and 343(i) all match. The statute controls in residential county court evictions, and the course is safe: JDF 105 at least 48 hours ahead, ready to appear in person, and a call after a disconnection.

### crt-co-pitkin-self-help: OK
The coordinator (Amy Davis, 970-928-3061, all three counties), the facilitator (notes), the Important Links and the Highlights' JDF 4 line match. The statewide pointers are right.

### crt-co-pitkin-mediation-not-published: OK
13-40-110(1)(a), (d) and its exceptions are kept. No listing title names mediation, and the course is right.

### crt-co-pitkin-sheriff-service-not-published: OK
30-10-515, 30-1-104(1)(a.5), (b.5), (h.5) and (2), 105.5(1)-(2), 106(1), 108, 109, 116(1), 13-40-112(1)-(3) and C.R.C.P. 304(c), (d)(1) all match their pieces. No sheriff practice is assumed, and the open readings have safe courses.

### crt-co-pitkin-sheriff-writ-not-published: OK
13-40-115(3), 122(1)(a)-(c), (a.5), (2)-(4) and (2.5), 30-1-104(1)(gg), (1.5) and (2), 38-20-102(3)(a) and 116(1)-(2) match. (a.5)'s victim-survivor 30 days is kept separate from the SSI exceptions. The course is safe.

### crt-co-pitkin-transcripts: OK
The Highlights paragraph (PCAspen@, "audio recordings are not available", e-filing doesn't reach the transcriber, 48 hours) and the location page's Pitkin transcript address match. So do:
- the `pitkin-county.links` mailtos (the first goes to 04TranscriptRequest@, the second to PCASPEN@);
- JDF 4 (R: April 24, 2024; $3.60 a page in 30 days, $4.35 in 10 days, the $35 audio for small claims appeals only, the 13-6-410 note, and "check with the district ... for unofficial use");
- 05-07's "for dissemination";
- 13-6-410, 13-40-117(1), 13-40-118 and C.R.C.P. 411(b).

The audio line is stated both ways, the statute controls, and "typing the address in" and the written-transcript fallback make the course safe.

### crt-co-pitkin-sc-not-published: OK (round 2's edit applied)
The money-returns exclusion, the filing place, the judge, the magistrate and 511(b) all match. So do the presumptively in-person trial with prior approval, 05-07 "for dissemination" against 13-6-410 (statute controlling) and venue under 411.5(1)-(2), kept "for the courts" with the cautious course. Rules 504(a)-(c), 507, 515(a) and 519 match, and the January 10, 2028 count-back is right.

## Task B

### crt-co-9jd-ao-05-07-recordings: MINOR (the block is right in substance; corrected below)
- **Old texts:** each occurs exactly once in its field. That is the rule's "For a landlord: ... and arrange payment;" and the notes' closing "new quote pieces machine-checked against the saved sources.".
- **Row id:** no row id lands in the rule.
- **Single quotes:** the resulting rule has 4 single-quoted passages, all in its quote.
- **Problems with the proposed block:**
  1. **Unsupported fact:** the new PCAspen@ address is a fact in this row's `rule`, but the row's quote and citation cover only Garfield's address. Every other fact in this VERIFIED row has a quote piece, so the Pitkin location page's line should be added to the quote and the citation. Checked: `pitkin/txt/location-pitkin.txt` has "Email for Transcript Requests for Pitkin County: PCAspen@judicial.state.co.us".
  2. **"Typed in":** "typed in" is unexplained in the landlord-facing text. The reason is in the notes only.
  3. **Two parentheticals:** they run back to back, ") (".
  4. **Notes:** "their link goes elsewhere" is imprecise. The location page and the county page's second mention link PCASPEN@ correctly. Only the county page's first link opens `mailto:04TranscriptRequest@judicial.state.co.us`.

Apply this in place of the proposed block, at merge:

Replace (rule):
> For a landlord: on an appeal by either side, email the JDF 4 request to Courtreporter09@judicial.state.co.us at once (e-filing it into the case isn't enough) and arrange payment;

with:
> For a landlord: on an appeal by either side, email the JDF 4 request at once to the transcript address for the county where the case was heard (Courtreporter09@judicial.state.co.us for a Garfield County case; PCAspen@judicial.state.co.us for a Pitkin County case, typed in, since the Pitkin County page's first link to that address opens a different one; for a Rio Blanco County case, the transcript address the Rio Blanco County court pages give; e-filing it into the case isn't enough) and arrange payment;

Replace (quote):
> Email for Transcript Requests for Garfield County: Courtreporter09@judicial.state.co.us [...]

with:
> Email for Transcript Requests for Garfield County: Courtreporter09@judicial.state.co.us [...] Email for Transcript Requests for Pitkin County: PCAspen@judicial.state.co.us [...]

Replace (citation):
> Garfield County Courthouse and Rifle location pages;

with:
> Garfield County Courthouse and Rifle location pages; Pitkin County Courthouse location page;

Replace (notes):
> new quote pieces machine-checked against the saved sources.

with:
> new quote pieces machine-checked against the saved sources. Targeted fix (Pitkin unit, check-pitkin-2026-12-05-r1.md, wording corrected in check-pitkin-2026-12-05-r2.md and check-pitkin-2026-12-05-r3.md): the course's transcript address is Garfield County's (the quoted location-page line says so); the Pitkin County Courthouse location page gives PCAspen@judicial.state.co.us (saved pitkin/location-pitkin.html; crt-co-pitkin-transcripts), and the course says to type it in because the first link behind it on the Pitkin County page opens mailto:04TranscriptRequest@judicial.state.co.us (the second mention and the location page link the Pitkin address); Rio Blanco County's pages are a later unit.

Checked:
- each old text occurs once;
- the new quote piece is found in the saved location page;
- the resulting rule's 4 single-quoted passages are all in the resulting quote;
- no row id or process word is in the new rule text (`crt-co-pitkin-transcripts` appears only in notes).

## Contacts
I checked all 6 against the county, location, Judges and Staff, virtual courtroom and collections pages and 10-03. Everything matches:
- the address, phone and PCAspen@ email;
- the hours as of October 1, 2026, with the older location-page hours in the notes;
- the clerk, Luquin-Andrade, phone printed 9704296631;
- the Suite E payments;
- the Court Executive, Mackin, 970-928-3080;
- the coordinator, Amy Davis, 970-928-3061, for all three counties;
- the district judges (Norrdin, chief, A; Haynes B; Makar G; Myer C; Ryan F);
- the virtual codes (A 922 835 897, B 920 849 792, Makar 2599 607 6081, C 25959523625 as printed, F 922 382 732; Andrews 2590 730 5909; Roff 2592 988 1332; McConaughy 2595 243 4242);
- 10-03 paragraph 5 ("Parties without an attorney may file documents in paper form without charge.");
- the eviction return date set on the summons at filing.

No contact sends the landlord to the clerk with questions. No edits.

## Leads (not findings)
- **Federal observed holidays:** June 18, December 24 and December 31, 2027 are likely federal observed holidays with post offices closed, which this check can't confirm from disk. The returns row's mailing course already puts "that day" first. This is unchanged from round 2.
