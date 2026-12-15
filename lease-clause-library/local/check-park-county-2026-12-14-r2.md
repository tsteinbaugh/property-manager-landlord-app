# Park County, unincorporated (GEOID 08093): independent check, round 2 (2026-12-14)

Scope: the 15 Park County rows in `local-clauses-CO.csv` (ids ending `-park-county`; all LANDLORD_EDUCATION, NEEDS_REVIEW, inactive) and their 65 lines in `citations-local-CO.csv`, as left by "Park County: round 1 applied (2026-12-14)". I did not draft, edit or check these rows in round 1. Focus: every passage round 1 changed, read against its source on page images I rendered myself (pdftoppm, 80 to 110 dpi, scratchpad) and viewed; then a lighter pass over all 15 rows. I edited no row, made no web request and used no browser.

**Result: 0 serious and 8 minor findings.** Every round 1 edit reads correctly against its page image except where a finding below says otherwise. Each row is VERIFIED now or after its stated fix; none waits on a source.

## Integrity

- **Hashes.** All `raw/` files listed in `SOURCES.txt` check out (`sha256sum -c`, 0 failures).
- **Page images rendered and viewed:** Resolution 95-11 as posted, PDF pages 2 (2(j) to (o)) and 16 (section 21; text layer agrees); the 2008 barking resolution (one page); Ordinance 2026-01 pages 2, 3, 5, 6, 8 (sections 4(F) to 6(C)(1), 6(C)(2) to (D)(1)(j), 7(D) to (G)(3), 7(G)(4) to (O), 7(R)(1) to (V)); Article V pages 13 (Table 5-301, Agricultural), 19 (Table 5-304, Residential), 74 (5-712(E), (F), 5-713, 5-714(B)(a)); Resolution 2026-005 both pages; Ordinance 21-02 pages 2 and 3 (5(A)(1) table, 5(A)(8), 5(B), 5(C), 7); Ordinances 12-02 pages 1 and 2 (sections 1, 2(a) to (i)) and 18-01 page 2 (2(c) to (h)); Ordinance 20-02 pages 1 and 2 (sections 3, 4(A) to (F)); Ordinance No. 6 (2026) pages 2, 3, 13, 17 (1.2 to 1.7, 4.2.1-A to 4.2.3, sections 7 to 9.2); Ordinance 00-2 page 5 (7.1(b), (c), 7.2, 7.4, 7.5). OCR text read for Ordinance No. 6 (2026) 2.6, 2.7 and 4.2.3's continuation (page 14), Ordinance 00-2 pages 1 to 4 and 10 (recitals, section 1, 4 to 7.1, 11 to 13), Ordinance 22-02 section 5, Ordinance 12-01 4(b)(8), Resolution 2026-027 section 4.
- **Statutes** (saved 2026 C.R.S. title 30, last heading match): 30-11-107.5(1), (3)(a), (3)(f)(I); 30-15-401(1)(a)(I)(A), (I.5)(A); 30-15-402(1), (2)(a).
- **Quotes.** Every new or changed quote in the round 1 edits matches its page image ("owned, controlled or occupied by him or her"; "loud, habitual, untimely or persistent barking, howling yelping, or whining"; "is presumed to be harboring such animal"; both Resolution 2026-005 quotes; "within a licensed patient's ..." paraphrase). No may/must or and/or flip in the round 1 edits.
- **Research notes in titles and bodies:** none ("wasn't read", "not read", corpus, OCR, scan, LEAD, round, checker, rule 80, saved, drafter, handwritten, illegible searched: 0 hits).
- **check-local.py:** `check-local: OK`. **library.py check:** ok.

## Findings

### Serious

None.

### Minor

**m1. Short-term rentals: section 5's renewal proviso still drops its condition** (`edu-short-term-rental-park-county`).

- Page 2 image, section 5: "provided, however, that an Owner has submitted a complete renewal application by the renewal deadline may continue to operate under the existing license while the renewal is pending, if a delay in processing is due to no fault of the applicant." The round 1 text gives the proviso without "if a delay in processing is due to no fault of the applicant".
- **Fix:** replace "though an owner who filed a complete renewal application on time may keep operating while it is pending (section 5)." with "though an owner who filed a complete renewal application by the renewal deadline may keep operating under the existing license while the renewal is pending, if a delay in processing is no fault of the applicant (section 5)."

**m2. Short-term rentals: 7(J) also names the state noise law** (`edu-short-term-rental-park-county`).

- Page 6 image, 7(J): "no person shall amplify music outdoors or make any noise that violates any provision of a County noise ordinance or state noise ordinance C.R.S. Section 25-12-101, et seq." The round 1 text gives only the county's ordinance.
- **Fix:** replace "guests may not play amplified music outdoors or break the county's noise ordinance;" with "guests may not play amplified music outdoors or make noise that breaks the county's noise ordinance or the state noise law (C.R.S. 25-12-101 and following);".

**m3. Second dwellings: the "recorded resolution" has four pages; the county posts two** (`edu-second-dwelling-park-county`; round 1 question 4).

- Both posted pages carry the recording stamp "824098 ... 1 of 4" and "2 of 4", and page 1 says the Board "approved the attached revisions to the Park County Land Use Regulations with the following amendments", then sets out only the ADU definition, 5-714(B)(a) and (f). So the recorded instrument is four pages; the county's posted copy (`raw/res-2026-005.pdf`, 2 pages) is its first two, and (b) to (e) are most likely in the unposted attached revisions. The body's "The recorded resolution prints only two of section 5-714(B)'s requirements" is wrong in detail (the advice to ask the Planning Department stands). The notes ("2 pages", "the attached revisions aren't in the recorded copy") and the citation note ("read whole (2 pages)") repeat it.
- **Fix:**
  1. Body: replace "The recorded resolution prints only two of section 5-714(B)'s requirements, (a) and (f); ask the Planning Department for the others, including whether the owner must live on the lot, before you rent both homes." with "The county posts only the first two of the resolution's four recorded pages, which approve attached revisions with amendments to section 5-714(B)'s requirements (a) and (f); the revisions themselves aren't posted, so ask the Planning Department for the other requirements, including whether the owner must live on the lot, before you rent both homes."
  2. Notes: replace "(recorded January 15, 2026; 2 pages, scan, OCR;" with "(recorded January 15, 2026, 4 pages by the recording stamp ('1 of 4', '2 of 4'), of which the county posts pages 1 and 2; scan, OCR;", and "but the attached revisions aren't in the recorded copy" with "but the attached revisions aren't in the posted copy (most likely recorded pages 3 and 4)".
  3. Citation line for Resolution 2026-005 under this row: note "Scan, OCR; read whole (2 pages)." becomes "Scan, OCR; the posted copy is recorded pages 1 and 2 of 4; both read."
- Question 4: "before you rent both homes" is the right point (an owner-occupancy rule would bar renting both); only the premise changes.

**m4. Dogs: section 21's intervening-cause defense dropped** (`edu-dogs-park-county`; light pass, in the paragraph S1 now leans on).

- Section 21: "Unless otherwise expressly provided in this resolution, the offenses defined herein are strict liability offenses. ... Therefore, although it may be a defense that third parties or other intervening causes led to the violation, it is not a defense that the violation was caused by the negligence of the owner nor that the owner took steps the owner believed were reasonable to comply if in fact those steps were insufficient." The row keeps only the second half. With S1 now telling a landlord the definition may reach them, the defense for a violation caused by a third party (a tenant, for example) matters.
- **Fix:** replace "The offenses are strict liability: it isn't a defense that the owner took steps the owner believed were reasonable if they weren't enough (section 21)." with "Unless the resolution provides otherwise, the offenses are strict liability: it isn't a defense that the owner was negligent or took steps the owner believed were reasonable if they weren't enough, though it may be a defense that third parties or other intervening causes led to the violation (section 21)."

**m5. Dogs: the barking impound power drops its second condition** (`edu-dogs-park-county`; the bullet round 1 edited).

- 2008 image, 15(a): "Any peace officer may impound such dog if the peace officer is unable to contact the owner or keeper of the dog and the officer reasonably determines that the dog is disturbing the peace of the neighborhood." The row: "an officer who can't reach the owner may impound it".
- **Fix:** replace "and an officer who can't reach the owner may impound it (section 15, as re-enacted in 2008)." with "and a peace officer may impound the dog if the officer can't reach its owner or keeper and reasonably determines that it is disturbing the peace of the neighborhood (section 15, as re-enacted in 2008)."

**m6. Weeds: whether 30-15-402(1) reaches Ordinance 00-2 isn't settled** (`edu-noxious-weeds-park-county`; round 1 question 2).

- 30-15-402(1) reaches "any county ordinance adopted by the board of county commissioners pursuant to this part 4". Ordinance 00-2's first recital says the county has authority "pursuant to C.R.S. § 30 15-401 to enact laws necessary for the control and regulation of weeds", but its operative section 1(B) says it "Implements the Colorado Noxious Weed Act, C.R.S. §§ 35-5.5-101 et seq., pursuant to the authority granted to the County by the Colorado Noxious Weed Act", and the other recitals rest on 35-5.5-105 and -113. 30-15-401(1)(a)(I.5) does give a weeds-and-brush power (excluding agricultural land in agricultural use), so a part 4 reading is plausible, but nothing in the text settles it. The round 1 paragraph reads as though the $1,000 civil infraction plainly applies.
- **Fix:** replace "The ordinance sets no fine of its own; it names C.R.S. 30-15-401 as its authority, and state law makes a violation of a county ordinance adopted under that part a civil infraction with a fine of up to $1,000 for each violation (C.R.S. 30-15-402(1))." with "The ordinance sets no fine of its own. Its recitals name C.R.S. 30-15-401 as the county's power to regulate weeds, while section 1 says it implements the Colorado Noxious Weed Act under that Act's own authority. State law makes a violation of a county ordinance adopted under C.R.S. 30-15-401 and the sections after it a civil infraction with a fine of up to $1,000 for each violation (C.R.S. 30-15-402(1)); whether that reaches this ordinance is for the courts, so the cautious course is to treat a violation as one that can bring that fine." The next sentence ("The ordinance also keeps the county's other remedies, nuisance laws included (sections 5, 13).") stays. The citation line for 30-15-402(1) stays as it is.
- Light pass, same row: on the page 5 image the headings are 7.1, 7.2, 7.4 and 7.5 as the row cites; the notes' "(LEAD: confirm on the page images)" and the 00-2 citation note "section numbering to confirm on the page images" can become "confirmed on the page 5 image (check round 2)" at sync.

**m7. Marijuana: 12-02 also allows growing at a patient's primary residence** (`edu-home-marijuana-grow-park-county`; round 1's added sentence).

- 12-02 page 1 image, 2(b): plants may be grown "only within a licensed patient's or registered caregiver's primary residence ... or in an accessory structure located on the same lot as such primary residence". The round 1 sentence itself says "the patient's or caregiver's own primary residence", then concludes "so a caregiver can't grow at a rental they don't live in", which is wider than the text where a patient lives at the rental.
- **Fix:** replace "so a caregiver can't grow at a rental they don't live in." with "so a caregiver can't grow at a rental that is neither their own primary residence nor a patient's."

**m8. Blight: the exception to the agricultural exemption is dropped** (`edu-blight-trash-storage-containers-park-county`; light pass).

- Page 3 image, 1.7(c) "Blight and Health and Safety Exception": "Notwithstanding the foregoing, this exemption shall not apply to any parcel where conditions exist that constitute: i. a threat to public health or safety; ii. an environmental hazard; or iii. Significant Visual Blight". The row gives the exemption without it.
- **Fix:** replace "except industrial tracts of ten acres or more and land in bona fide agricultural use (sections 1.5 to 1.7);" with "except industrial tracts of ten acres or more and land in bona fide agricultural use, though the agricultural exemption doesn't reach a parcel with a threat to public health or safety, an environmental hazard or significant visual blight (sections 1.5 to 1.7);".

## Round 1's questions

1. **S1 (dogs).** The sentence is right. By its words 2(m) reaches a person who "knowingly permits or intends to permit a dog to remain for seven consecutive days on or about property or premises owned, controlled or occupied by him or her", which includes a landlord who owns the property; whether a landlord who has handed possession to a tenant still "permits" the dog in the definition's sense ("in appropriate context") is a question of construction no Park County text answers, so "is for the courts" is fair, and section 21's strict liability makes the stakes real. The cautious course (know about the dog, a lease term on licensing and control, act on county notices), with the lease paragraph's license and vaccination proof, is enough; m4 adds section 21's intervening-cause defense, which is the other half of the picture.
2. **30-15-402(1) and the weed ordinance.** Not clearly; see m6. The ordinance's operative authority clause is the Noxious Weed Act; only a recital names 30-15-401. Keep the penalty paragraph, stated as for the courts with the cautious course.
3. **20-02's "all zones" and 5-713.** Right as written. "In all zone districts" (4(A)(1)), "in all zones" (4(E), 4(F)) are the ordinance's own words. Section 3 ("all zone districts, and all parcels less than 160 acres") leaves open whether parcels of 160 acres or more are covered at all; 4(A)(2) and (4) are expressly limited to parcels under 160 acres, which suggests the others aren't, and reading them as reaching every zone applies the stricter rules more widely, the cautious course. 5-713(A)(1) "Permits are required" has no parcel-size limit, and the row ("needs a permit", not "a building permit") states it no wider; 5-713's construction paragraph ("must be removed prior to obtaining a Certificate of Occupancy") is stated correctly.
4. **ADU "before you rent both homes."** Right point; the premise needs m3.
5. **30 and 31 days in the lodging row.** Reads clearly: 30 consecutive days for the lodging exemption, at least 31 to stay clear of the short-term rental rules, with a pointer to that row. No change.
6. **Sync items.** Both still stand in the drafting record:
   - "Park County: drafting (2026-12-14)", drafter's question 3: replace "the prohibitions stand either way, and which penalty applies is for the courts." with "how the amendment fits with the prohibitions and section 10 is for the courts, and the row's cautious course treats the prohibitions as in force."
   - "Overlap with the towns": replace "failed (Yes 4,539, No 5,361)" with "failed (the 2022 results print no subject; 1B, the smaller electorate, fits: Yes 3,971, No 5,551)".
   - Plus the weed numbering LEAD in m6.

## Lighter pass, all 15 rows

- **Checked and agreed, no change:** lodging (statute sentence and caps per 30-11-107.5(1), (3)(a), (3)(f)(I); 7(S) "on each STR Unit"); household; camping (m4's under-one-acre text on the page 2 image; 5(C) improved property and 7(3) owner liability on page 3); noise (4(b)(8) carve-out quoted exactly; "under the ordinance" for "within the meaning of this Section 4" is no wider in effect, since every noise-disturbance prohibition is in section 4); septic; property maintenance code; snow; home business (Tables 5-301 and 5-304 on the images: minor P and major C in every parcel-size column); open burning; short-term rentals otherwise (pre-2006 inspection, cameras and the five prohibited places, document review fee years 5 and 10 and the compliance-reset renewal, 7(U), the fee resolution's $300 document review fee); blight otherwise (2.6 exceptions, 4.2.3 "may be" with registered mail and the Assessor's and property addresses, section 8 notice by first-class mail or posting, 20-02 4(B)(1) and 22-02 section 5's $100 civil infraction).
- **Gaps:** none new.

## Closing test

- **VERIFIED now:** lodging tax; household; camping; noise; septic; property maintenance code; snow; home business; open burning.
- **VERIFIED after the stated fix:** short-term rentals (m1, m2); second dwellings (m3); dogs (m4, m5); weeds (m6); marijuana (m7); blight and storage containers (m8).
- **Stays NEEDS_REVIEW:** none.

Every fix is exact text from a page image read this round; with them applied and the edited passages read at sync (rule 80), no third round is needed for substance, though the SOP allows one since this round isn't clean.
