# Independent check, round 2: Adams County Court, Small Claims Division, 17th JD, Adams County Sheriff

Staging file: `legal-tracker/research/staging/court-adams.csv` (14 rows). Checked 2026-12-03, from disk only (no fetches). The CSV was not edited. The 10 rows carrying round 1's fixes were read first, in full, against their sources; then the other 4. Round 1's conclusions were not taken as given.

**Counts: 14 checked. OK 10, MINOR 3, SERIOUS 1.**

SERIOUS: `crt-co-adams-sheriff-notice-periods`.

MINOR: `crt-co-adams-fed-no-local-notice`, `crt-co-adams-sheriff-service-fees`, `crt-co-17jd-collect-judgment-clinic`.

What I did for every row:
- **Quotes.** Split each quote on `[...]`, collapsed whitespace, folded curly quotes and dashes, applied NFKC (the sheriff PDFs' ligatures), and searched each piece in `~/court-corpus-build/CO/courts/adams/txt/`. **All 55 pieces found verbatim**, 0 missing.
- **Related ids.** Every `crt-`/`co-`/`edu-` id in a rule or notes exists (`court-rules-CO.csv` or `staging/court-adams.csv`). I read the rule text of each pointed-to statewide row and checked that the Adams row's pointer matches it.
- **Higher law read in full** (official C.R.S. 2026 on disk): 13-40-104 (all, including (4) and (5)), 13-40-107.5 (all), 13-40-112, 13-40-113, 13-40-113.5, 13-40-115, 13-40-122(1)-(2.5), 13-6-410; 30-1-104 (all of (1), (1.5), (2)), 30-1-105.5, 30-1-106, 30-1-109, 30-1-116. C.R.C.P. 304(c), (e) and 343(i) from `rules/lexis/`. Federal: `~/court-corpus-build/CO/federal/usc-15-9058.htm` (CARES Act § 4024(c)) and `~/court-corpus-build/CO/opinions/2023CO24-23SA34-arvada-village-gardens-v-garate.pdf`.
- **Court and sheriff documents read in full:** `adams-county.txt`, `location-justice-center.txt`, `virtual-courtrooms.txt`, `webex-all-divisions.txt`, `legal-clinics-2026.raw.txt`, `sheriff-civil-process.txt`, `sheriff-service-information-form.txt`, `sheriff-civil-fee-schedule.txt`, `sheriff-eviction-information.pdf.txt`, `sheriff-eviction-information.txt`. Also the Broomfield page's transcript paragraph, to check that the transcript-email line covers the whole district. It does.
- **`rule` field (check 4).** No process words. **Office questions (check 6).** None.

---

## SERIOUS

### crt-co-adams-sheriff-notice-periods: SERIOUS

**Source.** 15 U.S.C. 9058(c) (`federal/usc-15-9058.htm`):
> The lessor of a covered dwelling unit— (1) may not require the tenant to vacate the covered dwelling unit before the date that is 30 days after the date on which the lessor provides the tenant with a notice to vacate

Arvada Vill. Gardens, LP v. Garate, 2023 CO 24, ¶ 17 (`opinions/2023CO24-23SA34-arvada-village-gardens-v-garate.pdf`):
> A landlord of a property covered by the CARES Act must give thirty days' notice before filing for FED in Colorado. Because Landlord did not do so, the action is dismissed.

VERIFIED `crt-co-cares-30-day-notice` states both points: "a landlord of a covered property must give 30 days' notice before filing an eviction (forcible entry and detainer) case; the court dismissed a case filed 23 days after a ten-day demand (2023 CO 24)."

**What the row says.** Round 1 added: "At a property covered by the federal CARES Act, the tenant can't be required to vacate before 30 days after a notice to vacate (crt-co-cares-30-day-notice, crt-co-cares-covered-property)." The "For a landlord" sentence then speaks only of 13-40-104(1)(d): "a three-day rent demand meets 13-40-104(1)(d) only for a nonresidential or employer-provided housing agreement; for any other residential tenancy it is too short."

**Problem.** The row gives the federal text but leaves out the Colorado holding that controls when the case can be filed. Read alone, the sentence says the 30 days limits only the move-out date. A landlord could serve a 10-day demand, file on day 11 and expect to have the tenant out by day 30. That is the case the Colorado Supreme Court dismissed (filed 23 days after a ten-day demand). This is the row a landlord uses to choose a notice period, so it is serious, even though the pointed-to statewide row is correct. The row understates that statewide row (check 8). The landlord sentence also gives a minimum that is wrong at a covered property.

**Fix.** Replace the sentence "At a property covered by the federal CARES Act, the tenant can't be required to vacate before 30 days after a notice to vacate (crt-co-cares-30-day-notice, crt-co-cares-covered-property)." with:
> At a property covered by the federal CARES Act, the tenant can't be required to vacate before 30 days after a notice to vacate, and in Colorado the landlord must give that 30 days' notice before filing the eviction (15 U.S.C. 9058(c); Arvada Vill. Gardens, LP v. Garate, 2023 CO 24, ¶ 17; crt-co-cares-30-day-notice, crt-co-cares-covered-property).

Replace "For a landlord: a three-day rent demand meets 13-40-104(1)(d) only for a nonresidential or employer-provided housing agreement; for any other residential tenancy it is too short." with:
> For a landlord: a three-day rent demand meets 13-40-104(1)(d) only for a nonresidential or employer-provided housing agreement; for any other residential tenancy it is too short, and at a CARES Act covered property no notice shorter than 30 days will do.

In `citation`, add "15 U.S.C. 9058(c); Arvada Vill. Gardens, LP v. Garate, 2023 CO 24".

The rest of the row checks against the statute: the (d), (e), (e.5) and (j) periods with their three-day and five-day variants, (d)'s no-waiver sentence, (j)'s specific-conduct description, 107.5(4)(a), the part 13 sentence, and the sheriff quotes.

---

## MINOR

### crt-co-adams-fed-no-local-notice: MINOR

**Source.** `virtual-courtrooms.txt`: "You will not be allowed to appear for court virtually without prior approval from the court." C.R.S. 13-40-113.5(1)(a): either party "may elect to change how the party or witness intends to participate by contacting the court; except that, if a party or witness contacts the court within forty-eight hours of the scheduled appearance, the court has discretion whether to approve". VERIFIED `crt-co-form-jdf105-remote-48-hours`: the form "says to file it at least 48 hours before an event or the court can reject the change."

**What the row says.** Round 1 added: "so the cautious course is to attend at the return date and time in the summons, in person or remotely."

**Problem.** "Or remotely" with nothing more tells a landlord they can simply join the WebEx room. The court's page says no virtual appearance without prior approval. The statewide route is to choose remote attendance on JDF 105 at least 48 hours ahead, and the sibling row `crt-co-adams-virtual-prior-approval` says so. As written, the cautious course isn't the cautious one.

**Fix.** Replace "so the cautious course is to attend at the return date and time in the summons, in person or remotely." with:
> so the cautious course is to attend at the return date and time in the summons, in person or, after choosing remote attendance on JDF 105 at least 48 hours ahead, remotely (crt-co-form-jdf105-remote-48-hours, crt-co-adams-virtual-prior-approval).

### crt-co-adams-sheriff-service-fees: MINOR

**Source.** C.R.S. 30-1-104(1)(j):
> For levying execution or writ of attachment, besides actual custodial and transportation costs necessarily incurred in counties of every class, mileage, as described in paragraph (h.5) of this subsection (1), and actual expenses;

**What the row says.** "(j) (levying execution: mileage and actual expenses)".

**Problem.** The parenthetical describes what (j) allows and drops the custodial and transportation costs, which come on top. A landlord levying execution can be charged them.

**Fix.** Replace "(j) (levying execution: mileage and actual expenses)" with:
> (j) (levying execution: actual custodial and transportation costs, plus mileage and actual expenses)

Round 1's 30-1-105.5(2) sentence matches the statute as read.

### crt-co-17jd-collect-judgment-clinic: MINOR

**Source.** `legal-clinics-2026.raw.txt`, the collection column: "DATES ARE BELOW: FEBRUARY 4 MARCH 4 APRIL 1 MAY 6 JUNE 3 AUGUST 5 SEPTEMBER 2 OCTOBER 7 NOVEMBER 4 DECEMBER 2".

**What the row says.** "its 2026 dates run February 4 to December 2 (none in January or July). Its last 2026 date was December 2, and the flyer lists no 2027 dates."

**Problem.** Round 1's replacement repeats the December 2 date from the sentence before it (check 7: no repeats).

**Fix.** Replace "Its last 2026 date was December 2, and the flyer lists no 2027 dates." with:
> The flyer lists no 2027 dates.

The Zoom/Webex wording matches the flyer: the header says "Virtual Clinics are through Webex", and the collection column says "Virtually (Zoom)".

---

## OK rows

| id | What was checked |
|---|---|
| crt-co-adams-courthouse | Round 1 fix applied correctly ("the page says, in Spanish, that interpretation services are offered at the same number"). The address, window and phone hours, fourth-Wednesday closure and mailing address match `adams-county.txt` and `location-justice-center.txt`. The pointers to JDF 100, CJD 11-01 and CJD 06-03 match those rows. |
| crt-co-adams-fed-returns-webex | Round 1 fix applied. The room, meeting number and link match the sheet (rev. 10.18.26). The virtual courtrooms page has no evictions room, and Divisions 2 and X1 use other numbers, so "for most divisions" is right. The remote-participation pointers match. |
| crt-co-adams-virtual-prior-approval | 13-40-113.5(1)(a) is stated with its 48-hour discretion. 343(i) reads "Remote appearances in residential eviction proceedings are governed by C.R.S. § 13-40-113.5". The row says which controls, and its district court and other-case split matches co-cjd-23-03-trials-in-person. The JDF 105 and 355(c) pointers are correct. |
| crt-co-adams-court-resource-center | Address, hours, closure, phone, email, scheduling and links match `adams-county.txt`. The co-cjd-13-01 summary matches. |
| crt-co-adams-sc-no-local-info | "Information to come." is verbatim, and no small claims material exists in any saved Adams source. Every statewide pointer matches its VERIFIED row. The cautious course is stated. |
| crt-co-adams-sheriff-service-request | Round 1 fixes applied. 30-1-116(1)'s "Except as provided in section 30-1-106" and 30-1-106(2)'s billing accounts are stated correctly. 304(c) is scoped to county court. The full mailing address matches the page footer. Payment methods, the Adams-only addresses, the date-of-birth fields, the no-guarantee line and the emailed returns all match the page and form. |
| crt-co-adams-sheriff-writ-fee | Round 1 fixes applied. (gg)'s cap, its two-hour exception, the accounting sentence, the once-per-location transportation charge and (2)'s "actual expenses" definition all match the statute. The 30-1-106 exception and the 30-1-109 fee bill are correct. "Prepay" and "accounting" no longer conflict. The "for the courts" sentence is right ((h.5)(II) zip-code mileage reaches "the service of any writ", so the mileage point really is open). |
| crt-co-adams-sheriff-writ-execution | Every sentence matches `sheriff-eviction-information.pdf.txt`. 13-40-122(1)(c) has the county sheriff's office execute, and (2) gives immunity for following "the lawful directions of the officer", so the practice and the statute fit together. The timing, 49-day, immunity and pets pointers match. |
| crt-co-adams-sheriff-summons-service-sheet | Round 1 fixes applied: "three-day rent notice meets the statute only for a nonresidential or employer-provided housing agreement", and 13-40-115(1)-(2). The next-business-day mailing and victim-survivor personal service match 13-40-112(1)-(2). The seven days matches (3). 304(c) has no family bar. The point that C.R.C.P. 4 applies in district court is kept to county court. (At a CARES property the 30 days applies too; that is reached through the notice-periods row the sentence points to, once the SERIOUS fix above is applied.) |
| crt-co-17jd-transcripts-no-audio | Round 1 fix applied: the contradiction is gone, and the statute and the "for the courts" point stand in separate sentences. 13-6-410 is quoted correctly. The Broomfield page repeats the transcript email and the no-audio line, so filing at the district layer is right. The pointer to crt-co-kc-ao-2016-a-2-transcripts is described accurately. |

---

## Not checked

- **C.R.C.P. 4** (district court service) isn't on disk. The sheet's "not an immediate family member" line wasn't checked against it. The row keeps its statement to county court (304(c)).
- **Adams County Resolution 2014-116** isn't on disk. The $200 writ fee and the mileage table weren't checked against it.
- **Statewide VERIFIED rows pointed to** were read only for what they say, not re-checked against their own sources. The exception is the CARES row, whose statute and opinion I read for the SERIOUS finding.
- **Sources the drafter didn't fetch:** the Spanish sheriff form, the Prohibited Items sheet, and the statewide transcript and records request forms.
