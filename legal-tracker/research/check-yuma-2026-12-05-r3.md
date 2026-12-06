# Independent check, round 3 (last): Yuma County Court (Friday 8 a.m. to 1 p.m.) and its Small Claims Division

Staging file: `legal-tracker/research/staging/court-yuma.csv` (9 rows, NEEDS_REVIEW; rounds 1 and 2 applied). I also checked the 6 proposed contacts in `~/court-corpus-build/CO/courts/yuma/CONTACTS-PROPOSED.csv`.

I checked from disk only on 2026-12-05. I fetched nothing, ran no git and no backend tests, and edited nothing but this report. I didn't draft these rows or check rounds 1 or 2. I read every row whole and the drafting account, and formed my own view (quotes, calendar, statutes) before I opened the r1 and r2 reports.

**Counts: 9 checked. OK 6, MINOR 3, SERIOUS 0.** Row edits: 4 (`rule` of the returns row twice, the small claims row and the clerk row). Contacts: 1 edit, the same text in 5 rows.

## What I did

### Quotes
My own checker (`python3 -I /tmp/claude-1000/s/688424418302/scratchpad/yu/tools/qcheck.py`, paths as arguments):
- **Normalizing:** HTML unescaped and tags stripped by regex; NFKC; curly quotes, dashes, no-break spaces and soft hyphens folded; C.R.S. page headers cut; whitespace collapsed. A line-break hyphen is tried both joined and kept, so "victim-survivor" and "e-filing" match.
- **Sources:** `yuma/txt/*` and the Yuma HTML (the order listing pages p1-p3); `morgan/txt/ao-2021-17-2nd-amended.txt`; pdftotext of the `kit-carson/` 2016-A-2, 2021-E, 2021-17 and 2020-G PDFs; `rules/lexis/crcp-*` and `small-claims-*`; the 2026 C.R.S. titles 13, 24, 30 and 38.
- **Result:** 190 pieces, 0 missing.
- **Single quotes in `rule`:** 71 passages, every one in its own row's quote. One flag was a possessive ("district's ... order"), not a quote.
- **Planted negatives:** 13, all caught: 312 Ash Street; Friday to 4:00 p.m.; 970-592-6121; "twenty days" in 13-40-111(1); a December 23 noon closing; "next succeeding business day" in 24-11-110; Ordinary $3.80; $25 audio; 35 days in 411(b); 21 days for objections; "ten days" in Rule 504(a); forty dollars in (a.5); and 970-542-5253.

### Court facts
I read the Yuma pages in full. These match: Suite L, the phone, fax and emails; the clerk's and building hours; the five 2026 closures; Judge Jones (Division 7) and Magistrate Hockman (Division M, seven counties); Laird; Mayer and her six counties; Gerk; Elliott; the clinic flyers (2026 dates, no December clinic, December 2 judgment clinic, revised 3/27/2026); the D13 payment hours; and the Collections Investigator (340 South Birch Street, Suite 2; 13Collections@).

**One wording problem:** the location page gives the same hours but not "Except for State Holidays". Only the county page has that line. The clerk row and the contacts credit it to both pages (fixes below).

### Dates and counts
My own script (`/tmp/claude-1000/s/688424418302/scratchpad/yu/tools/cal.py A|B|C`), written before I opened `calc/` or r1/r2.

**The model:**
- **Holidays:** 24-11-101(1), with (2)'s Sunday-to-Monday rule.
- **Columbus Day:** counted only when counting back.
- **Closed days:** the Friday before each Saturday holiday (the three 2027 Fridays, which match the 2027 page, then November 10, 2028) and every Friday after Thanksgiving.
- **Fridays:** counted as open.
- **Filing days:** open days from December 7, 2026 through December 31, 2030.
- **Model B:** also counts December 24, 2026 as closed, but it is still a filing day.
- **Model C:** model B plus the noon closings repeating every year (each Wednesday before Thanksgiving, and December 24 when it falls on a weekday), counted as closed but still filing days.

**Models A and B match the row and `calc/` exactly:**
- **Filing days:** 1,013, 4 of them Columbus Days.
- **Open days in the window:** 28/239/746 in model B (A: 23/243/747).
- **Days to serve with the latest return:** 924 filing days get 7, 31 get 6, 9 get 5 and 49 get 4. Every 4 is a Monday filing whose Monday one or two weeks later is a holiday.
- **With the earliest return:** 962 filing days leave only the issue day. There is no service day after the 4 Columbus Days or December 24, 2026.
- **Money cases:** 916/31/10/53/3, which is 49 down to 45 days.

**Model C, round 2's question:**
- **The window:** 14 filing days have only 3 open days, all in the weeks before Thanksgiving (for example November 12-17, 2027), as round 2 says.
- **The latest return:** it leaves 3 days only after filings on Tuesday, December 11 and 18, 2029. I recomputed both:
  - December 11: the return is Friday, December 21, so serve by Friday, December 14.
  - December 18: the return is Monday, December 31, so serve by Friday, December 21, past the December 24 half day.
- **Filings with no service day under the earliest return:** these are exactly the half days themselves and the Columbus Days:
  - the half days: December 24, 2026, each Wednesday before Thanksgiving from 2027 to 2030, and December 24, 2029 and 2030;
  - the four Columbus Days, as in models A and B.

  So the avoid-filing list (Columbus Day, the Wednesday before Thanksgiving and December 24 in any year) is complete.
- **The December 3, 2027 example:** "serve by Tuesday, November 23, 2027" is on time under B and C.
- **Money cases:** still 45 to 49 days.

**One gap in model C: the row's 4s aren't only Mondays.** Under C, a Friday filing in the two weeks before Thanksgiving gets 4 days, not 5:
- 2027: November 12 and 19;
- 2028: November 17;
- 2029: November 9 and 16;
- 2030: November 15 and 22.

So do Monday, December 10 and 17, 2029. The row's parenthetical names only the Monday 4s and the two Tuesday 3s (fix below).

**Is the course safe whether or not the noon closings recur?** Mostly yes. Every step leans the cautious way:
- **Filing:** the landlord avoids filing on those days every year.
- **Mailing:** the summons is mailed that day or the next, which is on time because 13-40-112(4) excludes only Saturdays, Sundays and legal holidays.
- **A return on a half day:** the landlord attends at the set time, and at the next full business day too if the matter isn't heard.
- **Service:** a server is ready from the issue day.

**One step still depends on a posting: counting back.** The count treats an early closing as closed only "as the county page posted". Take a return on Monday, December 31, 2029 (or Wednesday, December 1, 2027). The seventh day before is a half day that may not be posted when service is planned. A landlord who serves that morning, counting the day as open, is late if the half day counts as closed.

Round 2 made filing and the December 3, 2027 deadline a fixed course for this reason. The count-back should be fixed the same way, in the returns row and in the small claims row's 15-day count-back. Example: a trial on Tuesday, January 8, 2030 has its fifteenth day before on Monday, December 24, 2029, so the summons is served by Friday, December 21. This costs at most a few days of service time and is safe under every reading. MINOR; fixes below.

Other dated examples recomputed, all right:
- **Service deadlines for eviction returns:**
  - an October 18, 2027 return is served by October 8;
  - a June 25, 2027 return by June 17;
  - a December 31, 2026 return by December 23.
- **Continuances:**
  - a return set on December 24, 2027 is continued to Monday, December 27;
  - a return on Thursday, July 4, 2030 is continued to the next day, Friday.
- **Small claims trials:**
  - a trial on January 8, 2027 is served by December 23, 2026;
  - a trial on January 10, 2028 is served by December 23, 2027.
- **The mailing dates are right.**

### Legal statements (read against the official 2026 text)
- **13-40-111(1) and 13-40-112(1)-(4), and C.R.C.P. 303.1(b):** the return is set on the summons, 7 to 14 days after it issues. The clerk issues all process for a party without an attorney, so filing at the counter and using the date on the summons as issued is the right course.
  - The mailing rule is stated right: (2) runs from the filing, and (4) excludes only Saturdays, Sundays and legal holidays.
  - The 2027 Friday closures and the Columbus Day caveat are both correctly left "for the courts", each with a safe course.
- **24-11-101(2) and 24-11-110:** round 1's wording is right. A holiday return goes to "the next succeeding day", unless that is a Sunday. A closed day or a Saturday goes to the "next succeeding full business day". The process-on-holidays proviso is kept.
  - The Friday-and-Monday course is safe: the landlord attends that Friday if the courthouse is open at the set time, and the next open Monday if the matter isn't heard.
  - Whether a Friday 8-1 day is a "full business day" is correctly left for the courts.
- **13-6-410 (whole), C.R.C.P. 411(a)-(c) (whole) and JDF 4:**
  - Who does what is right: the appellant deposits the estimated record fee, the parties designate, and objections are due 14 days after the clerk's written notice.
  - Payment is right: 411(c) leaves "any additional fees" unassigned, and the JDF 4 signer certifies payment. The $35 audio option is "For Small Claims Appeals only".
  - Both transcript rows keep the written transcript as a fallback.
- **13-40-117(1) and 13-40-118:**
  - 117(1) appeals go to the district court "as in other cases tried before the county court".
  - 118 is stated with its limits: an action under 104(1)(d), the deposit at filing, and "shall affirm" on the appellee's motion.
- **Small claims (13-6-407(2)(b), 13-6-411.5(1)-(2), C.R.C.P. 504(a), 507, 511(b), 515(a)):** right, with the 411.5(2) question left for the courts and the cautious venue course kept.
- **Clerk questions and process notes:** no row sends the landlord to the clerk with questions. The remote row relies on the statute's duty on the court and on JDF 105. The `rule` fields carry no research or process notes.

## Rows

### crt-co-yuma-clerk-filing: MINOR (the "Except for State Holidays" line is the county page's only)

Replace (rule):
> and Friday 8:00 a.m. to 1:00 p.m., 'Except for State Holidays'; the county page gives

with:
> and Friday 8:00 a.m. to 1:00 p.m., the county page adding 'Except for State Holidays'; the county page gives

The location page's "Location Hours" are the same hours with no holidays line (`yuma/txt/location-yuma.txt`, lines 117-119). The quoted passage is still in the row's quote.

### crt-co-yuma-returns-not-published: MINOR (count back past the recurring half days whether or not posted; model C's 4-day cases)

Replace (rule):
> so count it as closed too: for a return on Thursday, December 31, 2026, the seventh day before is Thursday, December 24, so serve by Wednesday, December 23, 2026;

with:
> so count it as closed too, and count the Wednesday before Thanksgiving and December 24 as such days in every year, whether or not a closing is posted yet (the county page posted noon closings on both in 2026): for a return on Thursday, December 31, 2026, the seventh day before is Thursday, December 24, so serve by Wednesday, December 23, 2026, and for a return on Monday, December 31, 2029, the seventh day before is Monday, December 24, 2029, so serve by Friday, December 21, 2029;

Why: this matches round 2's fixed course for filing. Serving a day or two earlier is on time under every reading. The 2029 example is the case behind the row's "3 after a filing on Tuesday, December 18, 2029". The course's later "counted back as above" and the money case's "counted backward the same way" pick this up.

Replace (rule):
> (4 for a Monday filing when the Monday one or two weeks later is a holiday; if later years repeat 2026's noon closings and those half days count as closed, 3 after a filing on Tuesday, December 11 or 18, 2029)

with:
> (4 for a Monday filing when the Monday one or two weeks later is a holiday; if later years repeat 2026's noon closings and those half days count as closed, also 4 after a Friday filing in the two weeks before Thanksgiving and after a filing on Monday, December 10 or 17, 2029, and 3 after a filing on Tuesday, December 11 or 18, 2029)

Why: model C gives 4 days to the seven Friday filings and the two Mondays listed above. The range "4 to 6" and the 3s are unchanged.

### crt-co-yuma-remote: OK

### crt-co-yuma-self-help: OK

### crt-co-yuma-mediation-not-published: OK

### crt-co-yuma-sheriff-service-not-published: OK

### crt-co-yuma-sheriff-writ-not-published: OK
I read 13-40-122(1)(a)-(c) and (a.5) again. The exceptions to the SSI 30 days are kept, and they are kept off the victim-survivor 30 days.

### crt-co-yuma-transcripts: OK

### crt-co-yuma-sc-not-published: MINOR (the 15-day count-back past the recurring half days)

Replace (rule):
> and count a day the courthouse closes early, as at noon on Thursday, December 24, 2026, as closed too, so

with:
> and count a day the courthouse closes early, as at noon on Thursday, December 24, 2026, as closed too, with the Wednesday before Thanksgiving and December 24 counted so in every year, whether or not a closing is posted yet (the county page posted noon closings on both in 2026), so

Why: it is the same gap as in the returns row. For example, a trial on Tuesday, January 8, 2030 has its fifteenth day before on Monday, December 24, 2029, so the summons is served by Friday, December 21. Both of the row's dated examples still hold.

Each old text above occurs once in its field and once in the file. The new rule text adds no single-quoted passage. The clerk row keeps its quoted passage, which is still in the row's quote.

## Contacts
One edit. In the `hours` field of each of the 5 rows that carry it (both Yuma County Court rows, the Small Claims Division row and both District Court rows; not the self_help row):

Replace (hours):
> except state holidays (county page; location page; the county page's Clerks Office Hours are the same)

with:
> except state holidays (county page; the location page gives the same hours without the holidays line, and the county page's Clerks Office Hours are the same)

Everything else matches the pages:
- Suite L, 970-592-6120, fax 970-332-4119, yumacountycourts@, and the records and jury emails.
- The building hours and the 2026 closures.
- Laird, Jones and Hockman.
- The D13 payment hours at 310 Ash Street, the Collections Investigator ("Kit Carson and Yuma County", 340 South Birch Street, Suite 2, 970-592-6151, 13Collections@; the county page gives cesar.escamilla@), and Mayer.
- Gerk at 970-526-3969.

The how-to-file fields keep a new eviction at the counter with the date the clerk sets, and send no one to the clerk with questions. No sheriff_civil row is proposed, which is right.
