# Independent check, round 3: refiling and two pilot-miss rows (2026-12-02)

New reader; earlier check reports and the decision log were not read. Read only; no CSV edited.

Sources read whole: C.R.S. 13-6-411.5, 13-1-124, 13-1-125, 13-80-111, 13-80-118 (crs2026-title-13.txt); 38-12 part 1 headings (crs2026-title-38.txt, to confirm the 38-12-101 to -106 range); C.R.C.P. 503, 504, 512, 515, 304 (court-corpus-build/CO/rules/lexis/).

No Serious findings. One row is clean; the other two have Minor findings.

## 1. `crt-co-refile-after-venue-dismissal` (statutes-federal.csv)

**Clean.** Every sentence matches 13-80-111(1)-(2). The quote is word for word, the citation is right, and the effective date (1986-07-01) matches the source note. The cautious points (whether the dismissal counts, when the 90 days starts, other states' law) are labeled as cautions and claim nothing the statute doesn't say. Leaving out the personal representative clause drops no condition that matters to a living landlord.

## 2. `co-rule-small-claims-tenant-residence-unknown` (statewide-rules.csv)

Quotes match the sources word for word, and the citations and effective date (2008-11-13, 503(a)'s latest amendment) are right.

**Minor 2a: the parenthetical narrows the statute's exception.** 13-6-411.5(2) names "claims for the recovery of a security deposit **or for damage to property arising from a landlord-tenant relationship**" as examples of actions arising under part 1 of article 12 of title 38. The row's parenthetical names only the deposit dispute, then "other claims under C.R.S. 38-12-101 to -106". A landlord with a damage claim (the pilot's own case) can't tell from this that the statute names damage claims. The range 38-12-101 to -106 is correct.

Replace:
> (a security deposit dispute, and under the statute's broader wording other claims under C.R.S. 38-12-101 to -106; 13-6-411.5(2); 503(a); see the venue check row)

with:
> (a security deposit dispute under Rule 503(a); the statute's broader wording also reaches actions arising under C.R.S. 38-12-101 to -106, naming claims for damage to property arising from a landlord-tenant relationship; 13-6-411.5(2); see the venue check row)

## 3. `co-rule-small-claims-tenant-left-state-after-filing` (statewide-rules.csv)

**Minor 3a: Venue section, a qualifier is dropped.** "worked, studied or had a business office" drops the statute's "at an institution of higher education" (13-6-411.5(1); 503(a)), and "worked" stands in for "is regularly employed". Replace:
> venue depends on where the tenants lived, worked, studied or had a business office on the day the claim was filed

with:
> venue depends on where the tenants resided, were regularly employed, were students at an institution of higher education, or had an office for the transaction of business on the day the claim was filed

**Minor 3b: Service section, 304(e) is missing two conditions.** 304(e) applies only when personal service under (d) can't be made **and** "service by publication or mail is not otherwise permitted under section (f)". The court must also find that delivery to that person is "appropriate under the circumstances" as well as reasonably calculated to give actual notice. The row drops both. The notes say the first was left to the rule on purpose, but the row's sentence reads as the complete test. (In a money claim, (f) usually allows no mail or publication, so the first condition is usually met.) Replace:
> If personal service can't be made, you may ask the court, by a motion supported by the server's affidavit, to order substituted service. The court orders it if satisfied that due diligence was used, that further attempts would be to no avail, and that delivery to the person named is reasonably calculated to give the tenant actual notice (304(e)).

with:
> If personal service can't be made, and service by mail or publication isn't otherwise allowed under 304(f), you may ask the court, by a motion supported by the server's affidavit, to order substituted service. The court orders it if satisfied that due diligence was used, that further attempts would be to no avail, and that delivery to the person named is appropriate under the circumstances and reasonably calculated to give the tenant actual notice; the papers are also mailed to the tenant's address or addresses given in the motion (304(e)).

**Minor 3c: Time limits section, a concealment qualifier is dropped.** 13-80-118's second sentence stops the clock for a concealment after the claim arose only "while not subject to service of process". The row's "or concealed" leaves this out. Replace:
> Colorado's time limits are paused only while the tenant is out of state and not subject to service of process, or concealed (13-80-118; see the absence row)

with:
> Colorado's time limits are paused only while the tenant is out of state and not subject to service of process, or concealed (after the claim arose, only while also not subject to service of process) (13-80-118; see the absence row)

**Minor 3d: Reach section, "arising from it" is ambiguous.** 13-1-124(1)(c) reaches a "cause of action arising from [...] the ownership, use, or possession" of the property, not one arising from the property itself. Replace "for a claim arising from it (13-1-124(1)(c))" with "for a claim arising from that ownership, use or possession (13-1-124(1)(c))".

**Minor 3e: quote cuts without "[...]".** The 13-6-411.5 quote runs from (1) straight to (3) with (2) left out unmarked. Replace "transaction of business. (3): If a defendant" with "transaction of business. [...] (3): If a defendant". Three quotes also end before their provisions do, without a marker. Add " [...]" after:
- "not a party to the action." in the 304(c) quote,
- "at the request of the plaintiff." in the 504(c)(3) quote,
- "for good cause shown." in the 512(a) quote.

**Minor 3f: effective date.** Other rows in this file give the latest amendment of the cited text (for example, `co-rule-304-k-service-26-weeks` 2022-01-06). This row cites 304(g), which was amended effective April 17, 2020 ((g)(1), (3)-(6), per 304's history), and 304(d)(1), amended June 21, 2012. Both are later than 2008-11-13. Replace `2008-11-13` with `2020-04-17`.

Everything else in row 3 matches the cited text: the 15-day service rule, refusal as service, certified-mail reissue, 304(c)-(d)(1), 304(g) proof, 515(a) default proof and venue check, 512(a), 13-1-125(1), and 13-80-111.
