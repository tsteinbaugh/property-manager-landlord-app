# Independent check, round 3 (SOP rule 80, the last round): Boulder batch 2, six rows edited after round 2, 2026-12-02

Checker: Claude Code, a fresh agent. I wrote none of these rows and did no earlier round. Read only: no CSV edits, no fetches, no commits.

Rows: `edu-housing-discrimination-boulder`, `edu-permanently-affordable-units-boulder`, `edu-trash-containers-bears-boulder`, `edu-open-burning-outdoor-fireplaces-boulder`, `edu-pesticide-outdoor-spills-boulder`, `edu-weeds-rubbish-frederick`. I read each whole row (not only the round 2 edits), its citation rows and its parent state row.

Sources read whole:
- Boulder (`boulder/code/p2.txt`, `p3.txt`; the duplicate printings compared where both exist):
  - B.R.C. 12-1-1 (definitions used), 12-1-2 (p2 and p3, identical), 12-1-5, 12-1-8, 12-1-9, 12-1-13, 12-1-14, 12-1-15 and 5-2-4.
  - 9-13-12, 9-13-13, 9-13-16, 9-15-1, 9-15-3, 9-15-4, and the 9-16-1 "low/moderate income dwelling unit" definition.
  - 6-3-2, 6-3-4, 6-3-5, 6-3-7, 6-3-8, 6-3-9, 6-3-12 and 6-3-18.
  - 10-8-2: the IFC 113.1 reenactment, the (10) definitions, (13) IFC 307 and (14) 308.1.7.
  - 6-10-2 to 6-10-14.
- Frederick (`frederick/code/frederick-fixed.txt`): F.M.C. 7-31 to 7-39, 1-72 to 1-76 and 10-7(a) to (c).
- State (`_state/statutes/`): C.R.S. 24-34-502 whole, 29-20-104(1) through (e.9), 38-12-301 whole, and 35-10-103(2), 35-10-104, 35-10-111, 35-10-112 whole and 35-10-112.5 whole.
- Parent rows in `lease-clauses.csv`: `edu-fair-housing-co`, `edu-rent-control-co`, `edu-no-recycling-notice-rule-co`, `edu-fire-code-standard-co`, `edu-pest-control-notice-co` and `edu-nuisance-co`.

**Result: one serious error and three minor ones (two of the minor ones optional), all in two rows.** Four rows are OK, and all six round 2 fixes are correct as applied. This was the last round allowed, so Claude Code reads the sources and applies these fixes at sync (rule 80).

## Round 2 fixes confirmed

- **R2-M1, housing discrimination:** correct. 24-34-502(8)(a) opens "With respect to 'familial status'". (8)(a)(II) reaches "no more than four families living independently of each other, if the owner actually maintains and occupies one". The new religious exception wording matches 12-1-2(b)(1).
- **R2-M2, affordable units:** correct. "Such a land use rule never allows control of rent on existing units" now ties the proviso to (e.5) alone, which is where it sits. 38-12-301(2) and (3) aren't limited to new units.
- **R2-M3, trash:**
  - The curb defense is correctly limited to 6-3-5(a)(1), (2) and (6) ("the container and large-item storage rules").
  - The plastic-bag defense matches 6-3-7(d)(1) to (3): prepaid bags and other set-out, both 5 a.m. to 9 p.m. on collection day, plus grass clippings held no more than a week.
  - The soil-and-rock defense matches 6-3-7(e).
- **R2-M4, open burning:** correct. "An outdoor wood fire anywhere other than a code-built exterior fireplace" no longer reaches indoor fires. See R3-M2 for an optional qualifier.
- **R2-M5, pesticides:**
  - "a commercial applicator (a company that applies pesticides for hire)" matches 35-10-103(2).
  - The spill duty as a cautious course is sound. 6-10-2 makes a contracting party a "user", and 6-10-5 binds the user "which spills".
- **R2-M6, Frederick:** correct. 7-39(b) reads "adjacent land or rights-of-way owned or administered by the Town".

---

## Serious

### R3-S1. `edu-pesticide-outdoor-spills-boulder`: the row states city rules on applicator records and on pesticide use, storage and disposal without Colorado's uniformity statute, C.R.S. 35-10-112.5

The row rests the city/state mesh on 35-10-112(3) alone. The next section, 35-10-112.5, also limits the city. The Colorado state step already notes it (`topics-CO.csv`, pest-control-notice: "Pesticide application itself is largely state-only (§ 35-10-112.5)"), but neither the row nor its citations cite it.

What the statute says:
- 35-10-104(1): "Any person who uses or supervises the use of any pesticide or device in the state of Colorado shall be subject to this article". That covers a landlord who sprays as well as the company.
- 112.5(2) bars any local ordinance "regarding the use of any pesticide by persons regulated by this article" that pertains to:
  - (b)(I) "the use and application of pesticides ..., including ... mixing and loading, site of application, ... method of application, application equipment, ... container storage and disposal";
  - (c) "Except as specifically provided in this article, any warnings and precautionary statements, notifications ...";
  - (d) "Licensure, training, or certification requirements ..., including any insurance and record-keeping requirements."
- 112.5(3)(a)(I) keeps local power to "adopt regulations pursuant to a storm water management program that is consistent with federal or state law, or adopt regulations to protect surface or groundwater drinking water supplies". Under (3)(b), that power can't be used "to directly or indirectly regulate or prohibit the application of pesticides".

The notification rules are unaffected. 112(3) "specifically provide[s]" for local notification duties on property owners (112.5(2)(c)'s "except" clause). So the sign, airborne-notice and spill-notice paragraphs stand as written.

Two sentences are affected.

1. **The applicator record (serious).** The row states a duty that 112.5(2)(d) appears to bar the city from imposing. The citation row's reasoning ("6-10-4(b) ... is a records duty, kept") considered only 112(3).
   - **Old:** "A commercial applicator must give you a full copy of its application record right after each application (section 6-10-4(b)); keep it."
   - **New:** "The city's code says a commercial applicator must give you a full copy of its application record right after each application (section 6-10-4(b)), but Colorado bars cities from imposing record-keeping requirements on applicators (C.R.S. 35-10-112.5(2)(d)), so whether the company must do so is for the courts. Ask for the record in your contract, and keep it."
2. **The storage, use and disposal paragraph (minor).** Most of 6-10-6 regulates use, application equipment and container storage and disposal ((a), (b), and the disposal sentence of (e)). 112.5(2)(b) reaches those rules for anyone subject to the article. 6-10-6(c) and (d) (the air gap and anti-siphon device on city water) and the sewer and storm drain ban in (e) fit (3)(a)(I). Following the city's rules is the cautious course, so the paragraph can stay. Add, at the end of the paragraph, after "(section 6-10-6).":
   - **New:** "Colorado bars cities from regulating how people use, apply, store or dispose of pesticides, though a city may still protect drinking water and regulate storm water (C.R.S. 35-10-112.5(2)(b), (3)(a)(I)). Whether each of these city rules can be enforced is for the courts. The cautious course is to follow them."

Also needed:
- **Citations:** add a row for C.R.S. § 35-10-112.5(2)(b) to (d) and (3) (with 35-10-104(1)), and correct the 35-10-112(3) citation row's note "6-10-4(b) ... is a records duty, kept".
- **Notes:** record the 112.5 reading.
- **Flag:** none needed. The parent states the applicator's duties and no silence that the local row contradicts.

## Minor

### R3-M1. `edu-pesticide-outdoor-spills-boulder`: the 48-hour notice to a neighboring multi-unit or commercial owner is missing
- **Source:** 6-10-11(g): "If a commercial property or an attached (i.e., multi-unit) residential dwelling is located adjacent to property on which an airborne application ... is to occur ..., no contracting party or other user of pesticides shall fail to make a reasonable attempt to notify the owner or manager of the property at least forty-eight hours prior to the pesticide application."
- **Problem:** the row states only the receiving side ("If you own or manage a multi-unit building and a neighbor's applicator notifies you ..."). It leaves out the duty that falls on the landlord as a contracting party or user.
- **Old:** "... and the date it expires (it is good for seven days) (sections 6-10-2, 6-10-11(a) to (e))."
- **New:** "... and the date it expires (it is good for seven days) (sections 6-10-2, 6-10-11(a) to (e)). If an adjacent property is a commercial property or a multi-unit building, you must also make a reasonable attempt to notify its owner or manager at least 48 hours ahead (section 6-10-11(g))."
- **Same row (optional, readability):** after the R2-M5 edit, the first paragraph's long sentence ends "... the neighbor and tenant notices yourself, and the company follows Colorado's own applicator rules." Split it:
  - **New:** "... the neighbor and tenant notices yourself. The company follows Colorado's own applicator rules."

### R3-M2. `edu-open-burning-outdoor-fireplaces-boulder` (optional): the new sentence drops 307(1)'s exceptions (SOP rule 79)
- **Source:** 307(1)'s ban is subject to the exceptions in (a) to (e), including a permitted ceremonial fire in a ceremonial fire pit or chantico. The bullet above the sentence lists them, but the new sentence states the ban flatly.
- **Old:** "An outdoor wood fire anywhere other than a code-built exterior fireplace is banned too."
- **New:** "An outdoor wood fire anywhere other than a code-built exterior fireplace is banned too, except in the cases listed above."

---

## Rows OK (read against the text; no change)

- **`edu-housing-discrimination-boulder`:** OK.
  - Every sentence matches 12-1-1, 12-1-2(a) to (c), 12-1-5, 12-1-8(a), (c) to (g), 12-1-9(a), 12-1-13, 12-1-14, 12-1-15 and 5-2-4(a) and (e).
  - The state sentence matches 24-34-502(8)(a)(II). (8)(a)(I) (three or fewer single-family houses) isn't an owner-occupied exception, so "excepts an owner who lives in the building only as to familial status" isn't wider.
  - The "local allows what the state forbids" handling follows `docs/local-law.md`.
- **`edu-permanently-affordable-units-boulder`:** OK.
  - 9-13-12(h)(1) to (3), 9-13-13(a), the 9-16-1 definition (60 percent AMI for rents), 9-15-1(e) and (f), 9-15-3(a)(1), (2) and (5), 9-15-4(b) and 9-13-16 all match.
  - The state paragraph matches 38-12-301(1) to (3) and 29-20-104(1)(e.5) and (e.7).
- **`edu-trash-containers-bears-boulder`:** OK.
  - Every bullet matches 6-3-5(a)(1) to (13) and (b), and the containers duty matches 6-3-4.
  - The defenses match 6-3-7(a), (d), (e) and (f), the bear rules 6-3-12(a) to (e), the cleanup rules 6-3-8(a) to (d), and the penalties 6-3-18 and 5-2-4.
  - Not raised: the row doesn't list 6-3-7(a)(2) (compostables bundled under 6-12-4(b)(4)) or (c) (a conforming compost pile). The row doesn't claim to list every defense.
- **`edu-weeds-rubbish-frederick`:** OK.
  - 7-31 to 7-36, 7-38, 7-39(b), (c), (e), (f) and (j), 1-72(a) and (d), 1-76 and 10-7(c) all match.
  - The 7-35 notice sentence fits the parent's notice-to-both rule.

## Not raised
- **Titles:** none names a jurisdiction or says "(Optional)".
- **Team notes:** no research or team notes in any bodyText.
- **Parents:** each row only adds to its parent. No new flags are needed: no row contradicts a parent sentence that states silence.
- **Citations:**
  - The housing row's C.R.S. 24-34-502 citation note already describes (8) correctly.
  - The pesticide row's body uses 35-10-103(2) only as a gloss, without citing it. If R3-S1 is applied, the new 112.5 citation row can carry 35-10-103(2) and 35-10-104(1) as well.
