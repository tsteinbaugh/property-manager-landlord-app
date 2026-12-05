## FINDINGS

Method: the draft's 63 edits were parsed from `fix-ada-copies-2026-12-05.md` and applied in order to a scratch copy of `court-rules-CO.csv` (scripts in the scratchpad `chk-ada-sweep/`). Each old text occurs exactly once in its field, both in the original field and as the field stands when the edit is applied, and each new text occurs once afterward. Only `rule`, `quote` and `citation` change, in exactly the 15 rows named. CJD 05-03 VI.D.3(a) was read in `CJD_05-03_amended_eff_2026-11-01.pdf` (pdftotext): it sits under VI.D.3 (the bar on listening) and reads word for word as quoted. Every new quote piece (15 ADA pieces, the 18th JD "alternate record" piece, and 13-40-117(1) in the 21st and 10th JD rows) was machine-checked against its source. Normalization: NFKC, curly quotes and dashes folded, whitespace collapsed. Title 13's ANNOTATION blocks were cut to the next section heading, and the cut was confirmed by an annotation-only control ("damages under § 13-40-117. Since this"), which is in the raw file but not the cut text. 18 pieces, 0 missing. 20 planted near misses were all caught: 9 on the ADA sentence ("granted", "Disability Act", "Rehabilitation Act", "audio recordings", "case by case" without hyphens, "listen to", "will not be", "made under", "shall be"), 5 on the 18th JD sentence (CJO 10-12, "any recording device", "privately retained", "official record", "in order to") and 6 on 13-40-117(1) ("she", "civil cases", "this section", "any party", "before the district court", "court of appeals"). The 18th JD piece was also read against the page 3 image (`arapahoe/ocr/cjo-12-09-3.png`), and it matches. Every single-quoted phrase in each edited `rule` is in that row's quote, both after the draft and after the fixes below. I then applied the fixes below on top of the draft and re-ran every check, and all pass. I read each row's own source for "doesn't mention": no transcript or recording text in any of them names the ADA. The Adams, El Paso, Eagle and Kit Carson county pages have only the general "Americans with Disabilities Act" link. The three 12th JD orders open with an H.B. 21-110 notice naming the 12th JD ADA Coordinator ((719) 589-7601), but it is about reading the document with assistive technology, not about recordings, so "don't mention that" holds. `check-court-research.py` wasn't run on the scratch copy, because its paths are fixed to the repo.

Apply the fixes below after the draft's edits, in the order given.

### crt-co-kc-ao-2016-a-2-transcripts: OK
The policy doesn't refuse copies in so many words. It says recordings that pick up off-record comments "should not be disseminated by the Court" and sends parties to the transcript, which is a no-dissemination stance, so "the directive controls" is fair. The policy has no ADA text. The course clause is safe.

### crt-co-18jd-cjo-12-09-certified-transcripts: OK
"Copies of the audio will not be provided" is absolute, and the order itself says CJD 05-03 controls where they conflict. The order has no ADA text. The added "alternate record" piece is verbatim in the OCR and matches the page 3 image. 'alternate record' is now covered by the quote.

### crt-co-1jd-transcripts-no-audio: OK
CJO 2017-10 (OCR) says "Copies of the audio will not be provided" and that CJD 05-03 controls on a direct conflict. Neither the order nor JDF 4 nor the clerk page has ADA text.

### crt-co-8jd-transcripts-audio: MINOR (citation style)
Amended AO 2023-1 names two exceptions (small claims appeals; perfecting the record) plus a law enforcement request route. None is ADA. The sentence and course are right. The citation's bare "CJD 05-03 VI.D.3(a)" doesn't name the version, unlike the other 14 rows (VI.D.3(a) is the November 2026 numbering).
In `citation`, replace:
> C.R.S. 13-6-410; CJD 05-03 VI.D.3(a)
with:
> C.R.S. 13-6-410; Chief Justice Directive 05-03 (amended effective November 1, 2026) VI.D.3(a)

### crt-co-21jd-ao-15-03-transcripts: OK
Under AO 15-03, no copies are given "as a matter of course", only in what a judicial officer deems extraordinary circumstances, and listening is barred. That is a higher bar than case-by-case consideration, so "the directive controls" is fair. The added 13-40-117(1) piece is verbatim in the official 2026 text (annotations cut), and 'as in other cases tried before the county court' is now covered.

### crt-co-11jd-cjd-18-03-recordings: MINOR (quote order)
Directive 18-03 says the district "will not provide audio recordings of court proceedings". The sentence and course are right. The ADA piece is placed between two pieces of 18-03, so the quote reads as if "This order applies..." followed the CJD sentence. Move it after the last 18-03 piece, which is where the rule states it.
In `quote`, replace:
> requests to listen to recorded proceedings. [...] Requests for copies of digital recordings made pursuant to the Americans with Disabilities Act will be considered on a case-by-case basis. [...] This order applies
with:
> requests to listen to recorded proceedings. [...] This order applies
In `quote`, replace:
> within the 11th Judicial District. [...] The court shall also
with:
> within the 11th Judicial District. [...] Requests for copies of digital recordings made pursuant to the Americans with Disabilities Act will be considered on a case-by-case basis. [...] The court shall also

### crt-co-9jd-ao-05-07-recordings: MINOR (quote order)
AO 05-07 says the district "will not copy" recordings "for dissemination". The sentence and course are right. As in the 11th JD row, the ADA piece splits the order's pieces (between its paragraphs 2 and 3), while the rule states the ADA sentence after the order's last point (recording devices). Move it.
In `quote`, replace:
> for dissemination. [...] Requests for copies of digital recordings made pursuant to the Americans with Disabilities Act will be considered on a case-by-case basis. [...] Persons requesting
with:
> for dissemination. [...] Persons requesting
In `quote`, replace:
> or the FTR machines. [...] Email for
with:
> or the FTR machines. [...] Requests for copies of digital recordings made pursuant to the Americans with Disabilities Act will be considered on a case-by-case basis. [...] Email for

### crt-co-6jd-ao-2005-8-recordings: OK
AO 2005-8 allows copies only on "good cause shown and ordered by the court", and the draft's sentence says so before "the directive controls". That's a fair reading: a court order on good cause is a narrower door than case-by-case consideration, and the sentence doesn't hide the order's route. Neither the order nor the attached form has ADA text.

### crt-co-7jd-transcripts-recordings: OK
AO 2018-04 gives copies only for small claims appeals and TERPO respondents, and "for all other matters" only to authorized transcribers. The ADA piece follows the order's last piece. The course's "unless you need one because of a disability" is the 14th JD model's wording.

### crt-co-arap-transcripts-no-audio: OK
The handout says "Requests for audio CDs or Tapes of the hearing will not be provided per CJD 05-03". It cites the directive itself, and it has no ADA text.

### crt-co-17jd-transcripts-no-audio: MINOR (claims a conflict the page leaves room for)
The Adams page says the district "does not provide audio recordings of court hearings, except when required by law". An ADA request may fall within that exception, so the page's own words leave room, and "doesn't name that exception, and the directive controls" reads as a conflict that may not be there. The rule should say the page leaves room and keep the directive's precedence only conditionally. 'except when required by law' is in the quote.
In `rule`, replace:
> the page doesn't name that exception, and the directive controls.
with:
> the page doesn't name it; its 'except when required by law' leaves room for it, and so far as the page would keep such a request from case-by-case consideration, the directive controls.

### crt-co-4jd-transcripts-no-audio: OK
The El Paso page says "Please note that audio recordings are not available", with no exception. The three CJOs the row cites have no ADA text.

### crt-co-10jd-ao-18-05-transcripts: MINOR (quote order)
AO 18-05 won't duplicate audio or let anyone listen. The sentence and course are right, and the added 13-40-117(1) piece is verbatim. The ADA piece is placed between 18-05's first paragraph and its second ("All transcripts..."), but the rule states it after 18-05's ordering and payment terms. Move it after the last 18-05 piece.
In `quote`, replace:
> or the general public. [...] Requests for copies of digital recordings made pursuant to the Americans with Disabilities Act will be considered on a case-by-case basis. [...] All transcripts
with:
> or the general public. [...] All transcripts
In `quote`, replace:
> until payment is made. [...] A tape recording
with:
> until payment is made. [...] Requests for copies of digital recordings made pursuant to the Americans with Disabilities Act will be considered on a case-by-case basis. [...] A tape recording

### crt-co-12jd-transcripts-recordings: MINOR (quote order)
AO 2005-06 and the policy refuse copies outside small claims appeals and TERPO hearings. The sentence ("the orders and the policy don't mention that") holds, since the ADA Coordinator notice on the orders is about reading the PDF. The ADA piece splits the Transcript Ordering Policy's pieces (between paragraph 1 and paragraph 2), while the rule states it after the policy's contact line. Move it after "Updated April 2024".
In `quote`, replace:
> or the general public [...] Requests for copies of digital recordings made pursuant to the Americans with Disabilities Act will be considered on a case-by-case basis. [...] indicate whether
with:
> or the general public [...] indicate whether
In `quote`, replace:
> Updated April 2024 [...] counsel upon agreement
with:
> Updated April 2024 [...] Requests for copies of digital recordings made pursuant to the Americans with Disabilities Act will be considered on a case-by-case basis. [...] counsel upon agreement

### crt-co-5jd-ao-2024-6-recordings: MINOR (claims a conflict the order leaves room for)
AO 2024-6 refuses copies "except for small claims proceedings ... or where otherwise provided by law or court rule". A Chief Justice Directive provision is plausibly "court rule" in that sense, and the ADA is law, so the order's own exception leaves room. The draft notices the phrase but still ends "and the directive controls". The rule should say the exception leaves room and keep the directive's precedence only conditionally. The course edit is fine.
In `rule`, replace:
> the order doesn't name that, beyond its 'where otherwise provided by law or court rule', and the directive controls.
with:
> the order doesn't name it; its exception 'where otherwise provided by law or court rule' leaves room for it, and so far as the order would keep such a request from case-by-case consideration, the directive controls.

## No-change rows

- crt-co-douglas-records-transcripts: agreed. The row reports JDF 4's $35 recording "for small claims appeals only" and JDF 4's "check with the district" for other audio. It never says a copy will be refused, and its course asks only for the small claims recording.
- crt-co-kc-ao-2021-e-transcripts-sealed: agreed. It covers sealing filed transcripts, copies of transcripts and copy fees, and says nothing about recordings.
- crt-co-18jd-civil-record-reporters: agreed. It covers reporter versus digital recording in district civil cases and states no refusal of audio copies or listening. The refusal is in the 12-09 row, which is fixed.
- crt-co-23jd-cjo-25-21-reporters: agreed. It covers reporter versus digital recording in district civil cases, with no refusal.
- crt-co-20jd-ao-20-113-audio: agreed. The district sells audio CDs ($35 a disc). The only limit is release of suppressed or redacted hearings to those with access under CJD 05-01, and a party has access. Nothing is refused.

## Spot-check

1. CJD 05-03 (amended effective November 1, 2026) VI.D.3 and 3(a), read in the saved PDF via pdftotext: "Judicial districts shall not permit parties to listen to recorded proceedings as the recording is not the official record of the proceeding." "a. Requests for copies of digital recordings made pursuant to the Americans with Disabilities Act will be considered on a case-by-case basis." Matches every row's quote and the rule's 'will be considered on a case-by-case basis'.
2. C.R.S. 13-40-117(1), official 2026 text (crs2026-title-13.txt): "If either party feels aggrieved by the judgment rendered in such action before the county court, he may appeal to the district court, as in other cases tried before the county court, with the additional requirements provided in this article." Matches the piece added to the 21st and 10th JD quotes.
3. C.R.S. 13-6-410, official 2026 text: "A tape recording of the trial proceedings shall satisfy any requirements of a transcript for appeal, upon the payment of a nominal fee by the appellant." Matches the piece the rows already carry, and the small claims carve-outs they state are unaffected by the ADA addition.
