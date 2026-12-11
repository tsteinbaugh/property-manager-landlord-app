# Check round 2: Gunnison city (GEOID 0833640), 2026-12-10

Independent checker, round 2 of at most 3 (SOP rule 80). I read:
- the 11 `-gunnison` rows in `local-clauses-CO.csv` as round 1's script left them, and their 73 lines in `citations-local-CO.csv`;
- the Gunnison city sections of the decision log, and round 1's report;
- Gunnison County's VERIFIED rows;
- the corpus at `~/local-corpus-build/CO/gunnison/`;
- the statutes the rows cite, read whole in `~/local-corpus-build/CO/_state/statutes/` (2026 C.R.S.);
- the Fort Morgan and Aspen round 2 and 3 reports, for the faults checkers keep finding.

I did no web fetching. The fixes are in `/tmp/claude-1000/s/073765674145/scratchpad/gu2/tools/apply-gunnison-r2.py` (usage at the end).

## Counts

- **Rows and citation lines:** 11 rows, 73 citation lines. The script edits 7 rows (20 field edits) and 4 citation lines.
- **Hashes:** all 498 `MANIFEST.sha256` entries pass (`sha256sum -c`).
- **Quotes:** 59 double-quoted passages in titles and bodies.
  - 56 are found word for word in the normalized corpus and statute text.
  - The other 3 are fine:
    - the 3.10.030.A.1.e exemption: the scan's text reads ".roo.m", and the rest matches;
    - the Utility Billing page quote: a link breaks the saved text at "contact", and the words match;
    - the IPMC adoption clause: I read it on the image of Ordinance No. 9, Series 2022, page 2.
- **Planted near-miss negatives:** 26, all absent, as they should be. They covered:
  - set-out and secure-by hours, tag hours, the user count;
  - ADU size and height, the congregate living count, boarding house units;
  - street width, camping days and extension, the mailbox distance;
  - abandoned-vehicle hours and days;
  - the snow notice hours, appeal days and ICC days;
  - the license penalty percent;
  - screen dates, workforce income percent and hours;
  - the exemption days, the pamphlet's weekday;
  - the IPMC jail days and fine.
- **Page images read**, all deleted after reading:
  - Ordinance No. 9, Series 2022: pages 1 to 3 and 11 to 14;
  - Ordinance No. 7, Series 2022: page 3;
  - Ordinance No. 3, Series 2024: page 1;
  - Ordinance No. 8, Series 2025: page 9;
  - the signature pages of Ordinances No. 5, 6, 7 and 13, Series 2025.
- **Statutes read whole:**
  - 13-10-113;
  - 29-20-111;
  - 29-35-402(21), 29-35-403;
  - 31-35-601, 31-35-614 to 618;
  - 38-12-103(1) to (3.5), 38-12-301, 38-12-510.
- **Findings:** 0 serious, 7 minor. **The round is not clean.** The script covers every finding.

## Round 1's edits, checked fresh

**S1, property maintenance (Ordinance No. 4, Series 2025 against Ordinance No. 9, Series 2022).** I read Ordinance No. 9, Series 2022 on the page images.
- **How 14.10.030 is laid out.** Section 14.10.030 opens "The following amendments to the foregoing Codes are hereby adopted". It then holds every adopted code's amendments, not only the IPMC's: the IBC (101.4.8, which applies the IPMC to existing structures, and the 109.2 fee schedule), the IRC, the IFC (603.4.2 and others) and the IPMC (101.1, 104.1, 304.14, 403.2, 602.3, 602.4).
- **What Ordinance No. 4, Series 2025 does.** Its Section 2 says 14.10.030 "is hereby amended to read as follows" and gives only IBC section 113. The PDF was deleted for disk, so its text layer is the only copy. I read it whole.
  - Read literally, the ordinance replaces every one of those amendments, not just the IPMC's.
  - The IPMC's adoption itself is in 14.10.020. Ordinance No. 4 doesn't touch 14.10.020; Ordinance No. 7, Series 2026 changed only its wildfire code. So the adoption holds under either reading.
- **The "either way" course is right.**
  - Following the year-round heat dates and the May 1 to October 15 screen dates covers a reading under which the model code's blanks are empty.
  - Not relying on the 403.2 re-circulating fan exception covers a reading under which the exception is gone.
- **The title doesn't fully hold.** It states the dates as current fact ("With January 1 to December 31 as Its Heat Supply Dates"), while the body says they may be gone. See m1.
- **Other details:**
  - 104.1 matches the page 12 image, "whichever is greatest" included.
  - The 403.2 text drops "and similar rooms" (m1).
  - The appeal sentences match 2.80.010 and 2.80.020 in the text layer. The saved copy is the council packet copy and doesn't print the second-reading month, as the notes say. The Ordinances page lists it among the 2025 ordinances.

**S2, utility.** I read 31-35-614, 615, 617 (and part 6 from 601), 38-12-510 and 38-12-103(1) to (3.5) whole.
- **Sewer.** The bullet is right. 617 bars disconnection inside the limits and allows certification as a lien collected like taxes. 615 is the governing body's power to fix the rates. 614 says part 6 "confers additional powers" and amends no other power. The cautious course (keep sewer paid, treat an unpaid charge as a possible lien, don't count on the bar) holds under both readings.
- **Deposit.** The sentence is right: 103(1)(b)(II) is "Nonpayment of utility charges", with the written statement under (1)(a).
- **Unlawful removal.** The 510(1) quote is right: "Unlawful removal or exclusion includes the willful termination of utilities". The advice that follows reads as barring an ordinary transfer of the account to the tenant (m4).

**The minor fixes:**

- **Trash "users" and the dumpster condition (Ordinance No. 7, Series 2022, page 3 image).** These hold.
  - The first (B) reads "A property containing 4 or more residential users shall be required to utilize a dumpster or dumpsters, unless deemed otherwise by the public works director ... Properties requiring use of a dumpster or dumpsters shall be required to maintain a Master Account Holder".
  - The second (B) is the yearly container size choice.
  - (D) to (H) and 12.60.070(A) are as the row states them.
  - The title still says residential properties "Use" the city's service, without the 12.60.040 exception the body now gives (m3).
  - 12.60.080(G)'s space condition is dropped (m3).
- **Lodging title.** It holds. 3.10.030.A.1.e needs a permanent resident and a written agreement for at least 30 consecutive days. The title no longer claims everything is paid through the State.
- **STR use table and the unlisted-use standard.** Partly holds.
  - Inn is in Table 15.60.40.C-1 and not in Table 15.50.30, and 15.50.30.C.2.b is now in the row.
  - But the row says the table "allows its uses only in these zones" and then leaves out the RV park (conditional in HR, C, I). It also doesn't say that campgrounds and interval occupancy facilities are in the category but not in the table.
  - 15.50.30.C.2 has four limits (a to d), and the row gives two as if they were all.
  - See m2.
- **"Under 18 feet", the camping exceptions and the mailbox rule (Ordinance No. 5 and No. 6, Series 2025).**
  - "Under 18 feet" holds: 1802(1)(c) reads "less than 18' in length".
  - The mailbox rule holds: 5.10.071.A.1.a.
  - The camping exceptions sentence puts "by right" on all three exceptions. In 5.10.071 only U.S. 50 is by right (for a licensed vehicle, in the right-of-way). Events and designated spaces are "may also be permitted".
  - The camping definition is narrowed. A vehicle or tent set up for camping counts as camping whether or not it is used.
  - See m5.
- **Deed-restricted attribution.** It holds. The June 23, 2026 minutes say the City Manager "stated that the Housing Authority is providing administrative support as the City will continue to hold decision-making authority", and the Council moved to authorize execution "subject to final legal review". The new sentence sends the landlord to "the body the restriction names to administer it", but the minutes name the City and the former GVRHA as beneficiaries, not the Gunnison County Housing Authority (m7).
- **"Whichever is greatest".** It holds (page 12 image).
- **"Generally" (snow title).** It holds: 9.50.010(A) and (B), as the plan's Local Ordinances page prints them.
- **November 4, 2025.** It holds. On the page 9 image, "4th day of No... ber, 2025" shows under the seal. Section 3 makes the ordinance effective January 1, 2026, and Ordinance No. 9, Series 2025 was adopted November 4, 2025.
- **"Unless the code provides otherwise".** It holds. 4.20.020 says "unless otherwise specifically provided in this code" (Ordinance No. 7, Series 2025, page 4 image, signed and sealed).
- **The utility items:**
  - The timeline holds against the pamphlet's text layer, the Tuesday 5:00 p.m. deadline and the next-statement warning included.
  - Ordinance No. 3, Series 2024 holds on the page 1 image. The row's "for the preceding twelve months" drops "at least", and the program's removal and termination terms aren't given (m4).
  - The 12.40.030(E)(4) sentence holds against the September 22, 2026 special session minutes, and no customer is named.
- **The notes.** They hold. There are thirteen deleted files. The handout's June 28, 2021 date is the PDF metadata, not a printed date.

## Findings (all minor)

**m1. Property maintenance: the title states the 2022 dates as settled, and the Ordinance No. 4 paragraph uses research wording.**
- The title says the city has adopted the IPMC "With January 1 to December 31 as Its Heat Supply Dates". The body says those dates may have been replaced. The new title attributes them to the 2022 amendments, which is true under either reading.
- "The city documents read don't show whether the amendments above were kept" is research wording. It also understates the literal reading, which reaches every code's amendments in 14.10.030. It is replaced with the two readings, stated plainly.
- 403.2's "and similar rooms" is restored.

**m2. Short-term rentals: the Accommodations list is incomplete, and the interpretation limits read as complete.**
- Add an RV park bullet: conditional in HR, C and I only, standards in 15.60.40.C.4. Also say that the category lists campgrounds and interval occupancy (time-share) facilities, which the use table doesn't list.
- Add "among other limits" before the two 15.50.30.C.2 limits the row gives.

**m3. Trash: the title drops 12.60.040's exception, and the recycling sentence drops 12.60.080(G)'s condition.**
- The title becomes "Generally Must Use", as round 1 did for snow.
- The director may decline recycling only "In high density residential neighborhoods where space has been restricted by driveways, sidewalks or attached or detached buildings". The row now keeps that condition.

**m4. Utility: research wording, a dropped word, and advice wider than the statute.**
- "Of that chapter, the city's pages carry only its Equal Pay Program" is research wording. It is replaced with the program's own terms:
  - at least the twelve preceding months' service;
  - no pending notice of discontinuance;
  - removal after three late or missed payments in any twelve months;
  - the outstanding amount for actual usage due at once, or refunded, when service ends.
- "never close an account or have service stopped" reads as barring a move of the account into the tenant's name that keeps service on. It becomes "never have service stopped, or close an account in a way that stops service".

**m5. Street vehicles and camping: the camping definition is narrowed, and "by right" is attached to all three exceptions.**
- The definition is now stated whole. Camping includes dwelling temporarily or carrying on daily living, but not incidental napping or picnicking. A vehicle or tent set up for camping (slide-outs out, connected to utilities) counts whether or not anyone is using it that way. A guest's RV parked on the street with its slide-outs out is camping.
- "By right" now applies only to a licensed vehicle on U.S. 50 east of Teller for up to 24 hours. Events (city-sponsored or permitted in writing) and designated spaces are stated as permitted.

**m6. Snow: the plan's emergency exception is dropped.** The plan says "As a matter of policy, crews do not clear private roads or driveways. In extreme circumstances and only if an emergency situation arises that directly threatens individual life or property, a crew can be dispatched". The row's "doesn't plow private roads or driveways" now keeps the exception.

**m7. Deed-restricted: "the body the restriction names to administer it" doesn't fit Lazy K.** The minutes give the City and the former GVRHA as the restrictions' beneficiaries. The Gunnison County Housing Authority administers them by contract, and nothing read shows it named in them. The fix is "ask in writing whoever administers the restriction (for a Lazy K home, the City and the Gunnison County Housing Authority)".

## Full pass: checked and holds

- **ADU.**
  - 15.20's definition and 15.60.20.A.1.a to g are as the row states them, read whole. The "Minimum floor area" heading over a maximum is flagged, not corrected, which is right.
  - Table 15.50.30 has ADU as P in every district.
  - 29-35-402(21) is "means either" (a) or (b); the row's "includes a municipality" is right for a city.
  - 403(2)(a), (b), (3)(g) are right, and the row doesn't depend on MPO status.
- **Household.**
  - Table 15.60.20.A-1, Table 15.60.20.B (eight or more), the 15.20 boarding and rooming house definitions, and the Table 15.50.30 cells (SR "-", MR P, HR P) are right.
  - 29-20-111(3), (4) were read whole and are right.
  - The IPMC adoption sentence holds under either reading of Ordinance No. 4, Series 2025 (14.10.020).
- **Lodging.**
  - 3.10.010(A), (B) give 3 + 1 = 4 percent.
  - 3.10.060, 070 and 080 are quoted or stated exactly.
  - The Sales Tax page matches.
- **Business license.**
  - 8.60.020 to 060 and Section 3 match, including the physical-presence exception, 50 percent and 90 days.
  - Resolution No. 3, Series 2026 has $20, with the waiver lines printing no fee.
  - The page's sole-proprietor affidavit is attributed to the page.
- **Street vehicles.**
  - 1202(1) to (3), 1204(7)(b), (c) with its 1 to 4 list, 1204(7)(e) and (9), 1802(1)(a), (c), and the definitions of commercial vehicle, inoperable vehicle and passenger motor vehicle match.
  - 5.20.030(B), (C) are from Ordinance No. 13, Series 2025.
  - The fine schedule is "Revised December 22, 2025", with 5.10.071 at $150.
- **Snow.** The plan's Local Ordinances page prints 9.50.010(A) to (C) and 9.30.110(A), (B), and the row matches both. The 2024 ordinances after October 31, 2024 and all 2025 and 2026 titles leave chapters 9.30 and 9.50 alone.
- **Trash fees.** $41, $32, $51, $164 and the $38 and $72 overfill charges match Resolution No. 3, Series 2026, effective June 1, 2026.
- **Penalty paragraph (8 rows).**
  - 4.10.010, 4.10.030 and 4.20.010(A), (B) match.
  - 13-10-113(1)(a), (b) and (1.5) match.
  - The both-rules form is right.
- **Habitability and 38-12-301 paragraphs.** Both are reused from VERIFIED Glenwood Springs rows. 38-12-301(1) to (3) and (5) were read whole and are right.
- **May and must.** None flips. Advice is stated as advice ("the cautious course", "ask"), and page statements are attributed to their pages.

## Ordinance No. 3, Series 2025 (chapter 8.40) and the short-term rental row

What the row says is safe without it:
- It limits itself to the Land Development Code ("has no short-term rental license or permit of its own" is said of the LDC only).
- It tells the landlord to ask Community Development in writing whether any license or registration applies.

Nothing in it would become false if chapter 8.40 turned out to be a short-term rental license. But the row can't close yet:
- Chapter 8.40 sits in Title 8 (Business Regulation), and its whole chapter was repealed and reenacted in 2025.
- The April 14, 2026 minutes speak of "potential updates to short-term rental regulations".
- Transient merchants are chapter 8.30 (Non Resident Vendor License page) and business licensing is 8.60, so 8.40 is neither.

If chapter 8.40 is a short-term rental chapter, the row is incomplete about a required license, and the landlord would learn of it only by asking.

I also disagree with round 1 that the row closes on the LDC if chapter 8.40 is about something else. The Ordinances page lists only 2022 to 2026, so a short-term rental chapter older than 2022 wouldn't show there. The minutes' "updates" suggest regulations already exist. So the row waits on Ordinance No. 3, Series 2025, and, unless 8.40 is itself the short-term rental chapter, on the codified Title 8 (item 63).

## Closing test

| Row | VERIFIED after this round? | Rests on, or waits on |
|---|---|---|
| edu-accessory-dwelling-gunnison | **Yes** (no edits this round) | The LDC, which prints its revision dates (through Ordinance No. 6, Series 2026, October 27, 2026); 29-35-402 and 403 read whole; the penalty paragraph on signed and sealed Ordinance No. 7, Series 2025 |
| edu-household-occupancy-gunnison | **Yes** (no edits) | The LDC; 29-20-111 read whole; Ordinance No. 9, Series 2022 (signed, sealed, dated) for the IPMC adoption, which Ordinance No. 4, Series 2025 doesn't touch |
| edu-sidewalk-snow-gunnison | **Yes**, after m6 and the rule 80 read | The Snow and Ice Removal Plan, which prints 9.30.110 and 9.50.010 whole under its printed revision date of October 31, 2024; no later ordinance touches them; 31-15-401(1)(c) |
| edu-street-vehicles-camping-gunnison | **Yes**, after m5 and the rule 80 read | Ordinances No. 5, 6 and 13, Series 2025 (signature pages read on the images: signed, sealed, dated); the fine schedule revised December 22, 2025 |
| edu-deed-restricted-homes-gunnison | **Yes**, after m7 and the rule 80 read | The LDC; the dated minutes of June 23, 2026; 38-12-301 read whole. Ordinance No. 2, Series 2023 stays a LEAD (the row states no rule from it) |
| edu-short-term-rental-gunnison | No | Ordinance No. 3, Series 2025 (chapter 8.40), and the codified Title 8 (item 63) unless 8.40 is the short-term rental chapter |
| edu-lodging-tax-gunnison | No | The DR 1003 "Cities with Local Lodging Tax" row for Gunnison (Chrome) |
| edu-trash-wildlife-gunnison | No | The 2027 fee resolution (December 8, 2026 agenda: discussion only). The rules rest on signed Ordinance No. 7, Series 2022 |
| edu-business-license-gunnison | No | The 2027 fee resolution. The rule rests on Ordinance No. 9, Series 2025 |
| edu-utility-billing-gunnison | No | Item 63 (chapter 12.40; the shutoff timeline rests on an undated pamphlet and page), and the 2027 fees and rates |
| edu-property-maintenance-code-gunnison | No | Item 63: the codified 14.10.030 (which reading of Ordinance No. 4, Series 2025 holds), 14.10.040 and section 7's penalty, and chapter 2.80 as adopted (the saved copy of Ordinance No. 4 is the council packet copy) |

Leads only, nothing for the rows:
- Ordinance No. 3, Series 2023 ("Establishing Utility Availability Fees") and the fee resolution's "Availability of Service" line.
- The city's other pages link "City Code Book" to codepublishing.com/co/gunnison, which the drafter found moved to eCode360.

## Passages for the rule 80 read

All are new since the last check, and all are in `apply-gunnison-r2.py`:

- **Property maintenance:**
  - the title;
  - the sentence beginning "Section 14.10.030 held the city's changes to every code it adopted";
  - "or a similar room" in the bathroom bullet;
  - the "Check round 2" notes.
  - Read against: Ordinance No. 9, Series 2022 pages 2 and 13 and Ordinance No. 4, Series 2025 Section 2.
- **Short-term rental:**
  - the RV park bullet;
  - "among other limits";
  - the notes.
  - Read against: Table 15.60.40.C-1, Table 15.50.30 and 15.50.30.C.2.
- **Trash:**
  - the title;
  - the high-density recycling clause;
  - the notes.
  - Read against: 12.60.040 and 12.60.080(G).
- **Utility:**
  - the Equal Pay Program sentence;
  - the "never have service stopped" sentence;
  - the notes.
  - Read against: the Ordinance No. 3, Series 2024 page 1 image, items 1 and 3, and 38-12-510(1).
- **Street vehicles:**
  - the Camping bullet's first sentence (the definition);
  - the U.S. 50, events and designated spaces sentence;
  - the notes.
  - Read against: 5.10.010 and 5.10.071.A.1, A.2 in Ordinance No. 6, Series 2025.
- **Snow:**
  - the private roads sentence;
  - the notes.
  - Read against: the plan's "Private Roads and Driveways".
- **Deed-restricted:**
  - "whoever administers the restriction";
  - the notes.
  - Read against: the June 23, 2026 minutes, item VIII.A.
- **Citations:** the 4 edited lines:
  - the short-term rental eCode360 LEAD;
  - Ordinance No. 3, Series 2024;
  - Ordinance No. 6, Series 2025;
  - the Title 14 eCode360 LEAD.

The script doesn't touch status or last_checked.

## Apply script

`python3 /tmp/claude-1000/s/073765674145/scratchpad/gu2/tools/apply-gunnison-r2.py [--dry-run] [--root REPO_DIR]` (default root `/home/tsteinbaugh/property-manager-landlord-app`).

- **What it changes:** 20 field edits (titles, bodyText and notes) in 7 rows by id, and 4 citation line edits. The clause file keeps LF and the citations file keeps CRLF (4,117 CRLF lines before and after).
- **When it refuses:** if any old text isn't found exactly once in the named field or as a whole line, if an edited row won't parse back to the expected fields, or if any untouched row, status or last_checked would change. It refuses unrecognized arguments (argparse exits 2). Nothing is written when it refuses.
- **Testing:**
  - On a scratch copy of the live files, with places, topics and subjects copied in, `check-local.py` was OK before and after.
  - A parse of the output showed only the 7 named rows changed, in the fields named.
  - A second run refuses.
  - A dry run against the live files at 2026-12-10 finds every edit.
