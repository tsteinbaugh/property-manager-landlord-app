# Independent check, round 2: Broomfield rows (2026-12-03)

Rows: `legal-tracker/research/staging/court-broomfield.csv` (11 rows). Checked from disk only; no CSV edited.

What was done:
- Every quote piece (split on `[...]`) machine-checked against the saved Broomfield texts, the Douglas e-filing page, the Lexis small claims rules and the official 2026 C.R.S. text (titles 0, 13, 30, 38): 0 missing.
- Read whole in the 2026 text: C.R.S. 13-40-104(1), 106, 107, 108, 111, 112, 113, 113.5, 115, 122; 38-12-1302, 1303; 30-1-104, 105.5, 106 to 111, 116; 38-20-102, 107, 109, 116(1)-(2); 13-6-405, 410, 501; Colo. Const. art. XX, secs. 11 and 12; C.R.C.P. 503, 507, 511, 515.
- Read whole: the BPD eviction guide, Civil Unit page, FAQ, Information for Service form, both fee schedules, the zone map OCR, Ordinance No. 2269 (text and page images, PDF metadata), the county page, virtual courtrooms page, WebEx sheet and judges page.
- Every related id named in a row exists in `court-rules-CO.csv` or the staging files.
- Round 1's fixes (M1 to M8) are in place and accurate, apart from the notes left behind by M1 and a dropped extension in M7 (below).

## FINDINGS

### crt-co-broomfield-bpd-civil-process: MINOR (the ordinance copy read is the first-reading version, so it doesn't show approval on second reading)
- The saved PDF's title is "Ordinance 2269 - 1st Reading -Website". It ends: "Published in full in the Broomfield Enterprise on Sunday, April 27, 2025 / Posted on the Broomfield Website Thursday, April 24, 2025". The line "Introduced a second time and approved on May 13, 2025, and ordered published." is pre-printed in a copy published before May 13, so it doesn't show that the second reading happened. 2-60-060 is unchanged existing code text in that copy (page image: neither bold nor struck), so the code wording itself is supported.

Replace:
> Broomfield's Municipal Code, as set out in Ordinance No. 2269 (approved on second reading May 13, 2025), says
with:
> Broomfield's Municipal Code, as set out unchanged in the first-reading copy of Ordinance No. 2269 (published April 2025 for a May 13, 2025 second reading), says

In `quote`, replace:
> [...] Introduced a second time and approved on May 13, 2025, and ordered published. [...]
with:
> [...] Published in full in the Broomfield Enterprise on Sunday, April 27, 2025 [...]

### crt-co-broomfield-bpd-civil-process: MINOR (round 1's fix to M1 left the unsupported "no separate sheriff's office" claim in the notes)
- Round 1 M1 took the claim out of the rule because no saved source states it. The same claim is still in the notes of six rows. This finding and the five below make the same fix.
- Source (Ordinance No. 2269, 2-60-060): "The police department includes all municipal police functions and all county sheriff functions, including but not limited to court security, jail management, and civil process."

In `notes`, replace:
> Broomfield is a city and county with no separate sheriff's office: its police department carries out the county sheriff functions, including civil process
with:
> Broomfield is a city and county whose police department carries out the county sheriff functions, including civil process

### crt-co-broomfield-bpd-notices: MINOR (same notes claim as above)
In `notes`, replace:
> Broomfield is a city and county with no separate sheriff's office: its police department carries out the county sheriff functions, including civil process
with:
> Broomfield is a city and county whose police department carries out the county sheriff functions, including civil process

### crt-co-broomfield-bpd-summons-guide: MINOR (same notes claim as above)
In `notes`, replace:
> Broomfield is a city and county with no separate sheriff's office: its police department carries out the county sheriff functions, including civil process
with:
> Broomfield is a city and county whose police department carries out the county sheriff functions, including civil process

### crt-co-broomfield-bpd-writ-fee: MINOR (same notes claim as above)
In `notes`, replace:
> Broomfield is a city and county with no separate sheriff's office: its police department carries out the county sheriff functions, including civil process
with:
> Broomfield is a city and county whose police department carries out the county sheriff functions, including civil process

### crt-co-broomfield-bpd-writ-execution: MINOR (same notes claim as above)
In `notes`, replace:
> Broomfield is a city and county with no separate sheriff's office: its police department carries out the county sheriff functions, including civil process
with:
> Broomfield is a city and county whose police department carries out the county sheriff functions, including civil process

### crt-co-broomfield-bpd-property-pets: MINOR (same notes claim as above)
In `notes`, replace:
> Broomfield is a city and county with no separate sheriff's office: its police department carries out the county sheriff functions, including civil process
with:
> Broomfield is a city and county whose police department carries out the county sheriff functions, including civil process

### crt-co-broomfield-bpd-civil-process: MINOR (the advance-fee statement drops 30-1-116(1)'s "if the same can be ascertained")
- Source (30-1-116(1)): "Except as provided in section 30-1-106, every officer shall collect every fee, as prescribed, for services performed by him or her in advance, if the same can be ascertained".
- The writ-fee row already says "where they can be worked out".

Replace:
> Fees are collected in advance (30-1-116(1)), except
with:
> Fees are collected in advance where they can be worked out (30-1-116(1)), except

### crt-co-broomfield-bpd-civil-process: MINOR (the notes treat "Broomfield has a city council" as a mismatch with (h.5)(II), but the constitution gives the council the board's duties)
- Source (Colo. Const. art. XX, sec. 12): "The city council of the city and county of Broomfield, in addition to performing the duties prescribed in the city and county charter and ordinances, shall perform the duties of a board of county commissioners or may delegate certain duties to various boards and commissions appointed by the city council of the city and county of Broomfield."

In `notes`, replace:
> Broomfield has a city council, and its resolution adopting the June 2026 zones wasn't found or read.
with:
> Broomfield's city council performs the duties of a board of county commissioners (Colo. Const. art. XX, sec. 12), but its resolution adopting the June 2026 zones wasn't found or read.

### crt-co-broomfield-bpd-property-pets: MINOR (the sale notice is stated as "published or posted", but posting is allowed only where the county has no newspaper)
- Source (38-20-109(1)): "after giving ten days' prior notice of the time and place of such sale, with a description of the property to be sold, by one publication in some newspaper published in the county wherein he or she resides or, if there is no such newspaper, by posting in three public places within such county".

Replace:
> a sale after judgment needs ten days' published or posted notice
with:
> a sale after judgment needs ten days' notice published in a newspaper in the lienholder's county (posted in three public places only if there is no such newspaper)

### crt-co-broomfield-bpd-property-pets: MINOR (round 1's M7 note drops 107(1)'s extension by agreement)
- Source (38-20-107(1)): "However, such period of limitation may be extended by agreement between the parties for an additional period not to exceed thirty days."

In `notes`, replace:
> after the charges become due and payable; the row points
with:
> after the charges become due and payable, a period the parties may extend by agreement by up to thirty days; the row points

### crt-co-broomfield-courthouse: MINOR (the landlord line applies the e-filing page's fee-waiver bar to a pro se landlord, but 113.5(1)(b) also covers a pro se landlord)
- Source (C.R.S. 13-40-113.5(1)(b)): "A pro se defendant may file an answer electronically through an e-filing system. If either party is pro se, the party may file a motion or other documents, including, but not limited to, evidence or additional documentation, electronically through an e-filing system."
- Source (page): "Currently, you can't E-File if you have received a fee waiver."
- The notes say the mesh question "concerns tenants". Its second sentence reaches either pro se party, including a landlord without an attorney in a county court residential eviction.

Replace:
> once the case is open you may e-file later papers after registering and opting in to the case, unless you received a fee waiver.
with:
> once the case is open you may e-file later papers after registering and opting in to the case. The page says you can't e-file with a fee waiver; C.R.S. 13-40-113.5(1)(b) lets either party without an attorney in a county court residential eviction file motions and other documents electronically, and whether the two mesh is for the courts, so with a fee waiver be ready to file on paper.

In `citation`, replace:
> Broomfield Combined Courts location page; statewide E-Filing for Non-Attorneys page
with:
> Broomfield Combined Courts location page; statewide E-Filing for Non-Attorneys page; C.R.S. 13-40-113.5(1)(b)

In `notes`, replace:
> it concerns tenants, so this row doesn't state it.
with:
> its second sentence reaches either pro se party, so the rule states it for a landlord without an attorney.

### crt-co-broomfield-sc-not-published: MINOR (the rule states 13-6-410, but the citation doesn't list it)
- Source (13-6-410): "A tape recording of the trial proceedings shall satisfy any requirements of a transcript for appeal, upon the payment of a nominal fee by the appellant." The rule's statement is accurate.

In `citation`, replace:
> Judicial Branch site search; C.R.C.P. 507, 515(a)
with:
> Judicial Branch site search; C.R.C.P. 507, 515(a); C.R.S. 13-6-410

## OK

- `crt-co-broomfield-court-resource-center`
- `crt-co-broomfield-virtual-prior-approval`: 113.5(1)(a) and (2) are stated with the 48-hour discretion and "to the extent practicable".
- `crt-co-broomfield-fed-returns`: 13-6-501(5) is right. The WebEx sheet and judges page match.
- `crt-co-broomfield-bpd-notices` (rule): 1302(1), 1303(1)-(3), (5), 104(1)(d)-(e), 106(1)-(4), 107(1)-(2) and 108(1)-(2) are sized right; the only finding is the notes claim above.
- `crt-co-broomfield-bpd-summons-guide` (rule): round 1's M4 landlord line is right against 112(2) and 115(1)-(2); the only finding is the notes claim above.
- `crt-co-broomfield-bpd-writ-fee` (rule): round 1's M2 framing is in place; (gg), (2), 106(1)-(2), 109 and 116(1) are right; the $265 arithmetic holds. The only finding is the notes claim above.
- `crt-co-broomfield-bpd-writ-execution` (rule): round 1's M5 attribution is in place; 122(1)(a), (a.5), (b) and 115(3) are right. The only finding is the notes claim above.
- In `crt-co-broomfield-bpd-civil-process`, round 1's M1 (rule) and M3 fixes are accurate. In `crt-co-broomfield-bpd-property-pets`, M6 is accurate. In `crt-co-broomfield-sc-not-published`, M8 is accurate.

Counts: 0 SERIOUS, 13 MINOR (in 8 rows); 3 rows fully OK.
