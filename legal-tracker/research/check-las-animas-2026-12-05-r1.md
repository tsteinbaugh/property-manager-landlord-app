# Independent check, round 1: Las Animas County Court, its Small Claims Division and the 3rd JD

Staging file: `legal-tracker/research/staging/court-las-animas.csv` (10 rows, all NEEDS_REVIEW): 2 rows for the 3rd Judicial District, District Court, 7 for Las Animas County Court (two of them statute-only sheriff rows) and 1 for its Small Claims Division. I checked it on 2026-12-05 from disk only. I fetched nothing, ran no backend tests, didn't use git and edited nothing but this report. I didn't draft the rows. I read every row in full, including `quote`, `citation` and `notes`, and the 7 new Las Animas contacts (the last 7 lines of `court-contacts-CO.csv`).

**Counts: 10 checked. OK 2, MINOR 8, SERIOUS 0** (26 staging edits; 3 contact edits).

**The site-search evidence is void (the coordinator's finding, applied here).** Every saved search (`SOURCES.txt`: `https://www.coloradojudicial.gov/search?keys=...`) used `?keys=`, which the site ignores, so it always shows "No results found." (the real parameter is `?search_api_fulltext=`). The drafter's own observation, that "Las Animas" alone returned nothing, fits this. So "No results found." is no evidence that anything is unpublished. Five rows lean on it: three in `rule`, `quote` and `citation` (which-orders, returns, small claims), two in `notes` only (the two sheriff rows). The fixes below drop the search claim, rest "not published" only on the pages actually read, and say in `notes` that the searches used the wrong parameter. One contact row needs the same change. No row's course depended on the searches, so none of this was serious on its own. The remaining "not published" statements still hold on the pages read: I checked every saved `.links` file for a sheriff or Las Animas County link, and there are none.

What I did:
- **Quotes.** I wrote my own script (`python3 -I`, paths as arguments, in `/tmp/claude-1000/s/955936699601/scratchpad/chk-las-animas-r1/`), not the drafter's builder.
  - Normalization: NFKC; curly quotes and dashes folded; soft hyphens, zero-width spaces, BOMs and no-break spaces handled; whitespace collapsed. Each quote is split on `[...]`, and each piece is tried three ways: with a lowercase hyphen at a line break joined, with the hyphen kept and the line joined, and as is.
  - Sources: the Las Animas `txt/` copies and my own tag strip of the saved HTML; the Eagle copy of `e-filing-non-attorneys.txt`; every `rules/lexis/*.txt`, cut at its "Annotations" line; and C.R.S. 2026 titles 13, 18, 24, 30 and 38, with page headers removed and every ANNOTATION block cut to the next section heading.
  - **All 162 pieces are found**, each in the source its citation names: 13-x only in title 13, 24-11 in title 24, 30-x in title 30, 38-20 in title 38; each C.R.C.P. piece in its own rule file; the 18-06 pieces only in `cjo-18-06.transcript.txt`; and each page piece in its page.
  - **Planted negatives: 38 near misses, all caught**, plus 1 annotation-only control and 1 positive control. The near misses:
    - Order dates and wording: 18-06 dated 2019 on the listing; devices "muted" in courtrooms; devices that "may be used to capture images"; self-represented parties in the attorneys' exception; transcripts through the Court Executive; "the Sheriff of Las Animas County"; a warrantless search "whenever an officer has probable cause".
    - 22-09: ten business days.
    - Pages: "does accept fax filings"; returns Monday thru Thursday; a 9:30 a.m. return; a 5:00 p.m. close; a transposed telephone payment number; a $35 payment plan fee; a transposed Courtroom C code; virtual appearance "without" approval; a transposed coordinator number; "An Eviction case can be started in CCE."; West 6th Street for the Huerfano Judicial Center.
    - Title 13: five days in 13-40-111; "a party shall have waived" in 13-6-501(5); "is a defense" in 13-40-110; ten or fewer homes; forty-five days in 13-40-115(3); the plaintiff's property in 13-6-411.5(2); the third business day in 13-40-112(2).
    - Rules: "Indigenous Peoples Day" in Rule 306(a)(2); ten days in Rule 504(a); fourteen days in Rule 511(b).
    - Title 24: "Columbus day" for the first Monday in 24-11-101; "next succeeding business day" in 24-11-110.
    - Title 30: $40 in (a.5) (the full (a.5) clause; a bare "not more than forty dollars;" is genuine text elsewhere in 30-1-104, so I lengthened it); $15 for each added paper in 105.5; $300 in (gg).
    - Title 38: cooking utensils dropped from 38-20-102(3)(a); ten days in 38-20-116.
    - Title 18: a class 2 misdemeanor in 18-9-117(3)(a).
  - **Controls.** Title 13's annotation-only "An actual appearance always cures a" is present once in the raw file and absent once annotations are cut. The 13-40-113.5(1)(a) piece is found.
  - **With my edits applied to a scratch copy: 163 pieces, 0 missing.** The new pieces are found only in their own sources: 18-9-117 (3) in title 18, 13-40-112(2) and 13-40-110(1)(a)(II)(B) in title 13, and the warrantless-search sentence in the 18-06 transcript. Every old text below occurs once in its row (machine-checked by applying the edits in order), and every contact old text occurs once in the whole contacts file.
- **18-06 transcript.** I compared `txt/cjo-18-06.transcript.txt` with the three 300 dpi page images (`ocr/cjo-18-06/p-1.png` to `p-3.png`) line by line. It matches, including the headings I to V, the underlined clerk's-window sentence, the courts.state.co.us link, the section V warrantless-search and contempt text, and the signature block. `ocr/cjo-18-06.checked.txt` is byte-identical to the transcript.
- **Pointers.** Every `co-`, `crt-` and `edu-` id named in `rule`, `quote`, `citation` or `notes` exists in `court-rules-CO.csv`, the staging file or `lease-clauses.csv` (machine-checked; the only hits on "co-" are "co-tenant(s)", which aren't ids). No staging id is already merged. Only the three unit courts are used, and `lease_row` is blank on all ten.
- **Read whole:**
  - C.R.S. 13-6-501, 13-40-112, 18-9-117, 30-1-105.5, and 30-1-104(1.5) and (gg);
  - C.R.C.P. 306(a);
  - the 18-06 transcript and images, 22-09 sections I to III, and the order listing (two orders, each listed twice; media 6215, 6461, 6216, 6462);
  - the county, location, Judges and Staff, virtual courtroom and Collections D03 pages;
  - the VERIFIED `crt-co-14jd-cjo-19-03-devices`, `crt-co-summit-sheriff-writ`, `crt-co-summit-sheriff-service-fees`, `crt-co-moffat-sheriff-eviction-service`, `co-rule-511-b-small-claims-magistrate` and `co-rule-306-a-time-computation`.
- **Calendar.** I wrote my own script using 24-11-101(1)'s holidays (with Sunday-to-Monday), Rule 306(a)(2)'s second Monday in October, and weekends. It runs every weekday issue date from December 1, 2026 to December 31, 2027. For each date it picks the course's return (the latest non-holiday weekday 7 to 14 days out) and counts the service deadline backward under Rule 306(a).
  - Every issue date has a return day.
  - The service window is 7 days on 256 dates, 6 on 5 dates and 4 on 12 dates. It is never less than 4.
  - So the row's "doesn't force a same-day service here" holds.
  - The worked example is right: Monday, October 18, 2027 is a Monday; its seventh day before, October 11, is the second Monday in October (Rule 306(a)(2) only; October 4 is Cabrini Day); and the deadline moves back to Friday, October 8.

---

## FINDINGS

### crt-co-3jd-which-orders-govern: MINOR (rests "no local rule" partly on site searches that used an ignored URL parameter)

Everything else matches its source:
- the two counties and the two courthouses (the Walsenburg address from the D03 page);
- the judges, magistrate and Court Executive as the Judges and Staff page lists them;
- the listing: 18-06 and 22-09, each listed twice and tagged for both counties;
- 22-09's five business days, Attachment A, the Commission and the Office of Judicial Discipline, the internal-complainant exclusion and Chief Judge Gerbracht's signature;
- Rule 306(a)(1)-(2).

The searches can't support "no local rules", so the fix rests that on the county page and the listing alone.

Replace:
> The Las Animas County page links no local rules, and Judicial Branch site searches for '3rd judicial district', 'Las Animas eviction', 'Las Animas small claims', 'Las Animas' and 'Trinidad' all returned 'No results found.' The district layer
with:
> The Las Animas County page links no local rules. The district layer

Replace:
> No results found. [...] The Chief Judge or Court Executive
with:
> The Chief Judge or Court Executive

Replace:
> Collections & Payments D03 page; Judicial Branch site searches; 3rd JD Administrative Order 22-09
with:
> Collections & Payments D03 page; 3rd JD Administrative Order 22-09

Replace:
> A site search for 'Las Animas' alone returning nothing suggests the search doesn't index these pages; the row doesn't rely on the searches beyond saying what they returned.
with:
> The saved site searches (search-*.html) used the URL parameter ?keys=, which the site ignores, so their 'No results found.' is no evidence of anything; the row rests only on the pages read.

### crt-co-3jd-ao-2018-06-devices: MINOR (18-9-117 not measured; one stated sentence unquoted; quote pieces out of order)

Every statement matches the order, which I checked against the page images:
- its scope;
- CJD 95-01;
- the consultation with both boards and both sheriffs;
- the prohibited uses and the posting of stricter courtroom limits;
- section I's vibrate or silent setting and its underlined recording ban, the clerk's window included;
- section II's "turned off", transmission, recording and transcript sentences;
- section IV's attorneys-only exception;
- section V's contempt sanctions, confiscation on probable cause, and search by consent or warrant.

The course is safe and is at the order's width.

Three gaps:
1. **18-9-117 (checker question 3).** "The order cites no statute" is true. But 18-9-117 reaches any order limiting conduct in a public building, whether or not the order cites it. That is how the VERIFIED Moffat row (`crt-co-14jd-cjo-19-03-devices`) measures 19-03. The row should state it: a violation can be a petty offense as well as contempt, but only where notice is posted at the public entrances or given first. I read 18-9-117(1)-(3) whole. The (3)(b) and (3)(c) exceptions (fires; funerals) don't touch a courthouse device order, so (3)(a)'s petty offense is the one that applies. The new pieces are the Moffat row's verbatim pieces.
2. **Unquoted sentence.** "(a warrantless search only where the law allows one)" has no quote. The sentence is on page 2 of the order.
3. **Quote order.** The quote puts "Pursuant to ... Chief Judges," before "the following order applies to ...". In the order, "applies to" ends the first paragraph and "Pursuant to" begins the second. Each piece is verbatim, but they should be in the source's order.

Replace:
> The order cites no statute, and C.R.C.P. 107 and CJD 95-01 weren't read, so no fit or conflict with a higher rule is stated.
with:
> The order cites no statute. Measured against the statute: it is unlawful to remain in, or conduct oneself in, a public building in violation of an order limiting conduct there, a petty offense, but no conviction may be obtained unless notice of the limits is prominently posted at all public entrances or actually first given to the person (C.R.S. 18-9-117(1), (2), (3)(a)); the order fits, so beyond contempt a violation may also be a petty offense where that notice was posted or given. C.R.C.P. 107 and CJD 95-01 weren't read, so no fit or conflict with them is stated.

Replace:
> Huerfano Counties, [...] Pursuant to the authority granted to the undersigned Chief Judge by Chief Justice Directive 95-01, "Authority and Responsibility of Chief Judges," [...] the following order applies to Huerfano & Las Animas County Courthouses and judicial buildings. [...] Prohibited
with:
> Huerfano Counties, the following order applies to Huerfano & Las Animas County Courthouses and judicial buildings. [...] Pursuant to the authority granted to the undersigned Chief Judge by Chief Justice Directive 95-01, "Authority and Responsibility of Chief Judges," [...] Prohibited

Replace:
> a law enforcement officer may apply for a search warrant. [...] Dated September 26, 2018
with:
> a law enforcement officer may apply for a search warrant. A law enforcement officer may conduct a warrantless search of the item without the owner's consent and without a search warrant only when an exception to the warrant rule applies or when otherwise authorized by law. [...] Dated September 26, 2018 [...] It is unlawful for any person to enter or remain in any public building or on any public property or to conduct himself or herself in or on the same in violation of any order, rule, or [...] No conviction may be obtained under this section unless notice of such limitations or prohibitions is prominently posted at all public entrances to such building or property or unless such notice is actually first given the person by the officer or agency, including any agent thereof, or by any law enforcement officer having jurisdiction or authority to enforce this section. [...] any person who violates subsection (1) of this section is guilty of a petty offense.

Replace:
> Electronic Devices in Judicial Buildings (September 26, 2018; media/6216); the Las Animas County order listing
with:
> Electronic Devices in Judicial Buildings (September 26, 2018; media/6216); the Las Animas County order listing; C.R.S. 18-9-117(1), (2), (3)(a)

(In `notes`, "C.R.C.P. 107, CJD 95-01 and Chapter 38, Rule 3 weren't read." stays true. Add 18-9-117 to the statutes read at merge.)

### crt-co-las-animas-clerk-filing: MINOR (the course lets a new eviction be filed by mail, which leaves the landlord unable to time 13-40-112(2)'s next-business-day mailing)

Every fact matches its page:
- the address, phone, hours and fax;
- "does NOT accept fax filings";
- the Clerk of Court's entry;
- the collections block (window hours, payment types, 719-846-3317, mail by check or money order, 03Collections@, Room 301, the sentencing-day payment plan and its $25 fee);
- the e-filing lines;
- 13-40-113.5(1)(b) and (e).

Mailing to the street address (checker question 4) is right: the location page calls it the "In-person and Mailing Address", the D03 page says to mail to "the county mailing address shown below", and that is the courthouse.

The gap: 13-40-112(2) has the landlord mail the summons and complaint to the tenant "no later than the next business day following the day on which the plaintiff files the complaint". A landlord who mails a new eviction complaint doesn't learn the filing day in time to meet that. The 7-to-14-day return window then also runs while the papers are in the mail. A money or small claims complaint has no such step. The fix keeps mailing for those and sends a new eviction to the counter, with the statute quoted and cited.

Replace:
> between 1:00 and 4:00 p.m., or mail it to the courthouse (200 E. 1st St., Room 304, Trinidad, CO 81082) early enough to arrive before any deadline;
with:
> between 1:00 and 4:00 p.m.; file a new eviction at the counter, so you know the day it is filed, since you must mail the summons and complaint to the tenant by the next business day after filing (C.R.S. 13-40-112(2)); a money or small claims complaint may instead be mailed to the courthouse (200 E. 1st St., Room 304, Trinidad, CO 81082) early enough to arrive before any deadline;

Replace:
> [...] A pro se defendant may file an answer electronically
with:
> [...] In addition, the plaintiff shall mail, no later than the next business day following the day on which the plaintiff files the complaint, a copy of the summons, or, in the event that an alias summons is issued, a copy of the alias summons, and a copy of the complaint to the defendant at the premises by postage prepaid, first-class mail. [...] A pro se defendant may file an answer electronically

Replace:
> statewide E-Filing for Non-Attorneys page; C.R.S. 13-40-113.5(1)(b), (e)
with:
> statewide E-Filing for Non-Attorneys page; C.R.S. 13-40-112(2), 13-40-113.5(1)(b), (e)

(The contacts file's Las Animas County Court clerk `how_to_file` says "at the clerk's counter or by mail" for new cases. It is short and points to this row, so I propose no contact edit. Claude Code may want to align it at merge.)

### crt-co-las-animas-returns: MINOR (site searches; ambiguous server wording)

**Checker question 1.**
- The October 2027 example is counted right (see the calendar check above). The claim that every-weekday returns never force same-day service holds for every issue date through 2027 (the minimum window is 4 days).
- Reading "County Court Civil" as covering evictions is safe. The course puts the date and time on the summons only where it is the landlord's to fill in, and otherwise uses the summons as issued and the court's papers.

**Judge and magistrate points.**
- 13-6-501(5), read whole, applies "Except in class A and class B traffic infraction matters and civil infraction matters". Neither exception touches a landlord case, so the row states it at its width, and leaving who hears the case to the court's papers is right.
- The listings of Judge Mann (Courtroom D) and Magistrate Williams (Courtroom D) match the virtual page.

**Also checked, and stated at their width:**
- 13-40-110(3.5), 111(1), 112(1)-(3), 113(4)(a), 115(1);
- 24-11-101(1)-(2), 24-11-110;
- C.R.C.P. 303.1(b), 304(b)(2), (c), 306(a), 312(a), 355(a)-(b).

Two fixes:
- **The searches.** Drop the search claim (see the opening section).
- **Server wording.** "by another adult who isn't a party or a process server" can be read as "an adult who is neither a party nor a process server", which excludes process servers. The intended meaning is the one the VERIFIED rows use.

Replace:
> It doesn't list eviction returns separately, and Judicial Branch site searches for 'Las Animas eviction' and 'Las Animas small claims' returned 'No results found.'; 'County Court Civil'
with:
> It doesn't list eviction returns separately; 'County Court Civil'

Replace:
> served on each tenant by another adult who isn't a party or a process server, starting
with:
> served on each tenant by a process server or another adult who isn't a party, starting

Replace:
> No results found. [...] County Court Judge Matthew Berumen
with:
> County Court Judge Matthew Berumen

Replace:
> Las Animas County page (Highlights); Judicial Branch site searches; 
with:
> Las Animas County page (Highlights); 

Replace:
> Why Judge Dawn Mann has
with:
> The saved site searches used the URL parameter ?keys=, which the site ignores, so their 'No results found.' is no evidence; the row rests only on the pages read. Why Judge Dawn Mann has

### crt-co-las-animas-remote: OK

These match the virtual page:
- the prior-approval sentence;
- the livestream warning and the "only for people participating" text;
- the recommendation to appear by video;
- the 415-655-0001 line and the Courtroom C and Magistrate Williams codes.

These are stated at their width, and the statute controls in a residential county court eviction:
- 13-40-113.5(1)(a), with the 48-hour discretion;
- 113.5(2);
- 113(4)(c), only after an answer;
- Rule 343(i).

The course gives the Courtroom C code only as an example ("the connection information the court gives you"), which is safe when the case is before Judge Mann or the magistrate. The court's number is used only to reconnect.

### crt-co-las-animas-self-help: OK

These match the Judges and Staff page and the county page's Important Links: Sam Benson's entry (both counties, 719-497-8252), Kerry Gabrielson's, and the link list. No hours or room are claimed. The course asks the coordinator only for forms and procedure. The pointers are VERIFIED statewide rows.

### crt-co-las-animas-mediation-not-published: MINOR (13-40-110(1)(a)(II)(B), "doesn't receive them", isn't quoted)

This is the same gap Chaffee round 3 found in its mediation row. The rule's second ground includes a tenant who "doesn't receive them", but only (II)(A) is quoted. Everything else matches 13-40-110(1)(a) and (d) and the listing.

Replace:
> in response to a written inquiry from the complainant that the residential tenant receives supplemental security income, [...]
with:
> in response to a written inquiry from the complainant that the residential tenant receives supplemental security income, [...] Does not receive supplemental security income, social security disability insurance under Title II of the federal [...]

### crt-co-las-animas-sheriff-service-not-published: MINOR (the fee course is wider than 30-1-105.5 for co-tenants served together; server wording; search note)

**Width (checker question 2).** A statute-only row is the right width.
- It says no practice is measured.
- What it states binds every sheriff: 30-10-515; 30-1-104(1)(a.5), (b.5), (h.5), (2); 30-1-105.5; 106(1); 108; 109; 116(1).
- Its open questions are worded as in the VERIFIED Summit and Moffat rows: (h.5)(II)'s two readings for a same-zone co-tenant, and a notice to quit as "other writ of process".
- The 105.5 sentence (the highest fee, or in a zone county the single mileage fee, for the first process and $10 for each one after) follows 105.5(1)-(2) word for word, and stating both branches is right where the county's method isn't known.

**Fee course.** The course says "expect no more than $35 for each party served (and $10 for each other paper served on the same person, or on co-tenants at the same time and place)". Read naturally, that allows $35 for every co-tenant, plus $10 each. But under 105.5(1) a second co-tenant served at the same time and place draws only $10: two co-tenants served together cost at most $45, not $70. That matches the row's own rule text. The fix states the limits as the statute and the rule text do.

**Also:** the server wording (as in the returns row), and the search note.

Replace:
> have another adult who isn't a party or a process server serve
with:
> have a process server or another adult who isn't a party serve

Replace:
> expect no more than $35 for each party served (and $10 for each other paper served on the same person, or on co-tenants at the same time and place) or $20 for a party not served, plus mileage;
with:
> expect no more than $35 for the first paper served, $10 for each other paper served on the same person or on co-tenants at the same time and place, $35 for a co-tenant served at another time or place, and $20 for a party not served, plus mileage;

Replace:
> and the Judicial Branch site searches returned nothing, so no sheriff page was fetched
with:
> so no sheriff page was fetched (the saved Judicial Branch site searches used the URL parameter ?keys=, which the site ignores, and are no evidence either way)

### crt-co-las-animas-sheriff-writ-not-published: MINOR (30-1-104(1.5) misstated as "may contract")

The writ text matches the VERIFIED `crt-co-summit-sheriff-writ` wording:
- 13-40-122(1)(a)-(c) and (a.5), with the 30-day exceptions attached only to the SSI, SSDI and Colorado Works 30 days, as the notes say;
- 115(3);
- (gg), with both readings of the $200;
- (2), 106(1), 116(1);
- 122(2), (2.5), (3), and (4) in full;
- the whole-house lien caution, the 38-20-102(3)(a) exempt list, and the 38-20-116(1)-(2) steps.

A statute-only row is the right width.

The one error: 30-1-104(1.5) says a county "shall contract with a private provider pursuant to a competitive bidding system" when serving writs would cost the county less. The row says "may contract". The VERIFIED Summit row words it right. The course doesn't depend on it, but the rule text is wrong.

Replace:
> a county may contract with a private provider for serving writs but the statute doesn't authorize private contracting for executing them
with:
> a county must contract with a private provider, by competitive bidding, for serving writs where that would cost the county less, but the statute doesn't authorize private contracting for executing them

Replace:
> and the Judicial Branch site searches returned nothing, so no sheriff page was fetched
with:
> so no sheriff page was fetched (the saved Judicial Branch site searches used the URL parameter ?keys=, which the site ignores, and are no evidence either way)

### crt-co-las-animas-sc-not-published: MINOR (site search)

"Las Animas County publishes no small claims page" rests partly on a void search and is wider than what was read. The fix states it as what the pages read show.

Everything else matches and is stated at its width:
- the 10:30 returns line;
- the judges;
- 18-06's transcript sentence;
- 13-6-410 with Rule 519;
- 13-6-411.5(1)-(2), with lesson 6's cautious course;
- 13-6-407(2)(b);
- Rules 504(a), 507, 511(b) ("at least seven days", as the VERIFIED statewide row words it) and 515(a);
- (b.5).

The magistrate point is right: a small claims objection under 13-6-405(4) and Rule 511(b), which is distinct from 13-6-501(5)'s county court waiver.

Replace:
> Las Animas County publishes no small claims page, handout, schedule or division notice, and a Judicial Branch site search for 'Las Animas small claims' returned 'No results found.'
with:
> None of the Las Animas County pages read (the county, location, Judges and Staff, virtual courtroom, collections, probation and Cases of Interest pages) has a small claims page, handout, schedule or division notice.

Replace:
> No results found. [...] Highlights
with:
> Highlights

Replace:
> Judicial Branch site search; Las Animas County page;
with:
> Las Animas County page;

Replace:
> Unlike the 14th JD
with:
> The saved site search for 'Las Animas small claims' used the URL parameter ?keys=, which the site ignores, so its 'No results found.' is no evidence; the row rests only on the pages read. Unlike the 14th JD

---

## Contact edits

The 7 new rows (the last 7 lines of `court-contacts-CO.csv`) match the saved pages field by field:
- the address, phones and hours;
- the clerk, coordinator and Court Executive emails;
- Chief Judge McKisson's 719-793-7100;
- the virtual codes (Courtroom C 2664 599 8642##, Fowler 2592 581 2252##, McKisson 925 869 451##, Williams 2664 472 2762##, Mann 928 365 885##);
- the Walsenburg address;
- the fax and no-fax-filing lines;
- the collections details.

None sends the landlord to the clerk with questions. The only problem is the void search, in the Small Claims Division clerk row.

Line 241 (Las Animas County Court, Small Claims Division, clerk), `how_to_file`:

Replace:
> (no fax filings); no small claims page, handout or schedule is published.
with:
> (no fax filings); the pages read publish no small claims page, handout or schedule.

Line 241, `source_file`:

Replace:
> courts/las-animas/judges-staff.html ; courts/las-animas/search-las-animas-small-claims.html
with:
> courts/las-animas/judges-staff.html

Line 241, `notes`:

Replace:
> not published as a filing address. A Judicial Branch site search for 'Las Animas small claims' returned no results. The trial date
with:
> not published as a filing address. The trial date

Each old text occurs once in the whole contacts file (machine-checked).

---

## Spot-check

Five high-stakes rules, read against the official text:
1. **C.R.S. 24-11-101(1)-(2) and C.R.C.P. 306(a)(1)-(2), with the calendar through 2027.** Checked: the statute's holidays and the Sunday-to-Monday rule; service allowed on holidays; Rule 306's Columbus Day and "any other day ... when the court is closed"; and counting backward before an event. The returns row and its October 2027 example match.
2. **C.R.S. 13-40-112(1)-(4).** Checked: personal service only after victim-survivor notice; posting only after diligent effort; mailing by the next business day after filing; service at least 7 days before the return. The returns and sheriff-service rows match. The clerk-filing course needs the fix above to fit (2).
3. **C.R.S. 30-1-104(1)(a.5), (b.5), (1.5), (gg) and 30-1-105.5(1)-(2).** Checked: $35, $20, (1.5)'s "shall contract" (see the writ fix), and (gg)'s $200, two hours and once-per-location transportation. Under 105.5, the highest fee or the zone fee is charged for the first process and $10 for each one after. The writ row and the service row match, with the fixes above.
4. **C.R.S. 13-6-501(5) and C.R.C.P. 511(b).** Checked: a county court magistrate needs every party's on-the-record waiver, outside traffic and civil infractions; a small claims objection is filed seven days before the first trial date. The returns and small claims rows match.
5. **C.R.S. 18-9-117(1)-(3) against 18-06.** Checked: the order is one limiting conduct in a public building; a petty offense under (3)(a), since (3)(b) and (c) are about fires and funerals; and no conviction without notice posted at the public entrances or given first. The devices row needs the fix above to state it.
