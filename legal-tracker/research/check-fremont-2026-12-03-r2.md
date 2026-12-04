# Independent check, round 2: Fremont County Court, Small Claims Division, 11th JD, Fremont County Sheriff

Staging file: `legal-tracker/research/staging/court-fremont.csv` (15 rows). I checked it on 2026-12-03 from disk only, with no fetches, and did not edit the CSV.

**Counts: 15 checked. OK 14, MINOR 1, SERIOUS 0.**

What I did:
- **Round 1's fixes.** I read all 11 edits logged under "Fremont rows: round 1" in `decision-log-CO.md` against their sources. They are accurate and grammatical, add no new error and drop no exception: 113(1)(b) "asserts"; the Thursday return "usually fits" (November 26 and December 24, 2026 are Thursdays, and so is December 10, the "@ 3:00" day); 113(4)(c) "after an answer is filed" ("After an answer is provided to the court"); the summons mailing tied to posting under 112(2), with mailing in every case given as the cautious course; 108(2)'s steps in full (written or actual notice, all reasonable efforts, three attempts, posting plus certified mail or a courier with proof of delivery); 116(1)'s exception and its citation change to 30-1-106(1)-(2); "Chief Justice Directive 05-03" (17-06 voids the district's own 05-03); "'@ 3:00'"; 17-02's scope ("all cases filed in the 11th Judicial District (JD) whether in District or County Court"). The notes record the round 1 pass on each changed row.
- **Quotes.** I split each quote on `[...]`, applied NFKC, folded curly quotes and dashes, and collapsed whitespace. I then searched for each piece in `courts/fremont/txt/`, the Douglas copy of the E-Filing for Non-Attorneys page, `rules/` and the C.R.S. 2026 titles. Every piece was found verbatim.
- **Sources read in full:** the county page, location page, Judges and Staff, Virtual Courtrooms, Self-Help page and its three flyers; the sheriff's Civil Process page, the fee and mileage schedule and the information form; directives 26-01, 18-03, 17-01, 17-02, 17-06, 16-04, 16-05, 08-03, 06-02 and 02-01; all eight listing pages (73 items, dated 1989 to 2026, matching the row).
- **Higher law read in full:** C.R.S. 13-40-108, 111, 112, 113, 113.5, 115, 117, 118, 120, 122(1); 13-6-410; 13-6-501(5); 30-1-104 (all of (1), (1.5) and (2)), 105.5, 106, 107, 108, 109 and 116. Also C.R.C.P. 306, 312, 411, 507 and 515 (Lexis pages on disk).
- **Related ids.** Every `crt-` and `co-` id in the rules and notes exists in `court-rules-CO.csv` or the staging files.

---

## FINDINGS

### crt-co-fremont-sheriff-writ-fee: MINOR (116(1)'s billing-account exception dropped, as round 1 fixed in the refund row)

C.R.S. 30-1-116(1):
> Except as provided in section 30-1-106, every officer shall collect every fee, as prescribed, for services performed by him or her in advance, if the same can be ascertained

C.R.S. 30-1-106(2):
> A sheriff shall have the authority to establish billing accounts for licensed attorneys and licensed collection agencies that have a principal office located in the state.

This row states the advance-collection rule without its opening exception. Round 1 restored the same exception in `crt-co-fremont-sheriff-refund-under-5`, so the two rows now state 116(1) differently. The sheriff's page also has the exception: "Appropriate Fees must be paid in advance unless a billing account has been set-up."

Replace:
> Fees are collected in advance where they can be worked out (30-1-116(1)), and anyone liable
with:
> Fees are collected in advance where they can be worked out, except for billing accounts a sheriff may set up for licensed attorneys and licensed collection agencies with a principal office in Colorado (30-1-116(1), 30-1-106(2)), and anyone liable

In `citation`, replace:
> C.R.S. 30-1-104(1)(gg), (2), 30-1-109, 30-1-116(1); 13-40-115(3), 13-40-122(1)
with:
> C.R.S. 30-1-104(1)(gg), (2), 30-1-106(2), 30-1-109, 30-1-116(1); 13-40-115(3), 13-40-122(1)

In `notes`, replace:
> C.R.S. 30-1-104, 30-1-109, 30-1-116, 13-40-115 and 13-40-122 read 2026-12-03
with:
> C.R.S. 30-1-104, 30-1-106, 30-1-109, 30-1-116, 13-40-115 and 13-40-122 read 2026-12-03

## OK

- `crt-co-11jd-which-orders-govern`: the four counties, the court's address, "No results found.", and the listing (eight pages, 73 items, 1989 to 2026) all match. No listed title is on evictions, county civil money cases or small claims. 26-01, 16-04, 17-02 (the round 1 scope fix), 02-01 and 17-06 are summarized correctly.
- `crt-co-11jd-cjd-18-03-recordings`: the round 1 fix is correct. 06-02's signing condition and its electronic recording are right. The 13-6-410 conflict is sized to small claims appeals. 411(b)'s 42 days, 117(1), 118 ("not perfected"; "shall affirm" on the appellee's motion) and 120 are right.
- `crt-co-11jd-cjd-17-01-cost-bonds`: the directive's text and C.A.R. 7's $250, as the directive states it, are right. 411(a)'s 14 days and its two bond conditions are right. "For the courts" is the right size, and the 118 deposit is kept separate.
- `crt-co-11jd-cjd-16-05-closures`: the fix is correct, and the directive's posting and rescheduling steps match. 306(a)(1)-(2) are right ("any other day except Saturday or Sunday when the court is closed"; forward and backward counting).
- `crt-co-11jd-cjd-08-03-district-efiling`: the fix is correct. The 08-03 scope, exemptions and pro se paper filing match. The 113.5(1)(b) "not a conflict" is right, since (1) is limited to "a residential action filed in county court".
- `crt-co-fremont-clerk-filing`: hours, lunch closure, phone, fax and the email limit match. The e-filing page's statements (DR and eviction only, "cannot be started in CCE", fee waiver, register and opt in) match. The 113.5(1)(b) mesh is left for the courts.
- `crt-co-fremont-fed-returns`: both fixes are correct. 13-6-501(5), 111(1), 113(1)(b), (4)(a) and (a.5) are stated with their exceptions. The judges and divisions match the staff page.
- `crt-co-fremont-money-returns`: the Monday return and 312(a)'s 63 and 14 days are right, stated as the VERIFIED Kit Carson, Pueblo and El Paso rows state them, with a pointer to the statewide row.
- `crt-co-fremont-remote`: the fix is correct. The page's prior-approval line, the meeting codes and the phone number match. The conflict with 113.5(1)(a) and (2) is sized to residential county court evictions.
- `crt-co-fremont-self-help`: the coordinator's details, the Ask an Attorney flyer, the Legal Resource Day flyer and the 2026 clinics flyer all match. The sheriff's no-legal-advice line matches too.
- `crt-co-fremont-sheriff-civil-service`: the office details, the 3:00 p.m. line, billing accounts and the fees match the page and schedule, and so do the Zone 1 figures and the inmate mileage. (h.5)(I)-(II), 105.5(1)-(2), (a.5) and (b.5) are stated correctly. The zone conflict is sized to one operational period.
- `crt-co-fremont-sheriff-refund-under-5`: the fix is correct and grammatical, and the citation has been updated. The conflict with 106(1) is sized right.
- `crt-co-fremont-sheriff-eviction-posting`: both fixes are correct. 112(1)-(4), 108(1)-(2), 115(1)-(2) and 306(a) are stated with their conditions. The landlord line is safe.
- `crt-co-fremont-sc-not-published`: the search result, the return dates and the $35 fee match. 507, 515(a) and 13-6-410 are right, and the magistrate sentence stays within the VERIFIED `co-rule-511-b-small-claims-magistrate`.
