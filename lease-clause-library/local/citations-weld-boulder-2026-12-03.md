# Citation rows and rule 80 read: five Weld and Boulder rows (2026-12-03)

Scope: `edu-sewage-system-weld`, `edu-septic-maintenance-weld`, `edu-deposit-interest-boulder`, `edu-written-lease-boulder`, `edu-solid-fuel-heat-boulder` in `local-clauses-CO.csv`. No bodyText was edited. 14 citation rows were appended to `citations-local-CO.csv` (388 to 402 rows). The append was a byte-exact round trip, and a check confirmed that no existing row changed. `check-local.py` passes.

Sources: Weld County Code `~/local-corpus-build/CO/weld-county/code/wc.txt` (ch. 30 as amended through Ord. 2026-07; the file has no supplement number I could find, so none is cited); B.R.C. 1981 `~/local-corpus-build/CO/boulder/code/p2.txt` (ordinances through Ord. 8767, per `boulder-later-ordinances-2026-12-03.md`); 2026 C.R.S. `~/local-corpus-build/CO/_state/statutes/crs2026-title-{18,25,38}.txt`.

No SERIOUS finding. Four MINOR findings, below.

## Sections read

| Row | Read in full |
|---|---|
| edu-sewage-system-weld | W.C.C. 30-1-20, 30-2-10, 30-4-10, 30-4-20, 30-4-30, 30-4-60, 30-4-140, 30-4-150, 30-4-160, 30-4-170; 30-3-10 (Failure, OWTS, Owner); C.R.S. 25-10-106, 25-10-112, 25-10-113, 18-1.3-503 |
| edu-septic-maintenance-weld | W.C.C. 30-1-20, 30-4-10, 30-4-30, 30-4-120, 30-13-10; C.R.S. 38-12-506, 38-12-511, 38-12-212.3(1)(a) |
| edu-deposit-interest-boulder | B.R.C. 12-2-1 to 12-2-8; C.R.S. 38-12-103(1)(a), (1)(b), (1.5), (2), (2.5), (3) |
| edu-written-lease-boulder | B.R.C. 12-2-3, 12-2-4, 12-2-8, 5-2-4 (and 5-2-5); C.R.S. 38-12-801(1), (2), (7), (8) |
| edu-solid-fuel-heat-boulder | B.R.C. 6-9-1 to 6-9-7; C.R.S. 38-12-505(1) |

## The known doubt: "two business days" (edu-sewage-system-weld)

The deadline appears in both sources the sentence cites:

- W.C.C. 30-4-30(H)(1): "Application for a repair permit shall be made by such owner or occupant to the Division within two (2) business days after receiving notice that the system is not functioning in compliance with the OWTS Act, or applicable sections of these Regulations adopted thereunder, or otherwise constitutes a nuisance or a hazard to public health."
- C.R.S. 25-10-106(1)(j): "An owner or occupant shall apply to the local public health agency for a repair permit within two business days after receiving notice from the local public health agency that the system is not functioning in compliance ..."

So the sentence is supported. The statute ties the trigger to notice "from the local public health agency", but the county text says only "receiving notice". The body follows the county text, which is the broader and more cautious reading, so I made no change. "A permit is needed before any repair" is supported by 30-4-30(A). Emergency use is in 30-4-30(H)(2) and 25-10-106(1)(j).

## Sentences added after round 3 (log, "Edited after the last check")

| Row | Sentence | Result |
|---|---|---|
| deposit-interest | Deposit definition ("whatever it's called ... so a pet deposit can count") | Supported (12-2-2); "can" is hedged |
| deposit-interest | 12-2-4 penalty, $500 per proceeding | Supported (12-2-4(d)) |
| deposit-interest | Holder liability ("you, or a manager holding it") | Supported (12-2-6(c), "person having custody") |
| deposit-interest | Mobile home park exception | Supported (12-2-6(f)) |
| written-lease | Penalty sentences (12-2-4 cap; 5-2-4) | 12-2-4 supported; 5-2-4 leaves out its limits (MINOR 3) |
| sewage-system | Repair permit | Supported (see above) |
| sewage-system | Appeal (10-day petition; 30-day hearing) | Supported (30-4-160(B), 30-4-170(D), 25-10-113(3)) |
| sewage-system | Civil infraction, up to $100 | Supported (25-10-113(1), 18-1.3-503(1.6)(a)); citation pointer incomplete (MINOR 2) |
| sewage-system | "at most 30 days" | Supported only by C.R.S. 25-10-106(1)(k), which the sentence doesn't cite (MINOR 1) |
| septic-maintenance | "specific tasks" (38-12-506) | Supported |
| septic-maintenance | Park sentence (38-12-511(1)(i), 38-12-212.3) | Supported |
| septic-maintenance | Cleaner and permit sentence (30-4-120, 30-4-30) | Supported |

## Findings

### 1. edu-sewage-system-weld: MINOR (citation for "at most 30 days")

W.C.C. 30-4-160(B) says: "The order shall require that the owner or occupant bring the system into compliance or eliminate the health hazard within thirty (30) days, or thereafter cease and desist from the use of the system." The words "at most" come from C.R.S. 25-10-106(1)(k)(I): "within a reasonable period of time, not to exceed thirty days". The sentence's citation list doesn't include that subsection.

Replace "(sections 30-4-160 and 30-4-170; C.R.S. 25-10-113)" with "(sections 30-4-160 and 30-4-170; C.R.S. 25-10-106(1)(k) and 25-10-113)".

### 2. edu-sewage-system-weld: MINOR (citation for the bar on a dwelling without sewage disposal)

The bar is in C.R.S. 25-10-112(4): "No person shall construct or maintain any dwelling or other occupied structure that is not equipped with adequate facilities for the sanitary disposal of sewage." Section 25-10-113(1) makes any violation of "this article 10" a civil infraction.

Replace "(C.R.S. 25-10-113 and 18-1.3-503)" with "(C.R.S. 25-10-112(4), 25-10-113 and 18-1.3-503)".

### 3. edu-written-lease-boulder: MINOR (general penalty leaves out its limits)

B.R.C. 5-2-4(a) says: "The penalty for violation of any provision of this code or any ordinance is a fine of not more than $2,650 per violation, or incarceration for not more than ninety days in jail or by both such fine and incarceration, except as follows: ... (2) Where the defendant's criminal culpability is vicarious, jail may not be imposed as a penalty; (3) Where a non-traffic violation is involved, in order to impose a jail sentence, the court must be satisfied ... that the defendant acted intentionally, knowingly or recklessly ..." Section 5-2-4(e) adjusts the fine limit for inflation each January 1.

Replace "a fine, and jail only if the violation was intentional, knowing or reckless." with "a fine of up to $2,650 per violation (adjusted each year for inflation), up to 90 days in jail, or both, with jail only if the violation was intentional, knowing or reckless and never for responsibility for someone else's conduct."

### 4. edu-deposit-interest-boulder: MINOR ("state and city claims" is wider than the text)

B.R.C. 12-2-6(e) says: "Nothing in this chapter shall preclude a tenant from filing a claim under part 1, article 12, title 38, C.R.S., and a claim under this chapter in the same lawsuit." Part 1 is the state security deposit law.

Replace "and the tenant can bring state and city claims in the same lawsuit." with "and the tenant can bring a claim under the state security deposit law and a claim under the city's rules in the same lawsuit."

## Checked and left as is

- **edu-solid-fuel-heat-boulder:** every sentence is supported by 6-9-2, 6-9-6 and 6-9-7. The state heat duty is 38-12-505(1)(b)(V) ("substantially lacks ... functioning heating facilities").
- **edu-septic-maintenance-weld:** every sentence is supported. Under 38-12-511(1)(g), a recreational structure is excluded if it "does not receive water, heat, and sewer services from a public entity". The body's "without public water, heat and sewer service" follows that wording.
- **edu-sewage-system-weld:** the public-sewer doubt is consistent with 30-3-10, where "Owner" means the owner of record of land on which an OWTS is used and an OWTS is a system "not a part of or connected to a sewage treatment works". 30-4-30(K) bars OWTS permits where public sewer serves the property.
