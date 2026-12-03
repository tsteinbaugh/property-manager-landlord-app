# Independent check, round 2: `edu-wildland-fences-junipers-boulder` (2026-12-02)

Sources read: B.R.C. 1981 10-8.5-1 and 10-8.5-2(a)-(hh) whole (p3.txt, lines 42603-42870; Ords. 8695, 2025; 8721, 2026), including (k) 109.3.6(a)-(e) as amended; 5-2-4(a)-(e) (p2.txt). Also seen in passing: 9-9-? (e) "Newly constructed fences and walls ... within the WUI area shall comply with Chapter 8.5" (p3.txt line 13358), which agrees with the row's "put up or replace" reach. Parent `edu-fire-code-standard-co`: the row only adds; no conflict.

Result: **two minor findings; nothing serious.** Everything else matches.

## Findings

### 1. Minor: existing-plant rules lose the 5-to-30-foot band (603.2.5(1)(C)-(E))
603.2.5's lead-in limits all of its requirements, the existing-plant ones included, to "new and existing plants in the area between 5 feet ... from the building or structure and the property lot line, but not to exceed 30 feet ... in width within the defensible space". In the row, the area is stated only in the new-plants sentence. The next sentence ("For a new building, existing junipers must be removed ...") stands alone, so it reads as reaching existing junipers anywhere on the lot.

- Old: `For a new building, existing junipers must be removed, other unapproved existing trees limbed up, and plantings kept clear of trees and structures (IWUIC 202, 603.2, 603.2.4, 603.2.5).`
- New: `For a new building, in that same area existing junipers must be removed, other unapproved existing trees limbed up, and plantings kept clear of trees and structures (IWUIC 202, 603.2, 603.2.4, 603.2.5).`

### 2. Minor: the rental-license remedy drops "the use of" (109.3.6(b)(1)(B))
The source reads "For a violation concerning the use of a residential building under a rental license, revoke such license". The row says "for a violation concerning a residential building under a rental license". That is wider than the source, and it matters most in this row: a fence or planting violation concerns the premises, and it is not clear it concerns the *use* of the building. Keep the source's words.

- Old: `and revoke the rental license for a violation concerning a residential building under a rental license (IWUIC 109.3.6(b)).`
- New: `and revoke the rental license for a violation concerning the use of a residential building under a rental license (IWUIC 109.3.6(b)).`

Outside this check's scope: the same shortened wording appears in other Boulder rows citing IFC 113.1 and IPMC 107.1 (4 occurrences in `local-clauses-CO.csv`). The 9-15-3(a) rows already say "the use of". Worth the same one-word fix once those sections are re-read.

## Checked, no issue
- **Scope sentence:** 10-8.5-1 ("within the defined wildland-urban interface areas") and 10-8.5-2(a) (2024 IWUIC with modifications). Sending the landlord to the city about the map is right, since the base IWUIC text isn't in the corpus.
- **Fences:** 508.1 text and heading are quoted accurately. The body doesn't claim existing fences are exempt.
- **Junipers:** 603.2.6, "No species of Junipers (Juniperus spp) shall be planted."
- **Noncombustible zone:** the 202 definition (five feet, no vegetation and no combustible material). 603.2.4 covers new buildings and structures, additions of 200 square feet or more, and new and expanded decks.
- **New plants and trees:** 603.2.5(1)(A)-(B) and (2)(A)-(B) (approved list, 10-foot mature-canopy spacing).
- **Limbing and clearances:** (1)(D)-(E) are summarized fairly as "limbed up" and "kept clear".
- **Conflicts:** 102.4.1, most restrictive governs. Leaving out "referenced standards" narrows nothing that matters here.
- **Liability and days:** 109.3.6(a)(2) (each day is a separate offense) and (a)(3) (owner, tenant, occupant and agents jointly and severally liable).
- **Hearing and remedies:** 109.3.6(b)(1): notice and a chance for a hearing; $100, $300 and $1,000 for the same provision; a compliance order.
- **Cost recovery:** 109.3.6(a)(5)-(6): cost plus up to 15 percent, charged to the owner and certified to the county treasurer. It now sits correctly outside the hearing sentence.
- **General penalty:** 109.3.6(c) and 5-2-4(a), (a)(2)-(3), (e): $2,650 as printed, inflation adjustment each January 1, 90 days, and the jail limits (intentional, knowing or reckless; never where liability is vicarious).
- **Format:** the title names no jurisdiction and has no "(Optional)". No team notes in `bodyText`.
- **Pinpoints:** all are correct.
