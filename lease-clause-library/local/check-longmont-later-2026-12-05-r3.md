# Independent check, round 3 (SOP rule 80, final): 3 Longmont rows (O-2026-50, O-2026-63), 2026-12-05

Checker: a fresh agent that drafted none of the rows and ran neither round 1 nor round 2. It only read: no CSV edits, nothing fetched, no backend tests, no git. The rows were read fresh from `local-clauses-CO.csv` as they stand after round 2's fixes.

**Sources, all from disk:**
- `~/local-corpus-build/CO/longmont/municode-chrome-2026-12-05/`:
  - README.txt;
  - `15.02.080.D.txt`, read whole, D.1 to D.6.c (verbatim);
  - `O-2026-63-transcript.txt`, read whole: the preamble, the Section 2 definition excerpts, Section 3's 14.20.190.A-C and Section 4.
- The saved code (Supp. No. 9), `code-2026-12-03/derived/reading-order.txt` and `reading-order-joined.txt`:
  - 15.02.080.E, read whole (E.1 to E.3.i);
  - 14.20.080(G), read whole;
  - 15.09.040 and 15.09.050 (A)(1)-(9) and (B);
  - 2.97.040 and 1.12.010;
  - Charter 4.5(h).
- 2026 C.R.S.:
  - 6-1-737, read whole ((1) to (5)(b));
  - 29-35-401(1), 29-35-402 (all definitions) and 29-35-403, read whole.
- In `lease-clauses.csv`: `no-sublet-assign`, `no-alterations`, `edu-no-meter-conservation-charge-rule-co` and `edu-accessory-dwelling-unit-co`.
- Citation lines 555-558, 613-617 and 1277-1279 of `citations-local-CO.csv`.
- The decision log's 2026-12-05 Longmont sections, and the round 1 and round 2 reports.

**Quotes, machine-checked.** Whitespace, quote marks and dashes were normalized, and a second copy of each source had line-end hyphens joined.
- 47 quoted passages in the three rows' titles, bodies and notes were checked. 46 match their sources.
- The 47th is the notes' ellipsis quote of the meter parent ("Colorado has nothing of the kind. There is no conservation charge ... anywhere in the state statutes."). Its two halves match the parent separately.
- Two notes quotes contain an apostrophe, so the script skipped them. Both were checked by hand and match:
  - 6-1-737(4)(a), 'Related to the provision of utilities ... tenant's dwelling unit';
  - the parent's 'without the prior written consent of Landlord, in Landlord's sole discretion'.
- **17 planted near misses, all caught:**
  - "less than 30 consecutive days" in the Type A quote;
  - "used as a short-term rental" for "used as a Type A short-term rental";
  - "only permitted" for "only allowed";
  - May 1, "2028";
  - "create a right" for "create a vested right";
  - "per bedroom" for "per legal bedroom";
  - "appropriated funding";
  - "electric service" for "utility service";
  - "obtains consent" for "obtains written consent";
  - "monthly utility bill" for "regular utility bill";
  - "shall be subject" for "may be subject";
  - "fifteen days after final publication";
  - "charged by the landlord" for "by the utility provider";
  - "long-term rental of an accessory dwelling unit";
  - "five units or fewer";
  - "shall be occupied" for "shall be established";
  - "two or more notices".
- Three true controls were found, each in the right file.

**Pointer ids:** every one exists.
- Parents: `no-sublet-assign`, `edu-accessory-dwelling-unit-co` and `edu-no-meter-conservation-charge-rule-co`.
- Clause: `no-alterations`.
- Lodging-tax entry: `edu-lodging-tax-longmont`.
- Topic keys: `sublet-assign`, `accessory-dwelling-unit` and `meter-conservation-charge`.

**Round 2's fixes, checked for new errors.** All three are in place and read correctly against their sources:
- the event-window course now says a Type B license covers only the window's days (D.6.b.i, ii);
- the signed lease document meets the city's rule only "given to the city with that section identified" (D.4.n.i(b));
- the ADU row's 30-day sentence now names the PUD case and the event course.

None of the three adds an error.
- The ADU sentence ("Otherwise (outside such a PUD and without a Type B license), rent an ADU for 30 consecutive days or more, and not to an event's visitors during an event window") is the same size as the short-term rental row's course. It is safe under every reading of D.2.a, D.2.b and D.6.b.
- The 29-35-403 citation's last_checked is now 2026-12-05.

**The rows whole.** These points were read again, with no change needed:
- **No row says local law overrides state law.** The on-bill row keeps the state rules in charge ("the city's program doesn't change those rules"), and 6-1-737(4) binds the landlord whatever the city bills.
- **ADU residency.** The ADU row's city-residency proof (E.2) is a proof of living in Longmont, not on the parcel. 29-35-403(2)(b) bars only an owner-occupancy requirement, with its two proof-of-residing-on-the-parcel exceptions. The row says nothing about how they fit, and its notes record the reading.
- **Size range.** The 500-800 square-foot range is not a "restrictive design or dimension standard" under 402(18)(b), because it allows 500 to 750 square feet.
- **No research or team notes in any title or body.** I read all three rows in full for this.
- **Plain words:** fine. The body's section numbers are citations.

**Result: 0 serious and 1 minor finding in 3 rows (1 bodyText replacement), plus 1 citation edit.** The ADU and on-bill rows are OK.

## FINDINGS

### edu-short-term-rental-longmont: MINOR (the no-vesting sentence is wider than D.6.c)

The rest of the row is right against 15.02.080.D.txt and the saved code. That covers:
- the two license types, the Type A quote and D.3's definitions;
- the pilot, no renewal and the May 1, 2027 expiry;
- Type A eligibility with the PUD exception, both dwelling kinds and their room rules, and the ADU limit;
- Type B eligibility and its day cap;
- residency, with m.i's "the director may require more" and the m.ii list;
- self-certification and inspection;
- subletting (D.4.n and n.i, with round 2's "section identified");
- occupancy, the street-segment limit, signs and parking;
- posting, listings, safety, compliance and conditions;
- the term, renewal and revocation (D.4.l.i(a), (b));
- the penalties (15.09.040, 15.09.050, 2.97.040(A), (C), 1.12.010), which O-2026-50 left unchanged.

The 30-day paragraph leaves the open point to the courts, with a course that is safe under every reading.

**1. "Any right to future licenses."** Source, D.6.c: "Issuance of a Type B license does not establish a legal Type A short-term rental or create a vested right to future licenses." The row says a Type B license doesn't create "any right to future licenses". That is wider than the text: D.6.c denies only a vested right, and doesn't say an earlier Type B license counts for nothing in a later application. The row also drops "legal".

Replace:
> A Type B license doesn't create a Type A short-term rental or any right to future licenses (section 15.02.080.D.6.c).
with:
> A Type B license doesn't make the home a lawful Type A short-term rental or give a vested right to future licenses (section 15.02.080.D.6.c).

### edu-accessory-dwelling-longmont: OK

Everything was read against its source:
- **E.1-E.3 against the saved code:**
  - the building permit and the residency proof with its exception;
  - single-family detached only, inside the house or in a detached structure, no mobile homes, RVs or trailers;
  - one per lot, 500-800 square feet with the 50 percent and basement exceptions;
  - not sold separately;
  - the entrance, the three-foot all-weather walk, wayfinding and addresses;
  - no floodplain or floodway;
  - parking (none required, no more than two).
- **The short-term rental paragraph against 15.02.080.D.txt:** D.5.a.iii quoted word for word, plus D.6.a.iii, D.6.b.i and D.4.k.ii.
- **Round 2's sentence:** it fits the short-term rental row (see above).
- **"Doesn't require the owner to live on the lot once the ADU is built":** still true of E. D.5.a.i(a)'s owner-occupancy condition applies only to renting rooms short-term, and the row sends the reader to the short-term rental rules.
- **Penalties:** as in the short-term rental row.
- **Notes:** the 29-35-403(2)(b)(II) and (3)(g) reading matches the statute.

### edu-on-bill-financing-longmont: OK

Every statement was read against the transcript, 14.20.080(G), Charter 4.5(h) and 6-1-737(4), (4.5):
- **The preamble quote:** p. 1.
- **The improvement:** the eligible-improvement list, "permanently affixed to or installed at a service address and requested by the customer", and B.1's separate, clearly labeled line item.
- **Eligibility:** "where eligible and subject to available funding" and A.3.d, quoted.
- **Who may take part:** A.1's two limbs and the four-unit rental limit, quoted; A.2; A.3's four form items; changes needing an updated form the city approves.
- **Whose bill:** A's "to the customer's utility bill", A.3.b's "the customer utility bill" and B.1's "the participant's regular utility bill" are all stated, with "for the courts".
- **6-1-737(4)(a):** sized to "a landlord" with its two exceptions (38-12-801(3)(a)(VI); (4.5)), and its reach left to the courts.
- **The parent's "very likely void":** stated as the parent says it, of a landlord's own monthly charge.
- **The cautious courses** are safe under every reading:
  - the owner-participant course (the owner pays, agreed in writing);
  - the tenant-participant course (`no-alterations` stated correctly with its carve-out; a change of participant needs the city's approval);
  - the 14.20.080(G) course (plan as if the owner could be asked to pay).
- **B.2 and B.3:** stated as written, with "may".
- **Fees:** C.2 and the repayment definition's "any administrative fees payable to the city".
- **C.1 and C.3:** stated.

Considered, no change: "an ordinance takes effect ten days after its final publication" leaves out the charter's five-day case for an emergency ordinance passed by three-fourths with the recitation. The transcribed sections carry no such recitation, and notes and citation line 1278 record both. Accurate for this ordinance (as round 2 found).

## Citation edits

In `citations-local-CO.csv`, line 1277 (`edu-on-bill-financing-longmont` / Ord. No. O-2026-63): round 1 added a body sentence citing L.M.C. 14.20.080(G), but none of the row's three citation lines covers it. (The section is cited for `edu-water-wastewater-owner-liable-longmont` on line 577.) Replace:
> C: confidentiality; reasonable application and servicing fees; city manager rules.
with:
> C: confidentiality; reasonable application and servicing fees; city manager rules. The body also cites L.M.C. 14.20.080(G) (Supp. No. 9, read whole 2026-12-05 in derived/reading-order.txt): owners liable for all water delivered and wastewater collected; water and wastewater rents and rates a charge and lien on the premises; a tenant's contract to pay doesn't relieve the owner; whether a city-financed repayment is such a rent or rate is left to the courts in the body.

The other lines are right and keep their statuses:
- 555 (15.02.080.D, new numbering D.2-D.6, the hash; NEEDS_REVIEW, 2026-12-05);
- 613 (E, plus D.4.k.ii, D.5.a.iii, D.6.a.iii, D.6.b.i);
- 614 (29-35-403, last_checked now 2026-12-05);
- 1278 (Charter 4.5(h), both the ten-day and five-day rules);
- 1279 (6-1-737(4)(a) with its two exceptions, and (4)(f)).
- The penalty lines 556-558 and 615-617 are unchanged by O-2026-50 and stay VERIFIED.
