# [Local law] Cañon City city (GEOID 0811810): independent check, round 2 of at most 3 (SOP rule 80)

*Checked 2026-12-10 by Claude Code, a fresh agent that didn't draft the rows or run round 1. Read-only on the repo apart from this report. Nothing was fetched from the web. The fixes are in an apply script in the checker's scratchpad (see the end); nothing has been applied. Status and last_checked are left alone.*

## Result

- **Serious findings: 1.** The marijuana row gives only the per-person plant limits and tells the landlord to hold the tenant to "the code's limits". It leaves out the twelve-plant limit for a residence, which the city's own handout prints and which state law backs with an offense for anyone who "knowingly allow[s]" more (s1).
- **Minor findings: 4** (m1 to m4). All change landlord-facing words; two add a citation line.
- **Is the round clean?** No. Round 3 is needed.
- **Round 1's edits as applied: all hold** (see "Round 1's edits, read fresh").
- **Closing question:** on the Montrose round 3 test, 4 rows can be VERIFIED on dated city sources once this round's fixes hold (water, marijuana, contractor, property maintenance code). The other 7 wait on needs-taylor item 54. This is stricter than round 1's view; the reason is set out under "What can close".

## What was read

- `docs/local-law.md` (procedure, overlap, "no questions to clerks"), the decision log's Cañon City sections ("drafting" and "round 1 applied"), "Targeted fix: the repair-notice sentence", and the Montrose (city) sections (drafting, rounds 1 to 3, with `check-montrose-2026-12-10-r3.md`'s code-currency section). Also the Greenwood Village and Alamosa city round 3 entries (none of their rows closed while the code is unread) and Parker's (closed only after Municode was read in Chrome).
- `check-canon-city-2026-12-10-r1.md`, `check-repair-notice-2026-12-10-r2.md`, and needs-taylor item 54.
- **Rows:** the 11 rows ending `-canon-city` in `local-clauses-CO.csv`, found by id: all LANDLORD_EDUCATION, NEEDS_REVIEW, inactive, ADDS, jurisdiction 0811810. The file is LF only.
- **Citation lines:** the 119 lines for those rows in `citations-local-CO.csv` (CRLF throughout), including round 1's widened lines (29-35-403 with (4); the council packets with the December 7 minutes; 38-12-503) and its added 17.05.150.F line.
- **Corpus** (`~/local-corpus-build/CO/canon-city/`, read in `txt/`, `ocr/` and PDF metadata with `pdfinfo`):
  - UDC (dc-1970): 17.13 (Dwelling Unit, Family, Boarding or Rooming House, Portable Outdoor Storage Device, Primary Residence); 17.05.070.A and B; 17.05.140.B 1 to 10 and D; 17.05.150.D and F; 17.05.020(C) whole; Table 17.03.040.B against its header.
  - Handouts: dc-455 (marijuana, both the summary box and the code text), dc-467, dc-472, dc-474, dc-475.
  - Forms and documents: dc-209, dc-211, dc-749, dc-1314, dc-3498, dc-4004, ocr/dc-2148.
  - Pages: Code Enforcement, Animal Control Unit, Sidewalks, Building Department, 2018 International Codes, Contractor Licensing Information, Billing & Rate Changes, Zoning & Subdivision, and the FAQ answers each row uses.
  - The December 7, 2026 council packet's draft minutes of November 16, 2026.
- **Saved 2026 C.R.S., read whole:** 38-12-503 (1) to (4)(c); 38-12-505(1); 38-12-103(1)(a), (b); 29-20-111; 29-35-402(9), (21); 29-35-403; 12-115-116(1) to (4); 12-155-118(1) to (6)(a); 18-18-406(3)(a).
- **Parents** (`library.py join`, scratch copy, deleted): `edu-cannabis-co`, `edu-no-single-family-zone-lease-limit-rule-co`, `snow-removal`, `landscaping-irrigation`, `parking-vehicle-rules`. For the 18-18-406 point, also the VERIFIED `edu-home-marijuana-grow-fremont-county` and the other places' marijuana rows.

## Checks run

- **Quotes:** all 58 double-quoted passages of 12 characters or more in the 11 titles and bodies were found in `txt/`, `ocr/` or the saved C.R.S. (lowercase alphanumerics; `cc2/tools/qc.py`). After the fixes on a scratch copy: 59, all found.
- **Planted near-misses:** 32 pairs (`cc2/tools/neg.py`). Every near-miss is absent and every true form is present. Examples: "eight (8) persons" without "adult"; "four (4) or more rooms"; "sixty (60) days" in a boarding house; "two (2) off-street parking"; "six (6) months each year" without "calendar"; "R-L, R-1 and R-2 District"; "property owners to keep sidewalks" without tenants; "a written warning" without "verbal or"; "four dogs and cats"; "Cats are required"; water bills "in the name of the tenant"; "the owner or the lessee"; "jointly liable" without "and severally"; "2021 edition codes"; "30-day waiting period"; "oral permission"; "three hundred (300) square feet"; "shall not be liable"; "MUST BE NO MORE THAN 8 INCHES"; storage units "are permitted"; "may be legally severed"; "may be released"; "2 1/2 tons"; minimum fine of "one thousand"; "more than six marijuana plants on or in a residential property"; "sixteen (16) plants may be grown by or for such persons"; "per unit" for the storage device.
- **Research wording in titles and bodies:** none. The only borderline phrase, "isn't stated on the city's pages" (ADU), is the VERIFIED Montrose ADU row's own construction.
- **"only", "allows", "must", "never":** each one was read in context against its source. None is wider than the source, apart from s1's omission and m2.

## Round 1's edits, read fresh

- **s1 (property maintenance code), the habitability paragraph.** Read word for word against `edu-property-maintenance-code-alamosa`: identical except for the added clause "which counts a substantial lack of compliance with applicable building, housing and health codes, where the violation would materially interfere with the tenant's life, health or safety, as making a home uninhabitable (C.R.S. 38-12-505(1)(b)(XII))".
  - **38-12-505(1)(b)(XII):** the premises are uninhabitable if it "substantially lacks" "Compliance with all applicable building, housing, and health codes, the violation of which would constitute a condition that materially interferes with the life, health, or safety of the tenant". The clause matches.
  - **38-12-503:** read whole. (2)(a)(I), (II); (2)(b)(I)(A) 24 hours and (B) 72 hours "or otherwise"; (2)(b)(II), (III); (3)(a)(II)(A) fourteen days "or otherwise" and (B) seven days, both from "received notice"; (3)(b)(I) rebuttal; (3)(e)(I) governmental notice; (4)(a)(I), (II)(A), (B) at no cost. Each matches, the right time on the right condition. As the repair-notice round 2 found, leaving out (4)(a)(I)'s excuse and (3)(d)'s tolling makes the course stricter, which is the cautious course. 505(4)(l) is left out, as in the county rows (that report's o3). There is no elevator question here.
  - The citation line is correctly widened.
- **Household (m1).** Whether five or more separately leased rooms make a boarding or rooming house is "for the courts". What follows if they do is stated: approval where the table lists it as C, and 17.05.070.B.4's 30 days, quoted exactly. The course is one lease for the whole home. This matches the code and the Fremont County precedent.
  - **29-20-111(3), (4):** read whole (effective July 1, 2024). "based only on", (a) and (b), and home rule cities ("home rule or statutory city") are all kept. The row's reasoning that the cap of eight applies only to a group that "need not be related" stands.
- **ADU (m2).**
  - B.9.f: "only one water tap and meter and one sewer tap may serve" matches "Only one (1) water tap/meter and one (1) sewer tap shall be allowed to serve".
  - 29-35-403(4): "This section only applies to a parcel in a subject jurisdiction that is not an exempt parcel". 402(9) is read: no domestic water and sewage system or an inadequate well permit, a historic property outside a district, a floodway or 100-year floodplain. "On a parcel that isn't exempt" is right.
  - 402(21)(a) is exact. 403(2)(a), (b)(I) with its simultaneous-construction exception, (b)(II), and (3)(a), (b) match.
- **Water (m3, m4 of round 1).**
  - The December 7 packet carries the draft minutes headed "November 16, 2026 ... MINUTES". They record "Second Reading and Adoption, by title only, of ORDINANCE 19, SERIES 2026" and "Council Adopted, by title only, ORDINANCE 19, SERIES 2026 ... REGARDING WATER RATES". The bullet's "as the draft minutes of that meeting in the December 7, 2026 council packet record" is exact.
  - The title matches dc-749: information may be released and "changes in service may be ordered by any individual other than the property/account owner when the City receives the written permission of the property/account owner"; Tenant is one of the boxes.
- **Dogs (m5).** The title credits the FAQ. The added sentence matches its sources:
  - the FAQ has no date;
  - the 2021 UDC has no four-dog rule (only 17.05.040.F kennels and B.7);
  - the Animal Control Unit page and Resolution No. 2, Series of 2022 sell a "Dangerous Dog" license at $22.50, and the resolution's recital says "the City has revised its dog regulations".
  The lease advice holds either way.
- **Marijuana (m6, m7).**
  - (j)'s firewall rule is on "Any secured area within a garage or accessory structure".
  - (n)'s permit is for "an accessory structure used for growing", and no fee is charged.
  - (m) is quoted, and its lessee sentence is quoted whole.
  - The tenant paragraph keeps the natural reading, says whether the permission words reach a tenant "is for the courts", and advises written permission in the lease. 17.13 "Primary Residence" supports the reading.
  - Two gaps remain, found this round: s1 and m1.
- **Weeds (m8).** "that is, bagged and picked up with regular garbage collection" matches the handout's "(i.e., Bagged and picked up with regular garbage collection)".
- **Vehicles (m9).** "Interior" is in the title and the advice. 17.06.010.I.2(a) to (d) as printed in dc-475 are all kept.
- **Storage (m10).** The added sentence is right as far as it goes: one per lot; 30 days in any consecutive 12 months, with extensions; an approved hard paved surface; a site drawing; P in five residential columns (R-L, R-1, R-1A, R-2, R-3, against the header); the 17.13 definition. It still drops (3) and most of (4) (m2 below).

## Findings

### s1 (serious). Marijuana row: the twelve-plant limit for a residence is missing

**The fault:** the "Plants" bullet gives (C)(2)(a)'s six plants per person 21 or older and (b)'s twelve per patient or caregiver. The course then says "hold the tenant to the code's limits". Read together, a household of three adults could grow 18 plants, or two patients 24. Two sources the row already uses say otherwise:
- **The city's handout** (dc-455), whose code text the row relies on, says in its summary box: "if grown by or for multiple persons twenty-one (21) years of age or older residing in the same primary residence, a maximum of twelve (12) plants may be grown by or for such persons."
- **C.R.S. 18-18-406(3)(a)(II)(A)**, read whole: "Regardless of whether the plants are for medical or recreational use, it is unlawful for a person to knowingly cultivate, grow, or produce more than twelve marijuana plants on or in a residential property; or to knowingly allow more than twelve marijuana plants to be cultivated, grown, or produced on or in a residential property."
  - (B) excepts a local law that expressly permits more, for plants in an enclosed and locked space within the local limit, and the 25-1.5-106 medical exceptions.
  - (IV) makes a first offense a level 1 drug petty offense.
  - The "knowingly allow" words reach a landlord who approves the grow.

The drafter's note says the residence limit is "covered by the state row", but `edu-cannabis-co` states only six plants per adult. Other Colorado places' marijuana rows cite 18-18-406(3), among them the VERIFIED Fremont County row and Alamosa's.

**Fix:**
- In the Plants bullet, after "((C)(2)(a), (b)).", add: "The handout's summary adds that where plants are grown by or for more than one person 21 or older living in the same primary residence, no more than twelve may be grown there. State law separately makes it unlawful to knowingly grow, or knowingly allow, more than 12 plants on or in a residential property, unless a county, municipality, or city and county law expressly permits more and the plants are in an enclosed and locked space within the local limit; medical marijuana has its own plant-count rules (C.R.S. 18-18-406(3)(a)(II))." The second sentence is Alamosa's wording, which is Fremont County's VERIFIED wording with the city words added.
- In the course, "hold the tenant to the code's limits there" becomes "the code's limits and the twelve-plant limit there".
- Add a READ citation line for 18-18-406(3)(a)(II), and extend the handout line's notes.
- The handout's medical per-residence figures (eight and sixteen, under chapter 5.56) are not stated, because 5.56 is unread.

### m1. Marijuana row: (C)(2)(j) only in part

(j) requires the secured area to be "constructed with a firewall assembly of green board meeting the minimum building code requirements for residential structures and include material strong enough to prevent entry except through an open door". The row keeps only "a firewall assembly".

**Fix:** "...must be built with a firewall assembly of green board meeting the minimum building code requirements for residential structures, with material strong enough to prevent entry except through an open door;".

### m2. Outside storage row: the storage device's size and siting rules dropped

17.05.150.F also says:
- (3) no device may be greater than 20 feet long, 8 feet wide or 8 feet high;
- (4) it may not encroach on City property, City right-of-way, neighboring property or the sidewalk;
- (4) it sits "on an approved hard paved surface between the front property line and the rear building line of the principal building";
- (4) it is four feet to the interior side setback property line, "or upon the approval by the Zoning Administrator and as agreed upon by written consent by the neighboring property owner".

The row's list after the colon reads as complete, so a landlord could put the container in the backyard or on the sidewalk.

**Fix:** state (3) and (4) in the list (wording in the script). Extend the 17.05.150.F citation line's notes.

### m3. Property maintenance code row: a dated city document for the adoption

The adoption rests on two undated pages. The contractor licensing sheet (dc-209, PDF created April 21, 2026) says "The current adopted codes are the 2018 Editions of the IBC / IRC / IMC / IFGC / IECC/ IEBC / ISPSC and IPMC. Effective January 1, 2021." This is the dated basis the row needs to close (see below).

**Fix:**
- Add: 'the city's contractor application also lists the 2018 International Property Maintenance Code among "the current adopted codes" (Contractor Licensing Requirements)'.
- Add a READ citation line for dc-209.

### m4. Water row: "or the following business day"

The Billing & Rate Changes page says "All auto payments will be taken on the 20th of the month or the following business day." The row stops at "the 20th".

**Fix:** "on the 20th of the month or the following business day".

## Observations (no change)

- **o1. RV temporary use.** The RV handout also prints 17.05.150.D: a "Mobile Home and Recreational Vehicle, Temporary Use" (T in five residential columns), approved "only ... if an active building permit exists on the site". The code doesn't say the temporary use includes living in the RV, and the row's "never rent an RV out as a home" holds either way. If the current text of 17.05.150.D is read later, check whether it allows living in the RV during construction.
- **o2. Weeds, "and/or".** "To the Center of Alleyways and/or Adjacent Easements" became "to the center of alleys and adjacent easements". In a list of places to mow this means the same. Leave it.
- **o3. Handout dates are PDF metadata.** The landscape and storage handouts (July 2023), the RV handout (modified February 4, 2026), the marijuana handout (March 31, 2025) and the chickens handout (June 2024) carry no date on their face; the dates come from `pdfinfo`. Dated faces: dc-209 ("Effective January 1, 2021", created April 2026), dc-211, dc-1314 ("revised 07/2026"), Resolution No. 2 of 2022, the ordinances and the minutes.
- **o4. The city's link to the 2021 UDC.** The current Zoning & Subdivision page and the FAQ link dc-1970 as "the City's Unified Development Code (UDC) and Zoning Regulations (Title 17)", much as Montrose's page pointed to its project site. But the 2026 packets show Title 17 amendments the PDF lacks (EV charging, park uses and signs, motorcycle sales). The link is not proof of currency for 2021 to 2025, the years of HB 24-1007 and HB 24-1152.

## What can close (the closing question)

**The test applied.** These are the Montrose (city) round 3 lines (`check-montrose-2026-12-10-r3.md`, "Code currency"), the same as Parker's FAQ rows and every Greenwood Village and Alamosa city row:
- A row can be VERIFIED with its code unread when each rule it states rests on code text printed whole in a dated city document, or on the city's own dated instrument (an ordinance, a form, a fee resolution, minutes). The gap left is stated as residual risk.
- A row whose rule rests only on a city page's or FAQ's paraphrase of an unread section waits for the code. In such a row, who the rule reaches, its exceptions and its penalty are unknown, and attributing the paraphrase doesn't cure that.

Round 1 read the test more loosely ("every statement is attributed"). That reading would have closed Montrose's pets, junk vehicles and noise rows, which round 3 kept open. So I don't follow it for snow, weeds, storage, vehicles or dogs.

**Penalty paragraph (8 rows):** this is not a blocker. It rests on the Municipal Court page (court of record), the City Departments page (home rule), the February 25, 2020 fine schedule (1.28.010 named, no figure) and the statutes. It states no city figure.

| Row | Can be VERIFIED now? | What each sentence rests on |
|---|---|---|
| `edu-water-billing-canon-city` | **Yes**, after m4 | Owner pays: Ordinance No. 19, Series of 2025, Schedule D (bill text). Its adoption is from the Billing page ("During the Regular City Council meeting on December 1, 2025, City Council approved a change to water billing and rates. Effective January 1, 2026"). Ordinance No. 19, Series of 2026 was adopted November 16, 2026 (draft minutes, December 7 packet). Billing dates: the Billing page's dated statement. Who can act: dc-749, the city's own form (no face date; the current instrument). The FAQ's owner-name answer and the sewer district answer are undated, but attributed and backed by the ordinance and form. The deposit and transfer sentences are statute and parent. Chapter 13.08 stays a LEAD; the lien is stated only as the FAQ's reason. |
| `edu-home-marijuana-grow-canon-city` | **Yes**, after s1 and m1 | 17.05.020(C)(1) to (3) printed whole in the handout (PDF March 31, 2025), word for word the 2021 adopted text. The June to December 2026 packets touch no part of it. The 2022 to 2025 ordinances and the January to May 2026 packets are unread residual risk, as Montrose's 2025 gap was. The state sentence rests on 18-18-406, read whole. Chapter 15.56 stays a LEAD; nothing in the row turns on it. |
| `edu-contractor-license-canon-city` | **Yes** | Licensing, fees, ICC exam, 10-day wait and expiry: the city's own application (dc-209, "Effective January 1, 2021", PDF April 21, 2026) and renewal form (dc-211, "effective January 1st 2021", modified August 2025). These are the instruments through which the license is administered, not paraphrases. The 5.12 sentence is quoted from the application, and the row draws nothing from it about an owner's own work. The hiring questions are the city's advice, stated as advice. The permit list is from dc-3498 (modified April 2026). The DORA sentence is backed by 12-115-116 and 12-155-118, read whole. Chapter 5.12 stays a LEAD. |
| `edu-property-maintenance-code-canon-city` | **Yes**, after m3 | Adoption: dc-209 (April 2026) "The current adopted codes are the 2018 Editions ... IPMC. Effective January 1, 2021", with the Building Department page and the 2018 International Codes page. The row summarizes none of the code's content and tells the landlord to check against the 2018 edition. Any local amendments in the adopting ordinance are unread residual risk, as the notes say. The habitability paragraph is statute. Title 15 stays a LEAD. |
| `edu-household-definition-canon-city` | **No** | The 17.13 Family definition and 17.05.070.B rest on the 2021 UDC alone. HB 24-1007 gave the city reason to amend the cap after 2021, and 2021 to 2025 is unread. **Waits on** current 17.13 and 17.05.070.B (item 54), or the Agenda Center packets of 2022 to 2025 and January to May 2026 showing no amendment to them. |
| `edu-accessory-dwelling-canon-city` | **No** | 17.05.140.B rests on the 2021 UDC alone; the Supp. No. 13 table shows only that the use is still C. HB 24-1152 may have led to an amendment. **Waits on** current 17.05.140.B (item 54) or the same packets. The MPO fact isn't needed, since the course holds either way. |
| `edu-sidewalk-snow-canon-city` | **No** | The sidewalk duty ("property owners and tenants", "immediately") is the undated Sidewalks page's paraphrase of Title 12. The gutter rule is the undated FAQ's quote of 12.16.020. **Waits on** Title 12, 12.16.020 (item 54). |
| `edu-weeds-canon-city` | **No** | The 8-inch figure and its reach come from a handout (July 2023, metadata only) that names no section and says "should be". **Waits on** Title 8's weed sections (item 54). |
| `edu-outside-storage-canon-city` | **No** | The handout (July 2023, metadata) paraphrases 8.18.010, 8.34.010, 8.16.040, 8.30 and 17.03 in one line each; the 17.05.150.F sentence rests on the 2021 UDC. **Waits on** those Title 8 sections and current 17.05.150.F (item 54). |
| `edu-vehicles-rv-canon-city` | **No** | The RV, trailer and street bullets rest on 17.06.010.I.2, 3 and 12.26.030.C to E printed whole in the RV handout (modified February 4, 2026), which would pass. But the inoperable-vehicle bullet rests on the storage handout's one-line paraphrase of 8.30, the heavy-vehicle bullet on the undated FAQ's paraphrase of 12.26, and the ADU line on the 2021 UDC. **Waits on** 8.30, chapter 12.26 and current 17.05.140.B.8.b (item 54). Alternatively it closes if the lead session drops those two bullets and the ADU line. |
| `edu-dogs-canon-city` | **No** | The license fees rest on dated instruments (Resolution No. 2, Series of 2022; the form revised 07/2026, "in-City residents only"). But the license rule's reach, the four-dog and vicious-dog limits and the lease advice built on them rest on the undated Animal Control page and FAQ, which the 2022 recital says may be out of date. The ADU pets bullet rests on the 2021 UDC. **Waits on** chapter 6.08 and current 17.05.140.B.7 (item 54). |

**For item 54:** the water row now has a dated basis, and so do marijuana, contractor and the property maintenance code once this round's fixes hold. Item 54's "What's needed" list stands for the other 7 rows. Two additions: current 17.05.150.F (storage), and chapter 12.26 and 8.30 (vehicles). A route besides Municode is the city's own Agenda Center packets of 2022 to 2025 and January to May 2026 (round 1's lead). They could clear household and ADU if no ordinance touched 17.13, 17.05.070 or 17.05.140.

## Rule 80: passages for Claude Code to read after applying

- **`edu-home-marijuana-grow-canon-city`:**
  - The two new Plants sentences: against dc-455's summary box (the "multiple persons ... same primary residence ... twelve (12)" sentence) and C.R.S. 18-18-406(3)(a)(II)(A), (B), read whole in the saved 2026 title 18.
  - The course's "and the twelve-plant limit".
  - The firewall clause, against (C)(2)(j).
  - The new 18-18-406 citation line.
- **`edu-outside-storage-canon-city`:** the storage device list, against 17.05.150.F(1) to (5) in dc-1970.
- **`edu-property-maintenance-code-canon-city`:** the new contractor-application sentence, against dc-209's "General Information" bullet, and the new dc-209 citation line.
- **`edu-water-billing-canon-city`:** the Monthly bills bullet, against p_185.
- **Notes:** each edited row gets one dated "Check round 2" sentence.

## Apply script

`/tmp/claude-1000/s/073765674145/scratchpad/cc2/tools/apply-canon-city-r2.py`

```
python3 -I /tmp/claude-1000/s/073765674145/scratchpad/cc2/tools/apply-canon-city-r2.py --dry-run
python3 -I /tmp/claude-1000/s/073765674145/scratchpad/cc2/tools/apply-canon-city-r2.py
```

`--dir DIR` points it at another copy of `lease-clause-library/local/`; the default is the live folder.

**How it works:**
- It finds each row by id, exactly once, and proves it re-serializes byte for byte before editing.
- It finds each citation line by clause id and citation, exactly once, with the same proof.
- It refuses any edit whose old text isn't found exactly once in its field.
- It keeps LF in `local-clauses-CO.csv` and CRLF in `citations-local-CO.csv`, and refuses if either would change.
- Argparse refuses unrecognized arguments and doesn't accept abbreviations.
- Nothing is written on `--dry-run` or on any refusal.
- It never touches status or last_checked.

**Edits:**
- 10 row field edits in 4 rows: 6 in bodies, 4 notes sentences.
- 2 citation lines' notes extended.
- 2 citation lines inserted: after the marijuana row's 17.05.020(C) LEAD line, and after the property maintenance code row's 2018 International Codes line.

**Tested on a scratch copy** of the five files `check-local.py` reads, run with a copy of `check-local.py`:
- `check-local: OK` before and after.
- `--dry-run` left both files byte-identical.
- Only the 4 named rows changed, in `bodyText` and `notes` only (778 records; LF 7,502 before and after, no CR).
- The citations went from 3,413 to 3,415 records: 2 lines changed, 2 added, nothing removed, CRLF on every line.
- The quote check found 59 quotes in the edited bodies, all present.
- A second run refused ("old text found 0 times").
- `--bogus` and an extra argument were refused.
- The scratch copy was deleted.

The live files had more rows by then than when the rows were first read (other units appending). The script finds rows by id, so that doesn't matter.
