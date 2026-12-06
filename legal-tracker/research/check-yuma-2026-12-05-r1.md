# Yuma court research, independent check, round 1 (2026-12-05)

Rows: `staging/court-yuma.csv` (9 rows, NEEDS_REVIEW) and `~/court-corpus-build/CO/courts/yuma/CONTACTS-PROPOSED.csv` (6 contacts). I worked read-only from disk and fetched nothing.

How checked:
- **Quotes.** I checked them with my own script (`python3 -I`, scratchpad, paths as arguments). It folds NFKC, quotes and dashes, joins line-break hyphens, collapses whitespace and strips HTML by regex. I ran it against:
  - `courts/yuma/txt/` and the Yuma HTML;
  - the 13th JD orders (`kit-carson/` PDFs through pdftotext, plus the OCR pages, and `morgan/txt/ao-2021-17-2nd-amended.txt`);
  - `rules/lexis/`;
  - CRS 2026 titles 13, 24, 30 and 38.

  Result: 190/190 pieces found, none matched only with spaces removed. That held both against the whole set and against only Yuma's own files plus the law and the 13th JD orders. Each of the 64 single-quoted passages in the `rule` fields is in its own row's quote.
- **Planted negatives.** I planted 20 near misses. Against Yuma's files, all 20 were caught:
  - Friday 4:00 p.m. hours;
  - Suite K;
  - a November 24 noon closing;
  - "Closed Friday, November 27";
  - a 2027 Columbus Day closure and a 2027 day-after-Thanksgiving closure;
  - 1:15 p.m. advisements;
  - a wrong email address;
  - transposed self-help and sheriff phone numbers;
  - North Birch Street;
  - 5:00 p.m. building hours;
  - a mailed transcript route;
  - five days in 13-40-111;
  - Sundays-only in 13-40-112(4);
  - a Sunday exception moved into 24-11-110;
  - Cabrini and Columbus Days swapped (two plants);
  - Division 3 for Hockman;
  - five days in 13-40-113(4).

  Two of them (Friday 4:00 p.m. hours, "Division 3 ... Hockman") also matched other counties' pages when I searched every file together. Neither text is on a Yuma page or in a Yuma row.
- **Order listing.** Yuma's `cjo-list-p0..p3` link 39 media items. Every one is on Logan's or Morgan's listing. Yuma is missing two of theirs: 21153 (2026-1, the security zones order) and 5781. By title, none of the 39 is on returns, closures, weather, remote appearance or mediation.
- **Calendar.** I wrote my own model (`chk/cal.py`) without reading `yuma-calendar.py`:
  - Holidays are those in 24-11-101(1), with (2)'s Sunday rule.
  - Columbus Day is a filing day, but counts as a holiday when counting back.
  - Closed days are the 2027 Branch Fridays, an assumed Friday before each later Saturday holiday, and every Friday after Thanksgiving.
  - Filing days run December 7, 2026 through December 31, 2030 (1,013 of them, 4 on Columbus Day).

  Results:
  - Model A matches the drafter exactly: 23/243/747 open days in the window; latest open day 926/31/7/49; earliest open day 0 on 964; money 916/31/10/53/3.
  - Model B: I counted Thursday, December 24, 2026 as closed when counting back but still a possible return day. That gives 925 and 8 (latest) and 963 and 4 (earliest). The drafter also takes that day off the return days, which gives the row's 924 and 9, and 962 and 5. The one-day differences are December 11 and December 17, 2026. Either way the row's ranges hold.
  - With no service day: the same 4 Columbus Days, plus December 24, 2026 in model B.
  - Every example checks out: October 18, 2027 (serve by October 8); June 25, 2027 (June 17); December 3, 2027 (November 24); December 31, 2026 (December 23); July 4, 2030, a Thursday, continued to Friday, July 5; Friday, December 24, 2027 continued to Monday, December 27; small claims trials January 8, 2027 (December 23, 2026) and January 10, 2028 (December 23, 2027).
- **Variant W.** This model also assumes later years' noon closings like 2026's: the Wednesday before Thanksgiving, and December 24 when it falls on a weekday. Under it, filing on the Wednesday before Thanksgiving (2027-2030), or on December 24, 2029 or 2030, leaves no service day if the return is set 7 days out. The December 3, 2027 deadline also moves to Tuesday, November 23. See fixes 1 and 2.
- **Variant F.** This model counts every Friday as closed when counting back. Under it, 199 filing days (almost every Friday) have no service day if the return is set 7 days out. See answer 1.
- **Read whole.** I read C.R.S. 24-11-101, 24-11-110, 13-6-410 and 13-6-411.5 in the official text, and C.R.C.P. 306 and 411 in `rules/lexis/`.
- **Model diffs.** I diffed each row against its VERIFIED model: Baca returns; Morgan clerk-filing, remote and mediation; Logan self-help; Saguache sheriff and small claims; Rio Blanco transcripts. Every changed fact matches the Yuma files:
  - hours and closures;
  - Suite L;
  - phone 970-592-6120 and fax 970-332-4119;
  - Clerk Laird's email, which is yumacountycourts@;
  - Collections at 340 South Birch, Suite 2;
  - coordinator Mayer for six counties;
  - Jones in Division 7, and Hockman in Division M for all seven counties;
  - the sheriff's phone, 970-332-4806;
  - the transcript sentence.

  Every row id the rows point to exists. Nothing contradicts or repeats a VERIFIED `crt-co-13jd-*`, `crt-co-kc-*`, Logan or Morgan row. No row sends the landlord to the clerk with questions, and no process notes are in landlord-facing fields.

Answers to the drafter's questions:
1. **Counting Friday as open is right.** That holds both for the window counts and for counting back under Rule 306(a)(2). Friday 8-1 is the court's regular published schedule ("Courthouse Hours"), and the court does business that day. Rule 306(a)(2)'s "any other day except Saturday or Sunday when the court is closed" doesn't reach a day the court is open. The December 24 noon closing is different: the court posts it under "Courthouse Closures and Delays" as a departure from its hours, so counting it as closed for the courts stays the cautious course.

   Reading a regular Friday as "closed" isn't a plausible reading, so I wouldn't add a Thursday rule. If a court did take that reading, the course's fallback (serve at once, then the alias summons step) still covers it.
2. **The counts are right in both models** (see the calendar note above). Assuming every later Friday after Thanksgiving is closed is safe:
   - Counting back gives an earlier deadline.
   - Mailing by that day is on time under every reading.
   - The office answering the phone 8-12 doesn't make the courthouse open.

   The one gap is the 2026 noon closings recurring in later years; fixes 1 and 2 cover it.
3. **The continuance course is right.** Under 24-11-101(1), a legal holiday is treated "for the holding of courts" as a Sunday, and (2) carries a Thursday holiday's return to "the next succeeding day", a Friday. Whether Friday 8-1 is a "full business day" under 24-11-110 is for the courts, and being there both days is safe.

   Two small gaps:
   - The general sentence credits "next full business day" to 101(2) as well (fix 3).
   - The Friday step reaches only legal holidays, not a Thursday closed for weather or another reason, which 24-11-110 governs (fix 4).
4. **Yes.** The page offers two routes, "e-file into your case or email". 2016-A-2 says to "deliver it to the Clerk of Court", and the email is Clerk Laird's published primary address. Emailing it, and also e-filing where the case allows, meets both under every reading. The tenant's-appeal step is the right width: under 411(a) the appellant deposits the record fee; under 411(b) the parties designate and have 14 days to object; and JDF 4 has the signer certify they will pay.
5. **Yes.** Yuma's page adds only the DR e-filing line and the "(Domestic Relations & Eviction cases)" link. "An Eviction case cannot be started in CCE" and the fee-waiver line keep Morgan's course (counter, then e-file later eviction papers, paper with a waiver) correct.

### crt-co-yuma-returns-not-published: MINOR (the 2026 noon closings recurring in later years; 24-11-101(2) cited for "next full business day"; Thursday closures other than holidays)

Replace (rule):
> so count it as closed and serve by Wednesday, November 24, 2027 (Thanksgiving Day is Thursday, November 25), which is on time either way;

with:
> so count it as closed and serve by Wednesday, November 24, 2027 (Thanksgiving Day is Thursday, November 25), which is on time either way, or by Tuesday, November 23, 2027 if the county page posts a noon closing that Wednesday, as it did for Wednesday, November 25, 2026 (count early closings as below);

Why: the row itself counts a posted noon closing as closed. If 2027 repeats 2026's Wednesday noon closing, the seventh day before (November 26) moves back past Wednesday to Tuesday. "On time either way" would then be wrong.

Replace (rule):
> and not on Thursday, December 24, 2026, when the courthouse closes at noon, since a return 7 days later would leave no such day if that half day counts as closed);

with:
> and not on Thursday, December 24, 2026, when the courthouse closes at noon, or any other day the county page posts that the courthouse closes early (as it did at noon on Wednesday, November 25, 2026, the day before Thanksgiving), since a return 7 days later would leave no such day if that half day counts as closed);

Why: in variant W, a filing on the morning of the Wednesday before Thanksgiving (2027-2030), or on December 24, 2029 or 2030, has no countable service day if the return is set 7 days out. This is the same problem as December 24, 2026.

Replace (rule):
> a return that falls on a legal holiday or a day the court is closed doesn't fail but stands continued to the next full business day, at the same time and place (24-11-101(2), 24-11-110),

with:
> a return that falls on a legal holiday doesn't fail but stands continued to the next day, or the next business day if that is a Sunday (24-11-101(2)), and one that falls on a day the court is closed or a Saturday stands continued to the next full business day (24-11-110), each at the same time and place,

Why: 24-11-101(2) says "the next succeeding day", not "next full business day". At Yuma the difference matters: after a Thursday holiday, the next day is a Friday 8-1, which the course itself treats separately.

Replace (rule):
> and when that day is a Friday (as after Independence Day, Thursday, July 4, 2030),

with:
> and when that day is a Friday (as after Independence Day, Thursday, July 4, 2030), or when the court is closed on a Thursday for any other reason (weather, for example) and the courthouse opens that Friday,

Why: a Thursday weather closure falls under 24-11-110 alone. Whether the Friday that follows is the "next succeeding full business day" raises the same question. Without this fix, the general sentence ("the first full business day after the closure") leaves the landlord to guess between Friday and Monday.

### crt-co-yuma-clerk-filing: OK

### crt-co-yuma-remote: OK

### crt-co-yuma-self-help: OK

### crt-co-yuma-mediation-not-published: OK

### crt-co-yuma-sheriff-service-not-published: OK

### crt-co-yuma-sheriff-writ-not-published: OK

### crt-co-yuma-transcripts: OK

### crt-co-yuma-sc-not-published: OK

Its count-back already counts posted early closings as closed in general terms, and both trial examples check out.

## Contacts

No edits. I checked all 6 contacts against the Yuma files:
- hours, closures, building hours;
- Suite L, phone and fax;
- Laird's email;
- the D13 in-person payment hours at 310 Ash Street;
- the Collections Investigator ("Kit Carson and Yuma County", 340 South Birch Street, Suite 2, 970-592-6151, 13Collections@);
- Gerk and Mayer with their counties;
- the sheriff's phone in the notes.

The note "AO 2026-1's security zones don't cover this courthouse" agrees with the VERIFIED `crt-co-13jd-ao-2026-1-security-zones` (Logan, Morgan and Washington only).
