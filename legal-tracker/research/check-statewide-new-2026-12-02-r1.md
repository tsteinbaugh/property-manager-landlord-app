# Independent check, round 1: four new statewide rows (2026-12-02)

Rows checked (last four of `legal-tracker/research/staging/statewide-rules.csv`): `co-rule-398-c-county-civil-venue`, `co-rule-398-d-venue-objection-timing`, `co-rule-411-a-notice-of-appeal-bond`, `co-rule-306-a-time-computation`.

Sources read: `~/court-corpus-build/CO/rules/lexis/` crcp-398, crcp-411, crcp-306, crcp-304, crcp-355, crcp-359, small-claims-503 (crcp-6 present, not needed); `~/local-corpus-build/CO/_state/statutes/` (2026 C.R.S.) 13-6-103, 13-6-104, 13-1-124, 13-1-125, 13-6-307, 13-6-311, 13-6-411.5, 13-40-117, 13-40-118, 24-11-110.

## Quotes

All four quotes match the saved Lexis text word for word. I checked them by script after normalizing whitespace. The only difference is layout: the source puts "(3)" and "(A)" on separate lines, and the quote joins them as "(3)(A)". Rule 398(c)'s `[...]` marks where (c)(2)'s first sentence ends and (3) begins, and the elision is correct. Rule 411's note "(a) last amended October 10, 2013" matches the History line: later amendments touched only (b), in 2014, and (d), in 2025.

## Findings

### 1. co-rule-398-c-county-civil-venue: the (a) and (b) carve-outs are missing from `rule` (serious)

**What's wrong:** `rule` presents (c)(1) as governing "a landlord's money claim against a tenant" with no exception. The source opens (c)(1) with "Except as provided in sections (a) and (b) and subsections (c)(2) through (5)". The row folds (c)(2) and (c)(3) into `rule`, but (a), (b) and (c)(5) appear only in `notes` or not at all.
- **(a):** "All actions affecting real property shall be tried in the county in which the subject of the action, or a substantial part thereof, is situated." A landlord who joins rent or damages to an eviction (possession) is clearly under (a). Whether a money-only claim "affects real property" is not defined in the text. Leaving it to the courts is defensible, and so is the notes' reading that it doesn't. But `rule` has to say the question exists, because that open question is exactly what decides whether the property's county is available.
- **(c)(5):** "An action for tort may also be tried in the county where the tort was committed." A claim for damage the tenant did to the property may be framed in tort, which makes the property's county available. This bears directly on lesson 6.
- **(b)(1):** this covers statutory penalties, tried where the claim arose. It matters little for a landlord's own claim.

**Proposed fix:** add to `rule`, after the first sentence: "These general rules give way to the others in Rule 398: an action affecting real property, such as an eviction (including rent or damages claimed with it), is tried in the county where the property is (398(a)); whether a money claim alone 'affects real property' is for the courts. A tort claim, such as for damage to the property, may also be tried where the tort was committed (398(c)(5))."

### 2. co-rule-398-c-county-civil-venue: the consumer-contract definition is wider than the text (serious)

**What's wrong:** `rule` says "A lease to an individual primarily for a personal, family or household purpose". The source's condition (ii) does not attach the purpose to the lease generally. It reads: "(ii) the goods are purchased or leased, the services are obtained, or the debt is incurred, primarily for a personal, family, or household purpose". A real-property lease leases no "goods", and that wording is the reason the question is a real one for the courts. The paraphrase hides it, so a landlord would read the definition as plainly fitting a home lease.

The "$25,000 or less initially payable" figure also needs its anchor. The text says "the total amount initially payable under the lease ... does not exceed twenty-five thousand dollars". That means the whole lease, not the monthly rent: a 12-month lease at $2,500 a month ($30,000) would be outside the definition.

**Proposed fix:** "Rule 398(c)(3) defines a 'consumer contract' as a sale, lease or loan to a person other than an organization, where the goods are bought or leased, the services obtained, or the debt incurred primarily for a personal, family or household purpose, and the total amount initially payable under the lease is $25,000 or less. The definition speaks of goods, services and debt, not real property, so whether a residential lease is one is for the courts."

The "for the courts" statement itself is sound. The text doesn't settle it, because "lease" in the opening is general while (ii) names only goods, services and debt.

### 3. co-rule-398-c-county-civil-venue: the place-of-performance option and the consumer-contract rule (minor)

**What's wrong:** (c)(2) opens "Except as provided in subsection (3) of this section". (3)(B) says a consumer-contract action "shall be tried" only in the three listed counties, plus the nonresident and departing-defendant options. `rule` gives the place-of-performance option first and then "If it is, the case is tried where...". It never says the consumer-contract list replaces the earlier options.

**Proposed fix:** "If it is, the case is tried only where...". Alternatively, add "instead of the counties above".

### 4. co-rule-398-c-county-civil-venue: the complaint-facts requirement is narrowed (minor)

**What's wrong:** `rule` says "the complaint must state facts showing the county is proper". The source says "if the plaintiff fails to state facts in the complaint or by affidavit showing that the action has been commenced in the proper county ... the court may, upon its own motion or upon motion of any party, dismiss any such action without prejudice; however, if appropriate facts appear in the record, the court shall transfer the action to an appropriate county."

**Proposed fix:** "the facts showing the county is proper must be stated in the complaint or by affidavit; if they aren't, or they show the county is wrong, the court may dismiss without prejudice, but must transfer the case if the record shows the right county."

### 5. co-rule-398-c-county-civil-venue: (c)(3)(D), debt collectors, is left out of `rule` (minor)

**What's wrong:** the source says "Any debt collector covered by the provisions of the Federal 'Fair Debt Collection Practices Act' shall comply with the provisions of said Act set forth in 15 U.S.C. 1692 (i) concerning legal actions by debt collectors, notwithstanding any provision of this Rule." The notes' line that "a landlord collecting its own debt is generally not a 'debt collector', but a collection agency is" rests on a federal statute that wasn't read. Under SOP practice it is a lead, not a finding. It also leaves out the landlord's lawyer, who can be a debt collector.

**Proposed fix:** add to `rule`: "If the case is brought by a debt collector covered by the federal Fair Debt Collection Practices Act, that Act's venue rule (15 U.S.C. 1692i) applies notwithstanding Rule 398." In `notes`, mark the landlord and agency statement as unread until 1692 and 1692a are read.

### 6. co-rule-398-c-county-civil-venue: the out-of-state service wording, and "narrower" small claims (minor)

**What's wrong:**
- "service where the tenant now is" suggests service must be made out of state. 13-6-307(1) says county court process "runs to any county within the state and, when authorized by the Colorado rules of civil procedure, may be served outside the state". 13-1-125(1) allows personal service outside the state on "any person subject to the jurisdiction of the courts of Colorado ... in the manner prescribed by the Colorado rules of civil procedure".
- "In small claims, the venue rules are narrower" is not accurate. Rule 503(a) and 13-6-411.5(1) add counties that 398(c)(1) lacks (where a defendant is regularly employed, is a student, or has an office), and 13-6-411.5(2) and 503(a) add the property's county for security-deposit disputes. What small claims lacks is the plaintiff's-county and nonresident options.

The $25,000 statement is correct: 13-6-104(1) says "the debt, damage, or value of the personal property claimed does not exceed twenty-five thousand dollars". The long-arm statement is correct too: under 13-1-124(1) a cause of action "arising from" business transacted in Colorado, or from the "ownership, use, or possession of any real property situated in this state", submits the person to Colorado courts.

**Proposed fix:** "...power over a tenant who has left the state (13-1-124), proper service on the tenant, which may be made outside Colorado as the rules allow (13-6-307, 13-1-125), and a claim within the county court's $25,000 limit (13-6-104(1)). Small claims has its own venue list, with no plaintiff's-county or nonresident option."

### 7. co-rule-398-d-venue-objection-timing: co-defendants must join the motion (minor)

**What's wrong:** Rule 398(g) is left out. It says: "Where there are two or more plaintiffs or defendants, the place of trial shall not be changed unless the motion is made by or with the consent of all of the plaintiffs or defendants, as the case may be." Leases with co-tenants are common, so the qualifier matters.

**Proposed fix:** add "Where there are two or more defendants, venue is changed only on a motion made by or with the consent of all of them (398(g))", and cite 398(g).

### 8. co-rule-398-d-venue-objection-timing: waiver, timing and default wording (minor)

**What's wrong:**
- The waiver is stated only for the (d)(1) objection. (d)(2) has its own: "Unless such motions are filed as prescribed herein the right to have venue changed on said grounds is waived."
- "until 10 days before trial" should read "any time before ten days prior to the date fixed for trial".
- "A defendant who doesn't appear raises nothing" is a gloss the text doesn't contain.
- Rule 355(a)'s venue check applies to the default entered on the appearance date, when "the defendant has filed no answer or fails to appear". Rule 355(c), default for not appearing at trial, has no such check. `rule` says "before a default judgment" without limit.
- "(or transfer if the record shows the proper county)" drops "shall": the court must transfer.
- The quote doesn't include the 355(a) text or 398(c)(3)(C), though the citation lists both. That is acceptable, since 355(a) has its own row and 398(c)(3)(C) is quoted in the 398(c) row, but say so in `notes`.

**Proposed fix:** "...may be made on that date or at any time before 10 days before the trial date; a late motion on these grounds is also waived. Before entering a default judgment on the appearance date against a defendant who hasn't answered or appeared, the judge must be satisfied venue is proper under Rule 398(c) (Rule 355(a)). In a consumer-contract case the court may dismiss on its own for improper venue, without prejudice, but must transfer the case if the record shows the proper county."

### 9. co-rule-411-a-notice-of-appeal-bond: the new-trial extension of the 14 days is missing (serious)

**What's wrong:** `rule` states the 14-day appeal deadline with only the mailing exception. Both sources extend it:
- Rule 359(b): "A motion for new trial (which must be in writing) may be made within 14 days of entry of judgment and if so made the time for appeal shall be extended until 14 days after disposition of the motion. Only matters raised in said motion shall be considered on appeal."
- C.R.S. 13-6-311(1)(b): "If a motion for new trial is made within fourteen days, the time for appeal shall be extended until fourteen days after disposition of the motion, but only matters raised on the motion for new trial shall be considered on an appeal thereafter."

A landlord counting from the judgment could wrongly treat a tenant's appeal as late.

**Proposed fix:** add "A written motion for new trial made within 14 days of the judgment extends the time to appeal to 14 days after the motion is decided, and the appeal is then limited to the matters raised in the motion (Rule 359(b); C.R.S. 13-6-311(1)(b)). A motion for new trial isn't required to appeal (359(a))." Add 359(b) and 13-6-311(1) to the citation.

### 10. co-rule-411-a-notice-of-appeal-bond: "and controls" for evictions, and the bond for indigent appellants (minor)

**What's wrong:**
- 13-40-117(1) says the appeal goes "as in other cases tried before the county court, with the additional requirements provided in this article". It adds requirements; it doesn't say it "controls". The best-known addition is in 13-40-118: in an appeal from a judgment founded on 13-40-104(1)(d), "the defendant, at the time of the filing thereof, shall deposit with the court the amount of rent found due ... Unless such deposit is made, the appeal is not perfected." 13-40-117(3) adds that the appellee can ask for an additional undertaking.
- The bond is stated as required in every case. The annotations (Bell v. Simpson; O'Donnell) say an indigent appellant allowed to proceed in forma pauperis need not post it. That is case law, not yet read, so it shouldn't be stated as fact. But the row shouldn't imply the rule has no exception either.

**Proposed fix:** replace the last sentence with "In an eviction, the eviction statute adds its own requirements (C.R.S. 13-40-117 to 13-40-118; for example, a tenant appealing an eviction for unpaid rent deposits the rent found due)." In `notes`, list the indigent-bond cases as to be read before the row states anything about them.

### 11. co-rule-306-a-time-computation: 24-11-110 is described a little narrowly (minor)

**What's wrong:** `rule` says the statute "continues a filing, appearance or return due on a day the office is closed". The statute applies "on any day when the public office concerned is closed, or on a Saturday". It covers any public office of the state or of a political subdivision, and an official's required act or duty as well as filings, appearances and returns. These "shall neither be abated nor defaulted, but the same shall stand continued to the next succeeding full business day at such public office at the same time and place." The destination ("the next full business day at that office") is the useful part and is missing.

**Proposed fix:** "A state statute also says a filing, appearance or return due at a public office on a day that office is closed, or on a Saturday, isn't lost or defaulted but is continued to the office's next full business day (C.R.S. 24-11-110)."

The rest of the row is supported. That includes the statement that a weekday court closure is a legal holiday under 306(a)(2): "any other day except Saturday or Sunday when the court is closed".

## Other checks

- **Research or process words in `rule`:** none in any of the four rows. Citations such as "Rule 398(c)(3)" and the "is for the courts" phrase are allowed.
- **"For the courts" statements:** only in the 398(c) row. The consumer-contract one is a real open question (finding 2). The real-property one is placed only in `notes` (finding 1).

## Result

Three serious errors (findings 1, 2 and 9) and eight minor ones.
