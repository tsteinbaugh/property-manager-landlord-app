# Conejos court research, independent check, round 2 (2026-12-05)

Rows: `staging/court-conejos.csv` (8 rows, NEEDS_REVIEW, round 1 edits applied; re-read at 23:07 local after one clerk-filing sentence changed during the check, to "the notice gives no street address for the Concilio Superior") and `~/court-corpus-build/CO/courts/conejos/CONTACTS-PROPOSED.csv` (5 contacts). I worked read-only from disk and fetched nothing. I read every row whole and formed my own view before reading round 1.

How checked:
- **Quotes.** My own script (`python3 -I`, scratchpad, paths as arguments) splits each quote on `[...]`, folds NFKC, quotes and dashes, joins line-break hyphens and collapses whitespace. I ran it against:
  - `courts/conejos/txt/`, `courts/alamosa/txt/` (12th JD orders);
  - `courts/eagle/txt/e-filing-non-attorneys.txt`, `rules/lexis/`;
  - CJD 23-03 and the Alamosa clinic slides (through pdftotext);
  - CRS 2026 titles 13, 24, 30 and 38.

  Every piece in all 8 rows was found, none only with spaces removed. I also checked the Conejos-specific pieces against their own files (for example, the Conejos block of the collections page gives 603 Main Street with "8:00 a.m.-5:00 p.m." and 719-376-5465).
- **Planted negatives.** Five near misses were all caught:
  - "closed until December 2026";
  - 10:30 a.m. returns;
  - "not more than ten days" in 13-40-111(1);
  - "by the appellee" in 13-6-410;
  - "603 Main Street Alamosa".
- **Single-quoted passages.** 82 in the `rule` fields. Each one is in its own row's quote. The five my pattern flagged were possessive apostrophes; I read them by hand.
- **Statutes and rules read against the rows.** C.R.S. 13-6-410, 13-6-411.5, 13-6-501, 13-40-110(1), 111, 112, 113.5, 24-11-101 and 24-11-110; C.R.C.P. 306 and 411 (whole); JDF 4 and the 12th JD Transcript Ordering Policy. All match, with their exceptions kept:
  - 13-40-112(4)'s "business days";
  - 24-11-101(2)'s Sunday-only rule and its "next succeeding day";
  - 24-11-110's "next succeeding full business day";
  - 13-40-113.5(1)(a), (b), (e), (2);
  - 411(a)'s appellant deposit and 411(b)'s 14-day objections;
  - 13-6-501(5)'s waiver;
  - 13-6-411.5(1)-(2).
- **Calendar.** I wrote my own model (24-11-101 holidays with the Sunday rule; Rule 306(a)(2)'s Columbus Day counted only when counting back; December 24, 2026; the 2027 Branch Fridays; Friday, November 10, 2028; model B adds each Friday after Thanksgiving and each weekday December 24). Filing days run December 7, 2026 through December 31, 2030.
  - Model B: 1,010 filing days, 4 of them Columbus Days; one open Tuesday 7 to 14 days out on 790, two on 200, none on 20. The 20 days are June 21-26, 2028; June 6-11, 2029; December 12-21, 2029; December 11-16, 2030.
  - Model A: 1,016 filing days, 17 with none.
  - Days to serve to the latest open Tuesday: Tue 7 (200), 6 (3), 0 (4); Wed 6 (200), 5 (4); Thu 5 (196), 4 (4); Fri 4 (193), 3 (4); Mon 1 (178), 0 (4).

  The row's near-holiday cases hold, including the two closed Tuesdays in a row (December 25, 2029 and January 1, 2030):
  - Wednesday through Monday before a closed Tuesday: 5, 4, 3 and 0 days;
  - a Tuesday filing a week before: 6;
  - a Tuesday filing two weeks before: 0.

  Other dates hold too:
  - service by July 3, 2028; December 31, 2029; December 23, 2030;
  - continuances to July 5, 2028 and December 26, 2030;
  - the money example, served by Friday, December 21, 2029;
  - the small claims trial on January 10, 2028, served by December 23, 2027.

  "December 12 through 24, 2029" in the rule takes in December 24, which model B treats as closed. That is harmless, since the sentence only says to file on other days.
- **Mailing course.** I checked it against 13-40-112(4) and 24-11-101(2). It holds:
  - the Wednesday before Thanksgiving: mail by the Friday;
  - the Friday before Columbus Day: mail by the Monday;
  - the Thursday filings before the 2027 Friday closures: mail by the Friday;
  - December 23, 2026 and December 23, 2030: mail by December 24.

  Under every reading, mailing on the day the course gives is on time.
- **Fire notice and every appearance step.** I read the notice exactly. Every appearance step goes to the place on the summons or notice:
  - returns: the return, later hearings, the continued day, and the reschedule at the temporary location;
  - remote: the in-person fallback (round 1);
  - small claims: the notice of trial.

  Round 1's three edits are right. No row sends the landlord to the clerk with questions.
- **New finding (the Concilio Superior).** The saved HTML pictures the court's temporary location as the Concilio Superior:
  - `location-conejos.html` shows the Conejos Combined Court beside "Temporary Physical Address: 603 Main Street Antonito" with an image uploaded in July 2025: `/sites/default/files/styles/large/public/2025-07/SPMDTU%20Antonito.jpg`, alt "Concilio Superior - SPMDTU".
  - The same image is on the court's card in `conejos-county.html` and `collections-d12.html`.
  - 12th JD Order 2025-01 (`alamosa/txt/media-18258.txt`), on Conejos's listing, defines "Courthouse" to take in buildings "being used for court business", among them "the S.P.M.D.T.U. in Conejos".

  So the saved pages themselves, not round 1's memory, tie the Concilio Superior to the temporary location, though no saved text gives its street address in words. The `txt/` conversion drops alt text, which is why the drafter missed it. I put it in the rule without quotation marks (a quote checker reading `txt/` wouldn't find the alt text) and give the details in notes.

### crt-co-conejos-clerk-filing: MINOR (the saved location page pictures the temporary location as the Concilio Superior; say so, keep the fallback)

Replace (rule):
> ; the notice gives no street address for the Concilio Superior.

with:
> ; the notice gives no street address for the Concilio Superior, but the location page's photograph of the Conejos Combined Court, shown with its temporary physical address, is labeled as the Concilio Superior (SPMDTU) in its image description, as is the court's photograph on the county and collections pages.

Replace (rule):
> the notice also places in-person customer assistance at the S.P.M.D.T.U. Concilio Superior, without a street address, so if you find

with:
> the notice also places in-person customer assistance at the S.P.M.D.T.U. Concilio Superior, without a street address, and the location page pictures the court's temporary location as the Concilio Superior, so if you find

Replace (notes):
> and the notice sends in-person hearings there. The row reads

with:
> and the notice sends in-person hearings there. The saved HTML ties the two together, though no saved text does so in words: location-conejos.html shows the Conejos Combined Court, beside the temporary physical address, with the image 2025-07/SPMDTU%20Antonito.jpg (alt 'Concilio Superior - SPMDTU'); the same image is on the court's card in conejos-county.html and collections-d12.html (txt/ drops alt text); and 12th JD Order 2025-01 (alamosa/txt/media-18258.txt, on Conejos's listing) defines 'Courthouse' to include buildings 'being used for court business', naming 'the S.P.M.D.T.U. in Conejos'. Found in round 2. The row reads

### crt-co-conejos-returns: OK (the counts, examples, near-holiday and double-closure cases, continuances, mailing course and round 1 wording all check; the course follows the return date the clerk puts on the summons at filing, under 13-40-111(1) and C.R.C.P. 303.1(b))

### crt-co-conejos-remote: OK (CJD 23-03 Sec. V and the virtual page's words are exact; 13-40-113.5(1)(a) controls in a residential county court eviction; round 1's in-person fallback is right)

### crt-co-conejos-self-help: OK

### crt-co-conejos-mediation-not-published: OK (13-40-110(1)(a), (d) read; (1)(b)'s waiver and (1)(c) are left to the statewide rows, as the notes say)

### crt-co-conejos-sheriff-service-not-published: OK

### crt-co-conejos-sheriff-writ-not-published: OK

### crt-co-conejos-sc-not-published: OK (13-6-410, C.R.C.P. 411(a)-(b) and JDF 4 read whole: the appellant deposits the record fee, the opposing party has 14 days after the clerk's written notice, the signer certifies payment of the full cost, and the $35 audio is "For Small Claims Appeals only"; the policy takes JDF 4 at any clerk's office in the district; the venue, representation and service-count statements match the statutes and rules)

## Contacts

Contact `Conejos County Court`, `clerk`:

Replace (notes):
> (no street address given)

with:
> (no street address given; the location page's photograph of the court at 603 Main Street is labeled Concilio Superior - SPMDTU in its image description)

Contact `Conejos County Court`, `courthouse`:

Replace (notes):
> (no street address given)

with:
> (no street address given; the location page's photograph of the court at 603 Main Street is labeled Concilio Superior - SPMDTU in its image description)

Contact `12th Judicial District, District Court`, `courthouse`:

Replace (notes):
> (no street address given)

with:
> (no street address given; the location page's photograph of the court at 603 Main Street is labeled Concilio Superior - SPMDTU in its image description)

The rest of the contacts match the pages: the addresses (marked temporary), phones, emails, hours, meeting codes and Jury Commissioner.
