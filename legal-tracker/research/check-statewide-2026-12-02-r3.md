# [Court research] Independent check, round 3: six statewide rows (CO), 2026-12-02

Checker: fresh agent, SOP rule 80 round 3 (the last round). I wrote none of these rows and did no earlier round. Scope: the six rows listed in `decision-log-CO.md`, "Statewide rows: round 2 fixes (2026-12-02)", in `staging/statewide-rules.csv`.

Sources read whole:
- 2026 C.R.S. (`~/local-corpus-build/CO/_state/statutes/`): 13-6-403(1) (and (2) to (2)(g)), 13-6-407 (all), 13-6-411 (all), 13-6-411.5 (all), 13-40-110 (all). For title 38: the part 1 table of contents and 38-12-101, 38-12-102 (opening), 38-12-105 and 38-12-106 whole. Part 2 starts at 38-12-200.1.
- Rule Change 2001(16): p. 10 rendered at 150 dpi and viewed (509(b)(3), 510); p. 9 text (509(a), (b)(1), (b)(2)); p. 11 text (515(a)).
- Rule Change 2008(17): p. 1 rendered at 150 dpi and viewed (503(a)).
- `forms/`: JDF 248 p. 1; JDF 250, all parts; `mandatory-pre-eviction-mediation.html` (page text, whole); `small-claims-opening-case.html` (venue passage).
- `lease-clause-library/lease-clauses.csv`: `edu-mandatory-mediation-co`, `edu-entity-landlord-court-representation-co`.

Result: no serious errors. Five minor points (M1 to M5) and one housekeeping note. All six quotes match their sources word for word.

## Row by row

**co-rule-503-a-small-claims-venue: OK.**
- The quote matches the 2008(17) page image: "landlord/tenant relationship" is struck, "security deposit dispute" is underlined, and the quote follows the adopted text continuously. Effective date: November 13, 2008.
- The 13-6-411.5(1) and (2) paraphrase and the notes' quote of (2) are verbatim and right.
- The part 1 gloss "(C.R.S. 38-12-101 to -106: security deposits, late fees and pet deposits and pet rent)" is correct. Part 1 is headed "Security Deposits - Wrongful Withholding", 101's declaration names "security deposits and late fees", 105 covers late fees and 106 covers the pet deposit and pet rent.
- Both "is for the courts" sentences are open questions in the text, and each gives the cautious course.
- The rent conclusion is no wider than the statute. A rent claim is not an action "arising under part 1".
- The blank lease_row is fine.

**co-rule-509-b3-small-claims-property-manager: OK; one minor point.**
- The quote matches the p. 10 image: (b)(3) is wholly added capitals, with nothing struck.
- The 13-6-407(2)(b) quote in the notes is verbatim. The "same right in" wording (no "only") is right.
- **M1 (minor): the general-rule summary drops "full-time".** The row says "an entity appears through its own officer, member or employee (13-6-407(2)(a)(I))". The statute requires, for a partnership, "an active general partner or an authorized full-time employee"; for a for-profit corporation, "full-time officers or full-time employees"; for an association, "active members or ... a full-time employee"; for any other entity, "active members or full-time employees". Only a nonprofit corporation may use "a duly elected nonattorney officer or an employee". As written, the summary would let a part-time employee appear. Fix: "an entity appears through its own officer, active member or full-time employee (a partnership through a general partner or full-time employee; a nonprofit corporation through an elected nonattorney officer or any employee) (13-6-407(2)(a)(I))". The linked lease row already says "officer, member or full-time employee".
- **M2 (minor): citation.** The rule now relies on 13-6-407(2)(a)(I), but the citation field gives only "C.R.S. 13-6-407(2)(b)". Fix: "C.R.S. 13-6-407(2)(a)(I), (2)(b)".
- The lease_row `edu-entity-landlord-court-representation-co` exists and fits. Its "which covers security deposit and property damage disputes" gloss is the one round 2 proposed fixing (decision log, proposed targeted fix). The notes' "already states the statute's narrower scope" is still true, since the row does limit itself to part 1.

**co-form-jdf248-venue-conflict: OK; one minor point.**
- The quote matches JDF 248 (R: December 14, 2023), Sec. 1.
- The guide's omissions (business office, student, no limit on claim type) are stated correctly.
- JDF 250 item 2 and the "Opening a Case" page both say "restrictive covenant or security deposit dispute", as the row says.
- The part 1 description in the rule and notes is correct.
- **M3 (minor): one exception left out, and a citation gap.** "A rent claim filed where the rental is ... can be ended for venue" leaves out 13-6-411.5(3): a defendant who "appears and defends a small claims action on the merits at trial" is "deemed to have waived any objection to the place of trial". Rule 515(a)'s check applies on a default. Fix: add a sentence, "A defendant who appears and defends on the merits at trial waives the venue objection (13-6-411.5(3); row co-rule-503-b-small-claims-consent-venue)." Also add "C.R.C.P. 515(a)" to the "compare" citation, since the rule relies on it.
- Style only: "(security deposits, late fees and pet deposits and pet rent) (including claims ...)" puts two parentheses back to back. Optional: make the second ", including claims ...".

**co-rule-510-a-small-claims-no-discovery: OK.**
- On the p. 10 image, (a) reads with its heading struck: "Depositions, ~~and~~ discovery, DISCLOSURE STATEMENTS, AND PRE-TRIAL CONFERENCES shall not be permitted in small claims court proceedings." In (b) the heading "SUBPOENAS." is struck and the text is unedited.
- The quote is now continuous in (a), and its one "[...]" skips only the struck (b) heading. Correct.
- The plain rule is fine. Optional wording: "subpoenas for witnesses or evidence at trial". The text says "the production of evidence", and "documents" is a little narrower; this is not an error.

**co-form-mandatory-mediation-odr: OK; one minor point.**
- All three quoted passages match the page, in order (exceptions; costs; private mediator).
- The rule's two statute insertions are right: (1)(c) is ODR's duty, "at the first available date, but no later than fourteen calendar days after the landlord requests the mediation". The (1)(a)(II)(A) wording, "Did not disclose or declined to disclose in writing in response to a written inquiry from the complainant", is rendered faithfully.
- The 501(c)(3) and five-or-fewer exceptions match (1)(a)(III)(A)-(B).
- The notes' 13-40-110(1)(c), (1)(a)(II)(A) and (1)(d) are verbatim.
- The lease_row `edu-mandatory-mediation-co` exists and agrees on every point.
- **M4 (minor): citation.** The rule now cites 13-40-110(1)(a)(II)(A) and (1)(c) inline, but the citation field names only the page. Fix: append "; compare C.R.S. 13-40-110(1)(a), (1)(c)".
- "A private mediator is allowed" is a fair reading of "If a landlord decides to use a private mediator, the court must determine whether ...". OK.

**co-form-jdf250-claim-limits: OK; one minor point.**
- The quote matches Part 1 of JDF 250 R 1-24, including the stray space in "$7,500 .00". (Part 2's copy has "$7,500.00".)
- The 13-6-411(1) pointer is right: "two claims per month, eighteen claims per year, in the small claims court of any county", with the plaintiff's certification.
- **M5 (minor): the $7,500 pointer is incomplete.** The form's note covers "money, property, specific performance or cost to remedy a covenant violation". Section 13-6-403(1)(a) covers only debt, damage or the value of personal property, "exclusive of interest and costs". The covenant, replevin and specific-performance limits are in (1)(b)(II)-(IV). Fix: "$7,500 in 13-6-403(1)(a) (exclusive of interest and costs) and (1)(b)(II)-(IV) (covenant, replevin, specific performance)".
- Also minor, optional: the rule says the plaintiff "swears" the combined value is no more than $7,500. On the form, that limit is a "Note:" just above the declaration, not a separate sworn statement. Wording such as "is told the combined value cannot exceed $7,500, and swears they have not filed more than ..." follows the form more closely.
- Exception kept? 13-6-411(2) exempts only state-supported higher-education institutions, which doesn't matter for a landlord. Leaving it out is fine.

## Housekeeping

- All six rows, and the decision log heading, carry the date 2026-12-02. This session's system date is 2026-12-01. If the round 2 pass ran on December 1, correct last_checked. If not, ignore this.

## Summary

| Row | Result | Remaining |
|---|---|---|
| co-rule-503-a-small-claims-venue | OK | none |
| co-rule-509-b3-small-claims-property-manager | OK | M1, M2 (minor) |
| co-form-jdf248-venue-conflict | OK | M3 (minor) |
| co-rule-510-a-small-claims-no-discovery | OK | none |
| co-form-mandatory-mediation-odr | OK | M4 (minor) |
| co-form-jdf250-claim-limits | OK | M5 (minor) |

No serious errors. Under SOP rule 80 this was the last round. The minor fixes can be applied at sync without another round, and any row edited for them should be listed in the log's section 13 for a read against the statute at sync. All six rows still wait on the compiled rule text (Lexis) before VERIFIED, as their notes say.
