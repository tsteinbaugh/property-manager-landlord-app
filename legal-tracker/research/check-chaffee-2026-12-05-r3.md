# Independent check, round 3 (final): Chaffee County Court and its Small Claims Division

Staging file: `legal-tracker/research/staging/court-chaffee.csv` (7 rows, all NEEDS_REVIEW): 6 Chaffee County Court rows and 1 Small Claims Division row. There are no sheriff or district rows. I checked it on 2026-12-05 from disk only. I fetched nothing, ran no backend tests, didn't use git and edited nothing but this report. I didn't draft the rows or do rounds 1 or 2. I read every row in full, including `quote`, `citation` and `notes`, with round 1's 17 edits and round 2's 13 edits already applied.

**Counts: 7 checked. OK 4, MINOR 3, SERIOUS 0** (3 edits in staging; 1 contact edit, recommended).

**Round 2's edits hold. None adds an error.** Each was checked against the statute or rule text and the calendar:
- **The Monday-holiday trap and "file after the holiday".** I recomputed every weekday issue date from December 1, 2026 to December 31, 2027 with my own calendar script. It uses the 24-11-101(1)-(2) holidays, Rule 306(a)(2)'s second Monday in October and the two posted closures. For each date it applies the course (the latest working Monday 7 to 14 days out) and counts the service deadline backward under Rule 306(a).
  - The 2027 Monday holidays are January 18, February 15, May 31, July 5 (July 4 is a Sunday), September 6 and October 4, plus October 11 under Rule 306 only. December 2026 has none.
  - Inside the zone the row names (the Monday two weeks before a Monday holiday or the second Monday in October, through the Friday before it), the service window is 0 to 4 days:
    - the Monday two weeks before and the Friday before: 0 days;
    - the Thursday before: 1; the Wednesday before: 2;
    - the Tuesday before: 3; the Monday before: 4;
    - Tuesday to Friday of the week two weeks before: no working Monday in the window at all, which the row already covers ("file on another day").
  - Outside the zone, no issue date has fewer than 3 days. A normal Thursday or Friday filing also gives 4 or 3 days. Every date after a holiday is outside every zone, so "file after the holiday" is always safe.
  - The zone also handles the adjacent October 4 and October 11, 2027 holidays: together they cover September 20 to October 8.
  - "Can be the day the summons issues or a day or two later" understates the Monday and Tuesday before (4 and 3 days), but "can be" is accurate as worded. The advice not to file in that zone is broader than strictly needed, but safe. No edit.
  - Both worked examples are right. Monday, January 4, 2027: window January 11-18; January 18 is Martin Luther King day; the return is January 11, so service is due January 4. Friday, January 15, 2027: the return is January 25; the seventh day before is January 18, so service is due January 15.
  - Round 1's October example also holds: Tuesday, October 6, 2026; return October 19; service due October 9.
- **Rule 312(a)'s backward count.** It is a period "prescribed ... by these rules", so 306(a)(1) counts backward. For a Monday appearance, the fourteenth day before is a Monday, so the "Friday before" step is right. Rule 312(a) and 355(a) were re-read whole; the 304(e) exception is covered by "except as Rules 312 and 312.5 provide".
  - The money-case course still lets the appearance date itself be a Monday holiday. It also allows one exactly 14 days out, leaving no time to serve: in one computed case, a summons issued Monday, October 11, 2027 with an appearance on October 25 has a backward deadline of October 8, before the summons issued. See the MINOR finding below.
- **Service in hand after victim-survivor notice.** 13-40-112(1) (as amended by HB 25-1168) reads "shall only perfect service through personal service to the defendant who provided the written or actual notice". The course ("handed to that tenant in person (not left at the home with a family member, and never posted)") is the cautious course, and the notes leave abode service "for the courts", as the VERIFIED Moffat and Summit sheriff rows do.
- **The 13-40-110(3.5) disclosure.** Read whole (added by HB 25-1168, effective August 6, 2025). It has three conditions: written or actual notice, the tenant's consent, and disclosure "on the complaint or with the return of service". The course states all three at their width. Citation and notes carry 13-40-110.
- **"Appointed or recommended".** The rule says "appoints or recommends", matching 24-11-101(1), and both the governor and the President are kept.
- **18-12-114.5.** Read whole (HB 24-1348, effective January 1, 2025). The row states it correctly:
  - a handgun needs a locked hard-sided container out of plain view in a locked vehicle or a locked trunk;
  - any other firearm needs a locked hard- or soft-sided container, and a soft-sided one needs a locking device on the firearm;
  - a locked glove compartment or center console counts;
  - a violation is a civil infraction.

  The locked recreational vehicle, (3)'s exceptions and (4)'s disability rule are named in notes as not restated, and "with exceptions" covers them. 105.3(5)'s "as required by state law" is now quoted and applied.
- **18-05's "agent of potential harm or any simulation".** It is verbatim. The course ("any firearm, knife, other weapon or other thing that could cause harm (pepper spray included), and any replica of one") is the cautious reading of the directive's width. The contact line 224 still uses the old, narrower wording (contact edit below).

What I did:
- **Quotes.** My own script (`python3 -I`, paths as arguments, in `/tmp/claude-1000/s/955936699601/scratchpad/chk-chaffee-r3/`), not the drafter's builder or round 1's or 2's scripts.
  - Normalization: each quote is split on `[...]`; NFKC; curly quotes and dashes folded; soft hyphens, zero-width spaces, BOMs and no-break spaces handled; whitespace collapsed.
  - Each piece is tried three ways: with a lowercase hyphen at a line break joined; with the line joined and the hyphen kept; and as is.
  - Sources:
    - Chaffee `txt/` copies and my own tag strip of the saved Chaffee HTML;
    - Fremont `txt/`;
    - the Eagle unit's `e-filing-non-attorneys.txt`;
    - every `rules/lexis/*.txt`, cut at its "Annotations" line;
    - C.R.S. 2026 titles 13, 18, 24 and 38, with page headers (page number, "Colorado Revised Statutes 2026", "Title NN - ...") removed and every ANNOTATION block cut to the next section heading.
  - **All 138 pieces are found**, each in the source its citation names:
    - 13-x only in title 13, 18-12 only in title 18, 24-11 only in title 24;
    - each C.R.C.P. piece in its own rule file (the 306(a)(2) Christmas tail also in Rule 6);
    - each directive in its own PDF text, 16-04 only in the Fremont copy;
    - the flyers in the Fremont copies; each page piece in its page.
  - **Planted negatives: 29 near misses, all caught; plus 1 annotation-only control and 1 positive control.** The near misses are weighted to round 2's additions:
    - 13-40-110(3.5): "written notice" without "actual"; "may disclose"; "on the complaint and with the return".
    - 13-40-112(1): "personal service or substituted service".
    - 18-12-114.5: "hard-sided or soft-sided" for a handgun; "placed in plain view"; "a closed glove compartment"; "a class 2 petty offense"; the locking device "may" be installed.
    - 105.3(5): "storing" without "securely". 105.3(3): a class 2 misdemeanor.
    - 18-05: "instrument of potential harm" without "or agent"; the clause without "or any simulation".
    - 24-11-101: "appointed" without "or recommended"; the governor only; "Columbus day" for the first Monday.
    - 24-11-110: "next succeeding business day".
    - Rule 306(a): Cabrini Day for the second Monday; "forward" for both directions.
    - Rule 312(a): 21 days; 35 days. Rule 355(a): 7 days.
    - 13-40-112(3): five days. 303.1(b): "after the complaint has been filed".
    - The pages and memo: "Monday through Friday" in the hours sentence; a November 26 closure; clerk's office visitors "shall be searched"; the CLS memo's "every Friday".
    - The flyer: "Zoom" capitalized (the flyer prints "zoom").
  - **Controls.** Title 24's annotation-only "Jury verdict may be received on a legal" is present once in the raw file and absent once annotations are cut. The 13-40-113.5(1)(a) piece is found.
  - With my edits below applied to a scratch copy: 141 pieces, 0 missing. The 3 new pieces are found only in the Fremont copy of the Ask an Attorney flyer (2) and title 13 (1).
- **Pointers.** Every `co-`/`crt-` id named in `rule`, `quote`, `citation` or `notes` exists in `court-rules-CO.csv` or the staging file (machine-checked; none missing). No staging id is already merged. `lease_row` is blank on all seven, all are layer `court`, and only the two Chaffee courts are used.
- **Read whole:**
  - C.R.S. 13-40-110(1) and (3.5), 13-40-112, 18-12-105.3, 18-12-114.5, 24-11-101;
  - C.R.C.P. 306(a), 312(a);
  - the Ask an Attorney flyer;
  - the Chaffee Judges and Staff page (divisions and Chief Judge Hunter's number);
  - the VERIFIED `co-rule-306-a-time-computation` and `crt-co-fremont-money-returns`.

---

## FINDINGS

### crt-co-chaffee-clerk-filing: OK

Every fact matches its quoted page or directive:
- the address and box, the phone and Laughlin x30424;
- both faxes and the general-questions line;
- the March 1, 2026 hours sentence, the lunch closure and the two closures;
- the D11 payment block and the Collections Investigator lines;
- the e-filing lines, 13-40-113.5(1)(b) and (e), 20-03 superseded by 22-02, and 07-03.

The course:
- uses the clerk's narrower hours, on weekdays the court is open;
- doesn't send the landlord to the clerk with questions;
- leaves the fee-waiver mesh "for the courts", as the VERIFIED Fremont and Summit rows do.

### crt-co-chaffee-returns: MINOR (the money-case appearance date can land on a Monday holiday or leave no time to serve)

Round 2's five fixes are right (see the opening section). Everything else matches its source and is stated at its width:
- 13-6-501(5);
- 13-40-111(1), 112(1)-(3), 113(4)(a);
- C.R.C.P. 303.1(b), 304(b)(2), (c), 306(a), 312(a), 355(a)-(b);
- 24-11-101(1)-(2), 24-11-110.

One gap is left, in the money-case course. The eviction half picks a Monday "that isn't a legal holiday or a listed closure day". The money half says only "a Monday 10:00 a.m. appearance date 14 to 63 days out".
- A Monday holiday (for example January 18 or May 31, 2027) would stand continued to Tuesday under 24-11-101(2) and 24-11-110, off the Monday docket.
- A date exactly 14 days out leaves no time to serve. When the fourteenth day before is a holiday, the deadline falls before the summons issues (for example, issued October 11, 2027 with an appearance on October 25: the deadline is October 8).

The fix applies the eviction half's holiday test and asks for time to serve. It adds no new rule text: 24-11-101 and 24-11-110 are already quoted and cited.

Replace:
> in a money case, put a Monday 10:00 a.m. appearance date 14 to 63 days out on the summons and serve
with:
> in a money case, put on the summons a Monday 10:00 a.m. appearance date 14 to 63 days out that isn't a legal holiday or a listed closure day, far enough out to leave time to serve, and serve

The old text occurs once in `rule` and once in the row (machine-checked).

### crt-co-chaffee-remote: OK

These match their sources:
- the virtual page's prior-approval sentence, livestream warning, codes and phone line;
- the county page's "directed by the court", technical-difficulties, livestream and recording lines;
- 20-03's paragraphs, and 22-02's supersession.

These are stated at their width, and the statute controls in a residential county court eviction:
- 13-40-113.5(1)(a), with the 48-hour discretion;
- 113.5(2);
- 113(4)(c), only after an answer;
- Rule 343(i).

The course is safe under every reading. The clerk's number is used only to reconnect.

### crt-co-chaffee-self-help: MINOR (the Ask an Attorney flyer's "volunteer attorneys by phone or Zoom" and "11th Judicial District Access to Justice Committee" aren't quoted)

The rule says the flyer comes "from the 11th Judicial District Access to Justice Committee" and offers "free 15-minute sessions with volunteer attorneys by phone or Zoom". Both are in the flyer (`fremont/txt/sh-media-16240.txt`), but the quote carries only "Landlord/Tenant Issues", "Free 15 minutes" and the sign-up emails. Everything else matches:
- Lori Hale's entries;
- "within legal limitations" and the "Park County Family Court Facilitator" line;
- the Self-Help link list;
- the CLS memo (December 15, 2025; January-April 2026; Salida every Friday but the first, 9-11; "*Dates are subject to change*"; (719)539-4251);
- the Legal Resource Day flyer.

The ended CLS schedule is stated as ended, and the course asks the coordinator only for forms and procedure.

Replace:
> Free 15 minutes [...] danica.turner@judicial.state.co.us or lori.hale@judicial.state.co.us [...]
with:
> Free 15 minutes [...] Volunteer Attorneys are available to assist you via phone or zoom with questions you may have [...] danica.turner@judicial.state.co.us or lori.hale@judicial.state.co.us [...] 11TH JUDICIAL DISTRICT ACCESS TO JUSTICE COMMITTEE [...]

The old text occurs once in `quote` and once in the row (machine-checked). Both new pieces are verbatim from the flyer (the committee name spans the flyer's layout lines and matches with whitespace collapsed). They are in the flyer's order, after "Free 15 minutes" and before the CLS memo.

### crt-co-chaffee-mediation-not-published: MINOR (13-40-110(1)(a)(II)(B), "doesn't receive them", isn't quoted)

The rule's second affidavit ground covers a tenant who didn't disclose or declined to disclose "or doesn't receive them". The quote's (II)(A) piece stops at "supplemental security income," and (II)(B) isn't quoted. Everything else matches 13-40-110(1)(a)-(d), read whole, and is stated at its width:
- the benefits ground;
- the two "complainant is" exemptions;
- the affirmative defense with dismissal without prejudice.

"Mandatory mediation doesn't wait for the tenant to ask for it" follows from (1)(a)(I) and (1)(c) ("after the landlord requests the mediation"). It is carried by the pointed-to VERIFIED statewide rows. The listing analysis (75 entries; 20-03 and 10-02 added) stands, and the course is safe.

Replace:
> in response to a written inquiry from the complainant that the residential tenant receives supplemental security income, [...]
with:
> in response to a written inquiry from the complainant that the residential tenant receives supplemental security income, [...] Does not receive supplemental security income, social security disability insurance under Title II of the federal [...]

The old text occurs once in `quote` and once in the row (machine-checked). The new piece is verbatim from title 13 with annotations cut, and is found nowhere else.

### crt-co-chaffee-courthouse-security: OK

These match their sources:
- 02-02 items 1, 4 and 6 and its effective-date sentence;
- 18-05's orders, officer exception, sign and violation sentence;
- 18-12-105.3(1)(c), (2)(a), (d), (e), (3), (5);
- round 2's 18-12-114.5(1)(a)-(d) and (2).

The 02-02 / 18-05 conflict is quoted on both sides. 18-05 governs as the cautious reading, and full displacement is "for the courts".

The statute above both is applied: the sign's "return them to your motor vehicle" fits only (2)(e) or (5). The course is safe under every reading:
- nothing that could cause harm, and no replica, comes into the courthouse;
- a firearm left in the vehicle is locked up as 114.5 requires;
- the landlord expects screening, even at the clerk's window.

### crt-co-chaffee-sc-not-published: OK

These match their sources: the search, the returns line, the judges, and the virtual prior-approval line.

These are stated at their width:
- 13-6-410, which controls over 18-03 for small claims appeals;
- 13-6-411.5(1)-(2), with lesson 6's cautious course (file where a defendant lives, works, studies or has a business office; no nonresident or plaintiff's-county option);
- C.R.C.P. 504(a)-(c);
- 507;
- 511(b), with "at least seven days", as the VERIFIED statewide row words it;
- 515(a), with venue and evidence.

The course doesn't send the landlord to the clerk.

---

## Contact edits

The seven Chaffee rows (lines 222-228 of `court-contacts-CO.csv`) match the saved pages field by field. I re-checked:
- the addresses and box, the phones and extension 30434, the emails;
- the round 2 hours wording ("'daily except for State Holidays' ... read as weekdays the court is open");
- the two faxes and the closures;
- the Courtroom 1 and CPDV codes, 720-650-7664;
- Vise (Division 2, 2661 995 9163), Hunter (719-836-2940, 2661 223 9575) and Morando (2662 551 7926);
- the 07-03 and 08-03 filing lines.

One edit, recommended to match round 2's widening of the security row.

Line 224 (Chaffee County Court, courthouse), `notes`:

Replace:
> 11th JD Directive 18-05: no firearms, knives or other weapons in the courthouse, and everyone entering may be screened (crt-co-chaffee-courthouse-security).
with:
> 11th JD Directive 18-05: no firearm, knife or other instrument or agent of potential harm, or any simulation of one, in the courthouse, and everyone entering may be screened and searched (crt-co-chaffee-courthouse-security).

The old text occurs once in the whole contacts file (machine-checked).

---

## Spot-check

Five high-stakes rules, read against the official text:
1. **C.R.S. 24-11-101(1)-(2) and C.R.C.P. 306(a)(1)-(2), with the 2026-2027 calendar.**
   - The statute's eleven holidays and the governor's or President's days ("appointed or recommended").
   - The Sunday-to-Monday rule, and continuance to the next day.
   - Service allowed on a holiday.
   - Rule 306's list: Columbus Day, the second Monday in October; no Juneteenth or Cabrini Day; any other weekday the court is closed.
   - Counting backward before an event.

   The returns row matches. The recomputed trap zone and examples are right.
2. **C.R.S. 13-40-112(1)-(4) and 13-40-110(3.5).**
   - Only personal service after victim-survivor notice.
   - Posting only after diligent effort.
   - Mailing by the next business day after filing.
   - Service 7 days before the return.
   - Disclosure on the complaint or with the return, with consent.

   The returns row matches.
3. **C.R.C.P. 312(a) and 355(a).**
   - 63 days at most; served at least 14 days before.
   - The 304(e) exception.
   - Default only on a return proving service at least 14 days before.

   The row matches, with the money-case fix.
4. **C.R.S. 18-12-105.3 and 18-12-114.5, with Directive 18-05.**
   - A courthouse and its adjacent parking areas; the (2) exceptions; class 1 misdemeanor.
   - Storage "as required by state law".
   - 114.5's locked-container rules, glove box, soft-sided locking device and civil infraction.
   - 18-05's "instrument or agent of potential harm or any simulation".

   The security row matches.
5. **C.R.S. 13-40-110(1)(a)-(d).**
   - The three affidavit grounds and the two exemptions.
   - Mediation scheduled after the landlord's request.
   - The affirmative defense and dismissal without prejudice.

   The mediation row matches, with the quote fix.
