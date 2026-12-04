# Independent check, round 3 (last): Larimer County Court, Small Claims Division, 8th JD, Larimer County Sheriff

Staging file: `legal-tracker/research/staging/court-larimer.csv` (19 rows, after rounds 1 and 2). Checked 2026-12-03 from disk only. I did not edit the CSV, and I read every row fresh rather than relying on rounds 1 and 2.

**Counts: 19 checked. OK 18, MINOR 1, SERIOUS 0.**

MINOR: `crt-co-larimer-sheriff-removed-property` (the 38-20-109(1) sale sentence and the landlord line drop the sale's conditions).

What I did:
- **Quotes.** I split every quote on `[...]` (110 pieces), normalized each (NFKC, curly quotes, dashes, whitespace, broken hyphens) and searched it in `larimer/txt/` and `ocr/`, `rules/lexis/` and the official C.R.S. 2026 titles 13, 30 and 38 (`~/local-corpus-build/CO/_state/statutes/`). **All 110 found verbatim.** I rendered AO 2019-6 p. 1, AO 2016-11 p. 1 and AO 2019-16 pp. 1-2 at 100 dpi and compared them with the text layers and the rows; they match. I checked that AO 2007-05, 2016-7 and 2016-11 aren't on the rescission lists in AO 2019-9 or 2019-15 (2007-04 is, and AO 2019-6 replaces it).
- **Related ids.** Every `crt-`/`co-`/`edu-` id in a rule, note or lease_row exists in `court-rules-CO.csv`, the staging file or `lease-clauses.csv`. I read the statewide rows the Larimer rows lean on: `co-rule-small-claims-venue-check-before-filing`, `crt-co-small-claims-venue`, `-limit`, `-representation`, `co-rule-509-b3-small-claims-property-manager`, `co-rule-504-a-small-claims-service-15-days`, `co-rule-312-5-a-fed-answer-and-appear`, `co-rule-355-b-fed-default-possession`, `crt-co-trial-setting`, `crt-co-summons-service`, `crt-co-writ-property-immunity`.
- **Higher law read in full:**
  - C.R.S. 13-40-108, 111, 112, 113, 113.5, 115, 122 (whole).
  - C.R.S. 13-6-403, 405, 407, 410, 411.5, 415.
  - C.R.S. 30-1-104 ((1)(a)-(h.5), (gg), (1.5), (2)) and 30-1-109.
  - C.R.S. 38-20-101, 102, 107, 109, 116 ((1)-(2), and (3)'s structure).
  - C.R.C.P. 305.5(b)-(d), 306(a), 316.5 (saved Lexis text).
- **Court and sheriff documents read:**
  - Court: the eviction guide; the Setting Procedures; the Small Claims handout; the Resource Center and Ask-a-Lawyer sheets; AO 2025-02, 2025-06, 2016-7, 2016-11, 2019-2, 2019-16 and the amended 2023-1; the magistrate assignments; the county and location pages (hours, emails, limits, December 11, 2026 closings, transcripts).
  - Sheriff: the Civil Process page (owner, tenant and fee sections), the Eviction Preparation checklist and the Intake Form.

Extra attention, as asked:
- `sheriff-removed-property`: every round-2 statement checked against 13-40-122(2)-(4), 38-20-102(3)(a)-(b), 107(1)-(3), 116(1)-(2). They are right and the exceptions are kept. The one gap is 109(1) (below). 107(1)'s 30-day extension by agreement is left out, but that only makes the deadline look shorter, so it isn't unsafe; no finding.
- `sc-filing`: the venue line now matches 13-6-411.5(1) word for word (resides, regularly employed, student at an institution of higher education, business office, at the time of filing) and the statewide row's cautious course on the (2) exception. The $7,500 and representation "doesn't mesh" items are sized right against 13-6-403(1)(a) and 407(2)(a)-(b).
- Service (`sheriff-service-request`, `sc-service-exhibits`), trial timing (`fed-hearing-after-answer`, `fed-return-date`, `civil-settings`), writ fee (`sheriff-writ-fee`) and pro se filing (`clerk-filing`, `8jd-ao-2019-16-efiling`, `fed-answer-service`) are all correct and safe against the sections listed above.

---

## MINOR

### crt-co-larimer-sheriff-removed-property: the foreclosure-sale sentence drops 38-20-109(1)'s conditions and its $90 cap on keeping costs

**Source.** C.R.S. 38-20-109(1):
> When the lienor has received a judgment and after giving ten days' prior notice of the time and place of such sale, with a description of the property to be sold, by one publication in some newspaper published in the county wherein he or she resides or, if there is no such newspaper, by posting in three public places within such county and after delivering to the owner of such personal property or, if he or she does not reside in the county, transmitting by mail to him or her at his or her usual place of abode, if known, a copy of such notice, he or she may proceed to sell all such personal property, or so much thereof as may be necessary, at public auction, for cash in hand, at any public place within such county between the hours of 10 a.m. and 4 p.m. of the day appointed. From the proceeds thereof he or she may pay the reasonable costs of such foreclosure, notice, and sale and any necessary and reasonable charges for the preserving, maintaining, feeding, boarding, or caring for the property on which he or she has a lien, together with the reasonable cost of keeping such property up to the time of sale, but the reasonable costs of keeping such property up to the time of sale shall not exceed ninety dollars. He or she shall render the residue of the proceeds and of the property unsold to the owner.

**Problem.**
- The rule says only "a sale follows the judgment and ten days' published notice". It leaves out:
  - the copy of the notice delivered or mailed to the owner;
  - the public auction for cash;
  - the return of the surplus and unsold property to the owner;
  - the $90 cap on the cost of keeping the property, which is the storage-cost recovery 13-40-122(4) is about.
- The landlord line says to dispose of stored property "only after 38-20-116's abandonment conditions and notice are met, or after a foreclosure judgment". A landlord with a judgment could read that as permission to dispose of the property right away. Disposing without substantially complying brings 107(2) liability: the property's value, at least $100, plus attorney fees. This path is rare, so the finding is MINOR.

**Replace** "Otherwise the lien is enforced by a foreclosure action and ends if none is started within sixty days (38-20-107(1)), and a sale follows the judgment and ten days' published notice (38-20-109(1))." **with**:
> Otherwise the lien is enforced by a foreclosure action and ends if none is started within sixty days (38-20-107(1)). After the judgment, the property may be sold only at public auction for cash, after ten days' notice of the time and place with a description of the property, published once in a newspaper in the county where the lienor lives (or, if there is none, posted in three public places there) and delivered to the owner (or mailed to the owner's usual place of abode, if known, if the owner doesn't live in the county); from the proceeds the lienor may take the reasonable costs of the foreclosure, notice and sale and of keeping the property until the sale, the keeping costs capped at ninety dollars, and must return the rest of the proceeds and any unsold property to the owner (38-20-109(1)).

**Replace** in the "For a landlord:" sentence "and only after 38-20-116's abandonment conditions and notice are met, or after a foreclosure judgment;" **with**:
> and only after 38-20-116's abandonment conditions and notice are met, or after a foreclosure judgment and the notice and public auction 38-20-109(1) requires (a sale recovers at most $90 of the cost of keeping the property);

In notes, record that 38-20-109(1) was read whole on 2026-12-03.

---

## OK (18)

| id | basis |
|---|---|
| crt-co-larimer-filing-locations | AO 2007-05, 2019-3 and 2019-6 (page image) match; 13-6-303 read; neither 2007-05 nor 2019-6 is rescinded |
| crt-co-larimer-civil-settings | Setting Procedures and location pages ($25,000 / $7,500) match; 13-40-111(1) right; landlord line framed as cautious |
| crt-co-larimer-fed-return-date | Guide matches; 13-40-111(1), 112(1)-(2), 115(1) right (next-business-day mailing, victim-survivor personal service, possession only after posting) |
| crt-co-larimer-fed-answer-service | Slide 5 verbatim; 113.5(1)(e) covers any physical filing; gap sized right |
| crt-co-larimer-fed-hearing-after-answer | 13-40-113(4)(a), (a.5), (b) and 316.5(b) right, exceptions kept; sanctions wording matches 316.5(b) |
| crt-co-larimer-fed-remote-participation | Guide matches; 113.5(1)(a), (2) and 113(4)(c) right |
| crt-co-larimer-fed-mediation | AO 2025-02 items 1-4 match; "may see the case file" right; 316.5(b) mediation line right |
| crt-co-larimer-clerk-filing | Hours, phones, emails match the pages; AO 2019-2 items 1, 2, 7 match; 113.5(1)(b), (c)(II), (e) right; 305.5(d) seven-day line right |
| crt-co-larimer-self-help | Resource Center and Ask-a-Lawyer sheets match (1A, 2:30/3:00, 20 minutes, one slot) |
| crt-co-larimer-sheriff-service-request | Page and Intake Form match; 30-1-104(1)(a.5), (b.5), (h.5)(II), 30-1-109, 13-40-108 and 112 right |
| crt-co-larimer-sheriff-writ-scheduling | Page and checklist match; 13-40-115(3), 122(1), (2.5) right |
| crt-co-larimer-sheriff-writ-fee | (gg), (1.5), (2) right; the over-$200-before-two-hours conflict is sized right; 122(1)(c) right |
| crt-co-larimer-sc-filing | Handout matches; 13-6-403(1)(a), 407(2)(a)-(b), 411.5(1)-(2) right; venue line safe (lesson 6) |
| crt-co-larimer-sc-service-exhibits | Handout matches; 13-6-415 and the 504 row right; gap sized right |
| crt-co-larimer-sc-magistrates-efiling | AO 2025-06, assignments (July 10, 2026; 2A Siegel; small claims) and AO 2016-11 (page image) match; 13-6-405(3)-(4), 410 right |
| crt-co-8jd-ao-2019-16-efiling | Order (page images) matches; 113.5(1)(b), (e) and 305.5(c)(2) right |
| crt-co-8jd-transcripts-audio | Amended 2023-1 read in full, both exceptions kept; AO 2019-2 item 4; 13-6-410 right |
| crt-co-8jd-ao-2016-7-closures | AO 2016-7 I.A-D, II.A-B match; December 11, 2026 closings match; 306(a)(1)-(2) right |
