# Independent check, round 2: Yuma County Court (Friday 8 a.m. to 1 p.m.) and its Small Claims Division

Staging file: `legal-tracker/research/staging/court-yuma.csv` (9 rows, NEEDS_REVIEW; round 1's 4 edits applied). I also checked the 6 proposed contacts in `~/court-corpus-build/CO/courts/yuma/CONTACTS-PROPOSED.csv`.

I checked from disk only on 2026-12-05. I fetched nothing, ran no git and no backend tests, and edited nothing but this report. I didn't draft these rows and didn't check round 1. I read every row whole (`rule`, `quote`, `citation`, `source_url`, `notes`) and ran my own calendar before reading `check-yuma-2026-12-05-r1.md`.

**Counts: 9 checked. OK 8, MINOR 1, SERIOUS 0.** Row edits: 4, all in the `rule` field of the returns row. Contacts: 0 edits.

## What I did

**Quotes.** I wrote my own checker (`python3 -I /tmp/claude-1000/s/688424418302/scratchpad/yuma2/qc.py`, paths as arguments). It applies NFKC, folds quotes, dashes, soft hyphens and no-break spaces, keeps line-break hyphens, strips HTML by regex and cuts Lexis files at "Annotations". I ran it against:
- `courts/yuma/txt/*` and the Yuma HTML;
- the 13th JD orders (the `kit-carson/` PDFs through pdftotext, the `kit-carson/ocr/` pages, and `morgan/txt/ao-2021-17-2nd-amended.txt`);
- `rules/lexis/crcp-*` and `small-claims-*`;
- the 2026 C.R.S. titles 13, 24, 30 and 38.

Result: 190 pieces, none missing, none matched only with spaces removed. Every single-quoted passage in each `rule` is in that row's own quote. I checked by hand the passages that contain apostrophes: the sheriff's phone line, 30-1-104(1)(h.5)(II), 13-40-122(4) in full, and 38-20-102(3)(a).

**Planted negatives: 25, all caught.** They were:
- Friday 4:00 p.m. hours and Suite K;
- a November 24 noon closing and a December 23 noon closing;
- a transposed fax number;
- a 2027 day-after-Thanksgiving closure in the holiday list;
- five days in 13-40-111(1);
- Sundays-only business days in 13-40-112(4);
- "business day" in 24-11-101(2), and a court-set time in 24-11-110;
- $25 audio, and 14 days for an expedited transcript;
- "appellee" in 13-6-410;
- 28 days and 21 days in Rule 411(b);
- ten days in Rule 504(a);
- a transposed sheriff phone and a transposed coordinator phone;
- Hockman for Yuma only;
- North Birch Street;
- 24 hours in 13-40-113.5(1)(a);
- a second-Wednesday clinic;
- a 45-day writ;
- a wrong transcript email;
- "shall accept e-mailed pleadings".

**Word diffs against the VERIFIED models.** I compared each row with the row it was copied from: Morgan for clerk-filing, remote and mediation; Logan for self-help; Saguache for both sheriff rows and small claims; Rio Blanco for transcripts; Baca for returns. Every change is a Yuma fact found in the Yuma files, a pointer, or one of round 1's edits. Nothing left over from another county survives.

**Calendar (my own `cal.py` and `cal2.py`).** The model:
- holidays: 24-11-101(1), with (2)'s Sunday-to-Monday rule;
- Columbus Day counted only when counting back;
- closed days: the 2027 Branch Fridays, an assumed Friday before each later Saturday holiday, and every Friday after Thanksgiving;
- Fridays counted as open;
- filing days: December 7, 2026 through December 31, 2030.

Results:
- Model A matches the row and `calc/model-a.out` exactly: 1,013 filing days. Open days in the window: 23/243/747. Days to serve with the latest return: 926/31/7/49. Money cases: 916/31/10/53/3.
- Model B (Thursday, December 24, 2026 counted closed, but still a filing day) matches the row's figures and `model-b.out` exactly:
  - open days in the window: 28/239/746;
  - days to serve with the latest return: 924 (7 days), 31 (6), 9 (5), 49 (4);
  - with the earliest return: 962 leave only the issue day, and there is no service day after the 4 Columbus Days or December 24, 2026.
- Every dated example is right:
  - October 18, 2027 return: serve by October 8.
  - June 25, 2027 return: serve by June 17.
  - December 31, 2026 return: serve by December 23.
  - Independence Day 2030 is a Thursday.
  - A return set on December 24, 2027 is continued to Monday, December 27.
  - Small claims trial on January 8, 2027: serve by December 23, 2026. Trial on January 10, 2028: serve by December 23, 2027.
  - The mailing dates are right.

**Variant W: 2026's noon closings recur in later years.** These are the Wednesday before Thanksgiving, and December 24 whenever it falls on a weekday. Round 1's edits have the course count posted early closings as closed. Under that model:
- **The window can hold 3 open days.** 14 filing days in the weeks before Thanksgiving have only 3, for example Monday, November 15, 2027: November 22, 23 and 29. The row says "four to six".
- **The latest return can leave 3 days to serve.** That happens after filings on Tuesday, December 11 and December 18, 2029, when Monday, December 24, 2029 is a noon closing. The row says "4 to 6".
- **Some filings leave no service day if the return is set 7 days out.** These are filings on each Wednesday before Thanksgiving from 2027 to 2030, and on December 24, 2029 and 2030.
- **The December 3, 2027 return needs service by Tuesday, November 23.**

The course already keeps landlords safe in each case: a server is ready from the day the summons issues, and the alias step is the fallback. But two things should change:
- The avoid-filing list and the December 3, 2027 deadline still depend on whether the county page "posts" the closing. A landlord planning ahead can't know that yet. A fixed course is safe under every reading and costs nothing.
- The two counts should state the exception.

**Read whole in the official 2026 text:**
- C.R.S. 24-11-101 and 24-11-110;
- 13-40-111(1), 13-40-112, 13-40-117 and 13-40-118;
- 13-6-410;
- C.R.C.P. 411(a)-(b) in `rules/lexis/crcp-411.txt`;
- JDF 4 (both pages);
- the Yuma county page's closures and Records and Transcripts sections;
- the 2027 holiday closure list.

## Round 1's edits

- **24-11-101(2) wording.** Now right. The statute continues a return to "the next succeeding day at the same time and place, unless the next day is Sunday", and then to "the next succeeding secular or business day". 24-11-110 separately covers a closed day or a Saturday and moves it to the "next succeeding full business day". Together they also cover a Friday holiday: the next succeeding day is a Saturday, and 24-11-110 carries it on.
- **Friday step extended to non-holiday Thursday closures.** Right, and safe. The landlord attends that Friday if the courthouse is open at the set time, and the following Monday if the matter isn't heard. A return set for the afternoon is covered by "if it is open then".
- **Noon closings.** Right as far as it goes. It is still conditional ("if the county page posts"), so see the fixes below.

## Transcripts and small claims

The transcript course fits 13-6-410's three sentences, Rule 411(a)-(b) and JDF 4:
- the appellant deposits the record fee;
- the parties designate;
- objections are due within 14 days of the clerk's written notice;
- the signer of JDF 4 certifies payment;
- there is a $35 audio option "For Small Claims Appeals only".

The statute controls over 2016-A-2's preference for transcripts, and the written transcript is kept as a fallback. Both routes ("e-file into your case or email") are covered. E-filing is limited to cases the landlord can e-file in (non-attorney e-filing is DR and eviction only).

13-40-117(1) and 13-40-118 are stated with their limits: a nonpayment action under 104(1)(d), the deposit at filing, and "shall affirm" on the appellee's motion.

### crt-co-yuma-returns-not-published: MINOR (later years' noon closings: a fixed course for the December 3, 2027 deadline and for the days to avoid filing; the two counts qualified)

Replace (rule):
> serve by Wednesday, November 24, 2027 (Thanksgiving Day is Thursday, November 25), which is on time either way, or by Tuesday, November 23, 2027 if the county page posts a noon closing that Wednesday, as it did for Wednesday, November 25, 2026 (count early closings as below);

with:
> serve by Tuesday, November 23, 2027 (Thanksgiving Day is Thursday, November 25), which is on time either way, including if the courthouse closes at noon on Wednesday, November 24, 2027, as it did on the Wednesday before Thanksgiving in 2026 (count early closings as below);

Why: Tuesday is on time under every reading. Whether the 2027 closing will be posted isn't known when service is planned.

Replace (rule):
> and not on Thursday, December 24, 2026, when the courthouse closes at noon, or any other day the county page posts that the courthouse closes early (as it did at noon on Wednesday, November 25, 2026, the day before Thanksgiving), since

with:
> and not on the Wednesday before Thanksgiving or on December 24 in any year (the county page posted noon closings for Wednesday, November 25 and Thursday, December 24, 2026), or on any other day the county page posts that the courthouse closes early, since

Why: in variant W, filings on the Wednesday before Thanksgiving (2027-2030) and on December 24, 2029 and 2030 leave no service day if the return is set 7 days out. Avoiding those dates every year is safe whether or not a closing is posted yet.

Replace (rule):
> as open), so a return can always be set inside it;

with:
> as open), so a return can always be set inside it (if later years repeat 2026's noon closings on the Wednesday before Thanksgiving and on December 24 and those half days count as closed, the window holds only three such days after some filings in the weeks before Thanksgiving, still enough to set a return);

Why: under the row's own count-back for early closings, 14 filing days have only 3 open days in the window.

Replace (rule):
> (4 for a Monday filing when the Monday one or two weeks later is a holiday),

with:
> (4 for a Monday filing when the Monday one or two weeks later is a holiday; if later years repeat 2026's noon closings and those half days count as closed, 3 after a filing on Tuesday, December 11 or 18, 2029),

Why: in variant W, Monday, December 24, 2029 is a noon closing. A return on Friday, December 21 or Monday, December 31, 2029 then has to be served by Friday, December 14 or December 21. That is 3 days after a Tuesday issue.

### crt-co-yuma-clerk-filing: OK

### crt-co-yuma-remote: OK

### crt-co-yuma-self-help: OK

### crt-co-yuma-mediation-not-published: OK

### crt-co-yuma-sheriff-service-not-published: OK

### crt-co-yuma-sheriff-writ-not-published: OK

### crt-co-yuma-transcripts: OK

### crt-co-yuma-sc-not-published: OK

The count-back already treats posted early closings as closed in general terms. Both trial examples hold under variant W too.

## Contacts

No edits. I checked all 6 against the Yuma files:
- hours, the 2026 closures and building hours;
- Suite L, phone and fax;
- Laird and yumacountycourts@;
- the D13 in-person payment hours at 310 Ash Street;
- the Collections Investigator ("Kit Carson and Yuma County", 340 South Birch Street, Suite 2, 970-592-6151, 13Collections@; the county page gives cesar.escamilla@);
- Mayer and her six counties;
- Gerk at 970-526-3969;
- the records and jury emails;
- the sheriff's phone in the notes.
