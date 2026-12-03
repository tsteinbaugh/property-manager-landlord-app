# Independent check, round 3 (last): Adams County Court, Small Claims Division, 17th JD, Adams County Sheriff

Staging file: `legal-tracker/research/staging/court-adams.csv` (14 rows). Checked 2026-12-03, from disk only (no fetches). The CSV was not edited. The 4 rows carrying round 2's fixes were read first, in full, against their sources; then the other 10. Earlier rounds' conclusions were not taken as given.

**Counts: 14 checked. OK 13, MINOR 1, SERIOUS 0.**

MINOR: `crt-co-adams-sheriff-notice-periods`.

What I did for every row:
- **Quotes.** Split each quote on `[...]`, collapsed whitespace, folded curly quotes and dashes, applied NFKC (the sheriff PDFs' ligatures), and searched each piece in `~/court-corpus-build/CO/courts/adams/txt/`. **All 54 non-empty pieces found verbatim**, 0 missing.
- **Related ids.** Every `crt-`/`co-`/`edu-` id in a rule or notes exists in `court-rules-CO.csv` or `staging/court-adams.csv` (the only non-match is the ordinary word "co-tenants"). I read the rule text of each pointed-to statewide row and checked the Adams row's description of it.
- **Higher law read in full** (official C.R.S. 2026 on disk): 13-40-104(1) and (4), 13-40-107.5(4), 13-40-112, 13-40-113.5, 13-40-115, 13-40-122(1)-(3), 13-6-410; 30-1-104 (all of (1), (1.5), (2)), 30-1-105.5, 30-1-106, 30-1-109, 30-1-116. C.R.C.P. 304(c), 312.5(a) and 343(i) from `rules/lexis/`. Arvada Vill. Gardens, LP v. Garate, 2023 CO 24, read in full from `opinions/2023CO24-23SA34-arvada-village-gardens-v-garate.pdf` (¶¶ 1, 12-17).
- **Court and sheriff documents read in full:** `adams-county.txt`, `location-justice-center.txt`, `virtual-courtrooms.txt`, `webex-all-divisions.txt`, `legal-clinics-2026.txt`, `sheriff-civil-process.txt`, `sheriff-service-information-form.txt`, `sheriff-civil-fee-schedule.txt`, `sheriff-eviction-information.pdf.txt`, `sheriff-eviction-information.txt`.
- **`rule` field (check 4).** No process words. **Office questions (check 6).** None.

---

## SERIOUS

None.

---

## MINOR

### crt-co-adams-sheriff-notice-periods: MINOR

**Source.** C.R.S. 13-40-104(1)(e):
> When a tenant or lessee holds over without permission, contrary to any material condition or covenant of the agreement under which the tenant or lessee holds, and ten days' notice in writing has been duly served upon the tenant or lessee requiring either compliance with the condition or covenant or the delivery of the possession of the premises

VERIFIED `crt-co-demand-breach-period`: "For breach of a material condition or covenant, the written notice must require either compliance or delivery of possession: ten days residential ..."

**What the row says.** "For a breach of a lease condition, 13-40-104(1)(e) requires ten days residential (three nonresidential or employer-provided, five exempt residential; crt-co-demand-breach-period)."

**Problem.** The row drops "material", the statute's condition on the (1)(e) ground (check 2), and so states the pointed-to statewide row more widely than it reads (check 8). A breach of a condition that isn't material isn't an unlawful detention under (1)(e) at all, whatever notice is given.

**Fix.** Replace "For a breach of a lease condition, 13-40-104(1)(e) requires" with:
> For a breach of a material condition or covenant of the lease, 13-40-104(1)(e) requires

Round 2's fixes are applied correctly. The CARES sentence matches 15 U.S.C. 9058(c) and Garate ¶ 17 ("A landlord of a property covered by the CARES Act must give thirty days' notice before filing for FED in Colorado. Because Landlord did not do so, the action is dismissed."). The landlord sentence's 30-day clause is right, and the citation now carries 9058(c) and 2023 CO 24. The (d), (e.5) and (j) periods with their three-day and five-day variants, (d)'s no-waiver sentence, (j)'s specific-conduct description, 107.5(4)(a)'s three days, the part 13 sentence and the sheriff quotes all check out.

---

## OK rows

| id | What was checked |
|---|---|
| crt-co-adams-fed-no-local-notice | Round 2 fix applied: the cautious course now reaches remote attendance only through JDF 105 at least 48 hours ahead, which fits 13-40-113.5(1)(a) (change within 48 hours at the court's discretion) and the court's prior-approval line. The Residential Evictions section's links match `adams-county.txt`. 312.5(a) is stated correctly ("on or before, and shall appear in court at, the date and time as fixed in the summons, or such other date as fixed by the court"). The JDF 101, JDF 102, 304 and 312.5 pointers match their rows. |
| crt-co-adams-sheriff-service-fees | Round 2 fix applied: (j) now reads "actual custodial and transportation costs, plus mileage and actual expenses", matching the statute. Every schedule figure ($35, $16, $60, $20, $60/$60, $30, $4.00 for 80601, $25.00 for 80002) matches the schedule. The (a.5), (b.5), (c.5), (g), (m), (ee) caps and (h.5)(II) match 30-1-104. 30-1-105.5(2) is stated as the statute reads. "The statute controls" is right. |
| crt-co-17jd-collect-judgment-clinic | Round 2 fix applied; the repeat is gone. The ten dates, the January and July gaps, first Wednesday at 5:30 p.m., Zoom column vs. Webex header, registration by the Monday before, the email address, the in-person line and "Revised 3/27/2026" match the flyer. The five statewide collection pointers exist and fit. |
| crt-co-adams-courthouse | Address, window and phone hours, fourth-Wednesday closure, mailing address, main number and the Spanish interpretation line match `adams-county.txt` and `location-justice-center.txt`. The JDF 100, CJD 11-01 and CJD 06-03 pointers match those rows. |
| crt-co-adams-fed-returns-webex | Room name, meeting number and link match the sheet (rev. 10.18.26), and the sheet gives no phone number for the room. The virtual courtrooms page has no evictions room, and Divisions 2 and X1 use other numbers, so "most divisions" is right. The remote-participation and JDF 105 pointers match. |
| crt-co-adams-virtual-prior-approval | The livestream and prior-approval lines are verbatim. 13-40-113.5(1)(a) is stated with its 48-hour discretion; 343(i) reads "Remote appearances in residential eviction proceedings are governed by C.R.S. § 13-40-113.5". The row says which controls, and its district court split matches co-cjd-23-03-trials-in-person. The 355(c) pointer is correct. |
| crt-co-adams-court-resource-center | Address, hours, closure, phone, email, scheduling and links match `adams-county.txt`. The co-cjd-13-01 summary matches that row. |
| crt-co-adams-sc-no-local-info | "Information to come." is verbatim, and no small claims material is in any saved Adams source. Every statewide pointer (venue, forms, 15-day service, limit, representation) matches its VERIFIED row. The cautious course is stated. |
| crt-co-adams-sheriff-service-request | Walk-in address and hours, phone, mailing address (page footer), payment methods (cash in person only), no online requests, the Adams-only address line, the date-of-birth fields, the no-guarantee line and the emailed returns match the page and form. 30-1-116(1)'s "Except as provided in section 30-1-106", 30-1-106(2)'s billing accounts and 304(c) are stated correctly. |
| crt-co-adams-sheriff-writ-fee | (gg)'s cap, two-hour exception, accounting sentence and once-per-location transportation charge, and (2)'s "actual expenses" definition, match the statute. 30-1-116(1), 30-1-106(2) and 30-1-109 are stated correctly. The "for the courts" sentence fits: (h.5)(II) zip-code mileage reaches "the service of any writ", so whether it can stand in for (gg)'s actual transportation costs is open. |
| crt-co-adams-sheriff-writ-execution | Every sentence matches `sheriff-eviction-information.pdf.txt`, including the sergeant's number ((303) 655-3271, split across lines). 13-40-122(1)(c) has the county sheriff's office execute, and (2) gives immunity for following "the lawful directions of the officer", so the practice and the statute fit. The timing, 49-day, immunity and pets pointers match their rows and 13-40-115(3). |
| crt-co-adams-sheriff-summons-service-sheet | The sheet's lines are quoted and summarized correctly. 304(c) has no family bar; C.R.C.P. 4 vs. 304 is kept to county court. 13-40-112(1)-(3) (personal service as in any civil action, victim-survivor personal service only, posting plus next-business-day mailing, seven days) and 13-40-115(1)-(2) are stated correctly. The three-day remark points to the notice-periods row, which carries the CARES 30 days. |
| crt-co-17jd-transcripts-no-audio | Transcript email and the no-audio line are verbatim and name the whole district. 13-6-410 is stated correctly. The "for the courts" point stands in its own sentence. crt-co-kc-ao-2016-a-2-transcripts does set out 13-6-311 and 13-6-410. |

---

## Not checked

- **C.R.C.P. 4** (district court service) isn't on disk. The sheet's "not an immediate family member" line wasn't checked against it; the row keeps its statement to county court (304(c)).
- **Adams County Resolution 2014-116** isn't on disk. The $200 writ fee and the mileage table weren't checked against it.
- **15 U.S.C. 9058** was not re-read here; round 2 quoted (c) from `federal/usc-15-9058.htm`, and the row's wording matches that quote and the VERIFIED CARES row. Garate was read in full.
- **Statewide VERIFIED rows pointed to** were read only for what they say, not re-checked against their own sources.
- **Sources the drafter didn't fetch:** the Spanish sheriff form, the Prohibited Items sheet, and the statewide transcript and records request forms.
