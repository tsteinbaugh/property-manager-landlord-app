# Independent check, round 2: Chaffee County Court and its Small Claims Division

Staging file: `legal-tracker/research/staging/court-chaffee.csv` (7 rows, all NEEDS_REVIEW): 6 Chaffee County Court rows and 1 Small Claims Division row. There are no sheriff or district rows. I checked it on 2026-12-05 from disk only. I fetched nothing, ran no backend tests, didn't use git and edited nothing but this report. I didn't draft the rows or do round 1. I read every row in full, including `quote`, `citation` and `notes`, with round 1's 17 edits already applied.

**Counts: 7 checked. OK 5, MINOR 2, SERIOUS 0** (13 edits in staging; 6 contact edits, recommended, not required).

**Round 1's edits hold.** None of its 15 edits to `crt-co-chaffee-returns` adds an error, with one exception: the governor's-days clause says "appoints" where 24-11-101(1) says "appointed or recommended", which is narrower than the text (fixed below). Specifically:
- The Rule 306(a)(2) Columbus Day count is right. Rule 306(a)(2) still lists "the second Monday in October, observed as Columbus Day". 24-11-101(1) lists Cabrini Day, the first Monday. The course's "legal holiday under 24-11-101 or Rule 306(a)(2) ... or a day the court is closed" uses both lists, which is the cautious course.
- The fixed-date Monday holidays (January 1, June 19, July 4, November 11, December 25) and the Sunday-to-Monday rule are right.
- The C.R.C.P. 303.1(b) issuance point is right. The rule's text says "at any time after the case has been docketed", and docketing follows filing and the docket fee.
- The 13-40-112(1) victim-survivor point is right, except that the course's "served only personally" leaves abode service open (MINOR, below).
- I recomputed the worked example: the summons issues Tuesday, October 6, 2026; the latest Monday is October 19; the seventh day before is October 12 (the second Monday); service is due by Friday, October 9. Correct.

The two MINOR findings:
- **crt-co-chaffee-returns.**
  - (a) Recomputing against the 2026-2027 calendar shows a timing trap the course doesn't warn about. In the two weeks before a Monday holiday, following "the latest Monday that isn't a legal holiday" leaves 0 to 2 days to serve. A summons issued Monday, January 4, 2027 has a working Monday only on January 11, so service is due that day. One issued Friday, January 15, 2027 has only January 25 in its window, and with Martin Luther King day on January 18, service is due by January 15. The same happens before every Monday holiday in 2027, including October 11, 2027 under Rule 306.
  - (b) The money-case course doesn't apply the backward count to Rule 312(a)'s 14 days.
  - (c) "Served only personally" could be read to allow abode service, which the VERIFIED rows leave to the courts, with service in hand as the course.
  - (d) The victim-survivor disclosure under 13-40-110(3.5) is missing.
  - (e) Round 1's "appoints" (above).
- **crt-co-chaffee-courthouse-security.**
  - (a) The course says to leave a firearm "secured in your vehicle", and the rule says 105.3(5) protects "securely storing a firearm in a vehicle". Both drop "as required by state law". C.R.S. 18-12-114.5 sets that requirement (a locked container in a locked vehicle; a civil infraction otherwise), so the course is wider than the text.
  - (b) The course names only "firearm, knife or other weapon". Directive 18-05 bars "any ... instrument or agent of potential harm or any simulation of such instrument", so the course is narrower than the directive.

What I did:
- **Quotes.** I wrote and ran my own script (`python3 -I`, paths as arguments, in `/tmp/claude-1000/s/955936699601/scratchpad/chk-chaffee-r2/`), not the drafter's builder or round 1's.
  - Normalization: each quote is split on `[...]`; NFKC folding; curly quotes and dashes folded; soft hyphens, zero-width spaces, BOMs and no-break spaces handled; whitespace collapsed.
  - Each piece is tried three ways: with a lowercase hyphen at a line break joined; with the line joined and the hyphen kept ("7:30-4:30" in 20-03 needs this); and as is.
  - Sources:
    - Chaffee `txt/` copies, my own tag strip of the saved Chaffee HTML, and my own `pdftotext` runs of the Chaffee PDFs.
    - Fremont `txt/`: 16-04, the media 16240 and 20385 flyers, the shared listing pages.
    - The Eagle unit's `e-filing-non-attorneys.txt`.
    - Every `rules/lexis/*.txt`, cut at its "Annotations" line.
    - C.R.S. 2026 titles 2, 13, 18, 24 and 38, with page headers removed and every ANNOTATION block cut to the next section heading. My first cut missed headings with a single space after the number. I caught that when 10 statute pieces failed, and fixed it before any result below.
  - **All 130 pieces are found.** Each is in the source its citation names:
    - 13-x only in title 13, 18-12 only in title 18, 24-11 only in title 24;
    - each C.R.C.P. piece in its own rule file (the 306(a)(2) Christmas tail also in Rule 6, as round 1 found);
    - each directive in its own PDF, 16-04 only in the Fremont copy;
    - each page piece in its page.
  - **Planted negatives: 28 tests, all caught; 2 positive controls found.**
    - 26 near misses, weighted to round 1's additions:
      - Rule 306(a)(2): Indigenous Peoples' Day for the second Monday; Columbus Day for the first; Juneteenth added to Rule 306's list; "backward" and "forward" swapped in 306(a)(1).
      - 303.1(b): "after the complaint has been filed"; 14 days for an attorney's summons.
      - 13-40-112: "personal or substituted service"; "written notice" without "actual", with two kinds of abuse dropped; five days in 112(3); the third business day for mailing.
      - 24-11-101: "Columbus day" for the first Monday; the governor only, without "or recommended" or the President; the fourth Friday for Thanksgiving; "next succeeding business day" in (2).
      - 13-40-111(1): five days.
      - 18-05: "All law enforcement officers are excepted"; prior authorization "not required"; "parties" for "litigants".
      - 8:00 a.m. opening; a Tuesday return; Courtroom 1 code 2660 472 2680.
      - 13-40-113.5: "may allow" in (1)(a); seventy-two hours.
      - 18-12-105.3(3): a class 2 misdemeanor.
      - The CLS memo: every Friday.
      - Rule 504(a): fourteen days.
    - 2 annotation-only pieces: title 24's "Jury verdict may be received on a legal" and title 13's "An actual appearance always cures a". Each is present once in the raw title file and absent once annotations are cut.
  - With the edits below applied to a scratch copy: 138 pieces, 0 missing. The 8 new pieces are found only in title 13 (13-40-110(3.5)) and title 18 (18-12-114.5).
- **Pointers.** Every id named in `rule`, `quote` or `notes` exists in `court-rules-CO.csv` or the staging file, including the two my notes edit adds (`crt-co-moffat-sheriff-eviction-service`, `crt-co-summit-sheriff-eviction-service`). No staging id is already merged; `lease_row` is blank on all seven; all are layer `court`, on the two Chaffee courts.
- **Dates.** I wrote a calendar script that builds the 24-11-101(1)-(2) holidays and Rule 306(a)(2)'s second Monday in October for 2026-2028, plus the posted closures (November 27, 2026 is a Friday; December 24, 2026 is a Thursday). For every issue day from December 1, 2026 to early January 2028, it applies the course: the latest Monday 7 to 14 days out that isn't a 24-11-101 holiday or a closure, and the service deadline counted backward under Rule 306(a).
  - The 2027 Monday holidays are January 18, February 15, May 31, July 5 (July 4 is a Sunday), September 6 and October 4, plus October 11 under Rule 306 only. December 2026 has none: December 25, 2026 and January 1, 2027 are Fridays.
  - "The window always holds a Monday, two when the summons issues on a Monday" is right (eight consecutive days).
  - For each holiday, issue days from Tuesday two weeks before to the Sunday before have only the holiday as their Monday, and the row already says to file on another day for these.
  - Issue days from the Monday two weeks before to the Friday before leave 0 to 4 days to serve: Monday two weeks before, 0; the Monday before, 4; Tuesday, 3; Wednesday, 2; Thursday, 1; Friday, 0. This is finding (a) on the returns row.
- **Read whole:**
  - C.R.S. 13-40-110 (with (3.5)), 111, 112, 113(1)-(4)(a), 113.5; 13-6-410, 411.5, 412, 501(4)-(6); 18-12-105.3, 114 and 114.5; 24-11-101 and 24-11-110.
  - C.R.C.P. 303.1, 304(b)-(c), 306, 312(a), 355; 504, 511.
  - Directives 02-02 and 18-05.
  - The Collections D11 page's Chaffee block; the Ask an Attorney flyer.
  - The VERIFIED `crt-co-kc-closures`, `crt-co-den-closures-vs-legal-holidays`, `co-rule-306-a-time-computation`, `co-rule-303-1-fed-summons-issue`, `crt-co-summons-timing`, `crt-co-summons-service`, `crt-co-moffat-returns`, `crt-co-fremont-fed-returns`, and the Fremont, Lake and Summit clerk-filing courses.

---

## FINDINGS

### crt-co-chaffee-clerk-filing: OK

The address, the box, the phone, Laughlin x30424, both faxes, the general-questions line, the March 1, 2026 hours sentence, the lunch closure, the two closures, the D11 payment block and the Collections Investigator lines all match their pages.

13-40-113.5(1)(b) and (e) are stated at their width, and the fee-waiver mesh is "for the courts", as in the VERIFIED Fremont, Lake and Summit rows.

20-03 superseded by 22-02 is sound: 22-02's supersession sentence is verbatim, and its amendment touches only masks. 07-03 is confined to DR and Rule 120 cases.

The course matches the VERIFIED Lake and Summit courses:
- the fee or a fee waiver request goes with a mailed complaint;
- payment is at the window, by phone or by mail;
- the window hours are the clerk's narrower ones;
- "on a weekday the court is open" is the safe reading of the page's "daily".

It doesn't send the landlord to the clerk with questions.

### crt-co-chaffee-returns: MINOR (a timing trap before Monday holidays; the backward count for a money case's 14 days; service in hand on a victim-survivor; the 13-40-110(3.5) disclosure; "appoints or recommends")

These match their sources and are stated at their width:
- the county page's two return lines, both searches, the Judges and Staff and virtual-page entries, and 16-04;
- 13-6-501(5) (civil matters aren't within its traffic exceptions);
- 13-40-111(1), 112(1)-(3), 113(4)(a);
- C.R.C.P. 303.1(b), 304(b)(2), (c), 306(a), 312(a), 355(a)-(b);
- 24-11-101(1)-(2), 24-11-110.

Round 1's fixes are checked one by one in the opening section. The continuance course (file on another day rather than rely on 24-11-101(2) or 24-11-110) stays sound.

1. **(MINOR) The timing trap.**
   - The course sets "the latest Monday ... that falls 7 to 14 days after the summons issues and isn't a legal holiday", and service "at least 7 days before", by the Friday before when the seventh day before is a holiday.
   - Recomputed for every issue day, that leaves 0 to 2 days to serve when the summons issues from the Monday two weeks before a Monday holiday through the Friday before it (Monday two weeks before: 0 days; Wednesday, Thursday and Friday before: 2, 1 and 0).
   - Examples: issued Monday, January 4, 2027, the only working Monday is January 11, so service is due January 4. Issued Friday, January 15, 2027, the only Monday is January 25, so service is due by January 15, because Martin Luther King day is January 18. Issued Friday, October 8, 2027, the return is October 18, and service is due October 8, because October 11 is a holiday under Rule 306.
   - The course's alias-summons step keeps this lawful, but it walks a landlord into near-certain late service. The fix tells them to file after the holiday in those weeks.
2. **(MINOR) The money case's 14 days.**
   - Rule 312(a)'s "served at least 14 days before the appearance date" is a period under the rules, so Rule 306(a)(1)'s backward count applies.
   - For a Monday appearance, the fourteenth day before is a Monday. When it is a Monday holiday (or the second Monday in October), service is due by the Friday before.
   - The course gives the "Friday before" step only for the eviction's 7 days. A landlord serving on the holiday would have no default under 355(a).
3. **(MINOR) Service in hand on a victim-survivor.**
   - 13-40-112(1) says "shall only perfect service through personal service to the defendant". C.R.C.P. 304(d)(1) makes abode service a form of personal service.
   - The VERIFIED Lake, Moffat, Routt, Summit, Teller, Eagle and Montezuma sheriff rows leave whether abode service qualifies "for the courts", and give service in hand as the course.
   - This row's "served only personally" leaves abode service open, which isn't safe under every reading.
4. **(MINOR) The 13-40-110(3.5) disclosure.**
   - The course reaches the victim-survivor case but leaves out the statute's "shall disclose", on the complaint or with the return of service, when the tenant consents.
   - The VERIFIED Morgan, Montezuma, Eagle, Teller, Lake, Moffat, Routt and Summit service rows carry it ("with the victim-survivor disclosure if it applies").
5. **(MINOR) "Appoints"** (round 1's addition). 24-11-101(1) reads "any day appointed or recommended by the governor ... or the president". The quote already has the words.

Replace:
> and any day the governor or the President appoints as a day of fasting, prayer or thanksgiving
with:
> and any day the governor or the President appoints or recommends as a day of fasting, prayer or thanksgiving

Replace:
> file on another day so that a working Monday falls in the window);
with:
> file on another day so that a working Monday falls in the window; and file on a day that leaves time to serve: from the Monday two weeks before a Monday holiday (or the second Monday in October) through the Friday before it, the last day to serve can be the day the summons issues or a day or two later, as for a summons issued Monday, January 4, 2027, whose only working Monday is January 11, so service is due that same January 4, or one issued Friday, January 15, 2027, whose only Monday is January 25, so with the holiday on January 18 service is due by January 15; in those weeks, file after the holiday instead);

Replace:
> if a tenant has given you written or actual notice of being a victim-survivor, have that tenant served only personally, never by posting;
with:
> if a tenant has given you written or actual notice of being a victim-survivor, have the papers handed to that tenant in person (not left at the home with a family member, and never posted), and if that tenant consents to your sharing it with the court, disclose it on the complaint or with the return of service (13-40-110(3.5));

Replace:
> in a money case, put a Monday 10:00 a.m. appearance date 14 to 63 days out on the summons and serve at least 14 days before it;
with:
> in a money case, put a Monday 10:00 a.m. appearance date 14 to 63 days out on the summons and serve at least 14 days before it, counted backward the same way (by the Friday before when the fourteenth day before is a legal holiday under 24-11-101 or Rule 306(a)(2), the second Monday in October included, or a day the court is closed);

Replace:
> [...] Except as provided in subsection (1) of this section, if personal service
with:
> [...] If the tenant provides written or actual notice to the landlord that the tenant is a victim-survivor of unlawful sexual behavior, stalking, domestic violence, or domestic abuse, and the tenant consents to the landlord sharing the information with the court, the landlord shall disclose the information on the complaint or with the return of service filed with the court. [...] Except as provided in subsection (1) of this section, if personal service

Replace:
> C.R.S. 13-6-501(5), 13-40-111(1)
with:
> C.R.S. 13-6-501(5), 13-40-110(3.5), 13-40-111(1)

Replace:
> C.R.S. 13-6-501, 13-40-111, 112 and 113,
with:
> C.R.S. 13-6-501, 13-40-110, 111, 112 and 113,

Replace:
> 13-40-115(1)'s alias and pluries summonses after posting are in crt-co-summons-service.
with:
> 13-40-115(1)'s alias and pluries summonses after posting are in crt-co-summons-service. Whether abode service (C.R.C.P. 304(d)(1)) is 'personal service to the defendant' for a tenant who has given victim-survivor notice is for the courts; the course asks for service in hand, as in crt-co-moffat-sheriff-eviction-service and crt-co-summit-sheriff-eviction-service. The service-time examples use the latest working Monday in the 7-to-14-day window and count backward under Rule 306(a), with 24-11-101's holidays and the second Monday in October.

Each old text occurs once in its field and once in the row (machine-checked). The added quote is 13-40-110(3.5), verbatim from the 2026 title 13 with annotations cut. The two example dates check out:
- January 4, 2027 is a Monday. Its window is January 11-18, and January 18 is Martin Luther King day.
- January 15, 2027 is a Friday. Its window is January 22-29, and the seventh day before January 25 is January 18.

### crt-co-chaffee-remote: OK

These match:
- the virtual page's prior-approval sentence, livestream warning, codes and phone line;
- the county page's "directed by the court", technical-difficulties, livestream and recording lines;
- 20-03's paragraphs, and 22-02's supersession.

These are stated at their width, with the statute controlling over the pages in a residential county court eviction:
- 13-40-113.5(1)(a), with the 48-hour discretion;
- 113.5(2);
- 113(4)(c), only after an answer;
- Rule 343(i).

The course is safe under every reading: JDF 105 at least 48 hours ahead; in person if no connection information by the day before; the clerk's number only to reconnect.

### crt-co-chaffee-self-help: OK

These match their sources:
- Lori Hale's entries;
- the county page's "within legal limitations" and "Park County Family Court Facilitator" lines;
- the Self-Help link list;
- the Ask an Attorney flyer: "Landlord/Tenant Issues", "Free 15 minutes", "Volunteer Attorneys ... via phone or zoom", and Hale among the sign-up emails;
- the CLS memo: December 15, 2025; January-April 2026; Salida every Friday but the first, 9-11; "*Dates are subject to change*"; (719)539-4251;
- the Legal Resource Day flyer: 20-minute in-person sessions at the Chaffee courthouse, and the 1:00 PM "Evictions: Landlord Overview".

The ended schedule is stated as ended. The course asks the coordinator only for forms and procedure.

### crt-co-chaffee-mediation-not-published: OK

13-40-110(1)(a)(I)-(III) and (d) are stated at their width, read whole with (1)(b)-(c). The three affidavit grounds and the two "complainant is" exemptions are right, and so is the affirmative defense with dismissal without prejudice.

The listing analysis (75 entries; 20-03 and 10-02 added) is unchanged from round 1. The course is safe.

### crt-co-chaffee-courthouse-security: MINOR (18-12-114.5's storage rule behind 105.3(5)'s "as required by state law"; 18-05's "agent of potential harm or any simulation")

These match:
- 02-02 items 1, 4 and 6 and its effective-date sentence;
- 18-05's orders, sign, violation sentence and, from round 1, its officer exception, verbatim;
- 18-12-105.3(1)(c), (2)(a), (d), (e), (3), (5).

**The 18-05 officer exception is right as round 1 fixed it.** Officers "engaged in the actual performance of their duties are excepted". A courtroom weapon needs the presiding officer's prior authorization, "not only [for] law enforcement officers, but also [for] attorneys". Officers at a proceeding where they, close friends or family are litigants aren't in actual performance.

The row reads "This provision applies ... also to attorneys" as reaching the courtroom authorization. The text could also be read as extending the exception itself to attorneys. That doesn't touch a landlord's course, so I make no edit.

The 02-02 / 18-05 conflict is sized right: 18-05 governs as the cautious reading, and full displacement is "for the courts".

Two problems:
1. **105.3(5)'s "as required by state law".**
   - The rule says "nothing in it bars securely storing a firearm in a vehicle", and the course says "leave any firearm ... secured in your vehicle". Both drop the qualifier.
   - C.R.S. 18-12-114.5(1) (effective January 1, 2025) bars leaving a handgun in an unattended vehicle unless it is in a locked hard-sided container out of plain view (a locked glove compartment or center console counts) in a locked vehicle or locked trunk. A long gun needs a locked hard- or soft-sided container, and a soft-sided one needs a locking device on the gun. A violation is a civil infraction (114.5(2)).
   - A landlord who leaves a handgun in an unlocked glove box while in court would be within neither 105.3(5) nor 114.5.
2. **18-05's reach.**
   - The directive bars "any firearm, knife or other instrument or agent of potential harm or any simulation of such instrument", and warns of prosecution and contempt.
   - "Firearm, knife or other weapon" is narrower: pepper spray (an agent) and a replica are outside it.

Replace:
> nothing in it bars securely storing a firearm in a vehicle (C.R.S. 18-12-105.3(1)(c), (2), (3), (5)).
with:
> nothing in it bars securely storing a firearm in a vehicle 'as required by state law' (C.R.S. 18-12-105.3(1)(c), (2), (3), (5)); state law, with exceptions, bars leaving a handgun in an unattended vehicle unless it is in a locked hard-sided container out of plain view (a locked glove compartment or center console counts) in a locked vehicle or the locked trunk of one, and any other firearm unless it is in a locked hard-sided or locked soft-sided container there (in a soft-sided one, with a locking device on the firearm), and a violation is a civil infraction (C.R.S. 18-12-114.5(1)-(2)).

Replace:
> leave any firearm, knife or other weapon secured in your vehicle, or at home, before you arrive;
with:
> leave any firearm, knife, other weapon or other thing that could cause harm (pepper spray included), and any replica of one, at home or in your vehicle before you arrive, with a firearm left in the vehicle locked up as 18-12-114.5 requires;

Replace:
> Nothing in this section prohibits a person from securely storing a firearm in a vehicle, as required by state law, that is at a location described in this section.
with:
> Nothing in this section prohibits a person from securely storing a firearm in a vehicle, as required by state law, that is at a location described in this section. [...] A person shall not knowingly leave a handgun in an unattended vehicle unless the handgun is in a locked hard-sided container that is placed out of plain view, including a locked container that is permanently affixed to the vehicle's interior, and the container is in any of the following: [...] A locked vehicle; [...] The locked trunk of a locked vehicle; or [...] A person shall not knowingly leave a firearm that is not a handgun in an unattended vehicle unless the firearm is in a locked hard-sided or locked soft-sided container, including a locked container that is permanently affixed to the vehicle's interior, and the container is in any of the following: [...] A firearm that is not a handgun that is stored in a soft-sided container must have a locking device installed on the firearm while the firearm is stored in the soft-sided container. [...] For the purposes of this subsection (1), a locked glove compartment or the locked center console of a vehicle is a locked hard-sided container. [...] Unlawful storage of a firearm in a vehicle is a civil infraction.

Replace:
> C.R.S. 18-12-105.3(1)(c), (2)(a), (d), (e), (3), (5)
with:
> C.R.S. 18-12-105.3(1)(c), (2)(a), (d), (e), (3), (5), 18-12-114.5(1)-(2)

Replace:
> C.R.S. 18-12-105.3 read 2026-12-05 in the official 2026 text.
with:
> C.R.S. 18-12-105.3 and 18-12-114.5 read 2026-12-05 in the official 2026 text; 114.5(1)(a)(III) and (b)(III) (a locked recreational vehicle), (3) (exceptions, including peace officers) and (4) (a person with a disability may use a locked soft-sided container) aren't restated.

Each old text occurs once in its field and once in the row (machine-checked). The added quote is 18-12-114.5(1)(a), (b), (c), (d) and (2), verbatim from the 2026 title 18 with annotations cut.

Lead, not an edit here: the VERIFIED `crt-co-7jd-ao-2003-02-weapons`, `crt-co-22jd-ao-2018-03-weapons` and `crt-co-5jd-ao-2026-9-exhibits` also say a firearm "may be securely stored in a vehicle", without 114.5. They're candidates for the same targeted fix.

### crt-co-chaffee-sc-not-published: OK

These match: the search, the returns line, the judges, and the virtual prior-approval line.

These are stated at their width:
- 13-6-410 (the statute controlling over 18-03 for small claims appeals);
- 13-6-411.5(1)-(2), with lesson 6's cautious course; (3) is in the pointed-to row;
- C.R.C.P. 504(a)-(c): 15 days; certified mail within three days, signed by the addressee only; refusal is service;
- 507; 511(b), with "at least seven days", as the VERIFIED statewide row words it;
- 515(a), with venue and evidence.

The part 1 range (38-12-101 to -106) is right. The course has no nonresident or plaintiff's-county option, and it doesn't send the landlord to the clerk.

---

## Contact edits

The seven Chaffee rows (lines 222-228 of `court-contacts-CO.csv`) match the saved pages field by field, as round 1 found, except for the hours wording.

**Weighing "daily" against "Monday-Friday":**
- The county and location pages say "7:30 a.m.-12:00 p.m. & 12:30 p.m.-4:30 p.m. daily except for State Holidays". No Chaffee page says "Monday-Friday" for the clerk's office. The D11 page's "Monday - Friday 8 a.m. - 5 p.m." is the payment window, with different hours.
- The weekday reading is the right one in practice: 24-11-110 and Rule 306(a) treat Saturdays as days the office is closed, and the rows' courses already say "on a weekday the court is open".
- But a contact field states what the page publishes. The Summit precedent (line 216: "'Any day of the week at 4:00 p.m.' (county page; read as any weekday the court is open)") quotes the page and gives the reading.
- These edits are recommended for fidelity. They're harmless if skipped.

Line 222 (Chaffee County Court, clerk), line 224 (Chaffee County Court, courthouse), line 225 (Small Claims Division, clerk), line 226 (11th JD, clerk) and line 228 (11th JD, courthouse), `hours`:

Replace:
> Monday-Friday 7:30 a.m.-12:00 p.m. and 12:30-4:30 p.m., except state holidays (clerk's office closed for lunch 12:00-12:30 p.m.);
with:
> 7:30 a.m.-12:00 p.m. and 12:30-4:30 p.m. 'daily except for State Holidays' (county and location pages, from March 1, 2026; read as weekdays the court is open; clerk's office closed for lunch 12:00-12:30 p.m.);

Line 223 (Chaffee County Court, self_help), `hours`:

Replace:
> Not published (clerk's office hours Monday-Friday 7:30 a.m.-12:00 p.m. and 12:30-4:30 p.m.)
with:
> Not published (clerk's office hours 7:30 a.m.-12:00 p.m. and 12:30-4:30 p.m. 'daily except for State Holidays', read as weekdays)

Each old text occurs once in its row (the line 222 notes' "Monday-Friday 8 a.m.-5 p.m." is the payments page and doesn't match). Line 227's hours ("Not published") need no edit. The other fields match:
- addresses, the box, phones and extensions;
- the email noted as general-questions only;
- both faxes;
- Courtroom 1 (2660 472 2860), CPDV (2664 037 2255) and 720-650-7664;
- Vise, Hunter and Morando's codes;
- the closures;
- the 07-03 and 08-03 filing lines.

---

## Spot-check

Five high-stakes rules, read against the official text:
1. **C.R.S. 24-11-101(1)-(2) and C.R.C.P. 306(a)(1)-(2), with the 2026-2027 calendar.**
   - The statute's eleven holidays, "appointed or recommended", and the Sunday-to-Monday rule.
   - Continuance "to the next succeeding day at the same time and place", and service allowed on a holiday.
   - Rule 306's list: Columbus Day, the second Monday in October; no Juneteenth or Cabrini Day; "any other day except Saturday or Sunday when the court is closed".
   - Counting backward before an event.

   The returns row matches, with the "appoints or recommends" and money-case fixes.
2. **C.R.S. 13-40-111(1), 13-40-112(1)-(4) and C.R.C.P. 303.1(b).**
   - 7 to 14 days after issue; no default before close of business on the return day.
   - Personal service only after victim-survivor notice; posting only after diligent effort, except under (1).
   - Mailing by the next business day after filing; 7 days before the return.
   - Issue only after docketing.

   The row matches, with the in-hand fix.
3. **C.R.S. 13-40-110(1)(a)-(d) and (3.5).**
   - The mediation affidavit grounds and exemptions; the affirmative defense.
   - The landlord's disclosure of a consenting victim-survivor on the complaint or with the return.

   The mediation row matches; the returns row matches with the disclosure fix.
4. **C.R.S. 18-12-105.3 and 18-12-114.5, with Directive 18-05.**
   - A courthouse and its adjacent parking areas; the exceptions; class 1 misdemeanor.
   - Storage "as required by state law"; 114.5's locked-container rules and civil infraction.
   - 18-05's "instrument or agent of potential harm or any simulation" and its officer exception.

   The security row matches with the two fixes.
5. **C.R.S. 13-6-411.5(1)-(3) and C.R.C.P. 504(a)-(c), 515(a), with C.R.S. 13-40-113.5(1)-(2).**
   - Small claims venue and lesson 6; 15 days; certified mail within three days; refusal is service; venue before a default.
   - The remote-participation choice with the 48-hour discretion; the disconnection steps and no default.

   The small claims and remote rows match.
