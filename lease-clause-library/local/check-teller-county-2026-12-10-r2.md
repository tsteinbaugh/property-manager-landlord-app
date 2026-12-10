# [Local law] Teller County, unincorporated (GEOID 08119): independent check, round 2 (2026-12-10)

Checker: a fresh Claude Code agent, read-only on the repo apart from this report. Sources: the saved corpus (`~/local-corpus-build/CO/teller-county/`: `txt/`, `ocr/`, and `raw/building-code.pdf` for its metadata and a page 1 image), the 2026 C.R.S. title 30 text (`~/local-corpus-build/CO/_state/statutes/`), and the DR 1003 transcript and sales tax page for the lodging row. Nothing was fetched from the web. Status and last_checked are not touched.

## Counts and verdict
- Rows checked: 9 (all `-teller-county` rows), as they stand after round 1's script. Citation lines: 33, unchanged this round.
- Findings: **0 serious, 5 minor** (m1 to m3 change body text; m4 and m5 change notes only).
- **Not clean.** m1 to m3 each change what a row tells a landlord, if only slightly:
  - m1: the rabid-dog exception;
  - m2: counting units in a multi-family building;
  - m3: an exception left out of the short-term rental application.
- Fixes: 7 field edits on 4 rows (dogs body and notes, STR body and notes, septic notes, contractor notes). No citation edits. The script is `/tmp/claude-1000/s/073765674145/scratchpad/tc2/tools/apply_teller_county_r2.py`.
  - Tested on a scratch tree holding `check-local.py` and the five CO files it reads. All 7 edits applied, and only 6 cells changed (4 rows). Every byte before the first Teller County record is unchanged. The file still has 808 records, LF only, with no CR added. The citations file is byte-identical, and `check-local.py` says OK.
  - A second run refuses (old text found 0 times) and writes nothing. An unrecognized argument is refused (argparse, exit 2). A dry run against the live files passes.
- Quotes: I extracted the 21 double-quoted passages in the 9 bodies again with my own tool (`tc2/tools/quotes2.py`: alphanumerics only, ellipses split).
  - 20 were found in `txt/` or `ocr/`.
  - The 21st, the Building Code's "Owners or agents may not perform ..." sentence, runs across the page 5 footer. I read it whole at `txt/building-code.txt` lines 203 to 209, and it matches.
- Planted near-misses: 11 false forms, all absent:
  - "Leased properties shall be eligible"
  - "shall only be used for multi-family occupancy"
  - "used solely as a sleeping area for paying guests"
  - "open fires of every kind and type are permitted"
  - "Charcoal and pellet grills are permitted"
  - "The owner must not be responsible for maintenance of an OWTS"
  - "access to the property only"
  - "adoption, lease or otherwise"
  - "is permitted as long as commercial activity"
  - "Owners or agents may perform any work"
  - "six but less than 50"

## Round 1's edits, read again against the source
- **S1, dogs kennel threshold.** Holds.
  - LUR 8.3.S (`txt/lur-ch08.txt` lines 1610 to 1631; page 27, footer "Amended 04-24-25") reads: "A Conditional Use Permit is required for any kennel with six but less than 30, cats, or dogs as defined in the Teller County Animal Control Ordinance ..., over four months of age. Application for a Kennel Permit for 30 or more dogs requires a Special Use Permit".
  - The kennel definition is as the row gives it ("cares for overnight, boards, trains or breeds dogs or other animals for personal, public, private, recreation or business purposes"). The Kennel Permit handout prints the same text.
  - Ordinance #14 says the same at 2.20 ("a conditional use permit that is issued pursuant to the Teller County Land Use Regulations") and 10.1 (the offense for being "without any required Teller County KENNEL PERMIT"). Section 10's heading is "LEGAL NUMBER OF DOGS / LIMIT", which supports reading the permit as a number limit.
  - The five-in-all course is the cautious reading of "six but less than 30, cats, or dogs" (the text doesn't say whether cats and dogs are counted together). "May need" is the right strength. The text says "30 or more dogs", and the row's "30 or more" without "dogs" is a little loose. No edit, since the row gives no course for 30.
  - Section 10.5 was missed (m2).
- **M1, vicious and guard dog exceptions.** Not fully right; see m1.
- **M2.** Holds. 13.3.4 reads "to the extent provided in C.R.S. 24-34-803(5)", and 7.6 makes provocation "an affirmative defense to any charge for violation of Subsection 7.1".
- **M3 to M7, short-term rentals (Ordinance No. 23, OCR read whole).**
  - The title holds against 3(11), "STRs are not allowed in multi-family buildings".
  - The leased-property course holds (3(17)'s last sentence, quoted). It is hedged and gives the FAQ's reading as the county's.
  - The 60-day edit holds:
    - 2(3)(e) and 3(17) exempt "Existing STR Operators" from the 365 days without a time limit;
    - 8(2), 8(4) and 9(2) tie the cap exemption to an application within the 60-day grace period;
    - 8(5) makes unlicensed operation after the 60 days a violation.
  - 10(2) holds: the transfer "shall not interrupt the ownership period ... and shall not constitute a transfer or conveyance for purposes of this section".
  - 3(15) holds: items (a) to (i), all now in the body.
  - 14(2)(e) holds: "for a term not to exceed thirty (30) days, and for so long thereafter until reinstated".
  - 3(25) holds: "The licensee must be the owner of the property ... or the duly authorized officer".
  - HB 26-1239 holds. The 30-15-402 source note reads "L. 2026: (1) amended, (HB 26-1239), ch. 207, p. 1181, § 3, effective August 12", so the amendment is to (1) only, as the corrected citation line says.
- **M8, septic (Resolution 06-09-2026(20), `txt/owts-reg-802.txt`).** Holds.
  - 43.4.A has only items 1 to 3 (lines 1286 to 1395).
  - B.1 is the permit "Prior to installing, altering, or repairing".
  - B.7 is the repair permit (two business days, a reasonable period, an emergency use permit).
  - B.8 is change or expanded use, "where it has been determined that the existing OWTS is not sized".
  - 43.6.A.2.d, e, f, h and i are as the row now states them: h is "If a new home has unfinished areas"; i is 50 gallons "per additional bed", "intent ... to address short-term rental units".
  - 43.4.L.2.i reads "the OWTS has been inspected, per plan requirement".
- **M9, fire (Ordinance #17 and Resolution 09-28-2023(24), OCR).** Holds.
  - Item 9 reads "Open burning ... must be at least 50 feet ... away from any structure or other combustible materials".
  - Item 12 reads "Barbecues and pits must be at least 10 feet ... away from combustible walls or roofs or other combustible materials".
  - Item 13 reads "at least 25 feet away".
  - The "When is a permit not required" list exempts small grill and pit fires from the permit only, so the cautious course is right.
  - Application condition 3 reads "All open burning is prohibited in Teller County during a Red Flag Warning, Teller County Fire Ban, or Fire Restrictions as issued by the Teller County Sheriff's Office", which the row rightly gives as a permit condition.
  - 7.5 sets $100, $500 and "$1000.00 for each subsequent violation", matching the row.
  - Green Mountain Falls is now in the first paragraph.
- **M10, junk.** Holds. 2.7 defines "Owner" to include "any lessee, occupant, manager or person in control of the premises or property", and Green Mountain Falls is now in.
- **M11, camping.** Holds.
  - LUR 2.4.C.2 reads "limited to up to fourteen (14) days" (`txt/lur-ch02.txt` line 1051), and Ordinance No. 20 section 4's copy reads "fourteen (14) consecutive days".
  - 6.a and 6.b set the minimum fine on a penalty assessment, and 6.c doesn't.
  - There is one "Penalties." heading.
- **M12, contractor.** Holds.
  - Both section 101 sentences are as quoted.
  - Article I, B.1 gives the Board of Review "the power to make special exceptions to the building code or to interpret disputed language in the building code", reached on appeal.
  - The cautious course (a licensed or registered contractor for any work needing a permit on a rental) is stated in the body.

## Full pass over the 9 rows
Every row was read through against its source, with the "must", "only", "may not" and "never" in each title and body, and every penalty paragraph. Findings follow the pass.

- **Short-term rentals.**
  - The application list matches 4(2)(a) to (s), except that 4(2)(l)'s exemption was dropped (m3).
  - Self-certification matches 5(1)(a) to (l). The fees match 6(2) to (4).
  - The cap matches 9(1) to (5), with 9(4)'s January 1 count.
  - Advertising and the waitlist match 11(1)(a) to (c).
  - Penalties match 14(3) and (4) and 30-15-402(1) and (2)(a), read whole.
  - Eligibility matches 2(3)(a) to (f). No "only" is wider than its source.
- **Lodging tax.** No change. DR 1003's county table is "1 - 37 / 37" with no Teller entry, and the county's Sales Tax Information page gives 2.9 / 1 / 1.5 percent, 3.9 or 5.4 percent, and "issues all sales tax licenses for Teller County, except for the City of Woodland Park".
- **Dogs.** The rest is right:
  - the keeper definition (2.18, quoted), custody, premises (2.26) and control (2.9.1 to 2.9.5);
  - running at large (2.30), licensing (4.1, 4.2, 5.4, 5.5) and rabies (3.1, 3.2);
  - barking (7.1 to 7.6);
  - impound without consent for a vicious dog (11.2);
  - penalties: 16.1 ("notwithstanding" 18-1.3-503 and 30-15-102: $300, ninety days), 16.2, and 16.3's $30, $60, $150, $300 "within a 365 day period";
  - the Animal Control page's Cripple Creek and Victor sentence ("Residents of those cities should contact their local municipalities").
- **Septic.** 43.2.D (quoted with its ellipsis), 43.4.D, K, L (every exemption a to k, the 12 months, the six-month renewal, the winter waiver), M, O.2 and O.4, P, Q.1 and Q.2 ($50 a day), 43.14.A (quoted) and B all match.
- **Fire.** Section 1 (a ban only by resolution), 2 (quoted), 3 (the definition), 4, 5.1 (quoted), 5.4 and 7.1 to 7.5 all match. The fireworks line is quoted.
- **Junk.** Ordinance No. 21 matches:
  - 1.5.1 to 1.5.3;
  - 2.6, 2.8 and 2.9;
  - 3.1 (quoted), 3.2, 3.3, 3.4 (the incinerator sentence is left out on purpose, as the notes say) and 3.6;
  - 4.1, 4.2.1 and 4.2.2;
  - 5.2, 5.3 ($250, $500, $1,000) and 5.5;
  - 6.2 (costs plus 5 percent, priority, 10 percent penalty after 30 days) and 7.1.
- **Camping.**
  - LUR 2.4.A.1 to A.11, B.1 and B.2, C.1 to C.4, D (D.1.c's last sentence quoted) and E match.
  - Ordinance No. 20 sections 3, 4 and 6 match. Section 4 sets out 2.4.A to C only, and the row says "repeats them".
  - LUR 1.15.B, B.1 to B.4 (the certified-mail notice, 10 days, the misdemeanor, separate days, withheld permits, injunctions and fees, the pointer to 30-28-124.5) and 1.8 match.
  - The 30-28-124 paragraph is the VERIFIED Routt wording. I read it again against the 2026 text: (1)(a), (1)(b)(II), (1)(d), (1)(f), (2)(c) and (3)(a)'s $3,000 civil infraction all match.
- **Contractor.** 102.a, 102.b ($100), 105.a to 105.m (every class and fee), the homeowner-builder exceptions, the owner septic installer, and Article XVII ("punishable as set forth in Sections 30-28-209 and 30-28-210") all match. The 30-28-209 paragraph matches (1)(a), (1)(b)(II) and (1)(d) of the 2026 text.
- **ADU.**
  - 2.5.B, B.2 to B.8 (B.6 quoted) and B.7's 35-acre rules match, as does 2.6.1's after-May 22, 2008 one-dwelling rule.
  - Table 2-1 shows "Accessory Dwelling Unit(s) (as restricted) P/C" in the A-1 column only.
  - 8.3.M (quoted; "A Guest House is not a Dwelling") matches.
  - The Chapter 12 "BOARDING OR ROOMING HOUSE" definition (four to 12, "for compensation") and "FAMILY" (quoted) match.
- **Research wording:** none in any title or body (no file, search, OCR, row id, rule number, Claude or Taylor).
- **Service requests:** none stated as rules. "Check the county's Fire Information page" is advice, and the permit regulations' "you should contact your local fire department" isn't stated.
- **Titles:** none wider than its source.
- **Exceptions:** kept, apart from m1 to m3.

## Findings (all minor)

**m1. Dogs: "the first four" now takes in the rabid dog, and two conditions are missing.** Round 1 tied the exceptions to "the first four". But the body joins 2.34.3 (serious bodily injury) and 2.34.4 (death) into one item ("one that has caused serious bodily injury or death"), so the body lists only four kinds, and "the first four" includes "one infected with rabies". That is the error M1 set out to fix.
- 2.34.6 needs a dog "intentionally trained by qualified instructors for guard or police purposes" that "legally ATTACKED, BIT, injured or caused death ... under legal and bonafide guard or police circumstances".
- 2.34.7 excludes "Episodes wherein a DOG has ATTACKED ... when said human being or ANIMAL PROVOKED such DOG'S actions without justifiable reasons". The provocation exception covers the episode, not the dog.
- Old: `and one infected with rabies; the first four don't include a dog trained for guard or police work that acted lawfully in genuine guard or police circumstances (never a dog kept primarily as a pet on residential property) or a dog provoked without justifiable reason, and both exceptions are affirmative defenses (section 2.34).`
- New: `and one infected with rabies. Except for a rabid dog, these don't include a dog trained by qualified instructors for guard or police purposes that attacked, bit or injured lawfully in genuine guard or police circumstances (never a dog kept primarily as a pet on residential property), or an attack, bite or injury that the person or animal provoked without justifiable reason; both exceptions are affirmative defenses (section 2.34).`
- Why minor: the landlord's course (keep any dog that has attacked or bitten confined) is unchanged.

**m2. Dogs: section 10.5 left out.** Section 10 ("LEGAL NUMBER OF DOGS / LIMIT"), 10.5: "For the purposes of this Section 10, each lot, parcel, or tract of land, whether platted or unplatted, and each separate townhouse, condominium, apartment, or other such dwelling unit within a multi-family development shall be considered a separate property." This matters to a landlord with several units, since the kennel count is per unit for the ordinance's offense.
- Old: `So six or more cats and dogs over four months old on one property may need a county kennel permit.`
- New: `So six or more cats and dogs over four months old on one property may need a county kennel permit; for the ordinance's kennel offense, each lot or parcel, and each townhouse, condominium, apartment or other dwelling unit in a multi-family development, is a separate property (section 10.5).`
- Notes: a "Check round 2" sentence records m1 and m2.

**m3. Short-term rentals: 4(2)(l)'s exemption dropped.** "An OWTS that was installed, inspected, and approved within the 365 days prior to the application is exempt from this requirement."
- Old: `the septic system's as-built document and a third-party inspection within the past 365 days showing no deficiencies,`
- New: `the septic system's as-built document and a third-party inspection within the past 365 days showing no deficiencies (unless the system was installed, inspected and approved within those 365 days),`
- Notes: a "Check round 2" sentence records it.

**m4. Septic: residual currency risk not recorded (notes only).**
- The Board of Health's own agenda page (`txt/agendacenter-boh.txt`) lists 2026 meetings through July 7. The July 7 agenda has no regulation item and announces "Next BoH Meeting: October 6, 2026", which isn't posted.
- The row rests on the June 9, 2026 resolution, and the county posts that regulation now.
- An amendment would need the Division's preliminary review 30 days before a hearing noticed 20 days ahead, with effect 45 days after adoption (43.4.A.3). The October 6 meeting is therefore the residual risk.
- The script adds a "Currency (check round 2)" sentence to the notes. This doesn't stop the row closing (see below).

**m5. Contractor: currency decided (notes only); see "The Building Code question".** The script adds a "Currency (check round 2)" sentence to the notes saying the row waits on item 57 for any Building Code amendment after November 9, 2023.

## The Building Code question (round 1's open point): decided, it waits like the Land Use Regulations
**Decision:** `edu-contractor-license-teller-county` waits on needs-taylor item 57, like the camping, ADU and dogs rows. Item 57's read should add "any Building Code amendment after November 9, 2023". Reasons:
1. **Same kind of source, same gap.**
   - Both are codes the county posts whole and amends by Board resolution. The Building Code was adopted by Resolution 06-22-2023(21) and amended November 9, 2023; the LUR by numbered resolutions.
   - Both amendment records after October 2024 are only in the Board's agendas and minutes on CivicClerk, which item 57 already plans to read in Chrome.
   - The closing test treats them alike: a dated document printing the code whole, with the window after it as residual risk. Where a reachable record (item 57) can close that window, the units so far have waited for it (items 29 to 31).
2. **The Building Code's evidence of currency is weaker than the LUR's, not stronger.**
   - The LUR page (fetched 2026-12-10) says "New changes as of April 24, 2025" for Chapters 2 and 8. Its amendments list (PDF of July 11, 2025) ends with 04-24-2025(14) and (15). Chapter 2's PDF was made April 29, 2025, five days after that amendment.
   - The Building Code PDF was made November 29, 2023 (`pdfinfo`). On the page 1 image, its amendments table shows the November 9, 2023 entry with the resolution number blank ("11-09-2023 (   )") and its last item cut off ("- Section"). The posted copy is visibly unfinished, and its window is three years, against the LUR's twenty months.
   - The Building Division page still names the 2021 I-codes and 2018 IECC. That fits the 2023 adoption but says nothing about the contractor licensing article.
3. **What the row states is sensitive to it:** license classes and fees, which the November 2023 resolution itself changed.

I considered closing all of them instead (the county posts amended chapters within days, and Evans closed a row with unread 2022 and 2023 ordinances as residual risk). I didn't, because Evans had a notices list covering most of its window, and Teller's Board record after October 2024 is not read at all.

## Can each row be VERIFIED once this round holds?
**The test** (Montrose round 3; Cañon City rounds 2 and 3; Evans and Sterling round 3): a row closes when every rule in it rests on:
- regulation text printed whole in a dated county document;
- the county's own dated ordinance, resolution, form or minutes; or
- statutes read whole.

The gap after the document is stated as residual risk. A page's summary of unread text doesn't close a row.

| Row | VERIFIED now? | What each part rests on | Residual or what it waits on |
|---|---|---|---|
| `edu-short-term-rental-teller-county` | **Yes, after m3** is applied and read (rule 80) | Ordinance No. 23 (adopted September 10, 2026, recorded September 14, 2026, reception 783739, effective December 1, 2026), read whole on the OCR: every rule sentence. The FAQ is attributed as the county's reading only. Penalties: 14(3), (4) and 30-15-402 and 30-15-401(1)(s), read whole. 30-28-124's reach is stated as for the courts. | The Ordinances page lists No. 23 as the newest ordinance, and an amendment would be an ordinance. Fees adjustable by resolution (stated). |
| `edu-lodging-tax-teller-county` | **Yes** (no edits) | DR 1003 (July 2026); the July to December 2026 rate workbook; the county's Sales Tax Information page, for the rates and who issues licenses (it agrees with the workbook); Ordinance No. 23 4(2)(j); 39-26-102(11) and 39-26-704(3) as read for the VERIFIED Logan and La Plata rows. | The town lodging taxes belong to the towns' units. |
| `edu-septic-teller-county` | **Yes** (m4 is notes only) | Resolution 06-09-2026(20) and its regulation as posted (every quoted and stated section read above); the Transfer of Title page for the July 24 date; the April 7, 2026 minutes; 38-12-506 and 25-10-113 as read for the VERIFIED Chaffee, Logan and Delta rows. | The October 6, 2026 Board of Health meeting (unposted); the graywater resolution (stated only by reference, LEAD). |
| `edu-junk-rubbish-teller-county` | **Yes** (no edits) | Ordinance No. 21 (recorded September 23, 2022, reception 754402), read whole; 30-15-402 read whole; 38-12-505 as read for VERIFIED rows. | No later ordinance on the Ordinances page (Nos. 14 to 23). |
| `edu-dogs-teller-county` | **No.** Waits on item 57 (LUR amendment after April 24, 2025: 8.3.S) | Ordinance #14 (2005), read whole, for everything else; m1 and m2 apply now. | Item 57 must confirm that 8.3.S (the six-to-29 conditional use permit, the 30-or-more special use permit, the kennel definition) is unchanged. |
| `edu-fire-ban-teller-county` | **No.** Waits on item 57 (any amendment of the 2023 burn permit regulations: Sheriff, with Board approval "by motion or resolution", Ordinance #17 5.6) | Ordinance #17 (recorded April 12, 2012) for the ban, the definition, 5.1 and the penalties; Resolution 09-28-2023(24) for the permit rules. | Whether a ban is in force doesn't matter: the row holds either way and points to the Fire Information page. |
| `edu-camping-rv-living-teller-county` | **No.** Waits on item 57 (LUR 2.4 and 1.15 after April 24, 2025; Chapter 1's own footer is "Amended 02.17.22") | LUR Chapter 2 (April 24, 2025 footer) and Chapter 1; Ordinance No. 20 (2019) for the fines; 30-28-124 read whole. | |
| `edu-contractor-license-teller-county` | **No.** Waits on item 57 (Building Code amendment after November 9, 2023), as decided above | Building Code Article II, Article XVII, Article I; 12-115-116, 12-155-118 and 30-28-209 read whole. | |
| `edu-accessory-dwelling-teller-county` | **No.** Waits on item 57 (LUR 2.5, 2.6.1, Table 2-1, 8.3.M, Chapter 12 after April 24, 2025) | LUR Chapters 2, 8, 12 and 1; 30-28-124 read whole. | |

## Rule 80: passages for Claude Code to read after applying
- **Dogs:**
  - the new vicious-dog sentence, against Ordinance #14 2.34.1 to 2.34.7 and the closing sentence on affirmative defenses (`txt/ord-14-animal-control.txt` lines 232 to 276);
  - the new 10.5 clause, against lines 512 to 515;
  - the notes' "Check round 2" sentence.
- **STR:**
  - the new parenthesis, against 4(2)(l) (`ocr/str-ordinance-23.ocr.txt` lines 451 to 462: "An OWTS that was installed, inspected, and approved within the 365 days prior to the application is exempt from this requirement.");
  - the notes' sentence.
- **Septic notes:**
  - against `txt/boh-agenda-2026-07-07.txt` ("Next BoH Meeting: October 6, 2026");
  - against `txt/agendacenter-boh.txt` (2026: July 7, April 7, January 6);
  - against `txt/owts-reg-802.txt` 43.4.A.3.a, c, e.
- **Contractor notes:**
  - against `pdfinfo raw/building-code.pdf` (CreationDate November 29, 2023);
  - against the page 1 amendments table (`txt/building-code.txt` lines 1 to 22, or the page image).

## For needs-taylor item 57 (not edited here; the caller's call)
Add to the item's list: any Building Code amendment after November 9, 2023 (contractor row), and optionally the October 6, 2026 Board of Health minutes (septic row's residual).

## Script
`python3 -I /tmp/claude-1000/s/073765674145/scratchpad/tc2/tools/apply_teller_county_r2.py --dry-run`, then the same without `--dry-run`. `--dir DIR` points it at a copy instead of the live `lease-clause-library/local`. SHA-256: `eb390b733475704b539f4f9be1b3dec145ba351eff5278d43b9e094ddec250e6`.
