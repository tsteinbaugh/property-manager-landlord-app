# Independent check, round 1: three pilot-miss rows (2026-12-02)

Read only. Sources read whole: C.R.S. 13-6-411.5, 13-1-124 (with the "Real Property in Colorado" annotation part), 13-1-125, 13-80-111 (with annotations), 13-80-101, 13-80-103.5, 13-80-118 (in `~/local-corpus-build/CO/_state/statutes/crs2026-title-13.txt`); C.R.C.P. 503, 504, 515, 304, 398, and a search of every small-claims-5xx file for venue, transfer and dismissal (in `~/court-corpus-build/CO/rules/lexis/`).

**Quotes:** every quoted fragment in all three rows matches the source word for word once whitespace and page breaks are ignored. There is one fidelity problem: both 13-6-411.5(1) quotes start "all actions..." and leave out the section's opening words, "Except as provided in subsection (2) of this section,", with no "[...]" mark. That drops the exception (finding 2.1 / 3.1). The other elisions (13-1-124's "and, if a natural person, ... personal representative"; 504(b)'s 304(j) clause; 13-80-111's personal-representative clause) don't change the meaning.

---

## Row 1: `crt-co-refile-after-venue-dismissal` (statutes-federal.csv)

The quote is exact and the citation, section number and effective date (L. 86, July 1) are right. The rule is close to clean.

### 1.1 Minor: "the limitation statutes" is wider than the text
13-80-111(1) covers an action "commenced within the period allowed by this article" and allows refiling "within the period otherwise allowed by this article", meaning article 80 of title 13. It is Colorado's rule, so it doesn't extend another state's time limit for a case refiled in that state. Row 3 points landlords here while it lists "a court in the state where the tenant now lives" as an option, so this matters.

- Row text: "If a case filed within its limitation period is ended for lack of jurisdiction or improper venue, the plaintiff may file a new case on the same claim within ninety days after the first case ends, or within the time the limitation statutes otherwise allow, whichever is later."
- Replace with: "If a case filed within the time Colorado's limitation statutes (article 80 of title 13) allow is ended because of lack of jurisdiction or improper venue, the plaintiff may file a new case on the same claim within ninety days after the first case ends, or within the time article 80 otherwise allows, whichever is later. This is Colorado's rule; it doesn't extend another state's time limit for a case filed in that state."

### 1.2 Minor: the note's open question is aimed at the wrong point
- Note text: "Whether a small claims case ended by a venue ruling before default counts as 'terminated because of ... improper venue' under (1) isn't settled by the text read"

The text reaches any "action" "terminated because of ... improper venue". 13-6-411.5 itself calls small claims cases "actions", and nothing excludes them. The real uncertainty is about the facts: whether a particular dismissal was in fact "because of" venue or jurisdiction, as opposed to failed service, the plaintiff withdrawing, or something else. The section heading reads "upon involuntary dismissal". The annotations, read as leads only, say a court looks at the actual ground (Currier v. Sutherland, 218 P.3d 709 (Colo. 2009): dismissed on limitations, not venue, so the section didn't apply).

- Replace the note sentence with: "13-80-111(1) reaches any action, small claims included (13-6-411.5 calls them actions), that is 'terminated because of lack of jurisdiction or improper venue'. Whether a given dismissal was on that ground, rather than for failed service or a plaintiff's withdrawal (the heading says 'involuntary dismissal'), depends on the order and is for the courts. Annotation leads, not read: Currier v. Sutherland, 218 P.3d 709 (Colo. 2009) (ground must actually be jurisdiction or venue); Grenillo v. Hansen, 2020 COA 82 (doesn't revive a claim against a defendant who wasn't a party to the first case)."
- Optionally add to the rule: "It applies only when the first case was ended on one of those grounds; keep the dismissal order, which shows why it ended."

### 1.3 Optional: say when it matters
For a landlord, the time limits it extends are usually long: arrears of rent six years (13-80-103.5(1)(b)) and contract actions generally three years (13-80-101(1)(a), "except as otherwise provided in section 13-80-103.5"). Suggested addition: "For most landlord claims (rent arrears six years, 13-80-103.5(1)(b); other contract claims generally three years, 13-80-101(1)(a)) this matters only when the first case ends close to or after the normal deadline." The related rows `crt-co-limitations-rent` and `crt-co-limitations-damages` may already carry this; if so, skip it.

### 1.4 Optional: when the 90 days starts
"after the first case ends" follows "after the termination of the original action". The text doesn't say whether termination means the dismissal order or the end of any appeal. There's no need to say more, but don't add a start date the text doesn't give.

---

## Row 2: `co-rule-small-claims-tenant-residence-unknown` (statewide-rules.csv)

The quotes match the source apart from 2.1, and the citations are right.

### 2.1 Serious: the property-county exception is dropped from both the rule and the quote
13-6-411.5(1) opens "Except as provided in subsection (2) of this section". Subsection (2) lets actions arising under part 1 of article 12 of title 38, "including, but not limited to, actions involving claims for the recovery of a security deposit or for damage to property arising from a landlord-tenant relationship", be brought where the property is. 503(a)'s version is narrower: "arising from a security deposit dispute". When that exception applies, the tenant's current residence doesn't decide venue at all. That is exactly what a landlord in this row's situation needs to know first. The note says the exception is left to `co-rule-small-claims-venue-check-before-filing`, but the rule text states the general rule as absolute.

- Row text: "Small claims venue turns on where each defendant actually lives, is regularly employed, is a student at an institution of higher education, or has an office for the transaction of business on the day the claim is filed, not on where the landlord believes the defendant lives (C.R.S. 13-6-411.5(1); C.R.C.P. 503(a))."
- Replace with: "Except where the property-county exception applies (13-6-411.5(2); 503(a); see the venue check row), small claims venue turns on where any one defendant actually resides, is regularly employed, is a student at an institution of higher education, or has an office for the transaction of business at the time the claim is filed, not on where the landlord believes the defendant lives (C.R.S. 13-6-411.5(1); C.R.C.P. 503(a))."
- Quote: change "C.R.S. 13-6-411.5(1): all actions in the small claims court..." to "C.R.S. 13-6-411.5(1): Except as provided in subsection (2) of this section, all actions in the small claims court..." (or "[...] all actions..."). The full wording is better, because the exception matters.

### 2.2 Minor: "each defendant" against "any defendant"
The opening "each defendant" can be read as requiring every defendant to qualify. The text says "any defendant", and the row's own later sentence says "at least one". The replacement in 2.1 fixes this.

### 2.3 Minor: "only by appearing" goes beyond the text
- Row text: "a defendant agrees to the place of trial only by appearing and defending on the merits at trial (503(b); 13-6-411.5(3))"

The text says that appearing and defending on the merits is agreement or waiver. It doesn't say this is the only way. The conclusion, that non-appearance doesn't cure venue, is supported, but by 515(a).
- Replace with: "the rules treat a defendant as agreeing to the place of trial when the defendant appears and defends on the merits at trial (503(b); 13-6-411.5(3)), which a defendant who doesn't come hasn't done"

### 2.4 Optional: keep the statute's word
"actually lives" glosses "resides". Either keep "resides" or write "resides (lives)". The replacement in 2.1 uses "actually resides".

### 2.5 Clean points
- "The rule doesn't say who must show where a defendant lived or how" is fair. 515(a)'s "may require the plaintiff to present sufficient evidence" concerns the plaintiff's claim, not venue.
- The kinds of evidence listed in the last sentence are framed as things that "bear on it", which is fine as the cautious course.
- The effective_date (2008-11-13, 503(a)'s amendment) is defensible. The statute's current text dates from L. 2001 (September 1).

---

## Row 3: `co-rule-small-claims-tenant-left-state-after-filing` (statewide-rules.csv)

The quotes match the source apart from 3.1, and the citations are right.

### 3.1 Serious: the default-judgment sentence drops the property-county exception
- Row text: "If no defendant qualified in the county on the filing date, the court won't enter a default judgment there, since it must first be satisfied that venue is proper (515(a))."

This is wrong for an action properly brought in the property's county under 13-6-411.5(2) / 503(a), such as a security deposit dispute. "Won't" also states an outcome where the rule states a precondition.
- Replace with: "Unless the property-county exception applies (13-6-411.5(2); 503(a)), if no defendant qualified in the county on the filing date, venue there is improper, and the court may not enter a default judgment until it is satisfied that venue is proper under Rule 503 (515(a))."
- Also change the opening "what matters for venue is where the tenants lived..." to "outside the property-county exception (13-6-411.5(2); 503(a)), what matters for venue is where the tenants lived...". Fix the 13-6-411.5(1) quote as in 2.1.

### 3.2 Minor: a refused notice is not a "come back" the clerk reports
- Row text: "the clerk's certified-mail notice comes back, which the clerk must tell you about"

504(c)(3) requires notice to the plaintiff only when the notice is "returned for any reason other than refusal to accept it" or signed by someone other than the addressee. A refusal is complete service (504(c)(2)).
- Replace with: "the clerk's certified-mail notice comes back for a reason other than refusal, or is signed for by someone other than the tenant, which the clerk must tell you about (a refused notice still counts as service, 504(c)(2))"

### 3.3 Minor: 13-80-111 doesn't reach another state's court
- Row text: "If the case ends for improper venue, see the refiling row: a new case on the same claim may be filed within 90 days after the first one ends or within the normal time limit, whichever is later (13-80-111)."

The same sentence lists "a court in the state where the tenant now lives" as an option, but 13-80-111 is Colorado's rule and extends only article 80's periods (see 1.1). It also applies only if the case is ended on that ground (see 1.2).
- Replace with: "If the case is ended because of improper venue, see the refiling row: in Colorado, a new case on the same claim may be filed within 90 days after the first one ends or within the time Colorado's limitation statutes otherwise allow, whichever is later (13-80-111). That rule doesn't extend another state's time limit."

### 3.4 Minor: the service sentence leaves out what the landlord needs from the same sections
- Row text: "personal service follows C.R.C.P. 304, which lets any person 18 or older who isn't a party serve process anywhere in the United States (504(b); 304(c))"

Four things are missing:
1. 304(c) says "within the United States or its Territories".
2. 504(b) also brings in 304(d) (delivery to the person, or leaving it at the person's usual place of abode with a family member 18 or older, or at the usual workplace with a supervisor or similar) and 304(e) (substitute service by motion with the server's affidavit when personal service fails).
3. Proof follows 304(g).
4. A default needs the plaintiff to prove "by appropriate return" that proper service was made at least fifteen days before trial (515(a)).

- Replace with: "personal service follows C.R.C.P. 304 (504(b)): any person 18 or older who isn't a party may serve within the United States or its territories (304(c)), by handing it to the tenant or leaving it at the tenant's usual place of abode with a family member 18 or older, or at the usual workplace with a supervisor or similar person (304(d)(1)). If that fails, the court may order substituted service on a motion with the server's affidavit (304(e)). Proof of service is filed under 304(g), and a default judgment needs that proof showing service at least fifteen days before trial (515(a))."
- Add 304(d)-(e), (g) to the citation.

### 3.5 Optional: certified mail to the new address
504(c)(1) has the clerk mail "at the address supplied or designated by the plaintiff" and sets no in-state limit, and 13-1-125(3) keeps service "as prescribed by the Colorado rules". Suggested: "...and the clerk may issue more notices at your request, to the address you supply (504(c)(1), (3))." Don't say outright that an out-of-state address works; the text doesn't address it.

### 3.6 Optional: "is for the courts" on "arising from"
The phrase is fair as far as it goes. The annotations, read as leads only, say the long-arm reaches as far as due process allows (New Frontier Media v. Freeman, 85 P.3d 611 (Colo. App. 2003)), so the real limit is constitutional, and the note already says that wasn't stated. Suggested: "Whether a particular claim arises from the tenancy, and the constitutional limits on that reach, are for the courts." Rent and damage claims under a lease of Colorado property are the plain case for (1)(c), but I'd keep the hedge rather than state an outcome.

### 3.7 Optional: absence tolling cross-reference
13-80-118 pauses limitation periods only while a person is out of state "and not subject to service of process". Because 13-1-124/-125 make a former Colorado tenant subject to service outside the state, a move usually won't pause the clock. A pointer to `crt-co-limitations-absence-tolling` would help, if that row says this.

### 3.8 Optional (notes only)
The note says "398(c)(1) lets a nonresident defendant be sued ... in the county designated in the complaint". 398(c)(1) is subject to (c)(3), the consumer contract rule. A lease may fall within (c)(3), whose (B) has the same nonresident clause. The result is the same, but the venue row should cite whichever paragraph applies.

### 3.9 Clean points
- "Venue is fixed at filing" and "a later move doesn't make venue improper" are supported by "at the time of filing of the claim".
- 504(a)'s fifteen days is right, and so is 504(c)(3)'s "additional notices, at the request of the plaintiff".
- The 13-1-124(1)(c) and 13-1-125(1) paraphrases are accurate, and "That is jurisdiction, not venue" is correct.
- The note is also right that the small claims rules read (501 to 521) set no voluntary-dismissal or transfer-of-county rule. The only transfer is 520's defendant's motion to transfer to county court.

---

## Summary
- **Row 1:** close to clean. Two Minor findings: narrow "limitation statutes" to article 80 and Colorado, and move the open question to whether the dismissal was actually on venue or jurisdiction grounds. Two Optional.
- **Row 2:** one Serious finding (the property-county exception is dropped from the rule and from the unmarked quote) and two Minor ("each" against "any"; "only by appearing").
- **Row 3:** one Serious finding (the default-judgment sentence and the opening drop the property-county exception, and the quote is unmarked) and three Minor (refused notice; 13-80-111 is Colorado-only; service details and 515(a)'s proof of service). Four Optional.
