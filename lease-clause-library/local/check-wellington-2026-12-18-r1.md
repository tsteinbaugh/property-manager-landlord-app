# Wellington town (GEOID 0883230): independent check, round 1 (2026-12-18)

Scope: the 15 Wellington town rows in `local-clauses-CO.csv` (all LANDLORD_EDUCATION, NEEDS_REVIEW, inactive, ADDS: the 8 drafted rows as the Chrome read rewrote them, and the 7 rows it added) and their 64 lines in `citations-local-CO.csv` (lines 5771 to 5834, all READ, all NEEDS_REVIEW). I read the drafting record ("Wellington town: drafting (2026-12-18)" and "Wellington town: Municode read in Taylor's local Chrome; rows added and filled in (2026-12-18)" in the decision log). I did not draft these rows. I read them against:

- the town's pages and documents (`~/local-corpus-build/CO/wellington/txt/`, and `ocr/` for the two scans: the Municipal Court's 2026 order of fines and Resolution No. 15-2025);
- the 22 saved Municode files (`chrome/`, Supplement 9 Update 3, codified through Ordinance No. 12-2026), including the TRANSCRIBED file. The sections read: 1-2-10, 1-3-30, 1-4-10 to 1-4-50, 1-5-10; 4-4-10 to 4-4-260 and the Chapter 4 contents; 6-2-10 to 6-2-150; 7-1-10 to 7-1-130; 7-2-10 to 7-2-180; 7-3-10 to 7-3-30; 7-4-10, 7-4-30, 7-4-160, 7-4-210, 7-4-310, 7-4-340, 7-4-360, 7-4-630, 7-4-640, 7-4-660, 7-4-700 to 7-4-760; 8-2-10, 8-2-50, 8-2-60, 8-2-90, 8-4-20; 10-1-40; 10-6-10, 10-6-130, 10-6-180; 10-10-10 to 10-10-30; 10-11-20; 11-1-10 to 11-1-60; 13-1-10 to 13-1-160; 13-7-70; 18-1-30 to 18-1-50; 18-2-30 (Appendix BC); the transcribed 13-1-670, 15-9-20 (Family), 15-4-30(d), (u), 15-4-40(e)(1) and 18-9-10 to 18-9-40; and the code's home page (the uncodified ordinances list);
- the DOR rate workbook (Wellington rows and the exemption code key read with `lake-county/tools/xlsx-rows.py`, copied to my scratchpad) and the DR 1003 transcript (`../county-lodging-2026-12-02/`);
- the saved 2026 C.R.S.: 29-20-111 (whole, with its source note); 29-35-402(21);
- the parent rows (through `library.py join` to the scratchpad) and the topic precedents among VERIFIED local rows.

I edited no row and made no web or browser request.

**Result: 0 serious and 10 minor findings.** Every quote is exact, and no figure, deadline or penalty is contradicted by its source. The Chrome read settled the drafting session's weak points: every limit the first draft took from the Neighborhood Services page now rests on the code, and the page's own numbers agree with it. The findings are:

- dropped conditions or exceptions: hoofed livestock and the 4-H exception (m3); the BB-gun-only permission (m5); 10-10-30's "countenance" (m6); the Family definition's item c) (m7); the communicable disease timing (m8);
- one piece of lease advice in the water row that gives the wrong reason for keeping your address current (m2);
- small title and citation fixes (m1, m4, m9);
- the passages that rest only on the hand transcription (m10).

- **Quotes:** all exact. 72 double-quoted passages in titles and bodies, 0 missing.
- **Rows with no finding:** snow, yard upkeep, home occupation (apart from m10), building codes (apart from m10), nuisances, accessory dwelling units (apart from m10), bed and breakfasts (apart from m10). Every other row has a minor fix.
- **Closing:** all 15 rows can close after their fixes and a clean round 2. None needs a new request. The rows in m10 should have their transcribed passages looked at once more on Municode at the next Chrome session. If Municode can't be reached, they can close with the citation lines' "Transcribed" marking.

## Integrity

- **Hashes.** `SOURCES.txt` lists 88 files: the 62 in `raw/`, the 22 in `chrome/`, the 2 OCR texts and the 2 reused state files (the DOR workbook and the DR 1003 transcript). All 88 match (recomputed, 0 bad, 0 missing), and no file in `raw/` or `chrome/` is unlisted. The format is mixed: `sha256sum`-style lines for `raw/`, `ocr/` and the state files, and tab-separated lines (path, hash, URL, time) for `chrome/`. So `sha256sum -c` can't read the whole file; I parsed both forms. `chrome-raw/` isn't hashed; it's the unaltered tool output the `chrome/` files came from, as for Buena Vista.
- **Quote check (my own, `scratchpad/wellington/qc/qc.py`, `python3 -I`):**
  - **Method:** every double-quoted passage in the 15 titles and bodies, paired in order by splitting on the quote mark, split at ellipses. Whitespace, case, quote marks, dashes and spacing around punctuation were normalized. Searched in `txt/`, `ocr/`, `chrome/`, the DR 1003 transcript and C.R.S. titles 25, 29, 31, 38 and 39.
  - **Result:** 72 passages, 0 missing. Single-quoted passages (12 or more characters) in the notes: 63, 0 missing. In the 64 citation lines: 130, 0 missing.
  - **Near-misses:** I planted 12, kept outside the corpus. All 12 were absent, and 3 true controls were found. The 12:
    - "more than three (3) dogs or four (4) cats"
    - "more than ten (10) small livestock or fowl"
    - "within forty-eight (48) hours of accumulation"
    - "not more than five (5) persons"
    - "must not exceed 80% of the principal dwelling's interior habitable area"
    - "The maximum number of rented bedrooms is four (4)."
    - "deemed liable for the payment of utility user charges levied against such tenant"
    - "No such lien shall be released by the Town once it is so certified."
    - "camper coaches, camper trailers or trailer coaches for more than thirty (30) days"
    - "weeds and lawn grasses over eight (8) inches in height from their property"
    - "The Town of Wellington is a home rule community"
    - "a tax equal to four percent (4%) of the gross receipts"
- **Passages found only in the TRANSCRIBED file:**
  - **Home occupation:** 15-4-30(u)(1)a. and the rest of the (u) standards.
  - **Bed and breakfasts:** 15-4-30(d)(1) to (8), and (u)(2)d.
  - **Household:** the 15-9-20 Family definition.
  - **ADUs:** the 15-4-40(e)(1) size quote. Its number and size rules are confirmed by Appendix BC101.2 items 2 and 5 (machine-extracted, 18-2-30); its height, setback, design and utility items are not.
  - **Building codes:** 18-9-10 to 18-9-40 (the IPMC adoption, the deleted sections, the nuisance sentence). The Building Department page confirms that the 2024 IPMC is adopted and in effect January 1, 2026; it doesn't confirm the deletions.
  
  See m10.
- **`check-local.py`:** `check-local: OK`.
- **Parents and topics.** All 15 parents exist, are active and VERIFIED, and are tagged CO. Each row's topic_key matches its parent's, except fires (`fire-safety-grilling` under `edu-fire-code-standard-co`, whose topic is `fire-code-standard`). That is the established VERIFIED pairing (Lake, Logan, Park, Clear Creek). The rule types follow the VERIFIED precedents for each topic:
  - rent-tax: REQUIRED/CONDITIONAL in 57 rows.
  - municipal-utility-lien: REQUIRED in 36.
  - snow-removal: REQUIRED in 38.
  - pet-policy: CONSTRAINED in 46.
  - parking-vehicle-rules: CONSTRAINED in 7 (PROHIBITED in 27).
  - landscaping-irrigation: REQUIRED in 57.
  - home-business: CONDITIONAL/CONSTRAINED in 6.
  - landlord-maintenance: REQUIRED in 66.
  - nuisance: REQUIRED in 35.
  - disturbance: PROHIBITED in 14.
  - fire-safety-grilling: CONSTRAINED in 17.
  - permitted-occupants: CONSTRAINED in 48.
  - accessory-dwelling-unit: CONDITIONAL/CONSTRAINED in 53.
  - sublet-assign: CONDITIONAL/CONSTRAINED in 9.
- **Research notes in bodyText.** I searched titles and bodies for "LEAD", "OCR", "transcri", "scan", "screenshot", "silent", "doesn't say", "not stated", "unread", "not read", "drafting", "checker", "research", "Chrome", "no rule" and similar. There were no hits. The tax row's "The code's revenue chapter has no lodging tax article (its taxes are ...)" describes the chapter's contents and is followed by a course (ask in writing). That matches the VERIFIED Monument and Sheridan rows ("has no lodging tax chapter", "name no lodging tax").
- **DOR (confirmed):**
  - **Workbook:** sheet 1 row 432 and sheet 2 row 80 read WELLINGTON, 060082, LARIMER, Self Collected blank, City Exemptions C, County Exemptions A,B,C,D,E,G,H,K, total 6.95: State 2.9, County 1.05, City 3. The key on sheet 3 makes C "Gas, electricity, etc. for residential use". That matches 4-4-70: food and machinery are taxed, and fuel for residential use is expressly exempt.
  - **DR 1003:** no Larimer County line. Its city table lists Berthoud and Johnstown only among Larimer places, and the drafter rightly doesn't use that table to say the town has no lodging tax.
- **Penalties (Chrome question 1):** confirmed.
  - 1-2-10: "Misdemeanor means and is to be construed as meaning violation and is not intended to mean crime or criminal conduct."
  - 10-1-40(c) makes every violation noncriminal except the (d) list.
  - 1-4-20(a) sets up to $1,000 plus "all costs and expenses in the case, including attorney fees"; (d) makes each day a separate offense.
  - The saved (d) table is preceded by Municode's "EXPAND" control, but it runs in section order from 7-4-510 to 10-9-60 with no gap that suggests truncation. None of 7-1, 7-2, 7-3, 7-4-160 to 7-4-760 (except 7-4-510), 8-2, 8-4-20, 10-6-130, 10-6-180, 10-10, 10-11 or 11-1 is in it. 10-6-10 (disorderly conduct) and 10-9-40 (prohibited use of weapons) are (see m5).
- **Later ordinances.**
  - **The code's own list:** the Municode home page lists Ordinances 16-2026 (Chapter 6, "1 section(s) amended", adopted 11/10/26), 13-2026 (Chapter 15 floodplain) and 03-2026 (a replat) as adopted and not yet codified. Only 16-2026 can touch a row (the business license sections in the tax and home occupation rows; see m1).
  - **Numbers unaccounted for:** the code is codified through No. 12-2026, and the list skips Nos. 14-2026 and 15-2026. The page also says the code "may have received additional legislation" not posted. The town's own ordinance portal (CivicClerk) wasn't requested, so whether 14 and 15 of 2026 exist or touch these chapters is unknown. Look at the next Chrome session (the town's ordinance list or Municode's ordinances tab). This doesn't hold the rows: their footers already say to check the uncodified list.
  - **Building codes:** Ordinance No. 11-2026 (effective September 8, 2026) is codified in 18-1-30 and 18-2-30 (history lines "Ord. No. 11-2026, § 1, 9-8-26"), so the building row's amendments are current.

## Answers to the drafter's questions

### Chrome session

1. **Penalties, 11-1-20(e)'s "misdemeanor":** right. 1-2-10 makes "misdemeanor" a violation, not a crime, and 11-1-20 isn't in 10-1-40(d). So it is noncriminal under 1-4-20(a). 11-1-60 says the same for the whole chapter.
2. **Taxes, "for the courts":** yes.
   - **The text:** 6-2-20's "Physical Presence" ("the ongoing or regular occupation, use, or maintenance of a location within the Town") could reach an owner who maintains a rental home, and "any commercial activity conducted for gain" could reach leasing. Nothing in Article 2 excepts or names residential leasing.
   - **The course:** a written answer, and the license if the answer is yes. That is the cautious course. See m1 for 6-2-30(d) and Ordinance No. 16-2026.
3. **Vehicles, keeping the 72- and 48-hour limits as the page's:** yes. Chapter 8 has no RV parking time limit (read whole), and 7-2-150 is stated first. Naming 15-5-50 as also applying, with no content claimed, is fair.
4. **Yard, leading with six inches:** yes. 7-3-20 and 7-3-30 say six, and 7-2-170(7)b. eight. The row states both, and six is the stricter one a landlord must meet.
5. **Household, Mesa County's reading for a statutory town:** yes, and it is plainer here than for a home rule place. 29-20-111(4) names a "statutory city ... town", and (3) says a local government "shall not limit" the number based on familial relationship. That speaks to any limit in force, whenever it was adopted (the statute took effect July 1, 2024, per its source note). The transcription carries no history line for 15-9-20 anyway. See m7 for item c).
6. **Water, the course:** right in substance (keep the account in your name, or check the balance monthly). But the reason given for keeping your address current is wrong when the tenant is the named user (m2).
7. **Prairie dogs:** REQUIRED is right: 7-4-710(a) puts the duty on the owner as well as "any tenant or agent in charge thereof". Keeping removal with the owner is right too, given 7-4-760's town permit and 7-4-750's wildlife law duty. See m8 for two small additions.
8. **Transcribed passages:** see m10. (u)(2) from an unzoomed screenshot is handled by "Among others". The list's items a. to h. are all the row names, and h.'s three conditions are stated.
9. **Bed and breakfasts under sublet-assign:** keep it. The Basalt and Buena Vista short-stay rows use it (9 VERIFIED CONDITIONAL/CONSTRAINED rows), and the row's point for a landlord is whether a tenant may host paid stays, which the subletting clause governs.

### Drafting session

These were all overtaken by the Chrome read:

- **1 (statutory status; lodging tax):** the "statutory community" sentence now has 4-4-90 beside it (DOR collection), and Chapter 4 is read whole.
- **2 (13-1-90):** read itself; the form's paraphrase is gone.
- **3 (snow):** the page's two sentences are 11-1-20(a), (b) word for word.
- **4 (pet licenses):** 7-4-310 and 7-4-340 are read.
- **5 ("Storage of 2 or more"):** it is 7-2-150(a)'s "more than two (2)".
- **6 (the lien):** the lien is the town's own, 7-1-130(b).
- **7 ("will ask"):** still right. The 2027 page still points to the same guide, which carries the Landlord Statement.
- **8 (owner work):** fairly drawn.
- **9 (may/must, and/or, exceptions):** see m3, m5, m6, m7 and m8 for the dropped conditions. I found no flipped "may"/"must" or changed "and"/"or".

## Findings

### Serious

None.

### Minor

**m1. Taxes: the uncodified Chapter 6 amendment, and one license per location** (`edu-sales-tax-wellington`).

- **What the sources show:**
  - The Chapter 6 page carries the banner "Amended by Ordinance No. 16-2026", and the code's home page lists No. 16-2026 (adopted 11/10/26) as amending one section of Chapter 6. Which section isn't known; Article 2 (business licenses) is the chapter's main article.
  - 6-2-30(d): "A separate license shall be required for each business location."
- **Fix:** at the end of the Business license bullet, after "and get the license if the answer is yes", add: "(the code requires a separate license for each business location, section 6-2-30(d); and Ordinance No. 16-2026, adopted November 10, 2026, amends a section of the business license chapter that isn't yet in the published code, so ask about it too)".
- **Same change in the home occupation row:** after "(sections 6-2-30(a), 6-2-60(c), 6-2-100, as Ordinance No. 05-2026 enacted them)" add "; Ordinance No. 16-2026, adopted November 10, 2026, amends a section of that chapter not yet in the published code".

**m2. Town water: when the tenant is the named user, shut-off notices go to the tenant, and the vacancy fee's wording** (`edu-town-water-wellington`).

- **The shut-off notices:**
  - **The source:** 13-1-130(1) sends the pending shut-off notice "via first class mail to the mailing address of record for the Utility user" and to "the email address of the Utility user". 13-1-90(a) lets the landlord make the tenant "the named User to be charged", and the agreement says billing statements "will no longer be sent to the Landlord". What goes to the owner is the 30-day certified-mail notice before the charges are certified (13-1-90(d)(2)).
  - **The problem:** the lease paragraph says, for a tenant who takes the bills, "keep your mailing address and e-mail current with Utility Billing, since shut-off notices aren't posted at the property". That implies the landlord will get the shut-off notice. They won't once the tenant is the named user, so a landlord could wait for a notice that never comes.
  - **Fix:** replace "or, if the tenant takes the bills under the agreement, check the balance every month and before the tenant leaves, and keep your mailing address and e-mail current with Utility Billing, since shut-off notices aren't posted at the property" with "or, if the tenant takes the bills under the agreement, check the balance every month and before the tenant leaves: shut-off notices then go only to the tenant's mailing and e-mail addresses and aren't posted at the property, and the town mails you, as owner, only the 30-day notice before it certifies unpaid charges, so keep your own mailing address current with Utility Billing".
- **The vacancy fee:** the fee schedule's $75 is the restoration (turn-on) fee "if turned off for delinquent account or at the request of the owner/agent due to vacancy" (13-1-120). The row reads as if the $75 is charged for turning service off. Replace "which also charges the $75 when service is turned off 'at the request of the owner/agent due to vacancy'" with "which also charges the $75 to turn service back on after it was turned off 'at the request of the owner/agent due to vacancy'".

**m3. Pets: the hoofed livestock acreage, and the 4-H exception** (`edu-pets-wellington`).

- **Hoofed livestock:** 7-4-210(a) requires "both (i) a minimum of one (1) acre of ground and (ii) one half an acre of ground for each hoofed animal", plus a corral. The row says only that they "need at least an acre". Replace "and hoofed livestock need at least an acre (section 7-4-210(a))" with "and hoofed livestock need at least an acre in all and half an acre for each animal, with a corral (section 7-4-210(a))".
- **The 4-H exception:** 7-4-210(c) allows "A greater number of livestock and/or fowl ... as a nonconforming use for a 4-H youth livestock-raising project" with the Town Administrator/Clerk's approval. The row quotes "Under no circumstances may more than twelve" without it. After the quoted sentence's citation "(section 7-4-210(b))" add "; the Town Administrator/Clerk may approve more for a 4-H youth livestock project (section 7-4-210(c))".
- **Optional:** 7-4-10 defines "Control" as a leash "not more than six (6) feet in length". The row's "under the physical control of someone able to control it" is 7-4-160's wording and is accurate. Adding "(the code's control means a leash of no more than six feet)" would help a landlord writing the lease.

**m4. Vehicles: the title's "Campers or Trailers"** (`edu-rvs-vehicles-wellington`).

- **The problem:** 7-2-150 reaches only "camper coaches, camper trailers or trailer coaches", each defined as living or sleeping equipment (7-2-150(d)). The title's "No More Than Two Campers or Trailers Stored Beyond 14 Days a Year" reads as reaching every trailer (utility, boat). The body quotes the code correctly.
- **Fix:** in the title, replace "No More Than Two Campers or Trailers Stored Beyond 14 Days a Year, No Living in Them Beyond 14 Days" with "No More Than Two Campers or Camping Trailers Stored Beyond 14 Days a Year, No Living in One Beyond 14 Days".
- **Optional:** the junked vehicle definition reaches trailers and campers ("Vehicle ... includes campers, trailers", 8-2-10), so an unplated trailer is a junked vehicle. The lease sentence already says "unregistered vehicles may not be kept outside"; adding "(trailers and campers included)" would make that visible.

**m5. Fires and fireworks: the BB-gun permission, the criminal weapons section, and the court's fireworks fine** (`edu-burning-fireworks-wellington`).

- **The permission:** 10-6-180(b) lets the Town Administrator permit "the shooting of BB or air guns for the removal and elimination of doves, sparrows, pigeons or other birds or animals". The permission doesn't reach other guns. The row reads "Firing guns, BB guns included, is prohibited except by law enforcement or with the Town Administrator's permission to remove nuisance birds or animals", which could be read as letting the Town Administrator permit a firearm. Replace it with "Firing guns, BB guns included, is prohibited except by law enforcement or authorized town employees; the Town Administrator may permit BB or air guns to remove nuisance birds or animals".
- **The penalty sentence:** "Violations are a noncriminal violation" is right for 10-11-20, 7-2-180 and 10-6-180. But 10-9-40 ("Prohibited use of weapons") is on 10-1-40(d)'s criminal list, and the drafter's note says so. Replace "Violations are a noncriminal violation:" with "Violations of these sections are noncriminal violations (firing a weapon can also be charged under the code's criminal weapons sections):".
- **The fine:** the Municipal Court's 2026 schedule lists "10-6-180 Fireworks $500" for a first offense in two years, as the pets and vehicles rows give their schedule lines. Add "; the court's 2026 fine schedule lists $500 for a first fireworks offense" after "(sections 1-4-20(a), (d), 10-1-40(c))", and the schedule (DocumentCenter/View/5390) to this row's citation lines.

**m6. Noise: "countenance", the court's fine, and two citation gaps** (`edu-noise-wellington`).

- **"Countenance":** 10-10-30 makes it unlawful "to make, countenance or assist in the making of undue or unnecessary noise". "Countenance" (tolerate, allow) is the word that can reach someone who lets others make the noise, and the row's "make or help make" drops it. Replace "It is also unlawful to make or help make" with "It is also unlawful to make, countenance (allow) or help make".
- **The fine:** the court's 2026 schedule lists "10-10-10 Unreasonable Noise $150" (first offense in two years). Add after "(sections 1-4-20(a), (d), 10-1-40(c))": "; the court's 2026 fine schedule lists $150 for a first unreasonable noise offense". Add the schedule to the row's citation lines.
- **Citations:** the row cites 7-2-20(1) and 7-4-630 and 7-4-640, but its own citation lines (5821 to 5823) don't name them. Add a READ line for 7-2-20(1) and 7-4-630, 7-4-640 (`chrome/wellington-mc-ch7-art2-2026-12-18.txt`, `chrome/wellington-mc-ch7-art4-excerpt-2026-12-18.txt`).

**m7. Household: the Family definition's item c)** (`edu-household-family-wellington`).

- **The source:** 15-9-20's Family (transcribed) has four items. The row states a), b) and d) and leaves out "c) And includes the definition of 'family' as defined by C.R.S. 25.5-10-202(16), or similar state statute."
- **Fix:** replace "It also includes licensed family foster care of up to four children, but not people living in a group home" with "It also includes a family as the state's statute on services for people with intellectual and developmental disabilities defines it (C.R.S. 25.5-10-202(16)) and licensed family foster care of up to four children, but not people living in a group home".
- **Notes:** record that title 25.5 wasn't read and the cross-reference is stated as the definition gives it.

**m8. Prairie dogs: the shorter time for disease, and when a state permit may be needed** (`edu-prairie-dogs-wellington`).

- **The shorter time:** 7-4-720(a): "In the event that the Health Department or other public health official identifies the presence of a communicable disease, abatement shall occur within such shorter time as specified by the Health Department or official." The row gives only the 30 days. After "(section 7-4-720(a), (b))" add "; if a public health official finds a communicable disease, removal must happen within the shorter time the official sets (section 7-4-720(a))".
- **The state permit:** 7-4-760 says a state permit "may be required" "For relocation or removal to a wildlife recovery program". The row's "a state wildlife permit may also be needed" is fine as a caution. For accuracy, replace it with "a state wildlife permit may also be needed for relocation or removal to a wildlife recovery program".

**m9. Citation lines left from the first draft that no longer support the row.**

- **Line 5803 (yard, C.R.S. 31-15-401(1)(c), (1)(d)(I)):** the row no longer states the statute's lien (the town's own 7-1-130(b) replaced it), but the note still quotes (1)(d)(I)'s "including five percent" and priority passages. Change the citation to "C.R.S. 31-15-401(1)(c)", with the note "Notice to owner and tenant before a fine or other liability for a tenant-committed nuisance", as the other rows' lines have it.
- **Line 5795 (vehicles, the court order):** the note keeps "'364 days in jail, a fine of $2,650, or both on each charge'", which the row dropped when the penalty paragraph moved to 1-4-20(a). Drop that quote; keep the 8-4-20 $50 line.
- **Line 5785 (snow, the Snow & Ice Control Plan page):** the note keeps "'may levy both a removal fee and a fine'", which the row no longer quotes. Drop it.

**m10. Passages that rest only on the hand transcription** (`edu-home-occupation-wellington`, `edu-bed-breakfast-wellington`, `edu-household-family-wellington`, `edu-accessory-dwelling-wellington`, `edu-building-codes-permits-wellington`).

- **What rests on it alone:**
  - **Home occupation:** the Land Use Code standards (15-4-30(u)(1) a. to g.) and the list of uses that can't be home occupations ((u)(2) a. to h., read from an unzoomed screenshot).
  - **Bed and breakfasts:** the whole of 15-4-30(d), which is the row.
  - **Household:** the 15-9-20 Family definition, which is the row's local rule.
  - **ADUs:** 15-4-40(e)(1) b., c., e. and f. (setbacks, height, utilities, design). The number and size are confirmed by Appendix BC101.2 items 2 and 5 (machine-extracted, 18-2-30), word for word in substance.
  - **Building codes:** 18-9-10, 18-9-30 and 18-9-40 (IPMC Chapters 1 to 8, the deleted sections, the public nuisance sentence). The Building Department page confirms the IPMC 2024 adoption and its January 1, 2026 effective date.
- **Assessment:** the file's header says to treat these as read on screen and to "re-read it on Municode before relying on punctuation". I found nothing in them that conflicts with any other source. The machine-extracted Appendix BC repeats 15-4-40(e)(1)a. and d., and the Business Licensing page's home occupation description is consistent with (u)(1)b.
- **Fix:** at the next Chrome session, look once more at 15-9-20 (Family), 15-4-30(d) and (u) (reading (u)(2) to its end), 15-4-40(e)(1) and 18-9-30 on Municode. Record in the decision log that they matched, or correct them. If Municode can't be reached, the rows can still close with the citation lines' "Transcribed, not machine-extracted" marking. Don't hold them open; the text was read on the primary source.

## Notes (no change needed)

- **Snow:** 11-1-20(a) to (e) and 11-1-10 are quoted and summarized correctly (24 hours from service of the notice; served in person or by posting; the owner of record billed; a lien after 30 days, certifiable with a 10 percent penalty). The fee schedule line is "Actual cost of abatement + 5% ($25 min.)". The Snow & Ice Control Plan page's liability sentence is quoted as the page's, not as code. Fine.
- **Water:** the rest of the row checks: 13-1-10's User; 13-1-20(g) to (j) (the owner's lines, the User's leak notice, the owner's ten-day repair by a licensed plumber); 13-1-40 and 13-1-90(e) (deemed occupied); 13-1-90(a) to (d); 13-1-130(1), (4); 13-7-70 (the owner alone answerable, the Larimer County treasurer); the form's quotes; and the Rate & Fee timeline. 13-1-670 (pretreatment, leased property) is rightly left out.
- **Yard upkeep:** 7-3-20 (out to the curb or the middle of the alley, or 10 feet where there's no curb), 7-3-30, 7-2-140, 7-2-160, 7-2-170, 7-1-90(a), 7-1-130(b) and 10-6-130 are stated accurately. The 15-foot and 8-foot tree clearances and the alley centerline are rightly kept as the Neighborhood Services page's.
- **Nuisances:** 7-1-50, 7-1-30, 7-2-10, 7-2-20, 7-2-50, 7-2-100, 7-1-70, 7-1-90(a), 7-1-100, 7-1-110, 7-1-130(a), 1-3-30, 1-2-10 and 1-5-10 check. Optional: 7-2-120 (no accumulation of manure where animals are kept) could join the list if a tenant keeps chickens; not needed.
- **Building codes:** the Sleeping Room definitions (IBC 202, IRC R202), the carbon monoxide amendment ("within 15 feet of each separate sleeping area", IBC 915.2.1 and the IRC's) and IRC R319.1 as amended all check. The escape-window sentence's amendment is the IRC's (18-2-30); 18-1-30's escape amendments only delete IBC exceptions. Citing both sections for the whole bullet is acceptable, since the bedroom definition and the carbon monoxide rule are in both. The use tax sentence matches 4-4-230 and 4-4-250(1) and the FAQ.
- **ADUs:** Appendix BC as summarized checks (BC101.2 items 2, 4, 5, 6, 9; BC103.1; BC104.2 to 104.4; BC105.1). Optional: BC101.1.1 bars an ADU within an owner-occupied lodging house with five or fewer guestrooms, which in effect means no ADU inside a bed and breakfast. Not needed for either row.
- **Bed and breakfasts:** "never as a tenant's home business" rests on (u)(2)d. and (d)(1)'s owner-occupancy. Both say the same, so the tenant point is doubly supported.
- **Taxes:** 4-4-70's two named exceptions (machinery, 39-26-709; food, 39-26-707) and 4-4-90's DOR collection are stated correctly. 4-4-70 makes the town's tax "subject to the same exemptions as those specified in Section 39-26-701 et seq.", which includes 704(3) directly, so the ordinary-lease bullet is if anything understated. The retail marijuana sales tax (Chapter 2, Article 15) is rightly not part of the "revenue chapter" sentence.
- **No "Exception due to local rule" flag is warranted** for any row. The household row states 29-20-111 controlling beside the town's limit and says no state row is untrue. I agree with the drafter's "none".

## Closing

All 15 rows can close after their fixes and a clean round 2:

- **Rows with no finding:** snow, yard upkeep and nuisances.
- **Rows that need only their m10 look:** home occupation (with m1's sentence), building codes, ADUs and bed and breakfasts.
- **Rows with fixes:** taxes (m1), water (m2), pets (m3), vehicles (m4, m9), fires and fireworks (m5), noise (m6), household (m7, m10), prairie dogs (m8).

None needs a new shell request. For the next Chrome session, these are wanted but don't hold the rows:

- the m10 passages;
- whether Ordinances 14-2026 and 15-2026 exist and touch these chapters;
- the section Ordinance No. 16-2026 amends.
