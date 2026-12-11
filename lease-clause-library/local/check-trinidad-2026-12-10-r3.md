# [Local law] Trinidad city (GEOID 0878610, Las Animas County, home rule): independent check, round 3 of 3 (2026-12-10)

Checker: a fresh Claude Code agent. I wrote only this report and scratch files. I fetched nothing from the web, ran no git writes or tests, and didn't touch status or last_checked. No page images were needed this round: the Land Use Code passages were read in the text layer, which round 2 had already matched against page 91's image.

## Result
- **What I checked:**
  - the 20 rows ending `-trinidad` in the live `local-clauses-CO.csv`, found by id (the file now has 917 rows; the Erie drafter is appending), with rounds 1 and 2 applied;
  - the new row `edu-wildland-urban-interface-trinidad` in full;
  - their lines in `citations-local-CO.csv` (CRLF), reading round 2's new lines and the 11 wildland lines closely.
- **Findings: 0 serious, 8 minor.** The round is **not clean**, only by minor findings:
  - seven in the new wildland row (W1 to W7);
  - one cite in the property maintenance row (m1).
  - None changes what a row tells a landlord to do, apart from W5's added lease advice. The apply script covers all eight.
- **Round 2's edits all hold:**
  - the RV paragraph against 14-49.2(C)(1) to (9) and 20-12(6);
  - the 20-12(5) definition;
  - the 14-5/14-8 penalty sentence;
  - the new title;
  - the pets 10-5 sentence;
  - the ADU caveat;
  - the notes and citation lines.
- **Can be VERIFIED now: all nine rows round 2 named.** Those are business license, weeds, property maintenance, heat, vacant property, snow, nuisance, contractors and trash.
  - Property maintenance first needs m1 applied and its rule 80 read.
  - All nine need Claude Code's rule 80 reads of rounds 1 and 2's edited passages (listed at the end). I read each against its source, and each holds.
  - The script also restates the currency sentence in their notes as a stated residual gap (the Montrose round 3 precedent round 2 cited).
- **The wildland row can also be VERIFIED** after W1 to W7 are applied and their rule 80 read. Round 3 is its first and only check (rule 80's limit). The base 2024 IWUIC and the 2025 map stay a LEAD; the row states none of their text.
- **Still waiting** (confirmed below):
  - the five Land Use Code rows, on the late-2024 agendas;
  - lodging, on the 2025 referendum result or the state rate table;
  - utility, on the December 15, 2026 ordinances;
  - watering, on the ordinance and resolution texts;
  - pets, on the 10-5 ordinance and the fine schedule.
- **State-row lead (not in the script):** `edu-fire-code-standard-co` misstates C.R.S. 24-33.5-1237(2) as amended in 2025. See section 5.
- **Checks run:**
  - `check-local.py` on the live files: OK.
  - `sha256sum -c MANIFEST.sha256` on the Trinidad corpus: 320 files OK.
  - No repo file but this report was written.

## What was read
- `docs/local-law.md`.
- The decision log's four Trinidad sections (drafting, round 1 applied, round 2 applied, wildland-urban interface row).
- Rounds 1 and 2's reports, and Gunnison's and Cortez's round 3 reports, for how rows were closed.
- The VERIFIED wildland rows, by id: `edu-wildland-fences-junipers-boulder`, `edu-wildfire-code-lone-tree`, `edu-defensible-space-jefferson-county`.
- **City Code** (the city's own code pages, `txt/`), read whole:
  - chapter 8 (8-1, 8-2, 8-4 to 8-13);
  - chapter 1's 1-8 and 1-9;
  - chapter 5's 5-8, Article 2 (5-10 to 5-15), Article 5 (vacant property, 5-26 to 5-33), Article 5 (anti-dilapidation, 5-45 to 5-50) and Article 6 (5-55 to 5-67, with Ord. 4059's 5-67);
  - chapter 9 Article 1 (9-1 to 9-18) and the Ord. 4058 note at 9-102;
  - chapter 11 whole;
  - chapter 16 Article 7 (16-56 to 16-67);
  - chapter 17's 17-9 to 17-12;
  - chapter 19 Articles 1 and 2;
  - chapter 20's 20-12;
  - chapter 10's 10-5 page, with its "Schedule of Fines" link.
- **Charter** 12.8 and 13.2.
- **Land Use Code** (`luc-rev-9-27-24.txt`): 14-5 to 14-9, and 14-49.2(A) to (C).
- **City pages:** Building Department (the fine schedule; "verify ... that the Contractor chosen is licensed"), Code Enforcement (flowerbed border), the Fee Schedule (no contractor, business license, vacant property or abatement fees), and the 2024 agenda listing.
- **Agendas,** every saved 2025 and 2026 file, searched for each closable row's chapter and subjects and for wildland, WUI, fire code, juniper, Chapter 8 and International.
- **Statutes** (2026 C.R.S.), read whole:
  - 24-33.5-1237;
  - 38-12-503(1) to (3)(c).
- **Model code:** the 2024 IPMC chapter 6 transcript (601.2, 602.2, 602.3, 602.5).
- **My quote check** (`tr5/tools/quotecheck.py`, `python3 -I`; letters and digits only; ellipses split):
  - 74 quoted passages in the 20 titles and bodies, plus 75 after the script; 0 missing.
  - 13 planted near-misses, all absent, among them:
    - "within 10 feet (3 m) of any structure";
    - "Class 1, Class 2 or Class 3" in 603.2.5;
    - "a rating score between 5 and 10";
    - "shall be planted or maintained";
    - "A ten-foot area";
    - "except the interiors of private dwellings and rental units";
    - "36 inches or less above the ground";
    - "may be adopted by reference" for a penalty clause;
    - "within three months of the board adopting the codes";
    - "as may be amended in the past";
    - the model IWUIC's "Persons owning, leasing, controlling, operating or maintaining buildings" (confirming the base text isn't in the corpus);
    - "zzqqxx".
  - Two positive controls were found: 508.1's fence sentence, and "within nine months of the board adopting the codes".

## 1. Round 2's edits
| Edit | Source | Result |
|---|---|---|
| Junk vehicles, the RV paragraph | 14-49.2(C)(1) to (9), read in the text layer (printed pp. 91 and 92) | Holds. Every item matches: enclosed structure; hard surface; not in front of the principal building or the front setback, or over a sidewalk or right-of-way; registered, in repair, at the property where registered, at a legally occupied residence; none in MHR; the dwelling ban with the 3-night and 21-night allowance "with permission of the property owner"; no permanent hookups beyond temporary electric; no storing other goods; 48 hours with 48 between; moving to evade "shall be unlawful". (5)'s "or" list is rendered as three "may not"s, which is the same. |
| Junk vehicles, 20-12(6) | 20-12(6) | Holds: "legally-inhabited/inhabitable residence pursuant to Section 14-49.2(C)(9)". |
| Junk vehicles, 20-12(5) | 20-12(5) | Holds. "Extensively damaged, such damage including but not limited to" flat tires, broken window or windshield, missing parts; "general state of disrepair"; can't be operated; not legally registered. |
| Junk vehicles, penalty sentence | 14-5, 14-8 | Holds. 14-8 reaches "this Article" (Article 1); the caveat is literal. (14-49.2(C)(7) itself says "unlawful", which 1-8 reaches; the general penalty paragraph covers that.) |
| Junk vehicles, title | the body | Holds ("campers" is folded into RVs, as 20-12(6) does). |
| Pets, 10-5 sentence | 10-5 page | Holds. The page's link text reads "Below is a list of the minimum fines as set by the Judge of this Court ... Schedule of Fines"; 10-5 itself prints no animal fines. |
| ADU, penalty caveat | 14-8 | Holds. |
| Notes and citation lines | the log and r2 | Hold. Lines 4319, 4322, 4335, 4337 and 4338 match their sources. |

Claude Code's logged rule 80 read covered 14-49.2(C)(1) to (5) only. The rest of round 2's edited passages still need it (listed at the end).

## 2. The new wildland-urban interface row
Every sentence was read against 8-2 as printed. Holding:
- the adoption sentence (Appendices B and C; the map "as may be amended in the future"; the Clerk's copy);
- 508.1 (Boulder's VERIFIED wording, which is the same amendment text);
- 603.2.6;
- 603.2.5 ("In areas identified for Class 1 or Class 2 ... between 5 feet ... and the property lot line, but not to exceed 30 feet ... rating score between 7.5 and 10 as identified by the Colorado State Forest Service");
- the defensible space definition (202);
- the noncombustible zone (202, 603.2.4: "All new buildings with habitable space and all new structures");
- 603.2's fuel modification;
- 503.1's quote;
- the roofs (504.2, 505.2, 506.2);
- 105.2's permit;
- 8-6's "except the interiors of private dwellings".

### Findings (all minor)
- **W1, 8-6(2)'s qualifier dropped.** 8-6(2) orders removal of obstructions "liable to interfere with the operations of the Fire Department, or egress of occupants, in case of fire". The row drops that qualifier, so it reads wider than the section. The fix adds it.
- **W2, charter 12.8.** The charter says "set forth in full and published in the adopting ordinance", and the row drops "and published". The fix adds it.
- **W3, the penalty sentence.**
  - 1-8 reaches any act that "is prohibited or is made or declared to be unlawful or an offense or a misdemeanor". 603.2.6 ("No species of Junipers (Juniperus spp) shall be planted") is printed in the City Code itself and is worded as a prohibition.
  - The row said, for all the changes, that whether the code makes a violation unlawful "isn't in the text the city posts". That understates the junipers rule, and its "unlawful or an offense" leaves out "prohibited".
  - The fix says the junipers rule reads as a prohibition the general penalty reaches. Whether the "shall" rules meet 1-8 is for the courts (as in the snow row), and the unposted base code may settle it.
- **W4, C.R.S. 24-33.5-1237(2)(b).** The statute says enforcement is "in accordance with the rules and regulations for code enforcement by the adopting governing body, or through a cooperative agreement". The row says only "under its own rules". The fix adds the cooperative agreement.
- **W5, owner responsibility and lease advice (the drafter's question).**
  - The call that compliance is the owner's holds, and it holds for the stricter case too: if the unposted base code also binds occupants (the model IWUIC's maintenance provisions may), the owner's course still covers it.
  - But the row's reason, "what is built, installed or planted", leaves out the continuing conditions: 603.2's fuel modification, and a noncombustible zone with "no vegetation and no combustible material".
  - The lease advice only restricts the tenant's changes. It doesn't cover a tenant's firewood or mulch in a required zone, which the Jefferson County VERIFIED row addresses.
  - The fix widens the reason and adds one sentence of lease advice for a building that must have the five-foot zone. That sentence is cautious advice and needs the rule 80 read.
- **W6, 506.6.1's mesh.** The section requires "a noncombustible corrosion-resistant mesh with openings not to exceed 1/8 inch around the perimeter". The row said "mesh screening around it". The fix states the specification. Otherwise the deck sentence matches 503.2.4.4, 506.6 and 506.6.1:
  - 503.2.4.4 sits under 503.2 and names no class, and the row states no class for it;
  - 506 is Class 3 per 503.1 ("Sections 504, 505 and 506, respectively");
  - "Class 1 or Class 2" matches 603.2.5.
- **W7, "the chapter's only penalty section, 8-13".** 8-1 carries its own penalty amendments (IFC 113.4 to 1-8 and 1-9; 114.4's fine) for the fire code. The fix says 8-1's amendment reaches only the fire code, and 8-13 reaches only fireworks.

### The drafter's other questions
- **8-6's place.** Keep it here. It is a fire-hazard power ("any ordinance of the City pertaining to fire hazards", which includes 8-2) and is introduced as "Separately". The nuisance row is chapter 16's own list, and 8-6 only borrows 16-64's notice procedure. W1 fixes its wording.
- **The chapter 8 Article 1 heading** ("Ord. 2061, Article 1, repealed and reenacted, eff. 7-13-18") is stale. 8-1 adopts the 2024 IFC, and 8-2, "enacted and eff. 6-26-26", sits under Article 1 although the article's section list names only 8-1. The row rightly states neither; the notes and citation line record it.
- **The base IWUIC and map.** They are unread (LEAD), and nothing in the body rests on them: the body states the city's printed amendments and says the adopted code governs. They don't keep the row open.
- **Currency.** Every saved agenda after June 26, 2026 was searched: no item amends 8-2. The March 23, June 8 and October 12, 2026 work-session items are as the notes say. The 404'd agendas are the same residual gap as the City Code rows.

## 3. The nine rows round 2 said could close
For each, every sentence was read against a dated source, the penalty paragraphs were checked, and the agendas were searched for any pending or adopted-but-uncodified action.

| Row | Dated sources | Pending or uncodified action touching it? | Penalty paragraph | VERIFIED now? |
|---|---|---|---|---|
| business license | 9-1 to 9-18 (9-4 Ord. 1954, 2014; 9-7, 9-8 Ord. 1951, 2014); Clerk page | No. Ord. 4058 (skilled gaming, Sept 15 and Oct 6, 2026) added 9-102 and is codified; it doesn't touch Article 1. Res. 1683 sets no business license fee. | 9-16 ($300, 90 days), 9-17; court-of-record limits. Matches. | **Yes**, after the rule 80 reads already owed (none from round 1 for this row; its notes sentence changes only). |
| weeds | 19-13 to 19-22 (Ord. 3018, 2021; Ord. 1330, 1987); Code Enforcement page | No. | 19-21 ($30 to $300, 90 days, notice not needed), 19-22. Matches. | **Yes** (notes change only). |
| property maintenance | 5-8 (Ord. 4052, eff. 6-26-26); 5-45 to 5-50 (Ord. 2009, 2016); 5-55 to 5-67 (Ord. 4059's 5-67, eff. 10/16/26); Building Department page | No. The June 8, 2026 "Anti-Dilapidation Ordinance & Vacant Property Discussion" led to no ordinance in the saved agendas except Ord. 4059 (first reading Sept 1, second Oct 6), which is codified. | 107.4 as amended points to 1-8 and 1-9. Matches. | **Yes**, after m1 and its rule 80 read, and round 1's rule 80 reads (the 5-8 parenthetical, the general penalty sentence). |
| heat | 5-8's 602.3 ("January 1 to December 31."); IPMC 601.2, 602.2, 602.3, 602.5 transcript | No. | Matches. | **Yes**, after round 1's rule 80 read (the general penalty sentence). |
| vacant property | 5-26 to 5-33 (Ord. 2029, 2017) | No (as for property maintenance). | 5-32 (misdemeanor per 1-8, each day; nuisance; administrative), 5-33. Matches. | **Yes**, after round 1's rule 80 read. |
| snow | 17-9 to 17-12 (Code 1958) | No. The April 7, 2026 sidewalk item is a construction project. | The "is for the courts" sentence holds: 17-10 is a "shall" duty, and 1-8 needs a prohibited, unlawful or offense act. | **Yes**, after round 1's rule 80 reads. |
| nuisance | 16-56 to 16-67 (Ord. 1602, 1999; 16-65 Ord. 2050, 2017); 19-4 to 19-11; C.R.S. 31-15-401(1)(c) as round 2 read it | No. | 16-64 (1-8 each day), 19-11. Matches. | **Yes**, after round 1's rule 80 reads (the home rule sentence, the trees paragraph, the general penalty sentence). |
| contractors | 5-10 to 5-15 (Ord. 2061, 2018); Building Department page; C.R.S. 12-115-116, 12-155-118 as round 2 read them | No. The Fee Schedule sets no contractor license fee, so 5-10(3)'s figures stand. | 5-10(4) (a fine per 1-8 and 1-9); the row says "is fined". Holds, as round 2 found. | **Yes**, after round 1's rule 80 reads. |
| trash | chapter 11 whole (11-12 Ord. 4022, 2025; 11-13 Ord. 1441, 1992) | Only the landfill fee ordinance (first reading Nov 17, hearing Dec 15, 2026). By its title it adjusts fees (11-12), which the row doesn't state; the notes already say so. | 11-13 ($300 or 90 days). Matches. | **Yes**, after round 1's rule 80 read (the Westminster paragraph and the hauler sentence). |

**m1 (minor), property maintenance:** the notice of appeal "must be filed with the City Clerk", which is 5-61(2), but the row cites only 5-61(1). The fix cites "5-61(1), (2)".

**The currency sentence.** Each of the nine rows' notes ends its currency passage "So later amendments can't be ruled out from city documents, and the row waits on that." The script restates it in those nine rows only:
- no saved agenda item touches the row's sections;
- the 10-5 and water items concern other rows;
- the residual gap is stated and doesn't keep the row open (Montrose round 3).

The other ten rows keep their sentence.

## 4. Spot-check: five high-stakes rules (not rounds 1 or 2's)
1. **City Code 5-67(5), (6), (8) (Ord. 4059), property maintenance.** "Whenever any fine, administrative cost ... remains unpaid for a period exceeding thirty (30) days after becoming due, the City may record a lien against the property"; "Prior to recording a lien, the City shall provide written notice to the Responsible Party and the owner of record"; "The City Council may authorize the assignment, transfer, or sale of any lien". **Matches.**
2. **City Code 5-28(1), 5-29(1), (2), vacant property.** "within thirty (30) days of becoming a Vacant Property"; "a registration fee of five hundred dollars ($500)", waived "if a Person in Control registers ... promptly after ... aware ... and prior to the City's issuance of any written notice"; renewal waived if filed "no later than thirty (30) days after the anniversary date". **Matches.**
3. **City Code 19-15(1), 19-21, 19-22, weeds.** "each and every owner, lessee or occupant ... to cut below a height of six inches (6") all hazardous growth ... during all times of the year"; "a fine of not more than Three Hundred Dollars ($300.00) nor less than Thirty Dollars ($30.00) or imprisonment for not more than ninety (90) days, or both", regardless of notice (19-21(2)); assessment "shall not prevent ... being punished" (19-22). **Matches.**
4. **City Code 17-10, 17-12, snow.** "within four (4) hours (from 5:00 p.m. to 7:00 a.m., excepted) after any fall of snow"; the city's cost "together with five percent (5%) for the inspection and other costs", certified "together with a ten percent (10%) penalty", which "shall constitute a lien". **Matches.**
5. **City Code 16-65(1), (3), (4), nuisance.** "a charge shall be made against the owner of the property or any other person who created or permitted the creation of such nuisance ... together with a $1,000 administrative fee"; payment "within twenty (20) days after the mailing of such notice"; the lien attaches "Provided such notice has been mailed to the property owner ... at the time the City Clerk certifies". **Matches.**

I also read C.R.S. 38-12-503(2)(b)(I), (3)(a)(II) and (3)(b)(I) against the habitability paragraph: they match.

## 5. State-row lead: `edu-fire-code-standard-co` (lead only; not in the script)
- **What the row says** (VERIFIED, last checked 2026-10-24): the local body "must adopt a code that meets or exceeds them within three months of the board adopting them". Its notes quote the pre-2025 text of (2)(a): "A governing body ... shall adopt a code ... within three months of the board adopting the codes".
- **What the 2026 statute says** (`crs2026-title-24.txt`, read whole; SB 25-142, effective June 3, 2025, before the row's last check):
  - (2)(a): "An adopting governing body shall adopt a code that meets or exceeds the minimum standards set forth in the codes within nine months of the board adopting the codes".
  - (2)(b): three months is now the owner-facing compliance period. "The period to comply with an adopted code shall be in accordance with the rules and regulations of the adopting governing body or within three months of the date the code is adopted by the adopting governing body, whichever is sooner." Enforcement may also be "through a cooperative agreement".
  - (1)(a) now defines "adopting governing body"; (1)(a.3) and (1)(c.5) were added.
  - (2)(d)'s division fee to the property owner survives, limited to a body with no enforcement rules or cooperative agreement.
- **So the row misstates the adoption deadline** and leaves out the compliance period, which bears on owners. It is a targeted fix for Claude Code's state process: read (1) and (2) whole, then correct the body and notes.
- **The Trinidad row is right as drafted:** it cites (2)(a) and (b) without a period, and W4 adds the cooperative agreement.

## 6. What each remaining row waits on (confirmed)
| Row | VERIFIED now? | Waits on |
|---|---|---|
| wildland-urban interface | Yes, after W1 to W7 and their rule 80 read | nothing else (base IWUIC and map stay a LEAD) |
| household-definition | No | m3: the 17 September to December 2024 agendas the 2024 listing names (none saved; the Land Use Code's notes end at Ord. 4008, eff. 9/13/24) |
| registered-offenders | No | m3 |
| accessory-dwelling | No | m3; round 2's rule 80 read of the caveat (it holds) |
| home-marijuana-grow | No | m3 |
| short-term-rental | No | m3; Res. No. 1683's date (the fee only) |
| junk-vehicles-rv-parking | No | m3 (14-49.2(C)); round 2's rule 80 reads (they hold) |
| lodging-tax | No | the November 2025 referendum result or the state's published local rate, for the 4 percent. Ord. 4055 (7-46 and 7-47, eff. 9/11/26) touches the fund and board, not the rate. |
| utility-service | No | the December 15, 2026 rate ordinances (12-12, water, sewer, gas) |
| watering-rules | No | the Water Use Restriction Code (emergency ordinance July 21, 2026; regular ordinance first read July 21, hearing August 4) and the December 1, 2026 Level 3 resolution, none posted |
| pet-limits | No | the 2025 ordinance amending 10-5; the judge's Schedule of Fines PDF (LEAD); Res. No. 1683's date; round 2's rule 80 read of the 10-5 sentence (it holds) |

## Passages for Claude Code's rule 80 read
1. **`edu-wildland-urban-interface-trinidad`** (all from this round):
   - the 506.6.1 mesh clause (W6);
   - "under its own enforcement rules or through a cooperative agreement" (W4);
   - 8-6's obstruction qualifier (W1);
   - "and, for buildings built under it, the noncombustible zone and fuel modification kept around them" (W5);
   - the new lease sentence on the five-foot zone (W5, cautious advice);
   - "set forth in full and published in the adopting ordinance" (W2);
   - the 8-1/8-13 parenthetical (W7);
   - the two junipers and "shall" sentences (W3);
   - the 8-1/8-13 citation line's added note.
2. **`edu-property-maintenance-code-trinidad`:** "5-61(1), (2)" (m1); round 1's 5-8 parenthetical and general penalty sentence.
3. **Still owed from round 1** (I read each and it holds):
   - contractors: the title, the exemption sentence, "unless the City Council amends them by resolution", the workers' compensation phrase, the Evans paragraph in context, the general penalty sentence;
   - trash: the Westminster paragraph and "Use a licensed hauler ... where they are kept.";
   - nuisance: the home rule sentence, the trees paragraph, the general penalty sentence;
   - snow: the sentence after the 17-10 quote, the 17-10/17-12 penalty sentence, the general penalty sentence;
   - heat and vacant property: the general penalty sentence.
4. **Still owed from round 2** (I read each and it holds):
   - junk vehicles: 14-49.2(C)(6) to (9) in the RV paragraph, the 20-12(6) and 20-12(5) sentences, the 14-5/14-8 penalty sentence, the title;
   - pets: the 10-5 sentence;
   - ADU: the penalty caveat.

The nine rows' notes changes are notes only.

## Apply script
`/tmp/claude-1000/s/073765674145/scratchpad/tr5/tools/apply-trinidad-r3.py`

```
python3 -I /tmp/claude-1000/s/073765674145/scratchpad/tr5/tools/apply-trinidad-r3.py --dry-run
python3 -I /tmp/claude-1000/s/073765674145/scratchpad/tr5/tools/apply-trinidad-r3.py
```

- **What it does:**
  - 21 field edits in 10 rows, found by id: bodyText and notes only.
    - The nine closable rows' notes get the currency sentence restated (9 edits).
    - Property maintenance gets the bodyText cite and a round 3 notes sentence (2).
    - The wildland row gets 8 bodyText edits (W1 to W7; W5 is two edits) and 2 notes edits.
  - It appends a round 3 note to one citation line (the 8-1/8-13 line).
  - It never touches status or last_checked, and refuses if they or any other field would change.
- **Byte-exact:** clauses LF, citations CRLF. Every edited record is first checked to re-serialize to its own bytes, and records are split and rejoined with a round-trip check.
- **It refuses** (writing nothing):
  - an old text not found exactly once in its field;
  - a missing or duplicate row id;
  - a changed citation field count;
  - an unrecognized argument (`--root REPO` is accepted for testing).
- **Tested on a scratch copy** of the live files (with places, topics and subjects, and `check-local.py` beside them):
  - `check-local: OK` before and after;
  - the dry run left the copy byte-identical;
  - the real run changed only the 12 intended fields (917 rows before and after) and one citation line, and kept the citations file's CRLF count;
  - a second run refuses;
  - my quote check on the result found all 75 quoted passages.
- The scratch copy was then deleted; `tools/` is kept.
