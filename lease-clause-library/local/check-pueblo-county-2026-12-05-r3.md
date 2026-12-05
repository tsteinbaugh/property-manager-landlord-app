# Independent check, round 3 (SOP rule 80, the last): 9 Pueblo County rows, 2026-12-05

Checker: a fresh agent that drafted none of the rows and did neither round 1 nor round 2. Read only: nothing fetched, no git, no CSV edits. Every row read whole, as new.

Sources, all from disk:
- Pueblo County capture (`~/local-corpus-build/CO/pueblo-county/chrome-2026-12-05/`): README.txt; the chapter pages text, read whole for 15.07, 15.09 (15.09.010-.170, with 15.09.140(a)-(aa)), 15.01.090-.160, 1.08.010's table, 8.12 (with 8.12.070(B)'s table cells), 8.20 and 6.04.010-.120. The UDC text (`udc.txt`): 17.01.050, 17.02.020(a), 17.02.060(a) (the residential districts are RR, SR1, SR2, LR, HR), Table 17.02.1, 17.03.020(a)(8), 17.03.030(c)(2), (3), 17.03.040(a)-(f), (h)(3), (k), (m), (o), (p), 17.03.050(a), (c), 17.04.020(d) with Table 17.04.2, 17.04.020(h) with Table 17.04.8, 17.11.010-.030, and the 17.12.030 definitions the rows use (Commercial Vehicle; Dwelling, Accessory, Caretaker's Accessory, Farmstead Accessory, Single-Family; Family; Group Home, FHAA, Large and Small; Household Living; Junked Vehicle; Kennel; Lodger; Manufactured Home; Mobile Home; Owner; Pet; Primitive Camping; Recreational Vehicle and RV as Temporary Housing; Short-Term Rental; Single-Room Occupancy; Stored Vehicle). Table 17.03.1 checked against the PDF with `pdftotext -layout -f N -l N` on pp. 84, 87, 93, 94, 95: every cell the rows state matches (SRO HR/MN/MC/PP; Single-Family and FHAA Small A1-MC and PP; FHAA Large HR/MN/MC/PP; Manufactured Home A1-MC and PP; Campground/RV Park S in A1, A2; ADU A1-HR; Caretaker's S in CC/LI/HI/PP; Farmstead A1, A2; STR A1-MC; Vehicle Storage A1-HR; RV as Temporary Housing T in A1-HR).
- 2026 C.R.S. (`~/local-corpus-build/CO/_state/statutes/`), read whole: 29-35-402(9), (21), 29-35-403; 29-20-111; 30-28-209 (and 30-28-210 shown repealed); 30-28-124(1)-(3); 30-15-102; 30-15-401(2)(a), (2)(d) with its source note (L. 2026, HB 26-1239: (2)(d) added, effective August 12); 30-15-402; 35-5.5-104, 35-5.5-118, 35-5.5-118.5; 18-1.3-501(1)(a.5); 38-12-503(1)-(4)(b).
- Parent clause text in `lease-clause-library/lease-clauses.csv`: `no-sublet-assign`, `parking-vehicle-rules`, `landscaping-irrigation`; each row's description matches.
- **Quote check:** my own script (`python3 -I`, scratchpad, CSV and sources as arguments; curly quotes, case and whitespace normalized) pulled all 17 double-quoted passages from the nine titles and bodies and found 17 of 17 in the county chapters, `udc.txt` or C.R.S. titles 29, 30, 35, 38. Four planted negatives ("covered by a tightly fitted cover", "dangerous building do not enter", "operated by the same persons who own or inhabit the principal use or structure", "may not be used for short-term rentals") were all reported missing. Each old text below occurs once in its field; no replacement adds a double-quoted passage.
- **Form scan:** a script scan of titles and bodies for research or process words, row ids, rule numbers and office referrals found none.

**Result: 1 serious (short-term rentals, with a matching edit to the accessory dwelling row), 0 minor, 7 rows OK as drafted; no citation change. Counts by row: SERIOUS 1 (edu-short-term-rental-pueblo-county) / edit tied to it 1 (edu-accessory-dwelling-pueblo-county) / OK 7.**

- **Round 2's edits, re-read:**
  - *ADU, 17.03.040(a)(3):* the new course is safe under both readings round 2 named. Under the landlord-operates reading, either arrangement works; under the household-living-in-it reading, the landlord living in the main home operates and inhabits the principal use and operates the ADU rental, and one household leasing both operates both. I also weighed a third reading (the ADU's own use is "operated" by the household living in it, so it must be the main home's household): that would bar renting any ordinary ADU to a separate household, which the code's structure contradicts (17.03.040(d)(1)(ii) and (f)(5) bar rentals only for caretaker's and farmstead units; the Short-Term Rental definition covers "a principal or accessory dwelling" rented to guests), so it isn't a reading the course must answer. The course is offered as safe, not as required, and "The code doesn't require you to live on the lot" stays true (one household leasing both satisfies every reading). Within 29-35-403: the row states 403(2)(b) and its two exceptions, (3)(g), (4) and 402(9), (21)(b) correctly, says the state law likely doesn't reach the county, and its course is the landlord's own choice, not a county owner-occupancy rule, so nothing in it conflicts with 403 where 403 applies. But round 2 didn't carry the fix to the short-term rental sentence in the same bullet or to the short-term rental row (finding 1).
  - *Housing:* 15.09.140(m)'s two bans now separate; the 15.01.140(b) stay condition matches ("performance of the work in violation or contrary to the order or decision would not increase the hazard to the health or safety of persons or property"); "also" matches 30-28-209(4) ("None of these remedies are intended to be mutually exclusive").
  - *Litter:* 8.12.040(B)(2)'s business-invitee exception is now stated as written.
  - *RVs:* the Mobile Home gloss matches 17.12.030 (portable, "no foundation other than wheels, jacks, or skirtings", including a pre-HUD Code structure); 17.03.050(c)(5)'s "Exemptions may apply" kept as may. The new-or-replacement rule is 17.03.030(c)(2)(i)'s, under the Manufactured Homes use, and the row states it that way.
  - *17.01.050 citations:* each of the five UDC rows' citation lines now names 17.01.050, whose (a)(1) and (b) say what the rows' first sentences say (unincorporated areas; not within the City of Pueblo or the incorporated towns). The animal row cites UDC sections but not 17.01.050 in its body, so its line needs none.
- **Penalties, fees and liens, each against its own section:** 15.09.120(b)-(d) (20 and 60 days; service complete ten days after posting and mailing; cost plus the greater of 25 percent or $100, 10 percent interest, perpetual lien ahead of all but general taxes; civil infraction, each day separate); 905.1 and 911 as amended (15.09.140(w), (z)); 15.09.170(g) (money judgment; entity members, officers or directors with the two affirmative defenses); 30-28-209(1)(a), (1)(b)(II), (1)(d), (1)(f), (2)(c), (3)(a), (4); 8.12.050(C)-(F) and 8.12.070(A), (B) (Class B $250/$500/$750, A $500/$750/$1,000, C $100/$250/$500; five-year windows); 30-15-402(1), (2)(a); 30-15-401(2)(d)(I), (II); 8.20.080(A)-(C), 8.20.090(A), 8.20.110(C); 35-5.5-118(1)(a); 35-5.5-118.5(2)-(4); 6.04.080(A)-(C), 6.04.110(B), (C), (G), (H); 30-15-102(2) and 18-1.3-501(1)(a.5) (class 2: 120 days, $750); 30-28-124(1)(a), (1)(b)(II), (1)(d), (1)(f), (2)(c), (3)(a) ($3,000 civil infraction). All correct.
- **Housing, as asked:** posted notice (two bans, (m); the "DANGEROUS BUILDING DO NOT OCCUPY" placard where work isn't begun, (r)); pausing an order on appeal (15.01.140(b)); 30-28-209(4) (remedies combinable); the existing-building sentence ties to (1)(a) and (3)(a), the only subsections with it, and its for-the-courts course (meet the housing code) is safe under either reading. The ten-day appeal course is safe against 402's thirty days. OK.
- **Litter, as asked:** the invitee exception is right; the hauling, accumulation, 20-day order, service and cleanup sentences match 8.12.030(A), 8.12.040(B), 8.12.050(A), (C)-(F). OK.
- **RVs, as asked:** 17.03.050(c)(1)-(7) all present (one RV, licensed and roadworthy, private property, no short-term rental, outdoor storage with "may" exemptions, TUP with building permit and sewer/water or dump-station plan, six months with extension). Camping 17.03.040(k)(1)(i), (iii), (iv), (2)(i). Park lots "have their own rules". OK.
- **Definitions on both sides:** STR definition (two per bedroom) against 17.03.040(m)(1)(ii) (plus two): cautious course stated. Household Living ("not ... less than 28 continuous days") against STR ("28 days or less"): "longer than 28 days" clears the overlap. Owner (17.12.030) against 17.11.010's "owner, lessee, occupant, or otherwise". Animal "Owner" (6.04.010, three-day clause) against a landlord: for the courts, with a lease course safe either way. Junked Vehicle against the undefined "inoperable": cautious course. Family against 29-20-111(3): the state rule limits the local definition, stated as such.
- **Occupancy against 29-20-111(3):** the rooms row states (3)(a), (b) and draws the right line; the STR occupancy cap rests on the STR standards, not a household limit. OK.
- **Local only adds:** no row says a state row is untrue; 31-15-402 is described as written for cities, as it is ("municipal"). The ADU row's state-law paragraph adds a hedge with a course safe either way.
- **Form:** no research or process words, rule numbers or row ids in titles or bodies; no title names the place; no row sends the landlord to an office with questions.

## SERIOUS

### 1. edu-short-term-rental-pueblo-county (with edu-accessory-dwelling-pueblo-county): the short-term rental course rests on one reading of 17.03.040(a)(3)

Round 2 found that 17.03.040(a)(3) ("In Residential Zone Districts, the use is operated by the same persons who operate or inhabit the principal use or structure") has a second plausible reading under which the principal use (household living) is operated by the household living in it, and rewrote the ADU row's long-term course to be safe under both. Two sentences that rest on the same subsection weren't carried along:

- The STR row cites (a)(3) next to the owner and lessee sentence, as if it kept short-term renting in the landlord's hands, then tells the landlord to "host stays of 28 days or less only yourself". Under the second reading, the arrangement (a)(3) puts at risk is the landlord short-term renting an accessory dwelling while the main home is leased to another household; a tenant inhabiting the main home is the one person (a)(3) clearly allows (the subletting clause, not (a)(3), is what keeps the tenant out). So the cited support points the wrong way, and the course isn't safe under every reading in the residential districts.
- The ADU row's next sentence ("Short-term rental of an accessory dwelling is allowed under the county's short-term rental standards") follows the safe course directly, so it reads as a lawful option whatever the main home's use, which is the same risky case.

Under both readings, short-term renting an accessory dwelling while the landlord lives in the main home is safe (the landlord operates and inhabits the principal use and operates the accessory use). A whole home rented short-term is a principal use, which (a)(3) doesn't reach. The agricultural districts aren't residential zone districts (17.02.020(a), 17.02.060(a)), so (a)(3) doesn't apply there. Sources: UDC 17.03.040(a)(3), (m); 17.12.030 Short-Term Rental, Household Living; 17.02.060(a).

Replace (edu-short-term-rental-pueblo-county, bodyText):
> (sections 17.11.010, 17.12.030, Owner); in the residential districts, an accessory use must also be operated by the same persons who operate or inhabit the principal use or structure (section 17.03.040(a)(3)). The library's subletting clause bars the tenant from short-term rental; keep it, and host stays of 28 days or less only yourself, meeting the standards above.

with:
> (sections 17.11.010, 17.12.030, Owner). The library's subletting clause bars the tenant from short-term rental; keep it, and host stays of 28 days or less only yourself, meeting the standards above. In the residential districts (RR, SR1, SR2, LR and HR), an accessory use must be operated by the same persons who operate or inhabit the principal use or structure (section 17.03.040(a)(3)); whether you may short-term rent an accessory dwelling while the main home is leased to another household is for the courts, so the course that is safe under every reading is to short-term rent an accessory dwelling there only while you live in the main home yourself.

Replace (edu-accessory-dwelling-pueblo-county, bodyText):
> Short-term rental of an accessory dwelling is allowed under the county's short-term rental standards (see the county's entry on short-term rentals).

with:
> Short-term rental of an accessory dwelling is allowed under the county's short-term rental standards; in those residential districts, the course that is safe under every reading is to do it only while you live in the main home yourself (see the county's entry on short-term rentals).

Replace (edu-short-term-rental-pueblo-county, notes):
> A third round (the last) pending, then rule 80 reads and the place spot-check.

with:
> round 3 (checker, 2026-12-05): the 17.03.040(a)(3) sentence was cited beside the owner and lessee sentence as if it kept short-term renting in the landlord's hands; under the second reading round 2 recognized for the ADU row (the principal use is operated by the household living in it), the landlord short-term renting an accessory dwelling while the main home is leased to another household is the risky case, and a tenant in the main home is the one person (a)(3) clearly allows. The sentence is moved after the course and states the question for the courts, with the course safe under both readings (short-term rent an accessory dwelling in the residential districts only while living in the main home); a whole home rented short-term is a principal use, outside (a)(3); the agricultural districts aren't residential zone districts (17.02.060(a)). Rule 80 reads and the place spot-check pending.

Replace (edu-accessory-dwelling-pueblo-county, notes):
> A third round (the last) pending, then rule 80 reads and the place spot-check.

with:
> round 3 (checker, 2026-12-05): round 2's course confirmed safe under both readings and within 29-35-403 (a course the landlord chooses, not a county owner-occupancy rule); a third reading (the ADU's own use operated by its occupants, so only the main home's household) rejected because the code bars rentals only for caretaker's and farmstead units and the Short-Term Rental definition covers accessory dwellings; the short-term rental sentence now carries the same safe course (only while living in the main home, in the residential districts), matching the STR row's round 3 edit. Rule 80 reads and the place spot-check pending.

## OK as drafted (notes only)

- **edu-housing-dangerous-buildings-pueblo-county:** round 2's three edits confirmed; every figure, notice rule and appeal rule matches 15.07, 15.09, 15.01.140, 30-28-209 and 38-12-503(2)(b), (3)(e)(I), (4)(a)(II).
- **edu-litter-trash-pueblo-county:** round 2's invitee exception confirmed; 8.12 and 30-15-401(2)(d), 30-15-402 check; the petty offense label sentence and the (2)(d) for-the-courts course are right.
- **edu-noxious-weeds-pueblo-county:** 8.20.040-.110, .140 and 35-5.5-104, 118(1)(a), 118.5(2)-(4) check; ten days from mailing is the safe course.
- **edu-animal-control-pueblo-county:** 6.04.010-.120 and UDC Pet, Kennel, 17.03.040(h)(3)(ii), (o)(1), (2) check; state maximums for the class 2 misdemeanor right.
- **edu-rooms-household-pueblo-county:** definitions, districts (PDF p. 84), 17.03.020(a)(8), FHAA group home sizes and 29-20-111(3) check.
- **edu-rvs-camping-mobile-homes-pueblo-county:** round 2's two edits confirmed; 17.03.050(c), 17.03.040(k), 17.03.030(c)(2), (d)(2) and the definitions check.
- **edu-vehicle-storage-pueblo-county:** 17.03.040(p), 17.04.020(d), (h), Tables 17.04.2 and 17.04.8 and the definitions check.

Replace (edu-housing-dangerous-buildings-pueblo-county, notes):
> A third round (the last) pending, then rule 80 reads and the place spot-check.

with:
> round 3 (checker, 2026-12-05): OK as drafted (round 2's edits confirmed: 404.2's two bans, the 15.01.140(b) stay condition, 'also' under 209(4)). Rule 80 reads and the place spot-check pending.

Replace (edu-litter-trash-pueblo-county, notes):
> A third round (the last) pending, then rule 80 reads and the place spot-check.

with:
> round 3 (checker, 2026-12-05): OK as drafted (the invitee exception confirmed against 8.12.040(B)(2)). Rule 80 reads and the place spot-check pending.

Replace (edu-noxious-weeds-pueblo-county, notes):
> A third round (the last) pending, then rule 80 reads and the place spot-check.

with:
> round 3 (checker, 2026-12-05): OK as drafted. Rule 80 reads and the place spot-check pending.

Replace (edu-animal-control-pueblo-county, notes):
> A third round (the last) pending, then rule 80 reads and the place spot-check.

with:
> round 3 (checker, 2026-12-05): OK as drafted. Rule 80 reads and the place spot-check pending.

Replace (edu-rooms-household-pueblo-county, notes):
> A third round (the last) pending, then rule 80 reads and the place spot-check.

with:
> round 3 (checker, 2026-12-05): OK as drafted. Rule 80 reads and the place spot-check pending.

Replace (edu-rvs-camping-mobile-homes-pueblo-county, notes):
> A third round (the last) pending, then rule 80 reads and the place spot-check.

with:
> round 3 (checker, 2026-12-05): OK as drafted (round 2's Mobile Home gloss and 'may apply' confirmed). Rule 80 reads and the place spot-check pending.

Replace (edu-vehicle-storage-pueblo-county, notes):
> A third round (the last) pending, then rule 80 reads and the place spot-check.

with:
> round 3 (checker, 2026-12-05): OK as drafted. Rule 80 reads and the place spot-check pending.

## Citations

32 lines read; each names sections its row relies on, and the section numbers match the bodies (the five UDC rows' lines now include 17.01.050; the STR row's third line already names 17.03.040(a)(3), which the edit above still cites). No citation edits; no new citation lines.

Rows edited after this round (for the rule 80 reads at sync): edu-short-term-rental-pueblo-county and edu-accessory-dwelling-pueblo-county (bodies, above).

Leads (no fix): as before (Title 5 and any lodging tax or STR license; the UHC and UDBC base texts, including the UHC's occupancy standards; the Weed Management Plan; later resolutions, including fee changes under 6.04.110(H) and any civil infraction fine schedule; Pueblo West's 2020 decennial count and PACOG's MPO status).
