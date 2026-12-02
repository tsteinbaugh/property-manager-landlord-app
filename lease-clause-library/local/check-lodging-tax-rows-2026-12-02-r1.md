# Independent check, round 1: lodging tax rows (2026-12-02)

Rows: `edu-lodgers-tax-denver`, `edu-lodging-tax-frederick` (local-clauses-CO.csv). Parent: `edu-rent-tax-co` (relation ADDS).

Sources read (saved text only, no web): Denver D.R.M.C. 53-150 to 53-174 (reassembled from the two-column export), 53-5, 53-7, 53-9, 53-16, 53-17, 53-19, 53-20, 1-13(a), (b), 33-47, 33-48(a), 33-49, 33-52(6) definition; Frederick F.M.C. 4-300 to 4-316, 4-91 to 4-97 headings and 4-91 to 4-96 text, 1-72; C.R.S. 13-10-113(1), (1.5), (2).

Research or process notes in bodyText: none in either row. Both are clean.

Totals: Denver 1 serious, 6 minor. Frederick 0 serious, 7 minor.

---

## edu-lodgers-tax-denver

### D1 (serious): "and similar places" is wider than the definition, and "mobile home" is missing

Body: "rooms or accommodations for overnight use in a hotel, apartment hotel, lodging house, motel, guest house, inn and similar places, under any lease, permit, license or similar arrangement".

53-153 "Lodging" is a closed list: "in a hotel, apartment hotel, lodging house, motel, motor hotel, guest house, guest ranch, resort, mobile home, mobile home park, auto court, inn, trailer court, trailer park or hotel, under any concession, permit, lease, contract, license to use or other similar arrangement." In the source, "similar" qualifies only the *arrangement*. It does not qualify the place. The row adds a catch-all for places that the code doesn't have. That reads as if any "similar" home is lodging by definition, which is the reading the drafter's own note says the row avoids (it ties houses to the tax only through 33-48(a)(4)). The row also leaves out "mobile home", which matters to a landlord: a mobile home the landlord rents out for short stays is plainly within the list.

Proposed replacement for the first sentence:

> The city's lodger's tax is 10.75 percent of the price paid for lodging: rooms or accommodations for overnight use in a hotel, apartment hotel, lodging house, motel, motor hotel, guest house, guest ranch, resort, mobile home, mobile home park, auto court, inn, trailer court or trailer park, under any lease, permit, license or similar arrangement (D.R.M.C. sections 53-151, 53-153, 53-156(a)).

The 33-48(a)(4) sentence that follows already ties licensed short-term rentals to the tax, so it can stay as it is.

### D2 (minor): the exemption is for a natural person

Body: "a person who lives in the place for 30 consecutive days or more, or has the right to under a written agreement, is exempt".

53-155(a)(1) exempts "All sales to any natural person who resides continuously for a period of thirty (30) consecutive days or more ... or has the right to so reside pursuant to any written ... arrangement". A 30-day-plus stay sold to a company (corporate or employee housing booked by a business) isn't within this exemption. A mid-term landlord would want to know that.

Proposed:

> An ordinary lease isn't taxed: a sale to an individual who lives in the place for 30 consecutive days or more, or has the right to under a written agreement, is exempt (section 53-155). A stay of 30 days or more booked by a company isn't covered by that exemption.

### D3 (minor): mesh with the state row's total-price rule

The body says "show it separately from the price" (53-156(c)). The parent row says a lodging or sales tax you collect "must be built into the single total price you advertise, not added on afterwards" (C.R.S. 6-1-737(2)(a)). Read side by side, the two look like they conflict. They can both be met: advertise the total price including the tax, and show the tax as its own line on the bill or receipt. 53-156(c) speaks to "any record" of the sale, and 53-158 forbids saying the tax won't be added or will be absorbed. It doesn't forbid an all-in advertised price. 53-158 also forbids saying the tax "will not be added to the selling price", and the row leaves that limb out.

Proposed replacement for the last two sentences of paragraph 1:

> The guest pays the tax, and you must collect it, show it separately from the price on the bill or receipt, and send it to the city (sections 53-154, 53-156, 53-157). Colorado's rule that the price you advertise be one total figure still applies (see Colorado's entry on taxes on rent), so advertise the total with the tax included and itemize the tax on the record of the stay. You may not advertise or say that you will absorb the tax, that it won't be added, or that it will be refunded (section 53-158).

(If the sync decides 6-1-737 doesn't reach short stays, drop the middle sentence. The "Exception due to local rule" note is not needed, because the two rules mesh.)

### D4 (minor): you owe the tax whether or not you collected it

53-157(a): the vendor is "liable and responsible to the city for the payment on a monthly basis of an amount equivalent to such tax on all gross taxable sales, and also liable and responsible to the city for any collection in excess of that equivalent amount." The row says only "send it to the city". A landlord who forgets to charge the tax still owes it.

Proposed: add after the 53-158 sentence:

> You owe the tax on every taxable stay even if you forgot to collect it, and you must also pay over anything you collected beyond it (section 53-157(a)).

### D5 (minor): records duty left out

53-9 (read for this check): every taxpayer must "keep and preserve for a period of four (4) years following the due date of the return or the payment of the tax all such books, invoices and other records necessary to determine the tax", open for examination by the manager. The Frederick row gives its records duty, and Denver's should match. 53-9 isn't in the row's citations yet. Add it at sync.

Proposed: add to the "License and returns" paragraph:

> Keep the books, invoices and other records that show the tax for four years after the return or payment was due, and make them available for audit (sections 53-9, 53-19(a)).

### D6 (minor): the review petition is in writing, interest keeps running, and a late petition is final

Body: "you have 30 days to ask for a review (sections 53-19, 53-20)". The source says more. 53-19(c): the estimate becomes an assessment "due and payable ... thirty (30) days from the date of the notice and demand", the petition must be in writing, and "The filing of a petition shall not toll the accrual of interest". 53-20(a), (b): the petition must state the facts, the reasons and the amount, and if it isn't submitted within 30 days "the assessment or decision is final and no further review is available." The penalty also applies to failing to pay or correctly account, not only to failing to file (53-19(a)).

Proposed replacement for that sentence:

> If you don't file, pay or correctly account for the tax, the city may estimate it and add the same penalty and interest; the assessment is due 30 days after the notice, and within those 30 days you may petition the city in writing, giving the facts, your reasons and the amount you think is right. Interest keeps running while the petition is pending, and if you miss the 30 days the assessment is final with no further review (sections 53-19, 53-20).

### D7 (minor): criminal exposure not mentioned (unlike Frederick)

53-7(d) makes it "a violation of this chapter" to fail to file a return, file a false or fraudulent return, or fail to remit. 1-13(a) declares a violation of a Code section that "requires, prohibits or declares to be unlawful the doing of any act" to be a criminal violation, "Except as provided in subsections (b) through (d)". Subsections (c) and (d) interleave in the export and were not reassembled here. Read 1-13 whole at sync before stating figures. I'd state the exposure without the 1-13(b) figures until that's done.

Proposed: add at the end of "Penalties":

> Failing to file a return, filing a false return or failing to pay is a violation of the city code (section 53-7(d)) and can be prosecuted as a criminal violation (section 1-13(a)).

### Checked and correct

- 10.75 percent of the purchase price paid or charged (53-156(a)).
- The guest pays, as a debt to the vendor (53-154, 53-156(c)).
- The government and charitable exemptions: the row's "billed to and paid directly by ... for its own use" fairly summarizes 53-155(a)(2), (3), which require billed directly, paid from the entity's funds, and used exclusively for its governmental or organizational purposes.
- A license before furnishing lodging, one for each location (53-170).
- Returns by the 20th for the preceding month (53-7(b)(3)).
- Third-party collector: the vendor stays liable along with the platform (53-5(b), (c)).
- 15 percent, at least $25, and 1 percent a month, without intent to defraud (53-16(a)).
- 50 percent for fraud with intent to evade, plus interest (53-17).
- 33-48(a)(4): a valid city lodger's tax account number is part of the short-term rental license application. The row's wording is fair.
- No contradiction with the state row apart from D3.

---

## edu-lodging-tax-frederick

### F1 (minor): "even if no tax was collected" is in the code only for platforms

Body: "File a return each month ... even if no tax was collected". 4-305(a) requires the owner to "file monthly tax returns showing tax receipts received with respect to each room during each month". The "whether or not any taxes are collected" words appear only in 4-301(7), the third-party facilitator definition. Filing a zero return is the cautious course, but as written the row attributes the rule to the owner, which is wider than the source.

Proposed:

> File a return each month showing the tax received for each room, by the last day of the month for the month before, and pay the tax with it (section 4-305(a), (b)); filing even in a month with no stays is the safe course.

and in the platform sentence: "... with its own registration and monthly filing duties, even in a month with no tax collected (sections 4-301(7), 4-304, 4-305)."

### F2 (minor): the CPA statement at $10,000 is left out

4-305(a): an owner "that has collected ten thousand dollars ($10,000.00) or more of tax ... during its fiscal year shall provide the Finance Director with a certified statement from an independent certified public accountant within one hundred eighty (180) days following the end of the businesses fiscal year". Few small landlords reach that, but it's a hard duty when they do.

Proposed: add after the return sentence:

> If you collect $10,000 or more of the tax in your fiscal year, you must also give the town a certified statement from an independent CPA within 180 days after the year ends (section 4-305(a)).

### F3 (minor): the assessment is due in 10 days, and the petition has form requirements

Body: "the town may estimate the tax and assess it; you have 15 days to petition for a revision (section 4-310(b), (c))". 4-310(b) says the assessment is "final and due and payable ... ten (10) days from the date of service of the notice or the date of mailing by certified mail; provided, however, that within the fifteen (15) day period" the taxpayer may petition and furnish "the documents, facts and figures showing the correct amount". 4-310(c) says the petition and figures are in writing "under penalty of perjury", and that review under C.R.C.P. 106(a)(4) needs written notice within 10 days after the final order. A landlord told only "15 days" may wait past the 10-day due date. The code itself is inconsistent here, so the row should state both periods.

Proposed:

> If you don't file and pay, the town may estimate the tax, add the penalty and interest, and mail you the assessment by certified mail. The assessment is due 10 days after it's mailed or served, and within 15 days you may petition in writing, under penalty of perjury, with the documents and figures showing the correct amount (section 4-310(b), (c)). If the town finds an underpayment later, the difference and interest are due 15 days after its written notice (section 4-307).

### F4 (minor): a town sales tax license is needed where the sales tax applies

The row cites 4-91 to 4-95 for the 2.5 percent sales tax. 4-96(a), next to them, says "It shall be unlawful for any person to engage in the business of selling tangible personal property at retail, or to furnish certain services as herein specified, without first having obtained a license therefor", issued by the Town Clerk, with a separate license for each place of business (4-96(b)). Where a short stay falls within the state's accommodation list, so that the town sales tax reaches it, the landlord needs this license on top of the lodging tax registration. Add 4-96 to the citations at sync.

Proposed: replace the last sentence of paragraph 1 with:

> The town's 2.5 percent sales tax follows the state sales tax and is collected by the state (sections 4-93, 4-95); Colorado's entry on taxes on rent explains which rooms it reaches. Where it reaches your stays, you also need a town sales tax license from the Town Clerk, one for each place of business (section 4-96).

### F5 (minor): why the tax reaches a home

The body says the tax "reaches hotel, motel and guest house rooms and similar accommodations" and then "If you rent for shorter stays, you must collect the tax". The code's basis for treating a home as within the tax is 4-301(7): a third party facilitator arranges "temporary accommodations between a homeowner and a guest". Saying so keeps the row no wider than the source and parallels the Denver row's 33-48 approach.

Proposed: replace "If you rent for shorter stays, you must collect the tax and the guest must pay it (section 4-302)." with:

> The code treats a home rented to guests for short stays through a booking platform as within the tax (section 4-301(7)), so if you rent for shorter stays, you must collect the tax and the guest must pay it (section 4-302).

### F6 (minor): registration details: one certificate for each place, and none while in default

4-304(d): a registrant with other places of business in the town gets a certificate for each. 4-304(c): no certificate "to any person who is in default to the Town for moneys due under this Article or any other Article of this Code". 4-306(b): the Finance Director may also enter the business premises to inspect the books.

Proposed: in the registration sentence, "... within 30 days of starting, one for each place you rent out (the town won't issue one while you owe it money), display it ..." and in the records sentence: "Keep accurate records, including a daily sheet of rooms rented and receipts, for three years; the town may audit them and inspect them at the property (section 4-306)."

### F7 (minor): the jail cap applies to a municipal court of record

Body: "state law caps a municipal jail sentence at 364 days (C.R.S. 13-10-113(1)(a))". 13-10-113(1)(a) applies to "a municipal court of record". Under (1.5), a court not of record can't jail at all and can't fine more than $300. Frederick's own general penalty, 1-72(b), also uses 364 days. The code says "imprisonment for a period of one (1) year", not "up to", but the cap makes that moot.

Proposed:

> ... the code says a fine of up to $1,000, one year in jail, or both (section 4-310(a)), but state law caps a municipal jail sentence at 364 days, and a municipal court that isn't of record can't jail at all (C.R.S. 13-10-113(1)(a), (1.5)).

(Add (1.5) to the citation row's text.)

### Checked and correct

- 4 percent of the lodging price, on top of the Article VI sales and use tax (4-302).
- Under one month or 30 consecutive days; a written agreement of at least one month or 30 days isn't lodging (4-301(1)).
- The guest must pay and the provider must collect (4-302).
- Registration within 30 days, displayed at the principal place of business, updates within 30 days (4-304(a), (e), (f)).
- Returns by the last day of the month for the preceding month (4-305(a), (b)).
- Records for three years and the audit (4-306(a), (d)).
- The exemptions (4-303(1) to (3)) and the burden on the provider (4-306(f)).
- 7.5 percent and 1.5 percent a month (4-305(d)).
- The liens on tangible personal property in the town and on the real property where the stays took place (4-311), and certification to the County Treasurer (4-312(b)).
- The criminal offense with each day separate (4-310(a)); the "intentionally, knowingly or recklessly" qualifier is correctly attached to failing to pay only.
- Two years, with no limit for a false or fraudulent return made with intent to evade (4-316(a), (b)).
- The 2.5 percent sales tax is uniform with the state's and collected by the state (4-91, 4-93, 4-95).
- No contradiction with the state row. The row says nothing about how the price is advertised, so the state's total-price rule isn't touched.
