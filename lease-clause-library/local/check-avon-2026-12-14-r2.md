# Avon town (GEOID 0804110): independent check, round 2 (2026-12-14)

Scope: the 15 Avon rows in `local-clauses-CO.csv` (ids ending `-avon`) and their lines in `citations-local-CO.csv`. First, every passage round 1 changed (the log's "Avon town: round 1 applied (2026-12-14)", "Rows whose text changed"), read against its cited source in `~/local-corpus-build/CO/avon/`. Then a lighter pass over all 15 rows. Parent rows were read through `library.py`. I edited no row, made no web request and ran no backend tests. I did not draft, apply or check round 1.

**Result: 0 serious and 3 minor findings.** Every round 1 finding is resolved. Round 1 introduced no new error: no dropped exception, no may/must or and/or flip, no sentence wider than its source and no research note in a bodyText or title. The three minors are small wording fixes: one in a round 1 passage (m1) and two from the lighter pass (m2, m3). After a fix, m1 and m2 leave their rows waiting on Municode anyway, so neither changes a row's closing. m3 is the only open fix on a row that can close.

## Sources read on the image

- **STR overlay map** (`raw/dc-25446-STRO-map.pdf`): I rendered the full sheet at 60 dpi and read the legend, and read the drafter's 300 dpi crop (`derived/stro-map-east-300dpi.png`).
  - Solid orange is "Restricted - ... Subject to 15% Cap"; orange with a grid is "Unrestricted - Properties NOT Subject to the 15% STR-Full License Cap".
  - A gridded block between I-70 and the rail line lies east of and outside the Town Core outline, so round 1's m1 reading is right.
  - The PDF title metadata is "STR Proposed 8-28-26" (August 28, 2026), as the notes say.
- **Ordinance 22-13, PDF page 8** (`derived/ord-22-13-8.png`): 8.14.060(a) as amended. The struck words "by and through an owners' association or a common service for the multi residential properties" confirm that the shared-dumpster bullet (m6) is right. The amended first sentence names only residential owners' associations and commercial properties. The exemption still reaches only properties *without* a common service. So a landlord-owned building with a common dumpster and no association falls in neither sentence.

## Round 1 findings: resolved?

- **S1 (lodging, business license): resolved.**
  - `txt/211__Sales-Tax.txt` line 10 says "The tax is also levied on the price paid for the leasing and rental of accommodations located in the Town." with no stay length. Line 15 says the license comes "prior to opening your business or making any sales in Avon. There is no fee". Line 18 points to 3.08 for sales tax.
  - Both rows state these as written and leave the long-lease question to 3.08.
  - The added clause in the lodging row ("that keeps it outside the short stays these pages describe, but not clearly outside the sales tax") is right and needed.
  - "Colorado's own sales tax doesn't reach ordinary residential rent" matches the first sentence of the parent `edu-rent-tax-co`.
  - "Avon collects its own sales tax, so the state rule doesn't settle the town's" is right for two reasons:
    - The parent extends the 30-day exemption only to "a local sales or use tax that piggybacks on the state tax".
    - Avon licenses, collects and takes returns itself through MuniRevs (lines 14 to 17), with a separate pointer to the state license (line 19).
  - A further support, already quoted in the row: the Accommodations Tax page calls a short-term rental "six months or less" in its forfeited-deposit sentence (`txt/692__Accommodations-Tax.txt` line 10), so the town's own pages don't hold to one 30-day line for taxes.
- **S2 (household): resolved.**
  - The 7.08.010 text (`txt/dc-26305-Ord-26-05-wildfire.txt` lines 1114 to 1121) matches the row word for word, and so does the household definition (lines 891 to 896).
  - The adoption on May 12, 2026 is on lines 188 and 189. The June 12, 2026 effective date is on the Wildfire Prevention page, line 10.
  - The title and lead-in now present the limitation as a definition.
  - The course states that where the code applies it is unread. It quotes the definition's own fair housing proviso.
  - The pointer to `edu-children-occupancy-co` fits. That row allows a neutral cap taken from a local building standard and applied to everyone alike, and the Avon row doesn't contradict it: it asks for a fair housing check before turning a household away, and it forbids nothing.
- **m1 (short-term rentals): resolved.** See the map above. `txt/2108__Short-Term-Rentals.txt` line 16 ("Unaddressed payments are subject to a late fee after two weeks.") and line 44 (3.28.020) match, and so does `derived/achp.txt` line 693 (3.29.020).
- **m2 (transfer tax): resolved, but the departure on the section number is wrong (see m1 below).**
  - The checker's text read "the code's definition (section 3.12.020)". The applier wrote "chapter 3.12" because the summary "names only 'the Avon Municipal Code'".
  - But the Primary Residence Exemptions page itself says the property "must meet the definition of a Primary Residence as provided in section 3.12.020" (`txt/2126__Primary-Residence-Exemptions.txt` lines 52, 63 and 71).
  - "Chapter 3.12" isn't false, only less precise, so this is minor.
  - The other two departures are right:
    - Keeping "with the intent to return" follows `txt/dc-19996-primary-residence-def.txt` line 8.
    - "(get it before the lease starts)" is a course: the summary doesn't time the approval.
  - "if the application asks for it" stands for line 53's "if indicated on the application". It is acceptable.
  - The one- and three-year liens are confirmed:
    - Section 17: one full year (line 55).
    - Section 19: "Promissory note and lien will not be released for three (3) years" (line 75).
    - The summary table gives 1, 1 and 3 years.
- **m3 (Mi Casa remedies): resolved. The applier's split is right and the checker's text was wrong.**
  - Section 9.F (`derived/micasa.txt` 349 to 354) makes amounts from a lease to a non-Eligible Household, or from STR, non-primary-residence or second-home use, "a material requirement of curing the notice of default".
  - Section 10 (355 to 370) makes the in-lieu demand ("in lieu of the $300 daily liquidated damages") only for "any lease or use of the Property as a Second Home, non-primary-residence or Short Term Rental".
  - The checker's version tied the in-lieu demand to a non-Eligible Household lease, which section 10 doesn't name. The row now states each section as written. The 9.F sentence names only the non-Eligible Household case, but the section 10 sentence covers the other uses, so nothing a landlord needs is lost.
- **m4 (deed-restricted conditions): resolved. "Subject to a one-year limit" is the right reading.**
  - Chapter 8 E (`derived/achp.txt` 928 to 930) reads "subject to the one (1) year limit while the Unit is listed for sale". It doesn't say what the year measures, so the checker's "for up to one year" would have read more into it.
  - The inspection sentence matches section 7 (`micasa.txt` 276 to 283): reasonable cause, 8 a.m. to 5 p.m. Monday through Friday, 24 hours' written notice, posting on the door.
  - The 120 percent rule and "or as ... otherwise" match 4.B (221 to 222).
  - The eligibility addition matches the "Eligible Household" definition (239 to 241) and Chapter 4 B ("as of the date of purchase or occupancy").
  - The voluntary-replacement wording matches the Replacement Program page (`txt/2539__Deed-Restriction-Replacement-Program.txt` line 3, "available for voluntary adoption", and line 4, approved 2025). The wording also holds for the page's limit to four named projects.
- **m5 (recycling leftovers): resolved.** The 8.14.030(b)(3) quote matches (`txt/dc-22782-Ord-22-13-recycling.txt` 251 to 253), and the exception is to the hauler registration (225 to 238), as the row says.
- **m6 (shared dumpsters): resolved.** `txt/2439__Requirements.txt` lines 5 and 10 match. The page also says "Homeowners and associations that arrange shared trash services for multi-family homes will be required to register and offer recycling services"; the row's cautious course already covers that.
- **m7 (code currency): resolved. Treating 25-06 as set for hearing is right.**
  - `txt/notice-4798-2nd-ord-25-06.txt` is a "NOTICE OF PUBLIC HEARING" (hearing September 9, 2025; posted August 28, 2025), not a notice of adoption.
  - The saved archive notices of adoption ("final") begin with 26-12, and none is for 25-06. A hearing notice doesn't prove adoption, so the rows' wording is the accurate one.
  - Observation, no change: the Wildfire Prevention page is undated, but it describes Ordinance 26-05 taking effect June 12, 2026 (line 10). The page was therefore written after 25-06's hearing. Whether its 8.08 and 8.16 text was refreshed is still unknown, so the caution stays and the row still waits on the codified chapters.
- **m8 (penalty paragraph): resolved. The narrower sentence is right and the checker's was too wide.**
  - The policy (`txt/dc-26381-private-parking-lot-policies.txt` lines 3 to 9 and 35 to 38) speaks of "Violations for any laws in Title 9" and of operating a private parking lot out of compliance. It says nothing of "other violations" in general.
  - The row quotes the misdemeanor sentence exactly and names its subject. All nine rows carry the identical sentence, and each has a READ line for 26381.
- **m9 (open burning): resolved.** `txt/2500__Wildfire-Prevention.txt` line 78 ("provided such burning may be done without hazard to the community") and line 84 ("Before beginning any landscaping or tree work, please consult the Planning Department") match.
- **m10 (weeds): resolved.** `txt/FAQ.txt` line 243 matches: "In most cases" and the town or LID exception.
- **m11 (property maintenance): resolved.**
  - `txt/FAQ.txt` line 134 ("application fee three (3) times the amount of the original fee") and the Wildridge page line 14 ("landscaping, decks, color changes") match.
  - The FAQ says "all minor projects must be applied for and approved" and defines a minor project as "any project which modifies the exterior". The row's "Any project that changes the outside of the property needs the town's approval first" follows that.
- **m12 (booting): resolved in substance, with a subject that is too wide (see m3 below).**

## Findings

### Serious

None.

### Minor

**m1. Transfer tax: the code pointer should be the section the town's page names** (`edu-real-estate-transfer-tax-avon`; round 1's m2 departure).

- The Primary Residence Exemptions page names section 3.12.020 for the definition three times (`txt/2126__Primary-Residence-Exemptions.txt` lines 52, 63 and 71), so the applier's stated reason for "chapter 3.12" doesn't hold.
- **Fix:** replace "That is the town's summary of the definition; the code's own text is in chapter 3.12, on Municode only." with "That is the town's summary of the definition; the code's own text is section 3.12.020 (the Primary Residence Exemptions page points there), on Municode only."

**m2. Street parking: a town page gives a different limit for the frontage permission** (`edu-street-parking-avon`; lighter pass).

- The Public Parking page (`txt/935__Public-Parking.txt` lines 44 and 46) describes 10.14.020's permission as "not in excess of seven (7) days".
- The Wildridge Subdivision page's reminders (`txt/2341__Wildridge-Subdivision.txt` line 17) describe the same permission (Police Department, 24 hours ahead, "a street fronting the property") as "for a period of time not in excess of six hours".
- The row gives only the seven days. Since 10.14.020 is unread, the conflict should be stated.
- **Fix:** in "Park at home", after "(section 10.14.020, as the Public Parking page describes it)" and before the period, add "; the Wildridge Subdivision page describes the same permission as lasting "not in excess of six hours", so ask the Police Department how long yours runs". Add a READ citation line for the Wildridge page (https://www.avon.org/2341/Wildridge-Subdivision) to this row.

**m3. Booting: the signage rules bind the booting company, not the lot owner** (`edu-booting-towing-avon`; round 1's m12 text).

- The document is the "RULES AND REGULATIONS GOVERNING PARKING ENFORCEMENT COMPANIES" (`txt/dc-21879-tow-boot-regs.txt` line 1). Its Signage items (lines 110 to 113) bind the Licensee.
- The row says "the town's booting rules require following the sign rules ... and replacing damaged or faded signs" right after a sentence addressed to "your lot". A landlord would read that as their own duty, which is wider than the source.
- **Fix:** replace "and the town's booting rules require following the sign rules the Community Development Department approved and replacing damaged or faded signs within a reasonable time (Rules, Signage)." with "and the town's rules for booting companies require the company to follow the sign rules the Community Development Department approved and to replace damaged or faded signs within a reasonable time (Rules, Signage), so agree in writing who keeps your signs up."

## Lighter pass over all 15 rows

I read every title and body again for flips, dropped conditions and team notes. Spot reads against the sources:

- **Short-term rental, lodging:** STR page lines 4, 10, 16, 21 and 26 to 31; Accommodations Tax page lines 4 to 10. They match, including "less than thirty (30) days" and the 10 percent breakdown.
- **Household:** 7.08.010, above.
- **Sidewalk snow:** the December 2026 newsletter (`txt/dc-26797-december-2026-newsletter.txt` lines 80 to 93: 8.24.110, 5.20.010, $35, flashing light, name, no pushing onto streets or against hydrants or boxes, sight lines) and the Plowing page line 4. They match.
- **Penalty paragraph:** Notice of Adoption 26-12 (`txt/notice-5025-final-ord-26-12.txt`): 7.04.170, 1.09.030(a)(1) and (2), posted 11/11/2026. It matches.
- **Booting:** Operations items 1 to 3 match. The Private Parking Lot Signage Policies require conformance with "Ordinance 26-04" (Private Parking Lots, final passage in the archive, `txt/archive-amid41.txt` lines 145 and 149). The row cites the later 26-12, which amended chapter 5.14. Leaving out 26-04 is fine.
- **Accessory dwelling, pets, property maintenance, noxious weeds, deed-restricted (unchanged passages):** I found nothing new.

No bodyText or title carries a research note, process word, rule number or row id. Every round 1 change has its citation line in place, including the 211 READ line in both S1 rows, 26381 in the nine penalty rows, 4798 in recycling and fire, 2539 in deed-restricted, 2341 in property maintenance and the FAQ in booting.

## Answers to round 1's questions for round 2

1. **S1:** fair, and the "Avon collects its own" sentence is right against `edu-rent-tax-co`.
2. **S2:** yes, it is presented only as a definition, and the fair housing caution and pointer are right.
3. **m3:** yes, the split is the right reading.
4. **m4:** yes on "subject to a one-year limit" and yes on the voluntary-replacement wording.
5. **m7:** yes, a hearing notice alone doesn't show adoption.
6. **m8:** yes, the narrower sentence is right.
7. **m2:** the conditions and the course are right, but the pointer should be section 3.12.020 (m1 above).
8. **Flips:** no new may/must or and/or flip.

## Closing, row by row

| Row | Closing |
|---|---|
| `edu-household-occupancy-avon` | VERIFIED now (Ordinance 26-05, adopted text). |
| `edu-accessory-dwelling-avon` | VERIFIED now (Ordinance 26-05, read on the image in round 1; no findings in either round). |
| `edu-deed-restricted-rentals-avon` | VERIFIED now (the 2025 Policies and the two forms, stated as forms; the Eagle County rent tables are referred to, not quoted). |
| `edu-sidewalk-snow-avon` | VERIFIED now (8.24.110 and 5.20.010 as printed in the December 2026 newsletter). |
| `edu-booting-towing-avon` | VERIFIED after m3's fix (the 2022 rules and the 2026 policy). |
| `edu-short-term-rental-avon` | Stays NEEDS_REVIEW: Municode 5.04.050 (and 5.04.090 to 5.04.120), the definition in 3.28.020 or 3.29.020, 7.20.090; Laserfiche Ordinances 25-10 and 25-12. |
| `edu-lodging-tax-avon` | Stays NEEDS_REVIEW: Municode 3.08, 3.28, 3.29. |
| `edu-real-estate-transfer-tax-avon` | Stays NEEDS_REVIEW after m1's fix: Municode 3.12 (3.12.020, 3.12.060); Laserfiche Ordinance 26-09. |
| `edu-business-license-avon` | Stays NEEDS_REVIEW: Municode 5.04 and 3.08. |
| `edu-street-parking-avon` | Stays NEEDS_REVIEW after m2's fix: Municode 10.14.020 (which settles seven days or six hours). |
| `edu-noxious-weeds-avon` | Stays NEEDS_REVIEW: Municode weed, nuisance and right-of-way sections (unnamed on the town's pages). |
| `edu-pets-avon` | Stays NEEDS_REVIEW: Municode chapter 6.04. |
| `edu-property-maintenance-code-avon` | Stays NEEDS_REVIEW: Municode Title 15 (the 2021 IPMC adoption and amendments). |
| `edu-recycling-trash-avon` | Stays NEEDS_REVIEW: Municode 8.14 as codified and 8.32; Laserfiche Ordinance 25-06. |
| `edu-open-burning-fireworks-avon` | Stays NEEDS_REVIEW: Municode 8.08 and 8.16 as codified (and 9.40.050); Laserfiche Ordinance 25-06. |

No round 3 is needed. The three minor fixes can be applied and read back at sync (rule 80). Five rows close now or after m3's fix; ten wait on Municode or Laserfiche.
