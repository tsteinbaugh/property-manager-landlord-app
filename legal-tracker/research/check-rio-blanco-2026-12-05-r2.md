# Independent check, round 2: Rio Blanco County Court (Meeker and Rangely) and its Small Claims Division

Staging file: `legal-tracker/research/staging/court-rio-blanco.csv` (9 rows, NEEDS_REVIEW; round 1's edits applied). I also checked the 7 proposed contacts in `~/court-corpus-build/CO/courts/rio-blanco/CONTACTS-PROPOSED.csv` and the VERIFIED `crt-co-9jd-ao-05-07-recordings` as edited in `court-rules-CO.csv` (Task B).

I checked from disk only on 2026-12-05. I fetched nothing, ran no git and no backend tests, and edited nothing but this report. I didn't draft these rows and didn't check round 1. I read every row whole (`rule`, `quote`, `citation`, `source_url`, `notes`) and formed my view before reading `check-rio-blanco-2026-12-05-r1.md`.

**Counts: 9 checked. OK 8, MINOR 1, SERIOUS 0.** Row edits: 1 (`rule`). Task B: MINOR, 1 edit (`notes`, punctuation). Contacts: 0 edits.

## What I did

**Quotes.** I wrote my own checker (`python3 -I /tmp/claude-1000/s/688424418302/scratchpad/qc.py`, paths as arguments). It applies NFKC, folds curly quotes, dashes, soft hyphens and no-break spaces, and collapses whitespace. It checks each `[...]` piece of every quote against these sources:
- `rio-blanco/txt/*` and the stripped `rio-blanco/*.html`;
- `eagle/txt/e-filing-non-attorneys.txt`, `grand/txt/holidays.txt`, `garfield/txt/location-glenwood.txt` and `garfield/txt/media-5702.txt`;
- the Pitkin location text;
- `rules/lexis/*`, cut at "Annotations";
- the 2026 C.R.S. titles 13, 24, 30 and 38, with page headers removed and ANNOTATION blocks cut.

Result: 187 pieces across the 9 rows and 05-07. Two pieces matched only with whitespace removed, both "victim- survivor" line breaks in 13-40-110(3.5) and 13-40-122(1)(a.5). One 05-07 piece, CJD 05-03 VI.D.3(a), isn't in my source set; I found it in `rules/cjd/CJD_05-03_amended_eff_2026-11-01.pdf` (pdftotext). Every single-quoted passage in each `rule` is in that row's own quote.

**Planted negatives (20), all caught:**
- the Meeker transcript address swapped for Rangely's;
- P.O. Box 1105;
- 970-675-2324;
- Rangely open Monday through Wednesday;
- Thursday until 5:00 p.m.;
- an October 12, 2026 closure;
- "opt 2";
- Rangely's Courtroom 2 code under "Meeker Virtual Courtroom B";
- "ten days" in 13-40-111(1);
- a $25 audio recording;
- forty-five days in 13-40-115(3);
- ten days in Rule 504(a);
- Columbus Day in 24-11-101(1), two ways;
- Juneteenth observed June 11, 2027;
- Rangely "closed" in 2025-03;
- 2025-04 effective August 18;
- the coordinator at 970-928-3016;
- Saturdays dropped from 13-40-112(4);
- Rule 511(b) altered.

**Word diffs against the VERIFIED sources** (`wdiff.py`):
- Remote, self-help, mediation, both sheriff rows, transcripts, small claims and the clerk row differ from the Pitkin rows only by the Rio Blanco facts their notes describe. The sheriff rows differ only by names, "54" and the returns pointer.
- Returns differs from Baca's only by the Rio Blanco facts, the two-location counts, the Rangely sentences and examples, the closure step and round 1's two edits.

**Calendar (my own `cal.py`, written before reading round 1 or the drafter's outputs).** The model:
- holidays: 24-11-101(1) with (2)'s Sunday rule;
- Columbus Day counted only when counting back under Rule 306(a);
- closures: the Friday before a Saturday holiday (2027: June 18, December 24, December 31; later, only November 10, 2028), each Friday after Thanksgiving and November 27, 2026;
- Rangely open only Tuesday through Thursday;
- counting back, Rangely's Mondays and Fridays also count as closed;
- filing days: Meeker open days, December 7, 2026 through December 31, 2030.

Every figure matches the rule, the notes and `calc/meeker.out` and `rangely.out`:
- 1,013 filing days (4 of them Columbus Days).
- Open days in the 7-to-14-day window: Meeker has 4, 5 or 6 (on 23, 243 and 747 filing days); Rangely has 2, 3 or 4 (on 28, 412 and 573). Neither location ever has none.
- Days left to serve, latest return: Meeker 7/6/5/4 (926/31/7/49); Rangely 7/6/5/3/2 (601/208/11/176/17).
- Days left to serve, earliest return: Meeker 0 on 964 and none on the 4 Columbus Days; Rangely 0 on 612 and none on the 6 listed Friday or Monday dates.
- Money cases: every weekday bucket is identical, at Meeker and at Rangely.
- Dated examples, all right: the July 11, 2028 Rangely example gives July 3 or June 29; October 8 and June 17, 2027; December 23, 2027 for the January 10, 2028 trial.

**Statutes read against the official text:** 13-6-410 (whole), 13-6-411.5 (whole), 13-40-111(1), 13-40-112 (whole), 24-11-101 (whole), 24-11-110, and part 1 of article 12 of title 38 (38-12-101 to -106). I also read orders 2025-03 and 2025-04 whole, order 10-03 (paper filing without charge), and orders 25-08 and 25-09 (district court assignment only; nothing on Meeker or Rangely).

## Findings on the points asked
- **Location rule:** 13-40-111(1) has the summons name "a place". No page or order says which location takes a case. Relying on the place the clerk puts on the summons at filing is right, and the course never sends the landlord to the clerk with questions.
- **Rangely's closed days:** counting them as closed under Rule 306(a)(2) can only move a service deadline earlier. Treating them as business days under 13-40-112(4) (which excludes only "Saturdays, Sundays, and legal holidays") can only move a mailing deadline earlier. The course is safe under every reading.
- **Mailing:** the 2027 Fridays (both ways), other weekday closures, the Friday after a Thursday filing at Rangely and Columbus Day each say "mail that day or at the latest the next day". That is safe.
- **24-11-110 read whole:** a return continues "to the next succeeding full business day at such public office at the same time and place". Round 1's afternoon fix is right. One gap remains: a **morning** Rangely return continued to a Thursday. Rangely is open only until noon on Thursdays, so whether a Thursday is a "full business day" there is for the courts. For a legal holiday, 24-11-101(2) sends the return to "the next succeeding day", which can be the Thursday; under 24-11-110 it may be the next Tuesday instead. The fix below adds the safe course: go on both days. MINOR, because the course already tells the landlord to follow any reset notice.
- **Round 1's money-case edit** ("a Tuesday or Wednesday, or a Thursday morning" at Rangely) is right and consistent with the count-back clause.
- **25-03 and 25-04:** the summaries are accurate. 25-03 is spent and used only as an example; 2025-04's remote sentence is in the past tense.
- **Sheriff rows:** word for word the VERIFIED Pitkin text.
- **Transcripts and small claims:** 13-6-410 also says appeals proceed "pursuant to county court rules" with "all provisions of law and rules concerning appeals from the county court". The rows' course (the statute controls the audio substitute, with the written transcript as a fallback, and Rule 411(b) for other appeals) fits the section read whole. 13-6-411.5(3), waiver by defending on the merits, is left out, which is harmless: the course is the cautious filing county.
- **Process notes:** none in `rule`, `court` or `citation`.

## Rows

### crt-co-rio-blanco-clerk-filing: OK
### crt-co-rio-blanco-returns-not-published: MINOR (a morning Rangely return continued to a Thursday)

Replace (rule):
> for a return at Rangely, the next day the Rangely courthouse is open at that time, which for an afternoon return is a Tuesday or Wednesday, since Rangely closes at noon on Thursdays);

with:
> for a return at Rangely, the next day the Rangely courthouse is open at that time, which for an afternoon return is a Tuesday or Wednesday, since Rangely closes at noon on Thursdays; whether a Thursday, when Rangely is open only in the morning, is a 'full business day' there is for the courts, so if a morning return is continued to a Thursday and isn't heard or reset that day, also be there at the same time on the next Tuesday or Wednesday the Rangely courthouse is open);

The old text occurs once in the field and once in the file. The new single-quoted 'full business day' is in the row's quote (the 24-11-110 piece).

### crt-co-rio-blanco-remote: OK
### crt-co-rio-blanco-self-help: OK
### crt-co-rio-blanco-mediation-not-published: OK
I checked the 54 listing titles; none addresses mediation.
### crt-co-rio-blanco-sheriff-service-not-published: OK
### crt-co-rio-blanco-sheriff-writ-not-published: OK
### crt-co-rio-blanco-transcripts: OK
### crt-co-rio-blanco-sc-not-published: OK

## Task B

### crt-co-9jd-ao-05-07-recordings: MINOR (notes punctuation only)
The new rule text, quote piece and citation are right. The quote piece matches the saved county page, which has two mailtos, each matching its own address. The notes join the new entry to the Pitkin entry with a semicolon followed by a capital letter.

Replace (notes):
> the Pitkin address); Targeted fix (Rio Blanco unit

with:
> the Pitkin address). Targeted fix (Rio Blanco unit

The old text occurs once in the field.

## Contacts
I checked all 7 against the county, location, Judges and Staff, virtual courtroom and collections pages and against 10-03 ("Parties without an attorney may file documents in paper form without charge."). Addresses, phones, emails, hours, closures, codes, names and the 970-625-2342 mismatch (notes only) all match. The hours fields tie return dates to the summons and send no one to the clerk with questions. No sheriff_civil row is proposed, rightly. No edits.
