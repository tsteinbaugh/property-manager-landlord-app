# Independent check, round 3 (SOP rule 80, last round): 16 Grand Junction rows, 2026-12-05

Checker: a fresh agent. I drafted none of the rows and checked neither earlier round. I worked read-only: nothing fetched, no git, no backend tests, no CSV edits. I read each row whole and checked it against its sections before opening the round 1 and round 2 reports. Then I re-read round 2's changes against the sources.

Sources, all from disk:
- `~/local-corpus-build/CO/grand-junction/chrome-2026-12-05/grand-junction-code-2026-12-05.txt`, `README.txt` (eCode360, current to 2026-09-02) and `grand-junction-section-key-2026-12-05.txt`. Sections read whole: 1.04 (1.04.020 "Charter", 1.04.090); 1.12.010 to 1.12.140; Title 6, 6.04.010 to 6.04.350 (definitions included); 8.04.010 to 8.04.100; ch. 8.08; ch. 8.10; 8.12; 8.16.010; Title 9, 9.04.010 to 9.04.120; 8.28.010 to 8.28.170; 10.12.010; 12.16 (contents and 12.16.090); 13.04.260, 13.04.270, 13.04.310, 13.04.320; 13.08.070 to 13.08.220, 13.08.320 to 13.08.380, 13.08.430; 15.08.020, 15.08.050; 15.12.020(b), (h), (m) (105.1, 116.1, 3010 to 3013); 15.30.020(c), (d); 15.36.020(d), (j), (k), (q), (r); 15.44.020; 21.04.030(a), (b)(1)(ii)(D), (b)(2)(ii)(A), (b)(3) to (5), (d)(5); 21.04.040(e)(1)(i), (iii), (iv), (e)(3)(ii), (iii); 21.13.010 to 21.13.090; 21.14.010(e); and the 21.14.020 definitions the rows cite.
- 2026 C.R.S. (`~/local-corpus-build/CO/_state/statutes/`): 13-10-113(1)(a); 18-13-107.3(1), 18-13-107.7(1); 29-20-111(3); 29-35-403 whole; 31-15-401(1)(c), (d); 31-35-402(1)(f); 31-35-614 and 31-35-617 whole; 38-12-402(1); 38-12-503(10); 38-12-505(1)(b)(IX); 38-12-506 whole.
- VERIFIED rows compared: `edu-utility-landlord-account-co`, `edu-utility-shutoff-statute-co`, `edu-municipal-utility-lien-co`, `edu-nuisance-co`, `edu-criminal-activity-co`, `edu-accessory-dwelling-unit-co`, `edu-no-service-animal-misrepresentation-co`, `edu-no-recycling-notice-rule-co` in `lease-clauses.csv`.

**Quote check.** My own script (`python3 -I`, scratchpad, CSV and capture as arguments; whitespace and curly quotes normalized) pulled all 29 double-quoted passages from the 16 titles and bodies. All 29 were found in the capture. Three planted negatives ("more than four dogs", "never exceeds 55 decibels", "Containers shall be kept on the tenant's premises and off the City right-of-way at all times") were reported missing. I applied every replacement below to a scratch copy: each old text occurs exactly once in its row, in the named field and in no other field; each new text then occurs once; every quote still matches. No replacement adds or changes a quoted passage.

**Section numbers against the key.** Every number cited for ch. 1.04, 8.08, 8.10, Title 9 and Title 6 matches the key. Title 6 has 38 "(Ord. 5336, 8/5/2026)" section endings, matching the key's .010 to .380; Title 9's twelfth section is the disorderly house section, so 9.04.120 is right. The 15.12.020 letters (b) 105.1, (h) 116.1, (m) 3010 and the 15.36.020 letters (d), (k), (q), (r) match the capture's own subsection labels.

**Citation check.** A script parsed every line of `citations-local-CO.csv` (CRLF, 1,756 lines): all are valid 10-column CSV lines. The 69 Grand Junction lines cover all 16 clause ids and every city section and C.R.S. cite in the bodies (by a line or a range). Round 2's 9.04.120 line is right. The pets fix below adds a 6.04.040 cite, which the Title 6 line (6.04.040 to 6.04.350) already covers. No citation edits.

**Across the rows.** The general penalty is stated as 1.04.090(b) prints it for adults (up to $1,000, up to one year, or both, each day a separate offense), with 13-10-113(1)(a)'s 364 days. The administrative citation paragraph matches 1.12.020 ("Responsible party"), 1.12.040 (three service methods, 10 days), 1.12.070 (five calendar days, Municipal Court), 1.12.130(a) (graduated, no single fine over $1,000) and 1.12.140 ($50, 20 percent, 8 percent, certification to the Mesa County Treasurer). Who bears each duty is carried right: owner and lessee (8.04), owner/agent or occupant as author (8.08.040), owner of record (8.10), owner and occupant (21.04.030(a)(2), 12.16.090, 8.28.170), the owner on the water account (13.08.080), the owner for service pipes (13.08.320), the property owner for the STR permit. No row says a state row is untrue; the water and sewer row's 31-35-617 sentence leaves both VERIFIED utility rows standing. Each "for the courts" has a safe course: home rule and 31-15-401(1)(c) (nuisances, noise), "when it is in his power to prevent" (noise), the Animal Code "owner", 617 and home rule (water and sewer), aiding and abetting RV living. A scan of titles and bodies found no process or research words and no line sending the landlord to the city with questions; the STR row's duty to update the city on the local contact is 21.04.030(d)(5)(vi)(F)'s own requirement. Nothing goes beyond the saved text; Ord. 5349 stays a lead in the notes only.

**Result: 0 serious, 4 minor (5 body fixes in 4 rows), 12 OK. No citation edits.**

## Round 2's changes, re-read

All hold.
- **Junk, 8.04.050(a):** the notice requires compliance, an acceptable plan and schedule, or a hearing request received "on or before the close of business of seven calendar days from the date of the notice"; "If such election is not made within seven calendar days ... the City may then proceed to enforce a management plan". The row now says the city may go ahead after the seven days, and keeps (c)'s 30 days for an order after a hearing. Right.
- **Nuisances, 8.08.010:** "In all cases where no provision is made defining what are nuisances" and "within the City limits or within a mile thereof" are both kept. Right.
- **Crime nuisance, 8.10.020:** "except for possession of less than 16 ounces of marijuana" closes the controlled substance item only, and the row now attaches it there. Right.
- **Noise, 9.04.120:** "knowingly, intentionally, or recklessly keep any disorderly house", a structure "used, owned, kept or controlled by such person", with drinking under 21, quarrelling, fighting or riotous or disorderly conduct "permitted, allowed, occasioned, encouraged or suffered". The row keeps the mental states and every listed act. Right.
- **Pets:** 6.04.070 is now stated as a prosecution rule ("For the purpose of prosecuting any violation of this Title, it shall not be necessary ... to prove knowledge or notice on the part of the owner"); "keep" matches the definition ("allow an animal to remain about any premises within the City"); 6.04.170's "knowingly permit, encourage or unreasonably fail to prevent" is kept; 6.04.090's tag "shall be worn by the vaccinated dog or cat at all times" is stated. Right. The at-large sentence is still narrower than 6.04.110; see the row.
- **Water pipes:** 13.08.360 ("use or cause to be used or permit to be used on their premises, or premises occupied by them"), 13.08.220 ("No consumer shall permit the owner or occupant of other premises to use water from the consumer's service except by special permission") and 13.08.380 (waste "not immediately remedied" means a shutoff; written notice of a private-pipe defect, 24 hours) all match. Right.
- **Vehicles:** the lawn rule is 21.04.030(d)(5)(vi)(B)d.3, a notice the STR owner must post ("a notice that parking on lawns is not allowed"); the row now says so. Right.
- **Building:** 15.36.020(q) amends the first sentence of R319.1 and (r) adds exception 5 ("Storage rooms located above a garage and accessed only through the garage"); "subject to the code's exceptions, to which the city adds storage rooms above a garage" is right without claiming what the base code's exceptions say.
- **Water and sewer, 31-35-617:** the statute says a user inside the municipal limits "shall not be disconnected from said sewerage system or refused the use of said sewer", and the charges "may be certified ... and shall become a lien". "may instead be certified" is right. 31-35-614 ("Nothing in this part 6 shall be considered as amending or repealing any other power the municipalities may have, but this part 6 confers additional powers") supports leaving the reach of 617 to the courts, and "keep the whole bill paid" is safe under every reading. The sentence drops "or refused the use of said sewer", which is the very phrase a water shutoff for a sewer debt would be tested against; see the row.

## Rows

### edu-short-term-rental-grand-junction: OK
21.04.030(d)(5)(ii) to (vii) and the 21.14.020 definitions are faithful: the 30-day permit rule (quoted exactly) beside the 28-day definition with the cautious course; one year, annual renewal, per unit, owner only, not transferable; 7 percent downtown (boundaries as printed) and 3 percent outside; two permits (one primary) in a building of four units or fewer and 10 percent above that with one per lot; two per bedroom plus two including the operator; the 20-mile local contact; (vi)(A) to (H); the five revocation grounds, 10 days to respond and 10 days to appeal. 21.13.040, 21.13.050(c) and 21.13.060 are stated as printed with 13-10-113(1)(a).

### edu-accessory-dwelling-grand-junction: OK
21.04.040(e)(1)(i)(A) to (C) and 21.04.030(b)(1)(ii)(D) are faithful, including "attached" and the duplex limit. The state paragraph keeps both 29-35-403(2)(b) exceptions (the build-with-a-new-home carve-out included) and (3)(g), and doesn't claim Grand Junction is a subject jurisdiction.

### edu-household-rooms-grand-junction: OK
The household definition and 21.14.010(e) are quoted exactly. Boarding or rooming house (operator's personal primary residence, more than 30 days, two rooms count as one unit, the 21.02.040 process), group living facility (five or more, four beds count as one unit, the 750-foot rule in the listed districts) and 29-20-111(3) are right.

### edu-junk-rubbish-weeds-grand-junction: OK
8.04.010 to 8.04.100 are faithful: both quotes exact; owner and lessee duties; entry on the three triggers after oral or posted notice, and the warrant; the certified-mail notice and management plan contents; charges ($50, $100, $150 within five years, 25 percent), 20 days, personal liability, lien and the further 25 percent on certification; 8.04.090. 21.04.040(e)(3)(ii)(A)b and (B)a are stated with their district scopes.

### edu-nuisances-grand-junction: MINOR (9.04.010 widened)
8.08.010 to 8.08.100 are faithful (the 8.08.040 quote exact; seven days with both exceptions; the three service methods; the court order; 15 percent, $100 minimum, both certified mailings, 30 days, the lien's priority, 15 percent on certification; 8.08.070's misdemeanor, no reduction, 30 days, costs, each day). The home rule paragraph rests on 1.04.020 ("the Charter of the City of Grand Junction") and 6.04.260 ("its home rule authority in Article XX"), with a safe course. But 9.04.010 reaches only an article "having a compartment of a capacity of one and one-half cubic feet or more" that a person has abandoned or discarded "in any public or private place accessible to children". The row drops the size floor and turns "abandon or discard" into "leaving", which widens the offense.

Replace (edu-nuisances-grand-junction, bodyText):
> Leaving an old refrigerator, chest or other article with a door or lid that can't easily be opened from inside where children can reach it is unlawful, and so is an owner, lessee or manager of the place knowingly letting it stay that way (section 9.04.010).

with:
> Abandoning or discarding a refrigerator, chest or other article with a compartment of one and a half cubic feet or more and a door or lid that can't easily be opened from inside, anywhere children can reach it, is unlawful, and so is an owner, lessee or manager of the place knowingly letting it stay that way (section 9.04.010).

### edu-crime-nuisance-property-grand-junction: OK
8.10.010 to 8.10.080 are faithful: the purpose quote and the 8.10.030 quote are exact; the activity list is offered as "including"; notice to owner or agent at least 10 days before, by personal service or certified mail, with occupant service and posting; non-receipt; the stipulated stay; the 8.10.070 emergency order; closure up to a year, the 8.10.060(d) factors, securing costs as a lien collected like taxes, personal liability, the owner's duties during closure; the conjunctive innocent-owner defense as "may be"; inspections at the owner's expense; relief by costs, bond and stipulation. 38-12-402(1) is right.

### edu-noise-grand-junction: OK
8.16.010(a), (b), (d) (50 feet), 9.04.030(1), (3) and 21.04.030(a)(2) are faithful, and both quotes are exact. 9.04.120: see above. The "for the courts" keeps every word of 9.04.030(3)'s condition, and 21.04.030(a)(2) is rightly left outside it.

### edu-animals-grand-junction: MINOR (at large: any animal but a cat)
The rest is faithful to 6.04.040, .070, .080, .090, .100, .150, .170, .180, .200, .250, .320, .340 and .350, and 21.04.040(e)(1)(iii). The quote is exact. But 6.04.110(a) bars "the owner, keeper, or harborer of any animal" from letting it be at large "on any street, public place, within the City or upon the premises of any other person without permission", unless "accompanied by a person and ... under control"; only cats are excepted. "At large" (6.04.040) means "off the premises of the owner or custodian and not under direct physical control ... by means of a leash". The row limits the rule to dogs, which misses a tenant's other animals.

Replace (edu-animals-grand-junction, bodyText):
> Dogs may not run at large off the owner's premises unless under control on a leash (cats are free roaming), and an animal in heat must be confined (section 6.04.110).

with:
> No animal but a cat (cats are free roaming) may be at large on a street or public place, or on someone else's premises without permission, unless a person is with it and it is under control, which off the owner's premises means on a leash; an animal in heat must be confined (sections 6.04.040, 6.04.110).

### edu-assistance-animal-misrepresentation-grand-junction: OK
Both 6.04.240 quotes are exact, the service animal definition matches 6.04.040, and 18-13-107.3(1)(b) and 18-13-107.7(1)(b) each require that "The person was previously given a written or verbal warning". The fair housing caution is safe.

### edu-trash-grand-junction: MINOR (the sidewalk rule)
8.28.010 to 8.28.170 are faithful, and all three quotes are exact. But 8.28.130(b)(3) says containers set out for collection shall "Not obstruct a sidewalk"; it doesn't bar a container from the sidewalk.

Replace (edu-trash-grand-junction, bodyText):
> not on the sidewalk and not within three feet of an obstruction

with:
> not blocking a sidewalk and not within three feet of an obstruction

The state paragraph keeps every 38-12-506 condition, and 503(10) and 505(1)(b)(IX) are right.

### edu-water-sewer-lien-grand-junction: MINOR (617's "refused the use"; the interest rate's resolution clause)
13.08.080 (quoted exactly), .090, .100 to .130, 13.04.260, .310, .320 and 31-35-402(1)(f) are faithful. Two passages are narrower than the text. First, 617's bar covers being "disconnected from said sewerage system or refused the use of said sewer"; the sentence should carry both, since the open question is whether a water shutoff is such a refusal. Second, 13.08.090 and 13.04.310 set interest at "one percent per month or as amended by resolution of the City Council" and "or as established by resolution of the City Council"; the row states the one percent as fixed.

Replace (edu-water-sewer-lien-grand-junction, bodyText):
> a user inside a city's limits isn't to be disconnected from its sewer system for unpaid sewer charges

with:
> a user inside a city's limits isn't to be disconnected from its sewer system or refused its use for unpaid sewer charges

Replace (edu-water-sewer-lien-grand-junction, bodyText):
> plus 10 percent and interest of one percent a month (sections

with:
> plus 10 percent and interest of one percent a month or as the City Council sets by resolution (sections

### edu-water-service-pipes-grand-junction: OK
13.08.320 (quoted exactly), .340, .370, .380, .360, .220 and .170 are faithful; see above for round 2's wording. The advice to pass on a city notice at once fits 13.08.380's notice "left at the premises, if occupied".

### edu-sidewalk-snow-grand-junction: OK
12.16.090 is quoted exactly; ch. 12.16 has no penalty section of its own, so 1.04.090 governs, and 12.16 is in 1.12.010's list. The snow clause paragraph is safe.

### edu-vehicles-rv-storage-grand-junction: OK
21.04.040(e)(3)(ii)(A)b, (iii)(A), (D), the 21.14.020 definitions (the RV quote exact, the junk vehicle presumption and its rebuttal) and 10.12.010(a), (b) (with the "Subject to other provisions of law" proviso quoted) are faithful.

### edu-living-in-rv-grand-junction: OK
21.04.040(e)(3)(iii)(B), (C) are quoted exactly; 21.04.030(b)(2)(ii)(A) matches. 21.13.060's "aids or abets ... whether present or absent" is stated with a safe course.

### edu-building-codes-grand-junction: OK
15.04, 15.08.020, .050, 15.12.020(b), (h), (m), 15.30.020(d), 15.36.020(d), (k), (q), (r) and 15.44.020 are faithful; the permit quote is exact and the R105.2 exemptions (decks 30 inches, re-siding, roof recovers within R908.4) match. The elevator owner duties match 3010.2, 3010.4, 3012.1, 3012.4 and 3013.
