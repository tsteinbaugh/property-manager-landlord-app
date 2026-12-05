# Independent check, round 1: Routt County Court, its Small Claims Division, and the Routt County Sheriff

Staging file: `legal-tracker/research/staging/court-routt.csv` (14 rows, all NEEDS_REVIEW): 6 county court rows, 6 Routt County Sheriff rows (filed under Routt County Court) and 2 Small Claims Division rows. I checked it on 2026-12-05 from disk only. I fetched nothing, ran no backend tests, didn't use git and edited nothing but this report. I didn't draft the rows. I read every row in full, including `quote`, `citation` and `notes`.

**Counts: 14 checked. OK 7, MINOR 7, SERIOUS 0** (18 edits in staging; 1 contact edit).

No SERIOUS findings. The seven MINOR findings:
- **crt-co-routt-eviction-returns:** the notes still say the sheriff's pages weren't reached; the sheriff rows now exist, and the course's "by the sheriff" can point to them.
- **crt-co-routt-sheriff-service-fees:** the pages don't say how or to whom fees are paid, and the course offers mail. The course should have the landlord ask that on the call it already makes for the zone.
- **crt-co-routt-sheriff-eviction-service:** the course says "set the return as late as the statute allows", but in Routt County Court the landlord gets an available date from the court before filing (crt-co-routt-eviction-returns). The two courses should fit together.
- **crt-co-routt-sheriff-eviction-info:** (1) the summary "the '3-day' label fits only a nonresidential or employer-provided housing agreement's notices and a substantial violation notice" is too wide in one way and too narrow in another. It leaves out the CARES Act 30 days at a covered property, which the row's own list applies to any notice there, and the 38-12-1502(1) question for an employer-provided housing tenant's unpaid rent. And it leaves out 13-40-107(2)(d)'s three-day notice ending a week-to-week tenancy or a tenancy at will where 13-40-107 applies. The sheet itself cites 13-40-107. (2) The 38-12-510(1) summary drops two conditions: "other than as required for repair or maintenance", and "any of which would cause a reasonable person to believe the tenant had permanently surrendered possession". (3) I read C.R.S. 18-1-704 to 706 for the "reasonable and necessary force" sentence; the row's "for the courts" holds, and the notes should say what those sections cover.
- **crt-co-routt-sheriff-writ:** the $236 arithmetic assumes the notice of writ and the report and return fall under (gg), and the row doesn't say so. The $60 report and return matches (ee)'s $60 for a return on an execution, a paragraph for money writs. The conditional should be stated.
- **crt-co-routt-sheriff-landlord-lien:** I read 38-20-101, 102, 107-109 and 111-116 whole. Four gaps:
  - (a) 107(1)'s installment sentence: for rent, the charges are deemed due, at the lienholder's option, after any default or at the final installment. That bears on when the sixty days run.
  - (b) 107(1) lists a fourth venue, "in which the work was performed". The row drops it in `rule`, giving its reason only in notes.
  - (c) The course's "within sixty days" leaves out 107(1)'s thirty-day wait before filing.
  - (d) The course leaves out the servicemember court order, which the rule states. Following the course's abandoned-property route against a servicemember's property without one would break 50 U.S.C. 3958(a)(1), which 3958(c) makes a misdemeanor.
  - Two smaller points: 116(2)'s adjoining-county newspaper, and the $90 cap's scope (a sale's proceeds).
- **crt-co-routt-sc-returns-mediation:** the notes still say the sheriff wasn't reached; the course can point to the sheriff row.

What I did:
- **Quotes.** I wrote and ran my own script (`python3 -I`, paths as arguments, in the scratchpad), not the drafter's builder.
  - Normalization: each quote is split on `[...]`; NFKC folding; curly quotes and dashes folded; zero-width spaces, soft hyphens and BOMs dropped; whitespace collapsed. Each piece is tried three ways: with a lowercase hyphen at a line break joined, with the line joined and the hyphen kept, and as is.
  - HTML is read straight from the saved pages with my own tag stripper (block tags become a space, inline tags are dropped). PDFs are read with my own `pdftotext` runs, plain and `-layout`, not the `txt/` copies.
  - Sources:
    - every `courts/routt/*.html` and `*.pdf`;
    - the Eagle unit's `txt/e-filing-non-attorneys.txt`;
    - every `rules/lexis/*.txt`, cut at its first "Annotations"/"ANNOTATION" line;
    - C.R.S. 2026 titles 13, 18, 24, 30 and 38, with page headers removed and every ANNOTATION block cut to the next section heading;
    - `federal/*.htm` and the 2023 CO 24 opinion PDF.
  - **All 331 pieces are found, none only in an annotation.**
  - Each piece's source matches its citation:
    - the county page, location page, Judges and Staff, virtual page and Collections D14, each in its own file;
    - the sheriff's lines in `county-sheriff.html`, `sheriff-civil.html` and the four sheriff PDFs;
    - the handbook pieces only in `small-claims-handout.pdf`;
    - 13-x only in title 13, 24-11-110 only in title 24, 30-1 only in title 30, and 38-x only in title 38;
    - each C.R.C.P. piece in its own rule file (303.1, 304, 312, 316, 316.5, 343, 355, 403, 411, 503, 504, 507, 508, 509, 511, 512, 515, 520);
    - 9058(c) in the U.S.C. file and the "thirty days' notice" sentence only in the opinion;
    - 3958(a)(1) in `usc-50-3958.htm`.
    - The piece "any other kind of organization or entity shall be" is in both C.R.C.P. 509 and 13-6-407, and the row cites both.
  - **Planted negatives: 30 tests (28 near misses and 2 annotation-only pieces), all caught; 2 positive controls found.** None repeats the drafter's 58.
    - Annotation-only pieces, each confirmed in the raw title file and absent once annotations are cut: title 38's `Personal Property", see 57 Den. L. J. 685` (the 38-20-109 annotation) and title 13's `"Representation of the Landlord in an` (the 13-40-115 annotation).
    - Near misses:
      - Thursday evictions; a $42.50 deputy rate; a $50 report and return; a $250 eviction total; "$35/15 per tenant"; a "(5-day notice)" label;
      - "reasonable force" without "and necessary"; "Landlord liens are executed by";
      - "ninety-five dollars" in 38-20-109(1); 10 a.m. to 5 p.m. for the sale; "three nor more than seven days" in 108(2); sixty days in 116(1); "two hundred dollars" in 107(2); access to remove "all property" in 102(3)(b);
      - 60 days in 3958(a)(1); fourteen days in 13-40-122(1)(b); forty-two days in 115(3); "three separate days" in 108(1); "the second business day" in 112(2);
      - "three hours" in (gg); eight percent in (y); ten thousand dollars in 38-12-510(2);
      - FRIDAY money returns; a small claims "settlement conference"; "Opt. #8"; a transposed Courtroom 1A code (2593 735 1028); a $65 subpoena; "at least two trips" on the information sheet.
    - Positive controls: the eviction sheet's 48-hour writ sentence and its one-hour manpower sentence.
- **Statutes and rules read for this check** (official 2026 text, annotations cut; rules text only):
  - C.R.S. 13-6-102, 406, 410, 411.5 and 412;
  - 13-22-311;
  - 13-40-104 (whole), 106, 107, 107.5, 108, 110, 111, 112, 113, 113.5, 115 and 122 (whole);
  - 13-52-111;
  - 18-1-704, 705 and 706;
  - 30-1-104 (whole), 105.5, 106, 108, 109 and 116;
  - 38-12-510, 511 and 1502;
  - 38-20-101, 102, 107, 108, 109 and 111 to 116;
  - C.R.C.P. 303.1, 304, 312, 316, 316.5, 355, 403 and 515;
  - 15 U.S.C. 9058(c) and 50 U.S.C. 3958.
- **Pointer ids.** Every `crt-co-*`, `co-*` and `edu-*` id named in `rule`, `notes` or `lease_row` exists in `court-rules-CO.csv`, in the staging file or in `lease-clauses.csv`. No staging id is already merged.
- **Wording to match.**
  - The CARES Act and 38-12-1502 sentences in crt-co-routt-sheriff-eviction-info, from "and 30 days before filing at a property covered" to "(38-12-1303(3); crt-co-no-fault-notice)", are a verbatim substring of the VERIFIED crt-co-teller-sheriff-eviction-overview (machine-checked). The cautious 30-day course sentence is identical too.
  - The small claims venue sentences in both small claims rows match the VERIFIED crt-co-moffat-sc-tuesday-returns. The handout row differs from the VERIFIED crt-co-moffat-sc-handout-2011 only in the county name and its added mediation sentence (diffed).
- **Plain words and safety.**
  - No `rule` carries a research note (search terms, file names, process words, rule numbers of the SOP, or round talk).
  - No row sends the landlord to the clerk with questions or tells the landlord to research the court. The eviction row's pre-filing call is a step the county page asks of every eviction plaintiff in its own case; the sheriff calls are the office's own intake.

The drafters' questions:
1. **eviction-returns.** The conditional readings of "Eviction Hearings" and "required to be present" are right. 13-40-113(4)(a) and C.R.C.P. 316.5(b) set trial 7 to 10 days after an answer, unless the defendant waives that, a party shows good cause or the court finds justification. 113.5(1)(a) lets either party appear remotely. The pre-filing call is fair: the page states it as the plaintiff's step, the course ties the chosen date to 13-40-111(1)'s 7-14 days, and it isn't a question about the court's practice. C.R.C.P. 303.1(b) (effective March 16, 2026) has the clerk issue the summons after the case is docketed, which the course's "file so that the summons issues 7 to 14 days before it" fits.
2. **money-returns.** Reading "The attorney may file" as naming the usual filer is sound. Rule 355(a) has no attorney-only limit; in fact it lets the judge enter judgment at the appearance date without saying a motion is needed. 13-22-311 is stated at the right width, with 13-6-102 making a county court a court of record. The compelling-reasons example matches the VERIFIED Weld and Denver wording.
3. **sc-returns-mediation.** The Weld/Denver 13-22-311 wording is right, and so is "whether the page's mediation is a referral under that section is for the courts". The course ("arrive ... 30 minutes before ..., ready to mediate") is doable.
4. **clerk-filing.** 9:00 a.m. to noon and 2:00 to 4:00 p.m. is inside all three statements: 8-5; 9-1 and 2-4; and 8-5 closed 12-1. That's the right answer.

Sheriff batch:
1. **service-fees.** "For each attempted service" is measured at the right width. (h.5)(II) charges the zone fee "regardless of the number of attempts ... during a sheriff's operational period", under either reading. The phone-attempt and notary lines are rightly conditional on fitting inside the paper's actual-expense limit. C.R.C.P. 304(g)(1) needs only the sheriff's certified statement.
2. **writ.** The $236 conditional is right as to (gg)'s two readings, but it also rests on an unstated assumption: that the notice of writ and the report and return are (gg) items (finding below).
3. **eviction-info.** The conditional "written demand for the tenant to vacate" is right: 13-40-104(1)(d) and (e) require a demand in the alternative. The "3-day" measurement needs resizing (finding below).
4. **landlord-lien.** I read every listed section myself; findings below. The venue sentence, the sixty days, 108(1)(c)-(e) and (2), 109(1)'s notice, auction and $90, and 116(1)-(2) are otherwise stated rightly.
5. **collection-fees.** The (y) reading is right. The sheet's extra "on all sums bid over five hundred dollars ($500.00) five percent" would give two rates between $500 and $1,000 (and, read alone, five percent above $1,000), and (y)'s six and seven percent control.

---

## FINDINGS

### crt-co-routt-clerk-filing: OK

These match the county page, location page, Judges and Staff, virtual page and Collections D14 page:
- the address, phone and ext. 7, the three hour statements, Carmma Parkison and Judge Erin Wilson;
- the email line, the self-represented guidelines and the "not filed until accepted" sentence;
- the payment lines (Opt. #7, "Cash not accepted by mail.").

The statewide e-filing lines match the Eagle copy. 13-40-113.5(1)(b) and (e) are quoted and stated rightly. The 9-noon / 2-4 window is right (open point 4). The course is doable and sends the landlord to no one with questions.

### crt-co-routt-eviction-returns: MINOR (stale sheriff note; course can point to the sheriff row)

The page's two eviction lines match.
- These were read and are stated rightly: 13-40-111(1), 112(3), 113(1)(a), 113(4)(a) with its exceptions, and 24-11-110; C.R.C.P. 303.1(b), 304(b)(2), 304(c), 316.5(b) and 355(b).
- The conditional readings are right (open point 1).

The notes still say the sheriff's pages weren't reached. They were, in the second batch, and the sheriff rows carry the office's intake, timing and fees.

In `notes`, replace:
> The Routt County Sheriff's civil process pages weren't reached: no fetched official page links the county's or the sheriff's site, and no domain was guessed (routt/FAILURES.txt); the sheriff's timing and fees aren't stated here.
with:
> The Routt County Sheriff's intake, timing and fees are in crt-co-routt-sheriff-service-fees and crt-co-routt-sheriff-eviction-service (its pages were read from co.routt.co.us after this row was first drafted).

Replace:
> by the sheriff or another adult who isn't a party; take part at the return
with:
> by the sheriff (crt-co-routt-sheriff-eviction-service) or another adult who isn't a party; take part at the return

### crt-co-routt-money-returns: OK

The Thursday 2:00 p.m. line matches word for word. These are stated rightly:
- C.R.C.P. 312(a): 63 days, and service 14 days before;
- 355(a): proof of 14 days' service and venue under 398(c);
- 316(b);
- 13-6-102;
- 13-22-311(1)-(4): the abuse bar, the five-day motion, the choice of mediator, the certificate, the continuance, and no denial for nonpayment.

The "attorney" reading is sound (open point 2), and the notes keep the unpublished parts out of `rule`. The course is doable.

### crt-co-routt-remote: OK

The prior-approval sentence, the Courtroom 1A and 2A codes, 720-650-7664 and the livestream sentence match the virtual page. "Required to be present" matches the county page. 13-40-113.5(1)(a) (with the 48-hour discretion), 113.5(2) and 113(4)(c) are stated rightly, and the conflict is stated with the statute controlling. The course is safe under every reading, as in the VERIFIED Moffat and Lake rows.

### crt-co-routt-self-help: OK

These match the county page and Judges and Staff:
- the appointment line, 14SelfHelp@, Stella Munoz and meeting # 2591 679 6541#;
- the "cannot provide legal advice" sentence and the CJD 13-01 reference;
- the Northwest Colorado Legal Services link.

The notes rightly don't claim the line is free, since Routt's page, unlike Moffat's, doesn't say "FREE". The course is doable.

### crt-co-routt-eviction-mediation-not-published: OK

The district listing has no mediation order. 13-40-110(1)(a)(I)-(III) and (1)(d) are stated rightly, with every exception kept: the written-inquiry route, the 501(c)(3) route, and five or fewer single-family homes with no more than five units. The course is safe.

### crt-co-routt-sheriff-service-fees: MINOR (how to pay is unpublished, and the course offers mail)

The Sheriff page, the civil page, the information sheet and the fee sheet all match:
- both hour statements;
- "by appointment" and "in person";
- 870-5527 and 870-5508;
- the zone table, .725 a mile and "879-5503";
- every civil fee line, and the 105.5 paragraph.

30-1-104(1)(a.5), (b.5), (c.5), (d.5), (h.5)(I)-(II) and (2), 105.5(1)-(2), 106(1), 108, 109 and 116(1) were read whole and are stated rightly. The attempt, phone-attempt and notary measurements are at the right width (open point 1).

The course lets the landlord mail the papers with prepaid fees, but neither page says how fees are paid or to whom, and the row says so. The landlord already has to call the Civil Division for the zone. That same call should cover payment, so a mailed packet isn't refused.

Replace:
> (ask the zone when you call; the highest zone is $92.08)
with:
> (ask the zone, and how and to whom to pay, when you call, since the pages don't say; the highest zone is $92.08)

### crt-co-routt-sheriff-eviction-service: MINOR (the return date course doesn't fit Routt's pre-filing date)

The sheriff lines match. These are stated rightly:
- 13-40-108(1)-(2), 110(3.5), 111(1), 112(1)-(3) and 115(1)-(2);
- C.R.C.P. 304(b)(2), (c), (d)(1) and (g)(1), 355(a)-(b) and 515(a).

The 7-day arithmetic is right. The course already makes another adult the surer choice and has the alias-summons step on time (the Moffat round 1 lesson).

One problem: the course says "set the return as late as the statute allows". In Routt County Court the landlord doesn't set the return freely: the county page has the plaintiff get an available date and time from the court before filing (crt-co-routt-eviction-returns). The two courses should read as one.

Replace:
> if you use the sheriff, set the return as late as the statute allows (14 days after the summons issues),
with:
> if you use the sheriff, take from the dates the court gives you before filing (crt-co-routt-eviction-returns) one that lets you file so the return falls as late as the statute allows (14 days after the summons issues),

### crt-co-routt-sheriff-eviction-info: MINOR (the "3-day" summary sized wrong both ways; 38-12-510's conditions; the force sentence's notes)

These match the 4-page sheet:
- the self-help lines;
- Step 1, including "(C.R.S. 13-40-106 and 13-40-107)" and the no-waiver sentence;
- Step 2: "Rule 4", "(38-40-112)" and "(13-40-113)";
- the fee lines.

These were read and are stated rightly: 13-40-104(1)(d)-(e.5) and (j), 106(1)-(4), 107.5(4), 111(1), 112(1)-(3), 115(1)-(2), 38-12-510(2)-(3), 511, 1303 and 1502, 9058(c) and ¶ 17. The CARES and 1502 sentences and the cautious 30-day course match the VERIFIED Teller row verbatim. The "written demand ... to vacate" conflict is rightly conditional (open point 3).

**(1) The summary of the "3-day" label.** The row says the label "fits only a nonresidential or employer-provided housing agreement's notices and a substantial violation notice". That is wrong in both directions.
- **Too wide.** The row's own list gives "30 days before filing at a property covered by the federal CARES Act". 9058(c) on its text reaches any "notice to vacate" at a covered dwelling, and employer-provided housing or a substantial violation can be at one. For an employer-provided housing tenant's unpaid rent, the row leaves 38-12-1502(1)'s reach to the courts. The same pattern was corrected in the Teller and Eagle overview rows.
- **Too narrow.** The sheet cites 13-40-107 and calls the paper a "Notice to Quit". 13-40-107(1), (2)(d) sets "at least three days" to end a tenancy of a week to under a month, or a tenancy at will, for nonresidential property and for the residential premises 38-12-1302(1)(a), (b), (d), (e) or (f) exempts (crt-co-notice-terminate-periods).

Replace:
> so the '3-day' label fits only a nonresidential or employer-provided housing agreement's notices and a substantial violation notice, and not an ordinary residential tenancy's ten days, an exempt residential agreement's five, or the longer notices; the statutes control.
with:
> a notice ending a periodic tenancy of a week to under a month, or a tenancy at will, needs at least three days where 13-40-107 applies (nonresidential property and the residential premises 38-12-1302(1)(a), (b), (d), (e) or (f) exempts; 13-40-107(1), (2)(d); crt-co-notice-terminate-periods); so the '3-day' label fits only a nonresidential or employer-provided housing agreement's notices, a substantial violation notice and that 13-40-107 notice, and each of them only at a property the CARES Act doesn't cover (and, for an employer-provided housing tenant's unpaid rent, only if 38-12-1502(1) doesn't reach it), and not an ordinary residential tenancy's ten days, an exempt residential agreement's five, or the longer notices; the statutes control.

In `citation`, replace:
> C.R.S. 13-40-104(1)(d)-(e.5), (j), 13-40-106(1)-(4),
with:
> C.R.S. 13-40-104(1)(d)-(e.5), (j), 13-40-106(1)-(4), 13-40-107(1)-(2),

**(2) 38-12-510(1).** The statute has two conditions the row leaves out. It excludes removing doors, windows or locks "as required for repair or maintenance". And it counts the abandonment evidence only where it "would cause a reasonable person to believe the tenant had permanently surrendered possession of the dwelling unit". The course ("never lock out ...") is safe either way.

Replace:
> including willfully cutting off utilities or removing doors, windows or locks, unless
with:
> including willfully cutting off utilities or removing doors, windows or locks other than as required for repair or maintenance, unless

Replace:
> (shown by returned keys, removal of most of the tenant's property, the tenant's notice, or a long absence while rent is unpaid)
with:
> (shown by returned keys, substantial removal of the tenant's property, the tenant's notice, or an extended absence while rent is unpaid, any of which would lead a reasonable person to believe the tenant had permanently given up possession)

**(3) The "reasonable and necessary force" sentence.** I read C.R.S. 18-1-704, 705 and 706. They justify reasonable and appropriate physical force upon another person:
- to defend a person (704);
- by "A person in possession or control of any building, realty, or other premises", to prevent or end a trespass (705);
- to prevent theft, criminal mischief or criminal tampering (706).

None speaks of a tenant forcing entry to regain a home. The row's "is in no statute read ... for the courts" holds, and the landlord's course (never lock out) is unchanged. The notes should say what those sections cover rather than that they weren't read.

In `notes`, replace:
> the criminal code's use-of-force sections (title 18, article 1, part 7) weren't read, and its annotations (leads only) weren't relied on.
with:
> C.R.S. 18-1-704 to 18-1-706 (official 2026 text) justify reasonable and appropriate physical force upon another person in defense of a person, by a person in possession or control of premises against a trespass, and against theft, criminal mischief or criminal tampering; none speaks of a tenant forcing entry to regain a home, so whether the sheet's sentence is right is for the courts; the title 18 annotations (leads only) weren't relied on.

### crt-co-routt-sheriff-writ: MINOR (the $236 assumes the notice of writ and the report and return are (gg) items)

The sheet's writ lines and fee lines match:
- 48 hours and 10 days;
- "Only sheriff's deputies";
- Wednesdays and "several weeks";
- the movers, one hour and two hours of deputy time;
- storage, animal control and the posted notice, and impounded dangerous property;
- $35, $60, $40.50 and $60, and "usually does not exceed $200".

These were read whole and are stated rightly:
- 13-40-115(3);
- 13-40-122(1)(a)-(c), with the (a.5) opening kept and the exceptions attached only to the SSI, SSDI and Colorado Works 30 days;
- 122(2), (2.5)(a)(I)-(III), (b), (3) and (4);
- 30-1-104(1)(gg) with both readings, (1.5), (2), 106(1), 109 and 116(1).

The animal measurement is right. The sheet's animal control and posting steps fit 122(2.5)(a)(III) where the tenant is away, but leave out the hand-over to a present tenant and the landlord's access and contact duties. The 49-day measurement and the course are right.

The $236 ($35 + $60 + $81 + $60) is compared with (gg)'s $200. That comparison assumes the notice of writ and the report and return are part of the writ's service or execution, and the sheet doesn't say so (open point 2). The notes state the assumption; `rule` doesn't. The $60 "Sheriff's Report & Return" also matches (ee)'s $60, "For making return on execution", a paragraph written for executions, not writs of restitution. If either charge sits outside (gg), no paragraph of 30-1-104 read names it, and that's for the courts.

Replace:
> (the listed charges with two hours of deputy time come to $236)
with:
> (the listed charges with two hours of deputy time come to $236, counting the notice of writ and the report and return as part of the service or execution, which the sheet doesn't say; if either is charged outside (gg), no paragraph of 30-1-104 read names it ((ee)'s $60 is for a return on an execution), and that is for the courts)

### crt-co-routt-sheriff-landlord-lien: MINOR (107(1)'s installment rule, its fourth venue and its thirty-day wait; the servicemember bar missing from the course; two smaller points)

The lien sheet's lines and the eviction sheet's pointer match. I read 38-20-101, 102, 107, 108, 109, 111 to 116, 38-12-510, 13-40-122(4) and 50 U.S.C. 3958 whole. Most of the row is stated rightly:
- who has the lien, the house-or-apartment doubt (as the VERIFIED edu-landlord-lien-co states it) and the exempt items;
- no attorney fees, and the reasonable and peaceable dominion with forfeiture;
- the vacated tenant's access;
- judgment or abandonment before sale;
- 108(1)(c)-(e) and (2)'s three to five days;
- 109(1)'s notice, auction, $90 and residue;
- 111 to 115, and 116(1)-(2);
- 107(2)'s value, at least $100, and fees;
- 3958(a)(1).

"Landlord liens are not executed by the Sheriff's Office" fits. Four gaps and two smaller points:

**(a) 107(1)'s installment sentence.** "if the contract between the owner and the lienholder provides for installment or continuing payments, installments or continuing payments shall be deemed to be due after default of any installment or payment or at the time the final installment or payment is due and payable at the option of the lienholder." Rent is a continuing payment, so when the thirty and sixty days start can turn on the landlord's choice. The row's course counts from the first unpaid rent, the earliest and cautious start. The rule should state the sentence.

**(b) 107(1)'s venues.** The statute lists four: where the agreement was signed, where the owner lived then, where the owner lives at filing, and "in which the work was performed". The row drops the fourth in `rule` and explains it only in notes. The rule should state it as the statute words it and leave its reach to a rental to the courts. The course, which doesn't rely on it, is unchanged.

Replace:
> or where the owner lives when the action is filed; the lien ends unless the action is started within sixty days, a period the parties may extend by agreement by up to thirty days (107(1));
with:
> or where the owner lives when the action is filed (107(1) also lists the county 'in which the work was performed'; whether that reaches a rental is for the courts, and the course doesn't rely on it); the lien ends unless the action is started within sixty days, a period the parties may extend by agreement by up to thirty days; and where the agreement provides for installment or continuing payments, as a lease's rent does, the charges are deemed due after default of any installment or when the final installment is due, at the landlord's option, so when the thirty and sixty days start may turn on that choice, and the cautious course counts from the first unpaid rent (107(1));

**(c) The course's foreclosure step.** 107(1) allows the action only once the charges are "not paid within thirty days after the same become due". 108(1)(d) has the complaint show that. The course's "within sixty days of the rent falling due" leaves out the earliest day.

Replace:
> before selling, either sue to foreclose within sixty days of the rent falling due,
with:
> before selling, either sue to foreclose once the rent has gone unpaid thirty days and within sixty days of its falling due (counting from the first unpaid rent),

**(d) The servicemember bar.** The rule states 3958(a)(1), but the course doesn't. Its abandoned-property route ("or wait until the property is presumed abandoned and send the fifteen-day notice") needs no court action under 38-20-107(3). Taken against a servicemember's property without a court order, it would break 3958(a)(1), which 3958(c) makes a misdemeanor.

Replace:
> ; charge no attorney fees to the lien
with:
> ; if the tenant is in military service or was within the last 90 days, get a court order before enforcing the lien in any way, the abandoned-property route included (50 U.S.C. 3958(a)(1)); charge no attorney fees to the lien

In `citation`, replace:
> 13-40-122(4); 50 U.S.C. 3958(a)(1)
with:
> 13-40-122(4); 50 U.S.C. 3958(a)(1), (c)

**Smaller points.** 116(2) has the notice published "in a newspaper in the county in which the property is located or, if no newspaper is published in that county, then a newspaper in some adjoining county". And 109(1)'s $90 cap is on what is paid from the sale's proceeds for keeping the property. It isn't a cap on 13-40-122(4)'s reasonable storage costs that a tenant pays to take property back.

Replace:
> and publish the notice once in a newspaper in the county where the property is if it comes back unclaimed
with:
> and publish the notice once in a newspaper in the county where the property is (or, if none is published there, in an adjoining county) if it comes back unclaimed

Replace:
> and no more than $90 for keeping the property;
with:
> and no more than $90 out of a sale's proceeds for keeping the property up to the sale;

### crt-co-routt-sheriff-collection-fees: OK

Every collection line matches pages 1-5 of the fee sheet, including the personal property line's extra clause. These are stated rightly:
- 30-1-104(1)(f), (g), (h.5), (i), (j), (k), (l), (m), (r), (s), (t), (x), (y), (z) with its liability clause, (ee), (ff) and (2);
- 106(1), 109 and 116(1);
- 13-52-111 (returnable ninety days; binds once delivered);
- C.R.C.P. 403 sections 1(d) and 2(d) to 304.

The (y) reading is right (open point 5). The course splits garnishment (another adult may serve) and execution (deliver to the sheriff) as the VERIFIED Moffat row does.

### crt-co-routt-sc-returns-mediation: MINOR (stale sheriff note; course can point to the sheriff row)

The small claims line, Courtroom 1A and the magistrate entry match. These are stated rightly:
- 13-6-406, 410 and 411.5;
- 13-22-311 in the VERIFIED Weld/Denver wording;
- 13-6-102;
- C.R.C.P. 504(a), (c)(1), 507, 511(b), 512(a) and 515(a).

The venue sentences match the VERIFIED Moffat row word for word, with the cautious course and lesson 6. Open point 3: right.

The notes still say the sheriff wasn't reached.

In `notes`, replace:
> The Routt County Sheriff's practice wasn't reached (no fetched official page links it; FAILURES.txt), so the sheriff's timing and fees aren't stated.
with:
> The Routt County Sheriff's intake and fees (by appointment or mail, prepaid; $35 and zone mileage for a summons) are in crt-co-routt-sheriff-service-fees; the office publishes no time for service.

Replace:
> by the clerk's certified mail, the sheriff or another adult who isn't a party,
with:
> by the clerk's certified mail, the sheriff (crt-co-routt-sheriff-service-fees) or another adult who isn't a party,

### crt-co-routt-sc-handout-2011: OK

Every handbook quote matches the 9-page PDF. Diffed against the VERIFIED crt-co-moffat-sc-handout-2011, `rule` differs only in the county name and the added sentence on Routt's pre-trial mediation. So the Moffat rounds' fixes are all carried over: the conditional property-county exception, the set-aside sentence and the separate LLC and corporation representatives. These were re-read and are stated rightly: 13-6-403, 405, 407, 410, 411.5 and 412, 13-52-102(2)(b)(I), and Rules 503, 504, 507, 508, 511, 515(d) and 520.

---

## Contact edits

The Routt rows (lines 211-215 of `court-contacts-CO.csv`) match the saved pages:
- **clerk and courthouse:** the address, 970-879-5020 and ext. 7, routtclerk@, the three hour statements, the email guidelines, the payment lines, Carmma Parkison, and the Courtroom 1A and 2A codes;
- **self-help:** 14SelfHelp@, Stella Munoz and meeting # 2591 679 6541#;
- **small claims clerk;**
- **sheriff_civil:** 2027 Shield Drive, Suite #1; the three phone numbers; both hour statements; the fax noted as not a filing route; every fee figure; the "879-5503" misprint note. It is identical to `routt/CONTACTS-PROPOSED-SHERIFF.csv`.

One edit. The courthouse row's last notes sentence is now stale (the drafter flagged it for the merge; it is in the courthouse row, line 213, not the clerk row).

In the `Routt County Court,courthouse` row's `notes`, replace:
> The Routt County Sheriff's civil process pages weren't reached in this unit; no sheriff_civil row yet.
with:
> The Routt County Sheriff's Civil Division is the sheriff_civil row (crt-co-routt-sheriff-service-fees).

Lead, not an edit: the sheriff_civil row's "Measured in ..." list could also name crt-co-routt-sheriff-eviction-info and crt-co-routt-sheriff-landlord-lien.

---

## Spot-check

Five high-stakes rules, read against the official text:
1. **13-40-112(1)-(3) and 13-40-108(1)-(2).**
   - The victim-survivor bar on anything but personal service.
   - Posting only after a qualified person's diligent effort.
   - The next-business-day first-class mailing, counted from the day the complaint is filed.
   - Service at least seven days before the return.
   - For the notice: posting only after attempts on two separate days, and three attempts, then posting plus certified mail, for a victim-survivor.
   
   The eviction-service and eviction-info rows match.
2. **13-40-122(1)(a)-(b), (a.5), (2.5) and 13-40-115(3).** 48 hours; 10 days; 30 days with the exceptions attached only to the SSI, SSDI and Colorado Works 30; the victim-survivor 30 days; daylight; the pet steps; 49 days. The writ row matches.
3. **30-1-104(1)(gg), (h.5)(II) and 30-1-105.5(1)-(2).** $200 of actual expenses, more only past two hours, after a detailed accounting; transportation once per location for each service or execution; one zone fee regardless of attempts in an operational period, set by commissioners' resolution and posted; (1) yields to (2) in a zone county. The service-fee and writ rows match.
4. **38-20-107, 109(1), 116(1)-(2) and 50 U.S.C. 3958(a)(1), (c).** Thirty days unpaid before filing; sixty days to file, plus up to thirty by agreement; the installment option; ten days' notice, auction 10-4 for cash, $90; abandonment at thirty days with fifteen days' notice by mail signed by the addressee only; no enforcement against a servicemember without a court order. The lien row matches except as found above.
5. **13-6-411.5(1)-(3).** The small claims rows match it and the VERIFIED Moffat wording.
