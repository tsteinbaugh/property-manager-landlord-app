# Independent check, round 3 (last): Broomfield rows (2026-12-03)

Rows: `legal-tracker/research/staging/court-broomfield.csv` (11 rows). Checked from disk only; no CSV edited.

What was done:
- Every quote piece (split on `[...]`) machine-checked against the saved Broomfield texts and OCR, the Douglas e-filing page, the Lexis small claims rules and the official 2026 C.R.S. text (titles 00, 13, 30, 38): all found except one piece, which differs only by a stray space at a line-break hyphen (below).
- Read whole in the 2026 text: C.R.S. 13-40-104(1)(d)-(e.5), 106, 107, 108, 111, 112, 113.5, 115, 122; 38-12-1302, 1303; 30-1-104, 105.5, 106 to 109, 116; 38-20-102, 107, 109, 116(1)-(2); 13-6-405, 410, 501(5); Colo. Const. art. XX, sec. 11; C.R.C.P. 507, 511, 515; C.R.M. 8(b).
- Read whole: the BPD eviction guide, Civil Unit page, FAQ, Information for Service form, both fee schedules, Ordinance No. 2269's first-reading copy (2-60-060 and the closing lines), the county page, virtual courtrooms page, WebEx sheet. The zone map page image (pdftoppm) was compared with the OCR: the five zone fees ($7, $3, $2, $4, $6) match, dated 6/5/2026.
- Every related id named in a row exists in `court-rules-CO.csv` or the staging files (the only unmatched string is the host name `co-broomfield.civicplus.com` in a note).
- Rounds 1 and 2's fixes are in place and accurate in all eight rows named for extra attention.

## FINDINGS

### crt-co-broomfield-bpd-writ-execution: MINOR (a quote piece has a stray space at a line-break hyphen)
- Source (guide, page 6, the line wraps after the hyphen of the compound): "If the officers determine there are not enough workers to complete the eviction within the two-" / "hour time limit, the eviction will be postponed and re-scheduled for a later date." The guide prints the compound as "two-hour" elsewhere ("the two-hour limit").

In `quote`, replace:
> to complete the eviction within the two- hour time limit, the eviction will be postponed
with:
> to complete the eviction within the two-hour time limit, the eviction will be postponed

## OK

- `crt-co-broomfield-courthouse`: hours, phones, Records Unit, the Adams interpretation number, the e-filing page's three statements and round 2's 113.5(1)(b) sentence are right.
- `crt-co-broomfield-court-resource-center`
- `crt-co-broomfield-virtual-prior-approval`: 113.5(1)(a), (2) and the scope ("in other cases, get the court's approval first") are sized right.
- `crt-co-broomfield-fed-returns`: WebEx sheet, judges page, 13-6-501(5) (consistent with C.R.M. 8(b)) are right.
- `crt-co-broomfield-bpd-civil-process`: art. XX sec. 11, the first-reading framing of Ordinance 2269, the fee figures against both schedules and the zone map, 30-1-104(1)(a.5), (b.5), (h.5)(II), 105.5, 106(2), 109, 116(1) ("where they can be worked out") and 13-40-112 are right.
- `crt-co-broomfield-bpd-notices`: 38-12-1302(1), 1303(1)-(3), (5), 13-40-104(1)(d)-(e), 106(1)-(4), 107(1)-(2), 108(1)-(2) are sized right; the notes fix from round 2 is in place.
- `crt-co-broomfield-bpd-summons-guide`: 13-40-111(1), 112(1)-(3), 115(1) and the landlord line are right.
- `crt-co-broomfield-bpd-writ-fee`: (gg), (2), 106(1)-(2), 109, 116(1), note (2) and the $265 arithmetic are right.
- `crt-co-broomfield-bpd-writ-execution` (rule and notes): 122(1)(a), (a.5), (b), 115(3) and the guide's steps are right; the only finding is the quote spacing above.
- `crt-co-broomfield-bpd-property-pets`: 122(2)-(4), (2.5), 38-20-102(3)(a)-(b), 107(1), (3), 109(1) (newspaper, posting only if none) and 116(1)-(2) are right.
- `crt-co-broomfield-sc-not-published`: C.R.C.P. 507, 511(b), 515(a) and 13-6-410 (now cited) are right.

Counts: 0 SERIOUS, 1 MINOR (in 1 row); 10 rows fully OK.
