# Independent check, round 1: Boulder County Court (Boulder and Longmont), Small Claims Division, 20th JD, Boulder County Sheriff

Staging file: `legal-tracker/research/staging/court-boulder.csv` (20 rows). I checked it on 2026-12-03 from disk only, with no fetches, and did not edit the CSV.

**Counts: 20 checked. OK 14, MINOR 6, SERIOUS 0.**

MINOR: `crt-co-boulder-clerk-filing`, `crt-co-boulder-fed-filing-deadline-cap`, `crt-co-boulder-fed-handout-answer-trial`, `crt-co-boulder-sc-service-mediation`, `crt-co-20jd-which-orders-govern`, `crt-co-20jd-ao-20-113-audio`.

What I did:
- **Quotes.** I split each quote on `[...]`, applied NFKC, folded curly quotes and dashes, and collapsed whitespace. I then searched each piece in `courts/boulder/txt/` and `ocr/`, `rules/lexis/`, the Douglas copy of the E-Filing for Non-Attorneys page, and C.R.S. 2026 titles 13 and 30. Every piece was found. The one my script missed, in `crt-co-boulder-self-help`'s RECORDS/TRANSCRIPTS piece, is on `boulder-county.txt` lines 177-182; my hyphen-joining step caused the miss.
- **Page images at 100 dpi.** I compared these with the quotes and paraphrases:
  - AO 20-108 (amended January 16, 2026): pp. 1-2 (paras. 1-7 and the "replaces ... 10/03/25" line) and the attachment pp. 3-7. That covers the mediation sheet with its Boulder and Longmont program areas, and the "Preparing for Eviction Court" handout: "set the case for hearing within the next week", "48 hours to move out", the Writ of Restitution, Stay of Execution and Set the Case for Trial definitions, and the "automatically issue, upon landlord's request" settlement line.
  - AO 21-116, pp. 1-3: sec. C.10 "First Appearance Court and civil returns", sec. C's good-cause exception, and sec. E "Forcible Entry and Detainer appearances may be either in person or WebEx".
  - AO 03-106, pp. 1-3: paras. 1, 2, 6, 7 and 13.
  - AO 10-101, pp. 1-3: sec. A.2-A.7 and C.5.
  - Both panels of the small claims tri-fold: fees, venue, "No more than two", service, "Mediation is Mandatory", "within 7 days after the mediation", and exhibits.
  - Everything quoted matches the images.
- **Higher law read in full** (official C.R.S. 2026):
  - 13-6-403; 405; 407; 409; 410; 411; 411.5; 415.
  - 13-32-101(1)(c)(IV) in both versions; (9); (10); 13-1-505(1).
  - 13-40-110.5; 111; 112; 113; 113.5; 115; 118; 119; 120; 121; 122 (all subsections).
  - 30-1-104(1)(a)-(h.5), (gg), (1.5) and (2); 30-1-105.5; 30-1-109; 24-11-110.
  - C.R.C.P. 316.5, 355, 503, 504, 505, 507, 508, 509, 511, 512 and 515.
- **Related ids.** Every `crt-`, `co-` and `edu-` id in the rules and notes exists in `court-rules-CO.csv`, the staging file or `lease-clauses.csv`.
- **Highest-stakes points confirmed:**
  - The handout's "48 hours to move out" is sized right against all of 13-40-122(1): (a) issue, (a.5) victim-survivor 30 days with no small-landlord exception, (b) 10/30 days, daytime, and both exceptions.
  - The 49-day expiry is cited to 13-40-115(3).
  - The 7-to-10-day trial (113(4)(a), 316.5(b)) and the 113(1)(b) victim-survivor relief are stated.
  - 13-6-410 is stated as written: a record of every small claims proceeding, and a tape recording satisfying the transcript requirement on a nominal fee. Whether the district must furnish the recording is left for the courts.
  - The (gg) writ fee is given with its $200/two-hour cap, the accounting precondition and once-per-location transportation. (h.5)(I)/(II) and 30-1-105.5 are stated correctly.
  - The small claims fees match (1)(c)(IV)(A)-(F) and the 2027 version. The equal justice fee (9) is excluded for small claims; the July 1, 2027 surcharge is named.
  - Small claims venue stays within `co-rule-small-claims-venue-check-before-filing`.
  - The rent deposit on appeal (13-40-118, 120) is stated.

---

## MINOR

### crt-co-boulder-clerk-filing: MINOR (two wording fixes)

1. **"should" for "shall."** AO 10-101 sec. A.7 (page image p. 2):
> Judicial assistants will make every effort to set up notification when their e-mail communication is not being received, but if the matter is urgent, parties or attorneys shall make a follow up with a telephone call.

Replace "and should follow up by phone if the matter is urgent." with "and must follow up by phone if the matter is urgent."

2. **The landlord line is wider than the source.** It says a money or small claims case "is filed at either clerk's office". The county page's Filing Documents section names only the Boulder clerk's office for in-person filing:
> In-person - Visit the Clerk's Office located at 1777 6th Street, Boulder, CO 80302, open Monday to Friday, 8 a.m. to 4 p.m.

The Longmont location page lists hours and phone numbers, but no filing or in-person payments. The row's note says it does list in-person payments; it doesn't. Replace "a county money case or small claims case is filed at either clerk's office or by mail to the P.O. box, with the fee enclosed." with "a county money case or small claims case is filed in person at the Boulder clerk's office or by mail to the P.O. box, with the fee enclosed." In the note, replace "the Longmont location page lists in-person payments and clerk hours, so the landlord line names either office for those, with the P.O. box as the safe route" with "the Longmont location page lists only its hours, so the landlord line names the Boulder office and the P.O. box".

### crt-co-boulder-fed-filing-deadline-cap: MINOR (the 5:00 p.m. e-filing deadline isn't open to a landlord without an attorney)

E-Filing for Non-Attorneys page (quoted in `crt-co-boulder-clerk-filing`):
> NOTE: An Eviction case cannot be started in CCE. It must be filed with the court first.

The landlord line offers "by 4:00 p.m. (in person) or 5:00 p.m. (e-filed)" to every landlord. A landlord without an attorney who plans on the 5:00 p.m. deadline would miss the week. Replace "file at the Boulder Justice Center by 4:00 p.m. (in person) or 5:00 p.m. (e-filed) on the Wednesday of the week before that Friday" with "file at the Boulder Justice Center by 4:00 p.m. (in person; a landlord without an attorney can't start an eviction by e-filing) or, through an attorney, 5:00 p.m. (e-filed) on the Wednesday of the week before that Friday".

### crt-co-boulder-fed-handout-answer-trial: MINOR (a statutory condition dropped)

C.R.S. 13-40-113(4)(a):
> The requirement set forth in this subsection (4)(a) does not apply to a forcible entry and detainer petition that alleges a substantial violation, as defined in section 13-40-107.5 (3), or terminates a tenancy pursuant to section 38-12-203 (1)(f), unless the alleged substantial violation or termination of tenancy is a result of unlawful sexual behavior, stalking, domestic violence, or domestic abuse, provided that the court has been made aware that the tenant is a victim-survivor.

The row makes the exception turn only on the court's awareness and drops "is a result of". Replace "and the 7-to-10-day rule doesn't apply to a substantial-violation case or a 38-12-203(1)(f) termination unless the court has been made aware the tenant is a victim-survivor" with "and the 7-to-10-day rule doesn't apply to a substantial-violation case or a 38-12-203(1)(f) termination unless the alleged violation or termination is a result of unlawful sexual behavior, stalking, domestic violence or domestic abuse and the court has been made aware the tenant is a victim-survivor".

### crt-co-boulder-sc-service-mediation: MINOR (the brochure's answer deadline is a conflict with Rule 507, not only a difference)

C.R.C.P. 507:
> Each defendant shall file a written and signed response on or before the trial date. At the time of filing the response or appearing, whichever occurs first, each defendant shall pay the docket fee prescribed by law.

C.R.C.P. 515(a): "Upon the date and at the time set for trial, if the defendant has filed no response or fails to appear ... the court may enter judgment".

The brochure says the defendant must answer "within 7 days after the mediation ... or risk entry of a default judgment". The row calls all the papers' differences "differences, not conflicts". For the answer deadline that's the wrong size: a CMO can't move the rule's deadline, and a default comes only on the trial date. After "(C.R.C.P. 515(a))." insert: "The brochure's 7-day answer deadline doesn't mesh with C.R.C.P. 507, under which a defendant may file a response on or before the trial date, and with 515(a), under which a default enters only on the date set for trial; the rules control, so a landlord shouldn't expect a default because a tenant hasn't answered within 7 days after mediation." Change "These are differences, not conflicts: the CMO issued in the case sets the dates and controls." to "The rest are differences, not conflicts: the CMO issued in the case sets the dates and controls."

### crt-co-20jd-which-orders-govern: MINOR (a claim wider than what was read)

The note says: "No local rules: none are linked from the county or district pages ... the site search wasn't run for this unit." The rule nonetheless says the district "publishes no local rules". Replace "The 20th Judicial District (Boulder County only) publishes no local rules; its chief judge's administrative orders" with "The 20th Judicial District (Boulder County only) links no local rules from its county or district pages; its chief judge's administrative orders".

### crt-co-20jd-ao-20-113-audio: MINOR ("may" for the statute's "shall")

C.R.S. 13-40-118:
> In case the appellant, at any time during the pendency of such appeal and before final judgment therein, neglects or fails to make any deposit of rent, ... the court in which such appeal is pending, upon such fact being made to appear and upon motion of the appellee, shall affirm the judgment appealed from with costs

Replace "or the judgment may be affirmed on the landlord's motion" with "or, on the landlord's motion, the court must affirm the judgment with costs".

---

## OK rows

| id | Checked |
|---|---|
| crt-co-boulder-fed-return-mediation | Evictions page dates and the order's paras. 4 and 7 match; attachment p. 3 program areas and handout p. 5 match the images; 13-40-111(1), (5) and 113(1)(a) stated correctly |
| crt-co-boulder-fed-handout-writ-48-hours | Handout pp. 6-7 match the images; 13-40-122(1)(a), (a.5) and (b) all stated with both exceptions and no small-landlord exception under (a.5); the conflict is sized right; 49 days cited to 115(3); the landlord line is safe |
| crt-co-boulder-fed-remote | AO 20-108 para. 5, AO 21-116 sec. E (image) and the Virtual Courtrooms page match; 113.5(1)(a) and (2) are stated correctly; the conflict is limited to residential evictions in county court |
| crt-co-boulder-fed-suppressed-records-access | Para. 6 (image) and 13-40-110.5(1)-(3) match, including (3)(b) |
| crt-co-boulder-civil-returns | County page and AO 05-102 match; 355(a), 13-32-101(9), (10) and 13-1-505 are right; the 2:00 vs 1:30 difference is noted |
| crt-co-boulder-civil-adr | AO 05-102 paraphrase matches, including the 63 days, $50 per party per hour, 35 days, 7 days, 48 hours and 21 days |
| crt-co-boulder-self-help | County page, Boulder location page and SRL brochure match. The note's "created February 8, 2019" sits beside the brochure's own "Updated March, 2022"; this is cosmetic |
| crt-co-boulder-sheriff-civil-service | Civil Section and Balance Dues pages match; 30-1-104(1)(a.5), (h.5)(I)-(II), 105.5 and 109 are stated correctly; 13-40-112 is given with the victim-survivor and next-business-day mailing rules |
| crt-co-boulder-sheriff-writ | Evictions page matches; (gg) is stated with its cap, two-hour rule, accounting and once-per-location transportation; 122(1)(a.5)-(c), (2) and (2.5) are right; the "for the courts" point is sized right |
| crt-co-boulder-sc-brochure | Panels match; fees match (1)(c)(IV) and the 2027 version, with no equal justice fee in small claims; 13-6-411(1) and 403(1)(a) are right; venue stays within the statewide row |
| crt-co-boulder-sc-dated-materials | The JDF 82 R12-13 form list and fees match; the difference is called a difference |
| crt-co-20jd-ao-03-106-efiling | Images pp. 1-3 match; the conflict with 113.5(1)(b) and (e) is limited to residential evictions in county court |
| crt-co-20jd-ao-11-102-exhibits | The order's text matches the paraphrase (labels, CJD 11-01, seven business days, pro se mail-back, audio/video on CD/DVD/flash drive, small claims 21/35 days) |
| crt-co-20jd-ao-03-105-weather | Paras. 2, 5 and 6 match; 306(a) and 24-11-110 are stated as in the statewide row |
