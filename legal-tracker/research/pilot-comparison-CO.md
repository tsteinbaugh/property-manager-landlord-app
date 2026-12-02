# Court research, Phase 3: the pilot against Taylor's real case (Colorado)

*Drafted 2026-12-02 by Claude Code for Taylor. `docs/court-research.md`, "Phase 3: pilot". It doesn't change any CSV and nothing here is committed.*

This report walks through Taylor's small claims case one step at a time. At each step it shows what the pilot rows say, whether they match what happened, and where they miss or differ. Every legal statement points to a row id (rows are in `legal-tracker/research/staging/*.csv`) or to the decision log (`decision-log-CO.md`). It reports what the rows show was open to him. It doesn't advise him on what to do.

## The facts used

From CLAUDE.md ("Taylor's real-world lessons", item 6) and `needs-taylor.md` ("Taylor's answers, 2026-12-02 morning"):

- He brought a small claims case in Weld County Court for unpaid rent and damage to the rental. It wasn't a deposit claim.
- The former tenants had moved to Florida before the claim was filed.
- They didn't appear.
- No mediator met with him on the trial day.
- The magistrate ended the claim for venue. She said a security deposit dispute would be an exception, but a claim beyond the deposit isn't.

**Unknown, and not guessed at here:**

- which guide, form or clerk's advice he used to pick the county;
- how he served the tenants;
- how the claim was ended (dismissal with or without prejudice, or some other order);
- the filing date;
- whether he or his LLC was the plaintiff;
- what he marked on the JDF 250 venue question.

**Which rules this checks against.** The rows read the rules as they stand now:

- the compiled rules on Lexis, current through October 12, 2026;
- the JDF 248 guide, revised December 14, 2023;
- JDF 250, revised January 2024;
- the 19th JD small claims handout, revised June 2025.

Lesson 6 is dated October 2026. If the case was filed earlier, an older version of the handout or forms may have applied. Rule 503(a)'s venue wording dates from 2008, so that rule was the same either way.

## 1. Step by step through the case

### Step 1: choosing the court and the county

**What the rows say**

- **Small claims venue is set by statute, as of the filing date.** A case must be filed in a county where, when the claim is filed, any defendant:
  - lives,
  - is regularly employed,
  - is a student at an institution of higher education, or
  - has an office for the transaction of business.

  Rows: `crt-co-small-claims-venue` (C.R.S. 13-6-411.5(1)) and `co-rule-503-a-small-claims-venue` (C.R.C.P. 503(a)). The statute row's notes say that former tenants who live and work only in Florida have no Colorado county under (1).
- **Rule 503(a)'s exception is narrower than the statute's.** Since Rule Change 2008(17), the rule lets only two kinds of case be filed where the property is: a restrictive-covenant case and one "arising from a security deposit dispute". The 2001 wording, "arising from a landlord/tenant relationship", was struck (`co-rule-503-a-small-claims-venue`, notes).
- **The statute's exception, 13-6-411.5(2), is broader.** It covers "actions arising under part 1 of article 12 of title 38" (C.R.S. 38-12-101 to -106: security deposits, late fees, and pet deposits and pet rent). That includes claims "for damage to property arising from a landlord-tenant relationship". But such an action may be brought only where "the defendant's property that is the subject of the action is situated". The statute controls (`co-rule-503-a-small-claims-venue`; `crt-co-small-claims-venue`).
- **A rent claim isn't covered by the exception.** It goes where a defendant lives, works, studies or has a business office, not where the rental is (`co-rule-503-a-small-claims-venue`).
- **The damage claim is an open question.** Whether a landlord's own claim for damage to the rental can use the property-county exception "is for the courts". The words "the defendant's property" cut against it, because in a landlord's suit the rental is the plaintiff's property. The cautious course is to file where a defendant lives, works, studies or has a business office (`co-rule-503-a-small-claims-venue`; `crt-co-weld-sc-unserved-moved-defendant`, notes; decision log, "The out-of-state venue finding", item 2).

**What the guides and forms say**

- **The JDF 248 Guide to Small Claims is wrong on this.** It says: "File in the county where the Defendant lives, works, or where the property is located." The guide doesn't limit the property county to any kind of claim, and it leaves out business office and student. The statute and Rule 503(a) both control over it (`co-form-jdf248-venue-conflict`).
- **JDF 250 states the rule correctly.** Its item 2 asks, under penalty of perjury, whether a defendant lives, works, has a business office or studies in the county, or whether real property in the county is the subject of a restrictive-covenant or security deposit dispute (`co-form-jdf250-venue-oath`; Rule 506(a) requires the form, `co-rule-506-a-small-claims-forms-required`).
- **The Judicial Branch's "Opening a Case" page also states the rule correctly** (`co-form-small-claims-limit-and-venue-guide`).
- **The 19th JD handout says nothing about venue at filing.** The only thing it says about a moved defendant is "the case may need to be transferred to that new county". It doesn't cover a defendant who has left Colorado. No small claims rule (501-521) provides for a transfer (`crt-co-weld-sc-unserved-moved-defendant`).

**Against what happened.** The rows would have said that a small claims case in Weld County couldn't be based on where the rental was for the rent part. For the damage part, they would have flagged it as unsettled and given the cautious course of not relying on the property county. That matches the ruling.

**Miss or difference.** Two of the four documents a landlord might read before filing would have pointed toward the property's county:

- the JDF 248 guide ("or where the property is located");
- the Weld handout, which mentions only a move to another county and suggests a transfer.

The rows flag both and say the statute and rule control. Whether either one played a part in Taylor's choice is unknown.

There's no row for the plain statement a landlord most needs here: when no defendant has a Colorado county under 13-6-411.5(1), small claims isn't available for rent. The rows contain everything needed to reach that conclusion (`crt-co-small-claims-venue`, notes), and the decision log says the Legal Tracker should run that check ("The Legal Tracker rule this supports"). But no single row states it as a check to run before filing. See miss 1.

### Step 2: filing (form, fee, e-filing or paper)

**What the rows say**

- **Form.** Claims must be filed on the forms appended to the small claims rules, signed under penalty of perjury. The claim form is JDF 250 (`co-rule-506-a-small-claims-forms-required`; `co-form-jdf250-venue-oath`).
- **The form's other questions.** JDF 250 also has the plaintiff swear that:
  - the claim is $7,500 or less;
  - they've filed no more than 2 small claims in that county this month and no more than 18 this year;
  - and it asks whether the defendant is in military service.

  Rows: `co-form-jdf250-claim-limits`; `crt-co-small-claims-limit` (C.R.S. 13-6-403); `crt-co-small-claims-filing-cap` (13-6-411(1)).
- **Fee.** $31 for a claim up to $500, and $55 for $500.01 to $7,500 (`co-form-fees-small-claims`, NEEDS_REVIEW; Judicial Branch fee list, January 2025).
- **E-filing or paper.**
  - Under 19th JD AO 13-06, a party without a lawyer files on paper and the clerk scans it in (`crt-co-weld-ao-13-06-county-civil-efile`).
  - The statewide E-Filing for Non-Attorneys page limits non-attorney e-filing to domestic relations and eviction cases (`crt-co-weld-clerk-no-email-fax`, notes).
  - The Weld clerk takes no email or fax filings (`crt-co-weld-clerk-no-email-fax`).
- **Who may appear for an LLC.** A for-profit corporation appears through a full-time officer or full-time employee. Any other entity, which on its terms covers an LLC, appears through an active member or full-time employee (`co-rule-509-b1-small-claims-entity-rep`; `crt-co-small-claims-representation`).

**Against what happened.** Taylor's account doesn't cover filing, so the rows can't be checked against it. Nothing in them conflicts with the facts.

**Miss or difference.** No row names small claims when it describes how a self-represented party files in Weld. It takes two rows read together to get there: AO 13-06 covers "all Weld County Court civil cases", and the statewide page allows non-attorney e-filing only in domestic relations and eviction cases. That leads to paper filing. It's minor, but a landlord reading one row at a time could miss it. See miss 6.

### Step 3: serving tenants who live in another state

**What the rows say**

- **A small claims defendant can be notified two ways:** by certified mail, return receipt requested, or by personal service, "as provided by the rules" (`crt-co-small-claims-service`, C.R.S. 13-6-415).
- **Personal service.** It follows C.R.C.P. 304(c), (d) and (e). Any person 18 or older who isn't a party may serve, "within the United States or its Territories" (`co-rule-504-a-small-claims-service-15-days`; `crt-co-weld-sc-service-advice`). The 2001 bar on a party's family member serving was removed in 2006 (same rows).
- **Certified mail.** The clerk sends it within 3 days after filing, to "the address supplied or designated by the plaintiff", return receipt to be signed by the addressee only. Service is complete on delivery or refusal (`co-rule-504-a-small-claims-service-15-days`).
- **Deadline.** Either way, service must be at least 15 days before trial (same row).
- **The Weld handout** says certified mail "usually doesn't work" and that personal service is better (`crt-co-weld-sc-service-advice`).
- **Colorado courts can reach the tenants, and they can be served out of state.**
  - A former tenant who used or possessed a Colorado rental is subject to Colorado courts for claims arising from it (`crt-co-long-arm-real-property`, C.R.S. 13-1-124(1)(c)).
  - Personal service outside Colorado has the same effect as service inside it (`crt-co-service-outside-state`, 13-1-125(1)).
  - Whether due process limits reach a particular case is for the courts (`crt-co-long-arm-real-property`).
- **Being reachable doesn't fix venue.** This is personal jurisdiction, a separate question from venue. It "does not pick a county or override the small claims venue rule" (`crt-co-long-arm-real-property`, notes).

**Against what happened.** How Taylor served the tenants is unknown. The rows would have told him that personal service in Florida by any adult non-party is allowed under the rule. They would also have told him that proper service still wouldn't make Weld County a proper small claims venue for rent. That fits the outcome: the case ended for venue, not service. The rows don't say whether service was challenged.

**Misses and differences**

- **The certified-mail question has a stale answer.** `crt-co-small-claims-service` says in its notes: "Whether certified mail may go out of state is in the small claims rules (C.R.C.P. 503; court-rules agent)". The rule involved is 504, not 503. And 504(c)(1)'s text, now in `co-rule-504-a-small-claims-service-15-days`, sends the mail to the address the plaintiff supplies with no in-state limit. The notes should say so. See miss 3.
- **The JDF 248 service row still quotes the repealed text.** `co-form-jdf248-service-15-days-not-self` (NEEDS_REVIEW) quotes the 2001 Rule 504(b)(1) wording, including "NOT A MEMBER OF THE FAMILY OF A PARTY", as the rule that controls. Lexis review B found that text was replaced in 2006, and three other rows were corrected, but this one wasn't. It would mislead a landlord about who may serve. See miss 2.
- **The guide points to the wrong sheriff for an out-of-state tenant.** JDF 248 says to "Contact the Sheriff's office in the county where the Defendant lives or works". For a tenant in Florida that would be a Florida sheriff. No row covers Florida's service practice, and Florida law wasn't researched (decision log, "The out-of-state venue finding", item 5). Under the Colorado rule, any adult non-party may serve anywhere in the United States, so this is a difference in how the guide reads, not a gap in the rule.

### Step 4: the trial day (mediation, magistrate)

**What the rows say**

- **Schedule.** Weld small claims trials are on Tuesdays and Thursdays, in person, in Division C at 1:15 p.m. Plan on 4 hours (`crt-co-weld-sc-trial-days`).
- **Mediation.** The handout says: "On the day of the trial, you will be required to meet with the other party to negotiate. If a mediator is available, you will do this with a mediator." The mediators are volunteers, and mediation is free (`crt-co-weld-sc-trial-day-mediation`).
- **Statewide.** No statewide rule requires or bars trial-day mediation in small claims (same row, notes). The Judicial Branch page says the clerk may order mediation before trial (`co-form-small-claims-limit-and-venue-guide`, notes).
- **Magistrates.**
  - Statewide, a party may object in writing to a magistrate and have a judge instead (`crt-co-small-claims-procedure`, C.R.S. 13-6-405(4)).
  - The time limit (7 days before the first trial date, C.R.C.P. 511(b)) and the rule that a small claims magistrate needs no consent (C.R.M. 8(b)(1)(C)) are only in the Denver row (`crt-co-den-lr-8-magistrates`). They aren't in any Weld or statewide row.
  - Whether a magistrate hears Weld small claims is one of the open clerk questions in `needs-taylor.md`.

**Against "no mediator".** The handout's meeting is with "the other party", and a mediator is used only "if a mediator is available". With the tenants absent, there was no one to meet. So "no mediator met with him" doesn't conflict with the row; the handout's condition simply never arose.

**Miss or difference.** The row doesn't say what happens to the trial-day meeting when the defendant doesn't appear, because the handout doesn't say. That's a gap in the source, not an error in the row. The difference is explained.

**Against "the magistrate".** Taylor's case was heard by a magistrate (CLAUDE.md, lesson 6). That's consistent with Division C, where the money memo also places a magistrate (`crt-co-weld-money-magistrate-consent`). Taylor's account isn't an official source, so it doesn't settle the clerk question on its own. It does show the Weld small claims rows leave out a step that happened.

**Miss.** The Weld small claims rows don't say that a magistrate may hear the case, or that a party can object in writing 7 days before the first trial date. Lexis review C drafted that sentence and held it back only because no saved Weld source names a small claims magistrate. See miss 4.

### Step 5: the tenants not appearing

**What the rows say**

- **When default is possible.** If the defendant files no response or doesn't appear, the court may enter judgment. Three conditions must be met first:
  - the plaintiff proves proper service at least 15 days before trial;
  - the court is satisfied that venue is proper under Rule 503;
  - the court may also require evidence supporting the claim.

  The judgment is never for more than the claim asked for (`co-rule-515-a-small-claims-default-venue`; Weld's version in `crt-co-weld-sc-response-fees`).
- **Not appearing doesn't waive the venue objection.** Only a defendant who "appears and defends ... on the merits at trial" is deemed to have waived it. A defendant who doesn't appear hasn't consented, and the court checks venue before any default (`co-rule-503-b-small-claims-consent-venue`; `crt-co-small-claims-venue`, 13-6-411.5(3)).
- **Military-service affidavit.** Before any default judgment, the plaintiff must file an affidavit saying whether the defendant is in military service (`crt-co-scra-default-affidavit`, 50 U.S.C. 3931).

**Against what happened.** The tenants didn't appear, so they didn't waive the objection. The court had to check venue on its own before entering a default. The rows get this right, and they explain why the magistrate raised venue with no one there to object. The decision log said the same before Taylor's answers came in (needs-taylor, 2026-12-02 morning: "the magistrate raised venue without the tenants there to object or waive it").

**Miss or difference.** None found. Whether a military-service affidavit was filed is unknown and didn't decide the outcome.

### Step 6: the venue ruling

**What the rows say**

- **The rent part.** A small claims rent claim filed in the property's county, when no defendant lives, works, studies or has a business office there, "can be ended for venue (Rule 515(a) has the court check venue even on a default)" (`co-form-jdf248-venue-conflict`; `co-rule-515-a-small-claims-default-venue`, notes: "the magistrate must check venue and can end a rent claim filed in the property's county, and possibly a damage claim").
- **The damage part.** Whether it can use 13-6-411.5(2) "is for the courts" (`co-rule-503-a-small-claims-venue`).

**Against what happened**

- **The magistrate's words match the current Rule 503(a) almost exactly.** She said a security deposit dispute is the exception and a claim beyond the deposit isn't. The rule's exception is "arising from a security deposit dispute" (`co-rule-503-a-small-claims-venue`). The rows predicted the rent part of the ruling.
- **On the damage part, the rows don't say she was right or wrong.** The statute's (2) names claims "for damage to property arising from a landlord-tenant relationship", which is broader than the rule. But it ties the place to "the defendant's property". Taylor confirmed the claim included damage to the rental, so this open question touched his case (`needs-taylor.md`, 2026-12-02 morning). The rows leave it to the courts, and that's still where it stands. Her ruling follows the rule's text and the rows' cautious course. Whether a court would read the statute's broader words differently for a landlord's damage claim isn't something the rows can answer.
- **The rows separate jurisdiction from venue.** Even though Colorado courts can reach the tenants (`crt-co-long-arm-real-property`), that doesn't give small claims a county (same row, notes). That fits a venue-only ruling.

**Misses**

- **Nothing on what a venue ending means.** No row covers:
  - whether a small claims case ended for venue is dismissed with or without prejudice;
  - whether it can be refiled;
  - whether that ending is a judgment that can be appealed.

  The rows do say that no small claims rule provides for a transfer (`crt-co-weld-sc-unserved-moved-defendant`, notes). The county court rule on dismissal without prejudice for venue, 398(c)(3)(C), is in `co-rule-398-c-county-civil-venue`. But it covers consumer-contract cases in county court, not small claims. How Taylor's claim was ended is unknown, so this can't be compared yet. See miss 5.
- **The appeal row covers judgments only.** `crt-co-weld-sc-default-set-aside-appeal` and `co-rule-519-small-claims-appeal` give the appeal path: notice and bond within 14 days, docket in district court within 35 days (C.R.S. 13-6-410; C.R.C.P. 411(a)). Neither says whether a venue dismissal counts as a judgment that can be appealed. That question is for the courts. See miss 5.

### Step 7: what was open to him next, as the rows state it

None of these is a recommendation. Each is a route the rows describe, with its conditions and open questions.

**a. A county court civil case, outside small claims, up to $25,000**

- **Venue.** Rule 398(c)(1) says that if the defendant is a nonresident of Colorado, the case "may be tried in any county in which the defendant may be found in this state, or in the county designated in the complaint" (`co-rule-398-c-county-civil-venue`). The same nonresident clause appears in the consumer-contract subsection, 398(c)(3)(B). So it applies even if a residential lease is a "consumer contract", which is itself for the courts (same row).
- **Other venue rules that point to the rental's county.** An action on a contract may also be tried where the contract was to be performed (398(c)(2)). A tort claim may be tried where the tort happened (398(c)(5)). Whether a money claim alone "affects real property" under 398(a) is for the courts (same row).
- **The row's status.** It is NEEDS_REVIEW: round 1 fixes were applied, but there's been no second check.
- **Other conditions the row names:**
  - the court's power over the tenant (`crt-co-long-arm-real-property`);
  - personal service, which may be outside Colorado (`crt-co-service-outside-state`; Rule 304(c));
  - the $25,000 limit (`crt-co-county-court-civil-limit`).
- **Venue is checked before a default here too** (`co-rule-355-a-default-venue-check`, Rule 355(a)). A tenant who objects must move on the appearance or answer date, or the objection is waived (`co-rule-398-d-venue-objection-timing`, NEEDS_REVIEW).
- **In Weld, a money case runs this way:**
  - It is heard first in Division C before a magistrate. A magistrate default judgment needs every party's waiver of a judge, and county court never treats silence as consent. How Weld gets a non-appearing defendant's waiver is an open clerk question (`crt-co-weld-money-magistrate-consent`).
  - Supporting documents must be on file before the summons return. The magistrate reviews venue and service before judgment (`crt-co-weld-money-documents-and-review`).
  - The original lease is required. An electronic lease is treated as a lost original (`crt-co-weld-money-original-contracts`).
  - The summons return is a non-appearance event (`crt-co-weld-civil-return-nonappearance`).
  - Alias and pluries summonses must issue within 28 days, inside Rule 304(k)'s 26-week limit (`crt-co-weld-money-alias-pluries`; `co-rule-304-k-service-26-weeks`).
- **Fees.** $95, $115 or $145 by amount (`co-form-fees-county-civil-money`, NEEDS_REVIEW).
- **An LLC plaintiff.** It may appear through an officer if it has no more than three owners and the amount is $15,000 or less (`crt-co-closely-held-entity-rep`).

**b. Small claims again**

For rent, the rows show no Colorado county while no defendant lives, works, studies or has a business office in Colorado (`crt-co-small-claims-venue`). For damage, the open question in Step 6 still applies.

**c. A collection agency**

An assignee can't bring a small claims case (`co-rule-509-a-small-claims-real-party`; `crt-co-small-claims-representation`). A debt collector may sue only where the consumer signed the contract or now lives (`crt-co-fdcpa-collector-venue`, 15 U.S.C. 1692i(a)). The Colorado collection agency law doesn't reach a landlord collecting its own debt in its own name (`crt-co-collection-agency-own-debt`).

**d. Suing in Florida**

Not researched (decision log, "The out-of-state venue finding", item 5).

**e. Time limits**

- Rent: six years from each due date (`crt-co-limitations-rent`).
- Damage: two or three years depending on how it's pleaded, which is for the courts. The cautious course is two years from discovering the damage (`crt-co-limitations-damages`).
- Don't count on tolling while the tenants are out of state (`crt-co-limitations-absence-tolling`).

**f. Appeal of the small claims ruling**

Notice and bond within 14 days (`co-rule-519-small-claims-appeal`; `crt-co-weld-sc-default-set-aside-appeal`). Whether a venue ending can be appealed isn't stated (miss 5).

**Against what happened.** Taylor's notes list Florida small claims, a Colorado civil case and collections as what he's weighing (CLAUDE.md, lesson 6). The rows cover two of the three: the Colorado county court route (a) and collections (c). They don't cover Florida (d).

**Miss or difference.** The county court route rests on `co-rule-398-c-county-civil-venue` and `co-rule-398-d-venue-objection-timing`, both still NEEDS_REVIEW after one check round. They're the rows this comparison leans on most for what was open next. See miss 7.

## 2. Misses, as a list

1. **No single "check venue before filing" row for a former tenant.** The conclusion is spread across `crt-co-small-claims-venue`, `co-rule-503-a-small-claims-venue` and the decision log.

   **Proposed row** (statewide, topic `venue-moved-tenant`): "Before a small claims filing, compare each defendant's county of residence, regular work, school or business office on the filing date with the court's county (C.R.S. 13-6-411.5(1); C.R.C.P. 503(a)). If no defendant has one in Colorado, a claim for rent can't be brought in Colorado small claims. Whether a damage claim can use the property county under 13-6-411.5(2) is for the courts; the cautious course is not to rely on it. The court checks venue even if the tenant doesn't appear (Rule 515(a))." Quote 13-6-411.5(1)-(3). The lease library has no row on small claims venue either (`crt-co-small-claims-venue`, notes); that's a possible education row, to propose as a targeted fix at the merge.

2. **`co-form-jdf248-service-15-days-not-self` quotes the repealed 2001 Rule 504(b)(1)**, including the family-member bar, as controlling.

   **Fix:** replace that passage, rather than adding to it, with the current 504(b) and 304(c) text, as already done in `crt-co-weld-sc-service-advice`. The guide's sheriff-or-process-server advice is narrower than the rule (any adult non-party, anywhere in the United States). The rule controls.

3. **`crt-co-small-claims-service` notes give a stale pointer** ("C.R.C.P. 503; court-rules agent") for whether certified mail may go out of state.

   **Fix:** point to `co-rule-504-a-small-claims-service-15-days`. Say that 504(c)(1) sends the mail to "the address supplied or designated by the plaintiff", with no in-state limit in the text. Say that personal service may be made anywhere in the United States (304(c)).

   **Related stale notes:**
   - `co-rule-503-b-small-claims-consent-venue`, `co-rule-515-a-small-claims-default-venue`, `co-rule-511-a-small-claims-no-jury` and `co-rule-519-small-claims-appeal` still say Rule Change 2006-04 is "listed but not saved". It was saved on 2026-12-02 (a81a1dd).
   - `co-rule-504-a-small-claims-service-15-days` still says "Read Rule Change 2006-04 ... before relying on any part of Rule 504" ahead of its own later correction.
   - `crt-co-fdcpa-collector-venue` says county court venue's rule "is not yet read". Rule 398 has been read (`co-rule-398-c-county-civil-venue`).

   These are the same pattern Lexis review C warned about: a correction tacked onto a stale passage.

4. **No row on the small claims magistrate for Weld, or statewide.** Taylor's case was heard by a magistrate.

   **Proposed statewide row** (topic `small-claims-procedure`): "A small claims magistrate needs no party's consent, but a party may object in writing at least 7 days before the first scheduled trial date and have the case heard by a judge (C.R.S. 13-6-405(4); C.R.C.P. 511(b); C.R.M. 8(b)(1)(C), 3(f)(3)). The magistrate's judgment is the court's and is appealed the same way (C.R.M. 9)." Quote it from the saved Lexis pages, as `crt-co-den-lr-8-magistrates` does. Point the Weld small claims rows to it.

   The Weld clerk question stays open. Taylor's case is consistent with a magistrate, but it isn't an official source.

5. **No row on how a small claims case ended for venue is closed.** That means dismissal with or without prejudice, refiling, and whether the ending can be appealed.

   **Proposed:** read Rules 501-521 (saved, Lexis) and 13-6-401 to -417 for any dismissal, transfer or refiling text. Draft a row that says what they say. If they say nothing, the row says that, and that the effect of a particular order is for the courts. With Taylor's order in hand, the comparison can be finished. How the claim was ended is unknown.

6. **No row names small claims when stating how a self-represented party files in Weld.**

   **Fix:** add a sentence to `crt-co-weld-ao-13-06-county-civil-efile` or `crt-co-weld-clerk-no-email-fax`: AO 13-06 covers all Weld County Court civil cases, small claims included, and non-attorney e-filing is limited to domestic relations and eviction cases, so a self-represented small claims plaintiff files on paper. First confirm that the order's "civil" includes the small claims division. AO 13-06 paragraph 1 is to be read for that.

7. **The county court route rests on rows still in review.** `co-rule-398-c-county-civil-venue` and `co-rule-398-d-venue-objection-timing` have had one check round.

   **Fix:** run round 2 (SOP rule 80) before these rows are used to describe what was open after a small claims venue ending.

8. **Not misses, but explained differences:**
   - "No mediator": the Weld handout's meeting is with the other party, with a mediator only if one is available. The tenants didn't come (`crt-co-weld-sc-trial-day-mediation`). The handout is silent on a defendant who doesn't appear. If the row is touched again, it could say so.
   - The JDF 248 and Weld handout wording: both flagged, with the higher rule controlling (`co-form-jdf248-venue-conflict`; `crt-co-weld-sc-unserved-moved-defendant`).
   - The damage-claim question: left for the courts. The ruling follows the rule's text and the cautious course.

## 3. Usage and time per court

### Sources

- Commit times: `git log --format='%h %ad %s' --date=iso`, court research track, in Mountain time.
- The first and last fetch time in each court's `~/court-corpus-build/CO/courts/<court>/SOURCES.txt`, in UTC; subtract 7 hours for Mountain time.
- Row counts from the staging files.
- Check results from the decision log.

### Table

| Court | First source fetched | Draft committed | Checks and fixes closed | Elapsed (first fetch to close) | Rows | Requests | Serious errors found |
|---|---|---|---|---|---|---|---|
| Weld County Court, small claims, 19th JD | 23:42:48 Dec 1 | 23:56:08 (3dc41fc) | 00:26:45 Dec 2 (000615b) | about 44 min | 44, plus 2 sheriff | 51 | 1 in round 2, 3 in Lexis review C |
| Denver County Court, small claims, Denver District | 00:02:41 | 00:21:28 (ce6bf13) | 00:46:55 (06c9bfb) | about 44 min | 20, plus 4 from review C | 26 (19 denvercountycourt.org, 2 denvergov.org, 5 held fetches later) | 3 in round 1 |
| Kit Carson County Court, small claims, 13th JD | 00:33:44 | 00:45:35 (c73e7e5) | 01:00:56 (30a9fbb) | about 27 min | 14, plus 2 sheriff | 25 | 1 in round 3 |
| Kit Carson sheriff (Chrome) | not recorded | 09:11:38 (6f5999b) | 09:14:05 (0b2508d) | not measurable | 2 | Chrome pages | 2 in round 1 |

Draft-to-close (three check rounds and their fixes):

- Weld: 31 minutes.
- Denver: 25.5 minutes.
- Kit Carson: 15.4 minutes.

Shared work, not counted against any one court:

- **Statewide and statute layers.** Phase 1 was committed at 22:58:56 Dec 1. The statute layer closed at 23:41:50 and the statewide round 3 at 23:59:19. That's 159 rows in all: 67 statute, 70 statewide rule, 22 form.
- **Morning work, 08:43 to 11:17 Dec 2.** Taylor's answers, the held fetches, one agent reading 139 Lexis pages in Taylor's Chrome, and Lexis reviews A, B and C.
  - Review C covered 20 court-layer rows across all three courts and found 3 serious errors, all in Weld rows, all from quoting older rule text.
  - The morning can't be split by court from the commits.

### What the data doesn't allow

- **Usage (cost).** The research-day usage log (`docs/local-law.md`) has a start reading of 26% for the 2026-12-01 session and no end reading. No agent token counts were recorded for either track, though `docs/court-research.md` asks for them. The local-law track ran in the same session. So there's no usage figure per court, or for the court track as a whole.
- **Drafting time.** The table starts at each court's first fetch. Time an agent spent reading the plan and the statewide rows before that isn't recorded, so the drafting figures are lower bounds. Agents for different courts overlapped: Weld's checks ran while Denver was fetching. So the elapsed times can't simply be added up into session hours.
- **Taylor's time.** Not recorded: clearing the Lexis CAPTCHA, the Kit Carson sheriff Chrome reads, and the morning answers.

## 4. Projection for Phase 4: the rest of Colorado

### What's left

The queue is `courts-CO.csv`: 151 entries. Nine are in the pilot; 142 haven't started.

- **County courts:** 61 left (64 counties including Denver, less 3). Each has a small claims division that's researched with it, as in the pilot.
- **Judicial districts:** 20 left (23, less the 2nd, 13th and 19th). A district's orders are read once and bind all of its county courts.

That gives two kinds of unit:

- **20 "new district plus its first county" units.** About 9 of them are large urban courts: Jefferson (1st), El Paso (4th), Larimer (8th), Pueblo (10th), Adams (17th), Arapahoe (18th), Boulder (20th), Mesa (21st) and Douglas (23rd). These are expected to look like Weld, with case management orders, money memos and handouts. The other 11 are expected to look like Kit Carson.
- **41 "another county in a district already read" units.** That's 35 in the new districts and 6 more in the 13th JD (Logan, Morgan, Phillips, Sedgwick, Washington, Yuma). These need the county's own pages, return dates, closures and sheriff, not the district orders.

### Basis

The pilot's elapsed times per court, first fetch to close:

- Weld-like: about 45 minutes.
- Kit Carson-like: about 30 minutes.

A county-only unit is assumed to take 15 to 30 minutes. That assumption isn't measured. It allows for a smaller draft but still the three check rounds, which took 15 to 31 minutes in the pilot.

The statewide layers, the compiled rules on Lexis and the Rules for Magistrates are done and don't repeat. That removes the biggest source of serious errors in the pilot: rows leaning on older rule text.

### Headline numbers (low confidence)

- **Rows:**
  - about 9 urban units at 25 to 45 rows each;
  - 11 rural units at 12 to 16;
  - 41 county-only units at 5 to 10.

  **Total about 560 to 990 rows**, against 86 in the pilot courts.
- **Agent time:**
  - 9 at about 0.75 hours each;
  - 11 at about 0.5 hours;
  - 41 at 0.25 to 0.5 hours.

  **Total about 22 to 33 agent-hours.**
- **Research days.** Phase 4 has several limits:
  - up to 4 agents across both tracks;
  - one agent per official site, and nearly every court is on coloradojudicial.gov. Fetch steps would take turns; they were 6 to 12 minutes per court in the pilot, so this costs little.
  - Wednesday's window ends at 10 PM.

  If the court track runs 2 or 3 agents at a time, the agent time works out to about **8 to 16 hours of session time, or 1 to 2 research days**, if usage allows.
- **Taylor's time:**
  - county or sheriff sites that refuse plain requests and need his Chrome. Kit Carson's did; how many others will is unknown;
  - clerk questions, which grew by about one or two per court in the pilot.

### Uncertainty

- **Usage is probably the real limit, and it's unmeasured.** The weekly allowance is shared with local law. Without a start and end reading and token counts for one research day, there's no way to say whether Phase 4 fits in one week's usage or needs several.
- **The figures come from three courts, timed by commits.** Drafting time before the first fetch isn't counted. The per-unit figures could be low.
- **County-only units are a guess.** None was done in the pilot.
- **Large courts may have more orders.** Jefferson, El Paso and Arapahoe could publish more than Weld's 109 orders, or local forms, which would add time. Rural courts may publish almost nothing, as Kit Carson did, which would save it.
- **Error rates should fall but may not.** Every serious error in the pilot came from older rule text or a dropped condition. With the compiled rules on disk that should drop, but the pilot can't show it.
- **The queue isn't in order yet.** "Busiest first" (court case counts, or renter-occupied homes by county) isn't set, so which courts come first in Phase 4 isn't known.

*Stop for Taylor's go-ahead before Phase 4 (`docs/court-research.md`).*

## Facts added by Taylor, 2026-12-02 midday
- The claim was dismissed without prejudice.
- He chose Weld because the property is there and he had sued earlier tenants there successfully. No guide, form or clerk pointed him to it, so the JDF 248 and Weld handout wording didn't cause the choice.
- At filing he believed the tenants still lived in Colorado: they had said they would move to Florida, but not when. He found out otherwise while trying to serve them. When he asked for more time to serve them in Florida, the clerk warned there might be issues, without details.

**What this changes in the comparison:**
- Venue is fixed by where a defendant lives "at the time of filing of the claim" (13-6-411.5(1); Rule 503(a)). So the fact that decides it is where the tenants actually lived on the filing date, not what the landlord believed. Rows: `co-rule-503-a-small-claims-venue`, `co-rule-small-claims-venue-check-before-filing`.
- If the tenants still lived in a Colorado county on the filing date, that county was a proper venue even if they moved later. Whether that was so in his case is a fact question, not something the rows decide.
- **New miss (proposed row):** the Legal Tracker has nothing that asks the landlord, before filing, where each former tenant lives now and since when. It also doesn't say what to do when that's unknown: confirm it (forwarding address, the move-out record) before choosing the county. This matches lesson 6 (keep the tenant's current state and forwarding address) and the Move-out card's "where each tenant went".
- **New miss (proposed row):** a landlord who learns after filing that the defendants had already left the state has no row saying what to weigh. That covers the request for more time to serve, venue under 515(a) before a default, and the choice between continuing and refiling in a proper court. `crt-co-weld-sc-unserved-moved-defendant` covers part of this. The gap is a statewide row joining it to the venue check.
- Without prejudice: the rows have no statement on refiling after a venue dismissal (miss 5). It needs a source read before a row is drafted.
- Taylor, later the same day: he doesn't know when the tenants left Colorado, and the magistrate didn't ask. Rule 515(a): "before any judgment is entered pursuant to this rule, the court shall be satisfied that venue of the action is proper pursuant to C.R.C.P. 503". So the court must be satisfied before a default judgment, and a plaintiff who can't show where a defendant lived on the filing date leaves it unsatisfied. The rule doesn't say who must prove it or how; the rows shouldn't state a burden. **Proposed addition to miss 1's row:** before filing, the landlord should be able to show where each defendant lived on the filing date (a forwarding address and its date, the move-out record, the tenant's own notice), because the court must be satisfied of venue before a default.
- Taylor, correcting the timeline: he learned the tenants were in Florida when the first attempt to serve them in Colorado failed, which was after filing and before the request for more time and the hearing. When they moved, before or after the filing date, is still unknown, and that is the fact venue turns on (13-6-411.5(1): "at the time of filing of the claim"). The timeline matches the after-filing gap (miss 2): the point to weigh the choices was the failed Colorado service.
- **Drafted 2026-12-02 afternoon (NEEDS_REVIEW, round 1 check running):**
  - **Before filing, residence unknown:** `co-rule-small-claims-tenant-residence-unknown`. Venue turns on where each defendant actually lived on the filing date. Find out where each tenant lives and since when. Not appearing doesn't cure venue (503(b), 13-6-411.5(3)). The court must be satisfied before a default (515(a)). No burden of proof is stated.
  - **After filing, tenant found out of state:** `co-rule-small-claims-tenant-left-state-after-filing`. Venue is fixed at filing. Service: at least 15 days before trial, by any adult non-party anywhere in the U.S., and the clerk may reissue notices (504, 304(c)). No default where venue was improper (515(a)). Refiling (13-80-111). The long-arm statute reaches a claim arising from possession of Colorado real property, and out-of-state personal service is allowed (13-1-124(1)(c), 13-1-125(1)). That is jurisdiction, not venue.
  - **The miss 1 addition** (show where each defendant lived on the filing date) is in the first row, not added to the VERIFIED `co-rule-small-claims-venue-check-before-filing`.
