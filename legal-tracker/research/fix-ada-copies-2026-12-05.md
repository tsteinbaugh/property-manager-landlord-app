## FINDINGS

Directive text checked: CJD 05-03 (amended effective November 1, 2026) VI.D.3(a), read in ~/court-corpus-build/CO/rules/cjd/CJD_05-03_amended_eff_2026-11-01.pdf (pdftotext), word for word. No row's own source (policy, order, handout or county page text) mentions the Americans with Disabilities Act in its transcript or recording text; the county pages have only a general "Americans with Disabilities Act" link under Important Links. Every fix was applied to a scratch copy and tested: each old text occurs exactly once in its field (in the original field and as the field stands when that edit is applied, in the order given); the new quote pieces are verbatim in their sources; every single-quoted phrase in each edited `rule` is in its quote; `check-court-research.py CO` passes on the scratch copy (151 courts, 746 rule rows; 15 rows changed, every other row identical). Apply the edits for a row in the order given.

### crt-co-kc-ao-2016-a-2-transcripts: FIX
The rule states CJD 05-03's bar on listening (VI.D.3) and the policy's wariness about releasing recordings, with no ADA route.

In `rule`, replace:
> 13-6-410 makes a tape recording satisfy any transcript requirement.
with:
> 13-6-410 makes a tape recording satisfy any transcript requirement. CJD 05-03 provides that requests for copies of digital recordings made under the Americans with Disabilities Act 'will be considered on a case-by-case basis' (CJD 05-03 VI.D.3(a)); the policy doesn't mention that, and the directive controls.

In `rule`, replace:
> so it can be lodged within 42 days.
with:
> so it can be lodged within 42 days; if you need a copy of a recording because of a disability, ask the court for one under the Americans with Disabilities Act.

In `quote`, replace:
> Washington, and Yuma Counties.
with:
> Washington, and Yuma Counties. [...] Requests for copies of digital recordings made pursuant to the Americans with Disabilities Act will be considered on a case-by-case basis.

In `citation`, replace:
> (Feb. 25, 2016, effective Jan. 4, 2016)
with:
> (Feb. 25, 2016, effective Jan. 4, 2016); Chief Justice Directive 05-03 (amended effective November 1, 2026) VI.D.3(a)

### crt-co-18jd-cjo-12-09-certified-transcripts: FIX
The order bars listening and says copies of the audio will not be provided. Also adds the order's own 'alternate record' sentence (page 3, checked against the page image), which the rule already quoted but the quote lacked.

In `rule`, replace:
> The order says CJD 05-03 controls where they conflict.
with:
> The order says CJD 05-03 controls where they conflict. CJD 05-03 provides that requests for copies of digital recordings made under the Americans with Disabilities Act 'will be considered on a case-by-case basis' (CJD 05-03 VI.D.3(a)); the order doesn't mention that, and the directive controls.

In `rule`, replace:
> also ask for the recording under 13-6-410.
with:
> also ask for the recording under 13-6-410; if you need a copy of a recording because of a disability, ask the court for one under the Americans with Disabilities Act.

In `quote`, replace:
> CJD 05-03 shall control.
with:
> CJD 05-03 shall control. [...] Requests for copies of digital recordings made pursuant to the Americans with Disabilities Act will be considered on a case-by-case basis.

In `citation`, replace:
> Re Official Transcripts/Records (Apr. 19, 2012)
with:
> Re Official Transcripts/Records (Apr. 19, 2012); Chief Justice Directive 05-03 (amended effective November 1, 2026) VI.D.3(a)

In `quote`, replace:
> (tapes or CDs). [...] Copies of the audio
with:
> (tapes or CDs). The Court notes that as outlined in CJO 10-11, no person may utilize any type of recording device or any privately hired court reporter in any courtroom in an effort to create an "alternate record." [...] Copies of the audio

### crt-co-1jd-transcripts-no-audio: FIX
The order bars listening and says copies of the audio will not be provided.

In `rule`, replace:
> and only the Chief Judge may grant an exception.
with:
> and only the Chief Judge may grant an exception. CJD 05-03 provides that requests for copies of digital recordings made under the Americans with Disabilities Act 'will be considered on a case-by-case basis' (CJD 05-03 VI.D.3(a)); the order doesn't mention that, and the directive controls.

In `rule`, replace:
> (co-rule-519-small-claims-appeal).
with:
> (co-rule-519-small-claims-appeal); if you need a copy of a recording because of a disability, ask the court for one under the Americans with Disabilities Act.

In `quote`, replace:
> Copies of the audio will not be provided. [...] Audio Recording
with:
> Copies of the audio will not be provided. [...] Requests for copies of digital recordings made pursuant to the Americans with Disabilities Act will be considered on a case-by-case basis. [...] Audio Recording

In `citation`, replace:
> Jefferson County Clerk of Court Office page; C.R.S. 13-6-410
with:
> Jefferson County Clerk of Court Office page; Chief Justice Directive 05-03 (amended effective November 1, 2026) VI.D.3(a); C.R.S. 13-6-410

### crt-co-8jd-transcripts-audio: FIX
The order says copies of the audio will not be provided, apart from two exceptions; ADA isn't one of them.

In `rule`, replace:
> should issue a protective order barring any other use.
with:
> should issue a protective order barring any other use. CJD 05-03 provides that requests for copies of digital recordings made under the Americans with Disabilities Act 'will be considered on a case-by-case basis' (CJD 05-03 VI.D.3(a)); the order doesn't mention that, and the directive controls.

In `rule`, replace:
> ask for the audio recording under 13-6-410.
with:
> ask for the audio recording under 13-6-410; if you need a copy of a recording because of a disability, ask the court for one under the Americans with Disabilities Act.

In `quote`, replace:
> will still be made available in small claims appeals.
with:
> will still be made available in small claims appeals. [...] Requests for copies of digital recordings made pursuant to the Americans with Disabilities Act will be considered on a case-by-case basis.

In `citation`, replace:
> C.R.S. 13-6-410; CJD 05-03
with:
> C.R.S. 13-6-410; CJD 05-03 VI.D.3(a)

### crt-co-21jd-ao-15-03-transcripts: FIX
The order gives no copies as a matter of course (extraordinary circumstances only) and bars listening. Also adds 13-40-117(1)'s sentence (official 2026 text), which the rule already quoted but the quote lacked.

In `rule`, replace:
> won't accommodate requests to listen to recorded proceedings.
with:
> won't accommodate requests to listen to recorded proceedings. CJD 05-03 provides that requests for copies of digital recordings made under the Americans with Disabilities Act 'will be considered on a case-by-case basis' (CJD 05-03 VI.D.3(a)); the order doesn't mention that, and the directive controls.

In `rule`, replace:
> cite 13-6-410 if told only a transcript will do;
with:
> cite 13-6-410 if told only a transcript will do; if you need a copy of a recording because of a disability, ask the court for one under the Americans with Disabilities Act;

In `quote`, replace:
> The district may impose a reasonable charge for this service.
with:
> The district may impose a reasonable charge for this service. [...] Requests for copies of digital recordings made pursuant to the Americans with Disabilities Act will be considered on a case-by-case basis.

In `citation`, replace:
> (July 29, 2015; media/15903 and media/5783);
with:
> (July 29, 2015; media/15903 and media/5783); Chief Justice Directive 05-03 (amended effective November 1, 2026) VI.D.3(a);

In `quote`, replace:
> by the appellant. [...] Unless such deposit
with:
> by the appellant. [...] If either party feels aggrieved by the judgment rendered in such action before the county court, he may appeal to the district court, as in other cases tried before the county court, with the additional requirements provided in this article. [...] Unless such deposit

### crt-co-11jd-cjd-18-03-recordings: FIX
Directive 18-03 says the courts will not provide audio recordings and bars listening.

In `rule`, replace:
> official transcripts are requested on the transcript request form (JDF 4).
with:
> official transcripts are requested on the transcript request form (JDF 4). Chief Justice Directive 05-03 provides that requests for copies of digital recordings made under the Americans with Disabilities Act 'will be considered on a case-by-case basis' (CJD 05-03 VI.D.3(a)); Directive 18-03 doesn't mention that, and the Chief Justice Directive controls.

In `rule`, replace:
> cite 13-6-410 if told only a transcript will do;
with:
> cite 13-6-410 if told only a transcript will do; if you need a copy of a recording because of a disability, ask the court for one under the Americans with Disabilities Act;

In `quote`, replace:
> requests to listen to recorded proceedings. [...] This order applies
with:
> requests to listen to recorded proceedings. [...] Requests for copies of digital recordings made pursuant to the Americans with Disabilities Act will be considered on a case-by-case basis. [...] This order applies

In `citation`, replace:
> media/15590); CJD 06-02
with:
> media/15590); Chief Justice Directive 05-03 (amended effective November 1, 2026) VI.D.3(a); CJD 06-02

### crt-co-9jd-ao-05-07-recordings: FIX
The order says the district will not copy recordings for dissemination.

In `rule`, replace:
> no unauthorized recording devices are allowed in a courtroom.
with:
> no unauthorized recording devices are allowed in a courtroom. CJD 05-03 provides that requests for copies of digital recordings made under the Americans with Disabilities Act 'will be considered on a case-by-case basis' (CJD 05-03 VI.D.3(a)); the order doesn't mention that, and the directive controls.

In `rule`, replace:
> cite 13-6-410 if told only a transcript will do;
with:
> cite 13-6-410 if told only a transcript will do; if you need a copy of a recording because of a disability, ask the court for one under the Americans with Disabilities Act;

In `quote`, replace:
> for dissemination. [...] Persons requesting
with:
> for dissemination. [...] Requests for copies of digital recordings made pursuant to the Americans with Disabilities Act will be considered on a case-by-case basis. [...] Persons requesting

In `citation`, replace:
> (amended February 4, 2016; media/5702);
with:
> (amended February 4, 2016; media/5702); Chief Justice Directive 05-03 (amended effective November 1, 2026) VI.D.3(a);

### crt-co-6jd-ao-2005-8-recordings: FIX
The order allows copies only on good cause and a court order and bars listening; no ADA route is named.

In `rule`, replace:
> requests to listen to recorded proceedings'. The undated
with:
> requests to listen to recorded proceedings'. CJD 05-03 provides that requests for copies of digital recordings made under the Americans with Disabilities Act 'will be considered on a case-by-case basis' (CJD 05-03 VI.D.3(a)); the order, which allows copies only on good cause shown and a court order, doesn't mention that, and the directive controls. The undated

In `rule`, replace:
> cite 13-6-410 if told only a transcript will do;
with:
> cite 13-6-410 if told only a transcript will do; if you need a copy of a recording because of a disability, ask the court for one under the Americans with Disabilities Act;

In `quote`, replace:
> (tapes, disks or CDs).
with:
> (tapes, disks or CDs). [...] Requests for copies of digital recordings made pursuant to the Americans with Disabilities Act will be considered on a case-by-case basis.

In `citation`, replace:
> Digital Recording Request Form; 6th JD
with:
> Digital Recording Request Form; Chief Justice Directive 05-03 (amended effective November 1, 2026) VI.D.3(a); 6th JD

### crt-co-7jd-transcripts-recordings: FIX
The order gives copies only for small claims appeals (and TERPO respondents); the course says not to expect a copy in any other case.

In `rule`, replace:
> only to those the court authorizes to prepare official transcripts.
with:
> only to those the court authorizes to prepare official transcripts. CJD 05-03 provides that requests for copies of digital recordings made under the Americans with Disabilities Act 'will be considered on a case-by-case basis' (CJD 05-03 VI.D.3(a)); the order doesn't mention that, and the directive controls.

In `rule`, replace:
> don't expect a copy of a recording in any other case;
with:
> don't expect a copy of a recording in any other case unless you need one because of a disability, in which case ask the court for one under the Americans with Disabilities Act;

In `quote`, replace:
> Done this 27th day of November, 2019.
with:
> Done this 27th day of November, 2019. [...] Requests for copies of digital recordings made pursuant to the Americans with Disabilities Act will be considered on a case-by-case basis.

In `citation`, replace:
> (amended November 27, 2019; media/12109);
with:
> (amended November 27, 2019; media/12109); Chief Justice Directive 05-03 (amended effective November 1, 2026) VI.D.3(a);

### crt-co-arap-transcripts-no-audio: FIX
The handout says audio CDs or tapes will not be provided.

In `rule`, replace:
> tapes of a hearing, citing CJD 05-03.
with:
> tapes of a hearing, citing CJD 05-03. CJD 05-03 provides that requests for copies of digital recordings made under the Americans with Disabilities Act 'will be considered on a case-by-case basis' (CJD 05-03 VI.D.3(a)); the handout doesn't mention that, and the directive controls.

In `rule`, replace:
> also ask for the recording under 13-6-410.
with:
> also ask for the recording under 13-6-410; if you need a copy of a recording because of a disability, ask the court for one under the Americans with Disabilities Act.

In `quote`, replace:
> will not be provided per CJD 05-03.
with:
> will not be provided per CJD 05-03. [...] Requests for copies of digital recordings made pursuant to the Americans with Disabilities Act will be considered on a case-by-case basis.

In `citation`, replace:
> How to Request a Hearing Transcript (media/20001)
with:
> How to Request a Hearing Transcript (media/20001); Chief Justice Directive 05-03 (amended effective November 1, 2026) VI.D.3(a)

### crt-co-douglas-records-transcripts: NO CHANGE (no refusal: the row reports JDF 4's $35 recording for small claims appeals and sends the requester to the district's policy for other audio; no 23rd JD order refuses copies or listening)

### crt-co-kc-ao-2021-e-transcripts-sealed: NO CHANGE (about sealing filed transcripts and copy fees; says nothing about recordings)

### crt-co-18jd-civil-record-reporters: NO CHANGE (about reporters vs. digital recording in district civil cases; doesn't refuse copies or listening (the refusal is in crt-co-18jd-cjo-12-09-certified-transcripts, now fixed))

### crt-co-23jd-cjo-25-21-reporters: NO CHANGE (about reporters vs. digital recording in district civil cases; no refusal of copies or listening)

### crt-co-17jd-transcripts-no-audio: FIX
Not on the candidate list (found by the scan). The page says the district doesn't provide audio recordings, except when required by law.

In `rule`, replace:
> except when required by law. Adams records
with:
> except when required by law. CJD 05-03 provides that requests for copies of digital recordings made under the Americans with Disabilities Act 'will be considered on a case-by-case basis' (CJD 05-03 VI.D.3(a)); the page doesn't name that exception, and the directive controls. Adams records

In `rule`, replace:
> also ask for the recording under 13-6-410.
with:
> also ask for the recording under 13-6-410; if you need a copy of a recording because of a disability, ask the court for one under the Americans with Disabilities Act.

In `quote`, replace:
> audio recordings of court hearings, except when required by law.
with:
> audio recordings of court hearings, except when required by law. [...] Requests for copies of digital recordings made pursuant to the Americans with Disabilities Act will be considered on a case-by-case basis.

In `citation`, replace:
> Records and Transcripts section; C.R.S. 13-6-410
with:
> Records and Transcripts section; Chief Justice Directive 05-03 (amended effective November 1, 2026) VI.D.3(a); C.R.S. 13-6-410

### crt-co-4jd-transcripts-no-audio: FIX
Not on the candidate list (found by the scan). El Paso's page says audio recordings are not available.

In `rule`, replace:
> in Room S101 ((719) 452-5490).
with:
> in Room S101 ((719) 452-5490). CJD 05-03 provides that requests for copies of digital recordings made under the Americans with Disabilities Act 'will be considered on a case-by-case basis' (CJD 05-03 VI.D.3(a)); the page doesn't mention that, and the directive controls.

In `rule`, replace:
> also ask for the recording under 13-6-410.
with:
> also ask for the recording under 13-6-410; if you need a copy of a recording because of a disability, ask the court for one under the Americans with Disabilities Act.

In `quote`, replace:
> Please note that audio recordings are not available.
with:
> Please note that audio recordings are not available. [...] Requests for copies of digital recordings made pursuant to the Americans with Disabilities Act will be considered on a case-by-case basis.

In `citation`, replace:
> El Paso County Court page, Quick Links; C.R.S. 13-6-410
with:
> El Paso County Court page, Quick Links; Chief Justice Directive 05-03 (amended effective November 1, 2026) VI.D.3(a); C.R.S. 13-6-410

### crt-co-10jd-ao-18-05-transcripts: FIX
Not on the candidate list (found by the scan). The order won't duplicate audio or let anyone listen. Also adds 13-40-117(1)'s sentence (official 2026 text), which the rule already quoted but the quote lacked.

In `rule`, replace:
> by email to 10CourtReporter@judicial.state.co.us.
with:
> by email to 10CourtReporter@judicial.state.co.us. CJD 05-03 provides that requests for copies of digital recordings made under the Americans with Disabilities Act 'will be considered on a case-by-case basis' (CJD 05-03 VI.D.3(a)); the order doesn't mention that, and the directive controls.

In `rule`, replace:
> so cite the statute if told only a transcript will do;
with:
> so cite the statute if told only a transcript will do; if you need a copy of a recording because of a disability, ask the court for one under the Americans with Disabilities Act;

In `quote`, replace:
> for counsel, litigants or the general public.
with:
> for counsel, litigants or the general public. [...] Requests for copies of digital recordings made pursuant to the Americans with Disabilities Act will be considered on a case-by-case basis.

In `citation`, replace:
> (media/6165);
with:
> (media/6165); Chief Justice Directive 05-03 (amended effective November 1, 2026) VI.D.3(a);

In `quote`, replace:
> clerk of the county court, [...] upon such fact
with:
> clerk of the county court, [...] If either party feels aggrieved by the judgment rendered in such action before the county court, he may appeal to the district court, as in other cases tried before the county court, with the additional requirements provided in this article. [...] upon such fact

### crt-co-12jd-transcripts-recordings: FIX
Not on the candidate list (found by the scan). No copies outside small claims appeals (and TERPO hearings); the course says not to expect one.

In `rule`, replace:
> (719) 589-7614, 12transcriptcoordinator@judicial.state.co.us.
with:
> (719) 589-7614, 12transcriptcoordinator@judicial.state.co.us. CJD 05-03 provides that requests for copies of digital recordings made under the Americans with Disabilities Act 'will be considered on a case-by-case basis' (CJD 05-03 VI.D.3(a)); the orders and the policy don't mention that, and the directive controls.

In `rule`, replace:
> don't expect a copy of a recording outside a small claims appeal.
with:
> don't expect a copy of a recording outside a small claims appeal, unless you need one because of a disability, in which case ask the court for one under the Americans with Disabilities Act.

In `quote`, replace:
> or the general public [...] indicate whether
with:
> or the general public [...] Requests for copies of digital recordings made pursuant to the Americans with Disabilities Act will be considered on a case-by-case basis. [...] indicate whether

In `citation`, replace:
> Transcript Ordering Policy (updated April 2024); C.R.S.
with:
> Transcript Ordering Policy (updated April 2024); Chief Justice Directive 05-03 (amended effective November 1, 2026) VI.D.3(a); C.R.S.

### crt-co-5jd-ao-2024-6-recordings: FIX
Not on the candidate list (found by the scan). No copies except small claims or 'where otherwise provided by law or court rule'; ADA isn't named.

In `rule`, replace:
> official record of court proceedings.' Above the order:
with:
> official record of court proceedings.' CJD 05-03 provides that requests for copies of digital recordings made under the Americans with Disabilities Act 'will be considered on a case-by-case basis' (CJD 05-03 VI.D.3(a)); the order doesn't name that, beyond its 'where otherwise provided by law or court rule', and the directive controls. Above the order:

In `rule`, replace:
> and in small claims, the recording can serve as the record on appeal on the nominal fee.
with:
> in small claims, the recording can serve as the record on appeal on the nominal fee; and if you need a copy of a recording because of a disability, ask the court for one under the Americans with Disabilities Act.

In `quote`, replace:
> on the judicial website for the 5th Judicial District.
with:
> on the judicial website for the 5th Judicial District. [...] Requests for copies of digital recordings made pursuant to the Americans with Disabilities Act will be considered on a case-by-case basis.

In `citation`, replace:
> (April 17, 2024; media/13828);
with:
> (April 17, 2024; media/13828); Chief Justice Directive 05-03 (amended effective November 1, 2026) VI.D.3(a);

### crt-co-20jd-ao-20-113-audio: NO CHANGE (the district sells copies of the audio ($35 a disc); nothing refused)

### crt-co-14jd-which-orders-govern: NO CHANGE (pointer to crt-co-14jd-cjo-19-02-audio, already fixed)

### crt-co-11jd-which-orders-govern: NO CHANGE (pointer to crt-co-11jd-cjd-18-03-recordings (fixed here))

### crt-co-9jd-which-orders-govern: NO CHANGE (pointer to crt-co-9jd-ao-05-07-recordings (fixed here))

### crt-co-6jd-which-orders-govern: NO CHANGE (pointer to crt-co-6jd-ao-2005-8-recordings (fixed here))

### crt-co-7jd-which-orders-govern: NO CHANGE (pointer to crt-co-7jd-transcripts-recordings (fixed here))

### crt-co-12jd-which-orders-govern: NO CHANGE (pointer to crt-co-12jd-transcripts-recordings (fixed here))

### crt-co-5jd-which-orders-govern: NO CHANGE (pointer to crt-co-5jd-ao-2024-6-recordings (fixed here))

### crt-co-20jd-which-orders-govern: NO CHANGE (pointer to crt-co-20jd-ao-20-113-audio, which refuses nothing)

### crt-co-prowers-sc-not-published: NO CHANGE (small claims pointer to crt-co-15jd-transcript-requests, already fixed (same treatment as the Moffat and Routt small claims rows))

### crt-co-moffat-sc-tuesday-returns: NO CHANGE (small claims pointer to crt-co-14jd-cjo-19-02-audio, already fixed)

### crt-co-routt-sc-returns-mediation: NO CHANGE (small claims pointer to crt-co-14jd-cjo-19-02-audio, already fixed)

### crt-co-chaffee-sc-not-published: NO CHANGE (small claims pointer to crt-co-11jd-cjd-18-03-recordings (fixed here); its course is the 13-6-410 appeal)

### crt-co-fremont-sc-not-published: NO CHANGE (small claims pointer to crt-co-11jd-cjd-18-03-recordings (fixed here))

### crt-co-garfield-sc-not-published: NO CHANGE (small claims pointer to crt-co-9jd-ao-05-07-recordings (fixed here))

### crt-co-la-plata-sc-not-published: NO CHANGE (small claims pointer to crt-co-6jd-ao-2005-8-recordings (fixed here))

### crt-co-mesa-sc-not-published: NO CHANGE (small claims pointer to crt-co-21jd-ao-15-03-transcripts (fixed here))

### crt-co-broomfield-sc-not-published: NO CHANGE (small claims pointer to crt-co-17jd-transcripts-no-audio (fixed here))

### crt-co-teller-sc-not-published: NO CHANGE (small claims pointer to crt-co-4jd-transcripts-no-audio (fixed here))

### crt-co-montrose-sc-not-published: NO CHANGE (small claims pointer to crt-co-7jd-transcripts-recordings (fixed here); states only the small claims copy)

### crt-co-delta-sc-not-published: NO CHANGE (small claims pointer to crt-co-7jd-transcripts-recordings (fixed here); states only the small claims copy)

### crt-co-alamosa-sc-not-published: NO CHANGE (small claims pointer to crt-co-12jd-transcripts-recordings (fixed here); states only the small claims copy)

### crt-co-rio-grande-sc-not-published: NO CHANGE (small claims pointer to crt-co-12jd-transcripts-recordings (fixed here); states only the small claims copy)

### crt-co-eagle-sc-not-published: NO CHANGE (small claims pointer to crt-co-5jd-ao-2024-6-recordings (fixed here); states only the small claims exception)

### crt-co-lake-sc-not-published: NO CHANGE (small claims pointer to crt-co-5jd-ao-2024-6-recordings (fixed here))

### crt-co-summit-sc-not-published: NO CHANGE (small claims pointer to crt-co-5jd-ao-2024-6-recordings (fixed here))

### crt-co-clear-creek-sc-not-published: NO CHANGE (small claims pointer to crt-co-5jd-ao-2024-6-recordings (fixed here))

### crt-co-broomfield-courthouse: NO CHANGE (one-line pointer to crt-co-17jd-transcripts-no-audio (fixed here))

### crt-co-boulder-self-help: NO CHANGE (pointer to crt-co-20jd-ao-20-113-audio; audio requests are taken, nothing refused)

### crt-co-larimer-sc-magistrates-efiling: NO CHANGE (pointer to crt-co-8jd-transcripts-audio (fixed here))

Other rows the scan matched ("audio", "recording", "listen", "CD", "tapes") are about devices in the courthouse, recording by others, exhibits on discs, appearing by audio, remote proceedings or recording fees at the clerk and recorder; none refuses copies of court recordings or listening, so none needs the fix. `staging/court-grand.csv` (not merged) has only the small claims pointer to crt-co-14jd-cjo-19-02-audio, already fixed.
## LEADS (other ways a policy may not fit CJD 05-03; not checked further, no edits proposed)

- `crt-co-6jd-ao-2005-8-recordings`: the attached La Plata form sells a "listening" CD for a $10.00 search fee plus $35.00 a hearing on a local form. CJD 05-03 VI.D.2 lets a district sell copies, but at "the prevailing rate prescribed by this CJD" and on "the request forms for copies of audio recorded proceedings approved by the SCAO" (VI.D.2(a)). The $10 search fee and the local form may not fit. The extracted directive text shows no audio rate, so Appendix A needs reading from the PDF.
- `crt-co-1jd-transcripts-no-audio`, `crt-co-18jd-cjo-12-09-certified-transcripts`, `crt-co-21jd-ao-15-03-transcripts`, `crt-co-kc-ao-2016-a-2-transcripts`, `crt-co-14jd-cjo-19-02-audio`: the orders cite CJD 05-03 by superseded numbering (V(E), IV(D), V.E). The duty is now in VI.D. Each row already says the directive controls, or it states the current section, so this is a stale reference, not a conflict.
- `crt-co-8jd-transcripts-audio`: releasing audio "to perfect the record" on an objection sits beside VI.D.2(b) (copies are not the official record). This looks consistent, since the release is for objecting, not for use as the record, but it isn't confirmed.
- `crt-co-7jd-transcripts-recordings`, `crt-co-12jd-transcripts-recordings`: "Completed transcripts will not be uploaded into the electronic case file". CJD 05-03 VI.G.3 (final transcripts submitted to the court, per `crt-co-kc-ao-2021-e-transcripts-sealed`'s notes) may bear on this. Not read here.
- Status vs. notes: several VERIFIED rows touched here (`crt-co-8jd-transcripts-audio`, `crt-co-21jd-ao-15-03-transcripts`, `crt-co-9jd-ao-05-07-recordings`, `crt-co-23jd-cjo-25-21-reporters`) have notes that still end "Drafted ...; no independent check yet." with no check-round entry after it. Others record only round 1 or 2 (`crt-co-11jd-cjd-18-03-recordings`, `crt-co-6jd-ao-2005-8-recordings`, `crt-co-7jd-transcripts-recordings`). This is a notes bookkeeping gap only.
