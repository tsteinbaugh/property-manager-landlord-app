# Independent check, round 2: three pilot-miss rows (2026-12-02)

Reader: round 2 checker (not the round 1 reader). Read only; no CSV edited. The round 1 report and the decision log were not read.

Sources read whole: C.R.S. 2026 title 13 (`~/local-corpus-build/CO/_state/statutes/crs2026-title-13.txt`): 13-1-124, 13-1-125, 13-6-411.5, 13-80-111, 13-80-118. Colorado court rules current through October 12, 2026 (`~/court-corpus-build/CO/rules/lexis/`): C.R.C.P. 304, 501-521 (all small-claims files). Title 38 part 1's heading was read only to check the row 2 label ("SECURITY DEPOSITS - WRONGFUL WITHHOLDING").

Quote check: every quoted fragment in all three rows was compared, after normalizing whitespace and page headers, against the source text. Every fragment matches word for word. The elisions marked "[...]" don't change the meaning. The only unmarked omissions are subsection headings (504(c)(2) "When Service is Complete.", 504(c)(3) "Notification by Clerk and Fees and Expenses for Service.", 503(b) "Consent to venue.") and the end of 504(c)(3) after "at the request of the plaintiff." (fees and the register). Those are headings or trailing text, and none of them changes the meaning. **The quotes are clean.**

---

## Row 1: `crt-co-refile-after-venue-dismissal` (C.R.S. 13-80-111)

Quote: matches 13-80-111(1)-(2) in full. Citation and effective date (L. 86, effective July 1) are right.

### Minor 1.1: an outcome the text doesn't give
Row: "This is Colorado's rule; it doesn't extend another state's time limit for a case filed in that state."
13-80-111 says nothing about where the new action is filed or how another state treats it. Whether another state's court applies Colorado's saving statute (for example, through a borrowing statute) is that state's law. The flat "doesn't extend" is a conclusion the source doesn't support, even though it points the cautious way. This matters to the exact user this row is for: a landlord whose tenants are now in Florida and who may refile there.
Replace with: "Whether it helps a new case filed in another state's court depends on that state's law, which this tracker doesn't cover."

### Minor 1.2: "which shows why it ended"
Row: "so keep the dismissal order, which shows why it ended."
An order doesn't always state its ground. That is the very doubt the notes record (Currier).
Replace with: "so keep the dismissal order, which may show why it ended."

### Minor 1.3: the "for the courts" hedge is only in the notes
The notes say that whether a given dismissal was for jurisdiction or venue (rather than failed service or withdrawal) depends on the order and is for the courts. They also say the statute doesn't say when the 90 days starts. A landlord needs both points, and the rule shows neither. Add after the sentence on the dismissal order:
"Whether a particular dismissal was 'because of lack of jurisdiction or improper venue' depends on the order and is for the courts. The statute doesn't say whether the 90 days runs from the dismissal order or from the end of an appeal; the cautious course is to count from the date of the order."

### Optional 1.4: the new case needs its own proper venue
13-80-111 saves only the timing. A landlord refiling in small claims still has to meet 13-6-411.5(1) on the new filing date. Optional addition (cite 13-6-411.5(1) if added): "The new case must itself be filed where venue is proper on its own filing date (C.R.S. 13-6-411.5(1)); see the venue rows."

Everything else in row 1 is accurate: the "whichever is later" logic, the defenses sentence, and subsection (2). Dropping the personal representative is acceptable for a landlord reader.

---

## Row 2: `co-rule-small-claims-tenant-residence-unknown`

Quote, citation and effective date (2008-11-13, the latest of 503(a) 2008, 515 2001, 13-6-411.5 2001) are right. The row states no burden of proof, which is correct: 515(a) says the court "shall be satisfied" but not who proves venue or how. The waiver sentence matches both 503(b) and 13-6-411.5(3).

### Minor 2.1: asks only where the tenants live
Row: "So before filing against former tenants, find out where each one lives now and since when."
Residence is only one of the four grounds. Employment, school or a business office in the county also count, and they matter most when a tenant has moved but still works in Colorado.
Replace with: "So before filing against former tenants, find out where each one lives now and since when, and whether any of them works, studies or has a business office in the county."

### Optional 2.2: the exception's label
Row: "(a security deposit dispute, and under the statute's broader wording other claims under the security deposit part of the landlord-tenant law; ...)"
The label is accurate (part 1's heading is "Security Deposits - Wrongful Withholding"), but a landlord won't know that part 1 also covers late fees and pet deposits and pet rent. Optional: "(a security deposit dispute, and under the statute's broader wording other claims under C.R.S. 38-12-101 to -106; 13-6-411.5(2); 503(a); see the venue check row)".

### Optional 2.3: length
The sentence starting "If you can't confirm..." runs about 75 words. Optional split: "If you can't confirm that at least one defendant qualifies in the county you choose on the filing date, venue there may be improper. The tenants' not appearing doesn't fix it. A defendant agrees to the place of trial only by appearing and defending on the merits at trial (503(b); 13-6-411.5(3)), and before any default judgment the court must be satisfied that venue is proper under Rule 503 (515(a))."

"Not on where the landlord believes the defendant lives" is a fair plain reading of "resides" and can stay.

**Row 2 is otherwise clean.**

---

## Row 3: `co-rule-small-claims-tenant-left-state-after-filing`

Quotes are clean (see above). The citations cover what is said, except for the additions below. The jurisdiction-versus-venue paragraph is accurate and well hedged.

### Serious 3.1: dropped condition in the refiling sentence
Row: "If the case is ended because of improper venue, see the refiling row: in Colorado, a new case on the same claim may be filed within 90 days after the first one ends or within the time Colorado's limitation statutes otherwise allow, whichever is later (13-80-111)."
13-80-111(1) applies only "If an action is commenced within the period allowed by this article". The row drops that condition, and the row's own quote includes it. A landlord near the deadline could read the sentence as a fresh 90 days in every case.
Replace with: "If the first case was filed within the time Colorado's limitation statutes allow and is ended because of improper venue, a new case on the same claim may be filed within 90 days after the first one ends, or within the time those statutes otherwise allow, whichever is later (13-80-111; see the refiling row)."
Also drop "That rule doesn't extend another state's time limit." (same reason as 1.1), or replace it with: "Whether it helps a case filed in another state depends on that state's law."

### Minor 3.2: waiver left out of "venue there is improper"
Row: "Unless the property-county exception applies, if no defendant qualified in the county on the filing date, venue there is improper, and the court may not enter a default judgment..."
13-6-411.5(3) and 503(b) cure improper venue when a defendant appears and defends on the merits at trial. Add "unless a defendant appears and defends on the merits at trial (13-6-411.5(3))", and add 13-6-411.5(3) to the citation.

### Minor 3.3: 304(e)'s conditions, and "may" for "shall"
Row: "If that fails, the court may order substituted service on a motion with the server's affidavit (304(e))."
304(e) says the court "shall" order it if it is satisfied of three things (due diligence, further attempts to no avail, and delivery reasonably calculated to give actual notice), and only where mail or publication service isn't otherwise permitted under (f). The row drops the findings the landlord has to show.
Replace with: "If personal service can't be made, you may ask the court, by a motion supported by the server's affidavit, to order substituted service. The court orders it if satisfied that due diligence was used, that further attempts would be to no avail, and that delivery to the person named is reasonably calculated to give the tenant actual notice (304(e))."
Optionally add the 304(e) text to the quote, since it is cited but not quoted.

### Minor 3.4: 13-80-118 left out concealment and the caution
Row: "A move doesn't pause Colorado's time limits unless the tenant is out of state and not subject to service of process (13-80-118; see the absence row)."
The statute also tolls while the person "has concealed himself". In this same row, 13-1-125 makes such a tenant servable outside Colorado, so tolling may not apply. The absence row's cautious course ("do not rely on tolling") belongs here.
Replace with: "Colorado's time limits are paused only while the tenant is out of state and not subject to service of process, or concealed (13-80-118; see the absence row). Because a former tenant may be served outside Colorado (13-1-125(1)), don't count on that."

### Minor 3.5: what to do when service can't be made before trial (from the same rules)
A landlord in this situation most needs to know that the trial stays on the date set unless continued. C.R.C.P. 512(a): "The trial shall be held on the date set forth in the notice, claim, and summons to appear for trial unless the court grants a continuance for good cause shown."
Add: "The trial is held on the date set unless the court grants a continuance for good cause shown (512(a))." Add 512(a) to the citation, quote and source_url (small-claims-512.txt).

### Minor 3.6: "supervisor or similar person"
304(d)(1) is a closed list.
Replace "at the usual workplace with a supervisor or similar person" with "at the tenant's usual workplace with a supervisor, secretary, administrative assistant, bookkeeper, human resources representative or managing agent".

### Optional 3.7: 13-1-124 tense
"anyone, resident or not, who uses or possesses real property in Colorado" reads better for a former tenant as "who has owned, used or possessed real property in Colorado" (the statute's "ownership, use, or possession").

### Minor 3.8: too long and nested for a landlord
The rule runs about 500 words in one paragraph, with parentheses nested three deep in the first sentence. Suggested full replacement, which includes 3.1 to 3.7 and adds no other claims:

> If, after filing a small claims case, you learn that a former tenant has left Colorado (for example, the clerk tells you the certified-mail notice came back for a reason other than refusal or was signed for by someone else (504(c)(3)), or a server can't find the tenant at the Colorado address), these rules apply.
>
> Venue: outside the property-county exception (13-6-411.5(2); 503(a)), venue depends on where the tenants lived, worked, studied or had a business office on the day the claim was filed (C.R.S. 13-6-411.5(1); C.R.C.P. 503(a)). If at least one defendant qualified in that county on that day, a later move doesn't make venue improper. If none did, venue there was improper unless a defendant appears and defends on the merits at trial (13-6-411.5(3)), and the court can't enter a default judgment until it is satisfied that venue is proper under Rule 503 (515(a)).
>
> Service: the notice, claim and summons must be served at least fifteen days before the trial date (504(a)). The clerk may issue more certified-mail notices at your request, to the address you give (504(c)(1), (3)); a refused notice still counts as service (504(c)(2)). Personal service follows C.R.C.P. 304 (504(b)): any person 18 or older who isn't a party may serve anywhere in the United States or its territories (304(c)), by handing the papers to the tenant, or by leaving them at the tenant's usual place of abode with a family member 18 or older, or at the tenant's usual workplace with a supervisor, secretary, administrative assistant, bookkeeper, human resources representative or managing agent (304(d)(1)). If personal service can't be made, you may ask the court, by a motion supported by the server's affidavit, to order substituted service. The court orders it if satisfied that due diligence was used, that further attempts would be to no avail, and that delivery to the person named is reasonably calculated to give the tenant actual notice (304(e)). Proof of service is filed under 304(g), and a default judgment needs proof that service was made at least fifteen days before trial (515(a)). The trial is held on the date set unless the court grants a continuance for good cause shown (512(a)).
>
> Reach: leaving the state doesn't by itself put a tenant beyond Colorado's courts. Anyone, resident or not, who has owned, used or possessed real property in Colorado submits to the jurisdiction of Colorado's courts for a claim arising from it (13-1-124(1)(c)), and may be personally served outside Colorado, in the manner the Colorado rules prescribe, with the same effect as inside it (13-1-125(1)). That is jurisdiction, not venue: the county must still be proper. Whether a particular claim arises from the tenancy, and the constitutional limits on that reach, are for the courts.
>
> Time limits: if the first case was filed within the time Colorado's limitation statutes allow and is ended because of improper venue, a new case on the same claim may be filed within 90 days after the first one ends, or within the time those statutes otherwise allow, whichever is later (13-80-111; see the refiling row). Whether that helps a case filed in another state depends on that state's law. Colorado's time limits are paused only while the tenant is out of state and not subject to service of process, or concealed (13-80-118; see the absence row); because a former tenant may be served outside Colorado, don't count on that. Where else the claim can be brought (another Colorado county, a county court civil case, or a court in the state where the tenant now lives) is in the venue rows; this tracker doesn't cover other states' courts.

If this replacement is used:
- Citation becomes: C.R.S. 13-6-411.5(1)-(3), 13-1-124(1)(c), 13-1-125(1), 13-80-111(1), 13-80-118; C.R.C.P. 503(a), 504(a)-(c), 304(c)-(e), (g), 512(a), 515(a).
- Add 512(a) (and optionally 304(e) and 13-6-411.5(3)) to the quote.
- Add small-claims-512.txt to source_url.

### Noted, no change needed
- "Venue is fixed at filing" and "a later move doesn't make venue improper" are a fair reading of "at the time of filing of the claim". C.R.C.P. 502(b) ("The court shall have jurisdiction from the time the claim is filed") could be cited in support, but it isn't needed.
- 304(k) (dismissal without prejudice after 26 weeks unserved) isn't among the subsections 504(b) brings into small claims, so leaving it out is right.
- 304(j) (refusing personal service) is elided from the 504(b) quote, correctly marked. The row's refusal remark is about certified mail only, which is accurate.
