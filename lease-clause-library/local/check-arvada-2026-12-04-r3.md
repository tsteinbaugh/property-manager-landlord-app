# Independent check, round 3 (SOP rule 80, the last): 23 Arvada rows, 2026-12-04

Checker: a fresh agent that drafted none of the rows and ran neither round 1 nor round 2. Read only: no CSV edits, nothing fetched. Sources, all from disk:
- Arvada City Code, Municode publication PDF (Supp. No. 67, through Ord. No. 4932), `~/local-corpus-build/CO/arvada/code-2026-12-03/`: the joined column copy `derived/columns-joined.txt`, printed section by section through a scratch section printer limited to pages 250 and up (`python3 -I`). Read whole for this round: 1-5 (via the rows' shared paragraph and r2's read); 14-7, 14-126; 18-463, 18-468, 18-471, 18-472, 18-486, 18-487, 18-39; 38-31 to 38-34 (noise article, general provisions), 38-61, 38-62 (opening), 38-91, 38-124, 38-125, 38-192 to 38-195, 38-307; 3-1-5-3.U; 54 chapter structure (art. IV, divisions 1 and 2); 62-1-104, 62-1.3-501; 90-5, 90-35, 90-36; 94-11 to 94-15, 94-31 to 94-38; 98-93; 102-39, 102-40. LDC 10-1-2-1, 10-1-2-2 (opening).
- 2026 C.R.S. (`~/local-corpus-build/CO/_state/statutes/`): 18-18-406(3)(a), (b); 25-1.5-106(8.5)(a.5); 25-14-204(1)(p), (ff), 25-14-207(2)(a); 29-35-402(13) to (24), 29-35-403(1) to (4).
- Rounds 1 and 2 (`check-arvada-2026-12-04-r1.md`, `-r2.md`); the decision log's "Arvada: whole-code check", "Arvada: rows drafted", "Arvada: round 1", "Arvada: round 2", the Englewood rounds and "Pattern check pending: trash service and the lease"; the parent rows in `lease-clauses.csv` (all 20 exist; topic keys match); the 91 Arvada citation rows.
- An automated pass of every double-quoted passage (8 characters or more) in the 23 bodies against the Arvada joined and reading-order copies, the C.R.S. files and the IPMC copy: all match except the three the drafter flagged as crossing a page header (18-471's 302.3.3.1, 90-32, 38-282(a)), each confirmed in the column text (302.3.3.1 read in place above), and the pet row's known quote-pairing false hit.

**Result: 1 serious and 3 minor findings in 4 rows (5 text replacements in rows, 1 citation row added); 19 rows OK (`edu-short-term-rental-arvada`, `edu-lodging-tax-arvada`, `edu-property-maintenance-code-arvada`, `edu-indoor-heat-arvada`, `edu-lead-service-lines-arvada`, `edu-home-marijuana-grow-arvada`, `edu-accessory-dwelling-arvada`, `edu-fireworks-social-host-arvada`, `edu-sidewalk-snow-arvada`, `edu-trash-removal-arvada`, `edu-weeds-arvada`, `edu-vehicles-parking-arvada`, `edu-private-property-towing-arvada`, `edu-solid-fuel-high-pollution-days-arvada`, `edu-fire-alarms-apartments-arvada`, `edu-smoking-public-places-arvada`, `edu-boarding-rooming-house-arvada`, `edu-business-license-arvada`, `edu-contractor-license-arvada`).**

- **Round 2's fixes** (11 replacements in 6 rows, 2 citation notes, 3 citation rows) are all in place as written, and each matches its section:
  - Vehicles: the general-penalty paragraph is limited to the IPMC rules (18-463 reads "punishable by a fine, or imprisonment, or both"); 54-170 to 54-177 are division 2 of art. IV ("Other local parking regulations"), so 62-1-104(b)(2.5)'s civil classing (division 1 only) doesn't reach them and 54-177's fine-only noncriminal traffic offense stands; LDC 10-1-2-1.C (each day after notice) and 10-1-2-3 (180 days) match. The LDC enforcement citation row is present.
  - Water and sewer: the 102-76 sentence and its citation note match; 102-40(a), (b)(1), (2), (4), (8) match the body.
  - Contractor licensing: the doubt is limited to 18-71(a)(2); the state electrical and plumbing paragraph and its citation row are present (rounds 1-2 read 12-115-116 and 12-155-118).
  - Fire alarms: the ch. 62 sentence and citation row are present.
  - Pet limits: 14-93(a), (c) in the text match. The row's notes still list only 14-93(b) as read whole (finding 3).
  - Lodging tax: 98-281(a), (b) in the text and the citation note.
- **Quotes** match everywhere (above).
- **No title names the jurisdiction.** No title or bodyText has research or team notes, process words, rule numbers or row ids (machine search plus reading).
- **No row says local law overrides state law.** The ADU row says the state law controls where it applies (29-35-403(2)(a), (b), (c), (4) and 402(18), (21) reread: the body's description is right, including the owner-residence showing at application, not for a unit built with a new main home). The smoking row keeps the state ban on smoking in "Restrooms, lobbies, hallways, and other common areas in public and private buildings, condominiums, and other multiple-unit residential facilities" and entryways (25-14-204(1)(p), (ff)), and 207(2)(a)'s "less stringent" bar. The marijuana row keeps the state 12-plant limit (18-18-406(3)(a)(II)(A)); the 24-plant exception's three conditions in 25-1.5-106(8.5)(a.5)(I) are summarized by the registry and the no-limit condition only, but the cautious 12 doesn't depend on (C). The trash and water rows carry the pattern-fix wording.
- **Penalties** matched to each chapter's own section again: 1-5; 3-1-5-3.U.1, U.3 (read: "fine or imprisonment" within 1-5, the counterpart in ch. 62 or elsewhere, $2,000 and $500/$1,000/$2,000 minimums); 14-7(a); 18-39(b); 18-463; 38-125; 38-285; 38-307(h); 42-41; 53-73; 54-161 and 62-1-104(b)(2.5) (division 1); 54-177 (division 2); 62-13-136(e); 62-18-406(g); 62-1.3-501(a) (municipal infraction "Not more than a $100.00 fine"); 90-5; 94-38; 98-93(d); 102-409, 102-410; LDC 10-1-2-3. One mismatch: the noise rules carry their own fine-only penalty, 38-33 (finding 1).
- **City rules against the state rule on the same subject:** snow (no state rule; 94-12 to 94-15 match the body, including service by posting or personal delivery and mail to the owner of record only if those fail, once a calendar year, 30 days, lien, county treasurer with ten percent); weeds (31-15-401(1)(d), matching); nuisance and trash (31-15-401(1)(c), for the courts); ADU, smoking, marijuana (above); woodburning (25-7-106.3(2), 407(8), (9), for the courts); contractor licensing (state licensing for rentals stated); fireworks (state petty offense below the city minimum, for the courts). None leaves a city rule standing where the state forbids the conduct.
- **Notes:** every row still ends "independent check pending (at most 3 rounds)", the standing line (as round 2 said). Two notes are stale (finding 3).

## FINDINGS

### edu-nuisance-arvada: SERIOUS (the penalty paragraph puts the noise rules under the jail-capable general penalty; 38-33 makes a noise violation fine only)

Source, A.C.C. 38-33 (art. II, noise control, division 1): "Whenever in any section of this chapter, or rule or regulation promulgated hereunder, the doing of any act is required, prohibited, or declared to be unlawful and no definite fine or penalty is provided for a violation thereof, any person, firm, or corporation who shall be convicted of a violation of any such section shall, for each offense, be punished by a fine not to exceed the limits established in section 1-5." 38-61 ("It shall be unlawful for any person to make, continue, or cause to be made or continued any excessive or unusually loud noise, or to create a noise disturbance") and 38-91 (Table I, residential 55 day, 50 night) carry no penalty of their own; the noise article has no other penalty section.

Source, A.C.C. 38-125: "Creating, maintaining, or allowing a nuisance in violation of this article or in violation of chapter 3 of the I.P.M.C. shall, for each offense, be punished by a fine, or imprisonment, or both". That covers the nuisance article (38-121 to 38-125), not the noise article.

The row's single penalty paragraph opens "A violation is punished under the general penalty: ... up to 364 days in jail, or both", tied to 38-125, after a bullet on the noise limits. A landlord reads the noise rules as carrying jail. Under 38-33 they are fine only, which 62-1-104(b)(1)(iii) would class as a municipal infraction capped at $100 ("Notwithstanding any other provision of this Code"); that fit is for the courts, as the row already says for other fine-only offenses. Rounds 1 and 2 rated the same error serious (sidewalk repair, vehicles). A loud noise that is also a common-law nuisance (38-122) could still be charged under 38-125, so the fix speaks of "the noise rules themselves". Graffiti is already stated as civil only (38-195(d)).

Replace:
> Penalties. A violation is punished under the general penalty:
with:
> Penalties. A nuisance violation is punished under the general penalty:

Replace:
> fine of up to $100 (sections 62-1-104(b)(1), 62-1.3-501(a)).
with:
> fine of up to $100 (sections 62-1-104(b)(1), 62-1.3-501(a)). A violation of the noise rules themselves is instead punishable by a fine only, within the general penalty's limit, with no jail term (section 38-33); whether the city's $100 cap for fine-only offenses applies to it is for the courts.

Replace:
> (4) no chronic nuisance or crime-free ordinance exists (findings).
with:
> (4) no chronic nuisance or crime-free ordinance exists (findings). Round 3: the noise rules (38-61, 38-91) have no penalty of their own; 38-33 ('this chapter', no definite penalty) makes them fine only within 1-5, against 62-1-104(b)(1)(iii)'s $100 municipal infraction cap: for the courts; the general penalty paragraph limited to nuisances (38-125); a noise that is also a common-law nuisance (38-122) left under 38-125.

In `citations-local-CO.csv`, add:
> edu-nuisance-arvada,LANDLORD_EDUCATION,0803455,Arvada City Code § 38-33 (noise control penalties),READ,NEEDS_REVIEW,,2026-12-04,,"Read whole 2026-12-04 (round 3). A section of the chapter that requires or prohibits an act with no definite penalty: fine not to exceed the limits of 1-5, for each offense (no imprisonment); applies to 38-61 and 38-91."

### edu-sidewalk-repair-arvada: MINOR (the city's financial help is for sidewalk work only, not curbs and gutters)

Source, A.C.C. 94-35(a): "The city may provide financial assistance to offset the costs a property owner may incur related to reconstruction or replacement of a sidewalk. Only properties containing single family homes will be eligible for financial assistance." (b): residential owners "seeking reconstruction or repair of a sidewalk on their property", with criteria including "(3) The sidewalk in question is within the city's right-of-way or access thereto has been previously granted to the city by an easement".

"Financial help with the repairs" follows a sentence about curbs, gutters and sidewalks, so it reads as covering all three.

Replace:
> The city's financial help with the repairs is only for owners of single-family homes, based on income (section 94-35).
with:
> The city's financial help is only for sidewalk work, on single-family home properties, based on the owner's household income (section 94-35).

### edu-pet-limits-arvada: MINOR (notes stale: 14-93(a), (c) are now in the text but the notes list only 14-93(b) as read)

Replace:
> 14-42, 14-92, 14-93(b), 14-126 whole;
with:
> 14-42, 14-92, 14-93 ((a) to (c), round 2), 14-126 whole;

### edu-water-sewer-owner-liable-arvada: MINOR (notes stale: round 2's 102-76 correction is in the citation note but not the row's notes)

Replace:
> 90-35(a) imposes the fee on residents, and the owner's liability for it through 90-35(b) is not stated.
with:
> 90-35(a) imposes the fee on residents, and the owner's liability for it through 90-35(b) is not stated. Round 2: 102-76 says the city isn't liable for damage to private piping (not that the user answers for leak damage), and service line costs that are the user's or owner's are recovered under 102-41; text corrected.

## Spot-check: five high-stakes rules

1. **Short-term rental permit and minimum fines:** LDC 3-1-5-3.G (permit plus business license), H.1 (natural person, 20 percent interest), R.2-R.3 (renting or receiving payment for an unpermitted STR), U.3 ($2,000 minimum; $500/$1,000/$2,000), with 11-3-3-1's "less than 30 consecutive calendar days".
2. **Water and sewer charges the owner's, perpetual lien:** A.C.C. 102-40(a), (b)(1) (14 calendar days' notice to the owner) and 102-41 (perpetual lien, foreclosure).
3. **Tenant home grow needs the owner's written consent:** A.C.C. 53-62(c)(7), with C.R.S. 18-18-406(3)(a)(II)(A) (no more than 12 plants on residential property, nor knowingly allowing more).
4. **ADU owner occupancy against state law:** LDC 5-1-5-2.K, L against C.R.S. 29-35-403(2)(b) (no owner-occupancy requirement on or after June 30, 2025, in a subject jurisdiction, 402(21)(a)).
5. **Fireworks social host strict liability and minimum fines:** A.C.C. 62-13-136(b) (owner and lessee as social hosts), (c)(2) (strict liability), (d) (multifamily common areas), (e) ($500 and $1,000 minimums).
