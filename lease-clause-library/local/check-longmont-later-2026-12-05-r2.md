# Independent check, round 2 (SOP rule 80): 3 Longmont rows (O-2026-50, O-2026-63), 2026-12-05

Checker: a fresh agent that drafted none of the rows and did not run round 1. It only read: no CSV edits, nothing fetched, no backend tests, no git. The rows were read fresh from `local-clauses-CO.csv` as they stand after round 1's fixes. Sources, all from disk:
- `~/local-corpus-build/CO/longmont/municode-chrome-2026-12-05/`:
  - README.txt;
  - `15.02.080.D.txt`, read whole, D.1 to D.6.c (verbatim; the hash is in the README);
  - `O-2026-63-transcript.txt`, read whole: the preamble, the Section 2 definition excerpts, Section 3's 14.20.190.A-C and Section 4.
- Saved code (Supp. No. 9), `code-2026-12-03/`:
  - Charter 4.5(h) ("ten days after final publication");
  - 14.20.080(G), read whole in the layout text: the owner's water and wastewater liability and lien, and "does not relieve the property owner";
  - 16.06.140's "Short-term rental" definition;
  - 1.12.010's place in the reading order.
- 2026 C.R.S., ANNOTATION blocks cut:
  - 6-1-737(1), (2)(d), (3), (4)(a)-(j), (4.5), (5)(a), (b);
  - 38-12-801(3)(a)(VI), the exception that (4)(a)(I) points to;
  - 29-35-401(1), 29-35-402 (the definitions of short-term rental (19) and subject jurisdiction (21));
  - 29-35-403, read whole.
- Parent and pointer rows in `lease-clauses.csv`: `no-sublet-assign`, `no-alterations`, `edu-no-meter-conservation-charge-rule-co`. Citation lines 555-558, 613-617 and 1262-1264 of `citations-local-CO.csv`. The decision log's 2026-12-05 Longmont sections, and round 1's report.

**Quotes, machine-checked.** Whitespace, quote marks and dashes were normalized, and ANNOTATION blocks were cut from the statute files.
- All 48 quoted passages in the three rows' titles, bodies and notes match their sources. Each body quote was found in the right file: 15.02.080.D.txt, the transcript, the saved code, the C.R.S. or `lease-clauses.csv`.
- Two notes quotes contain an apostrophe, so the script skipped them. Both were checked by hand and match:
  - 6-1-737(4)(a), 'Related to the provision of utilities ... tenant's dwelling unit';
  - the parent's 'in Landlord's sole discretion'.
- **18 planted near misses, all caught**, each checked against its own file:
  - "only permitted" for "only allowed";
  - "less than 30" for "fewer than 30" (in D.txt);
  - May 1, "2028";
  - "per bedroom" for "per legal bedroom";
  - "qualified ownership";
  - "as a short-term rental" for "as a Type A short-term rental";
  - "two or more notices";
  - "appropriated funding";
  - "electric service" for "utility service";
  - "shall be subject" for "may be subject";
  - "obtains consent" for "obtains written consent";
  - "monthly utility bill" for "regular utility bill";
  - "five units or fewer";
  - "fifteen days after final publication";
  - "charged by the landlord" for "by the utility provider";
  - "long-term rental of an accessory dwelling unit";
  - "on the lot" for "on the parcel";
  - "resides in" for "occupies".
- Three true controls were found.

**Pointer ids:** every one exists.
- Parents: `no-sublet-assign`, `edu-accessory-dwelling-unit-co` and `edu-no-meter-conservation-charge-rule-co`.
- Clause: `no-alterations`.
- Lodging-tax entry: `edu-lodging-tax-longmont`.
- Topic keys: `sublet-assign`, `accessory-dwelling-unit` and `meter-conservation-charge`.

**Round 1's fixes, checked for new errors.** All 14 text edits are in place and read correctly against their sources: the "May Host" title, the D.4.n scope sentence, the event-window course with "for the courts", the signed lease section or addendum, m.i's "the director may require more", the ADU notes on 403(2)(b)(II) and (3)(g), "requested by the customer", A's bill wording, the sized 6-1-737(4)(a) sentence, and the 14.20.080(G) lien sentence. The 2 citation-note edits are in place too. Two of the fixes leave a small gap, covered in findings 1 and 2:
- the event course doesn't say a Type B license can't reach days past the window;
- "that document also meets the city's rule" drops the city's "section identified" condition.

One fix created a tension between rows, covered in finding 3: the ADU row's flat "rent an ADU for 30 consecutive days or more" now runs against the short-term rental row's cautious course for long stays by an event's visitors.

**Result: 0 serious and 3 minor findings in 3 rows (3 bodyText replacements), plus 1 citation edit.** The on-bill row is OK.

- **No row says local law overrides state law.** The on-bill row says the city's program "doesn't change" the state rules, and 6-1-737(4) binds the landlord whatever the city bills. The ADU row's short-term rental limits are within 29-35-403(3)(g) whether or not Longmont is a subject jurisdiction.
- **No research or team notes in any title or body.** I read all three rows in full for this.
- **Plain words:** fine. The body's section numbers are citations, not team notes.

## FINDINGS

### edu-short-term-rental-longmont: MINOR (the event-window course doesn't say Type B can't reach past the window; the signed document meets the city's rule only with its section identified)

Everything else in the row is right against 15.02.080.D.txt. That covers:
- the two license types (D.2.a, b, D.3's Event Window and Major Regional Event definitions, D.6.b.i);
- the pilot, no renewal, and the May 1, 2027 expiry (D.4.k.ii);
- no vesting (D.6.c);
- Type A eligibility, with the PUD exception, both dwelling kinds and their room rules (D.5.a.i, ii);
- the ADU limit (D.5.a.iii) and Type B eligibility (D.6.a, D.6.b.ii);
- residency, with m.i's "may require more", the m.ii list read in full, and self-certification and inspection (D.4.f);
- the subletting scope sentence and the two documents (D.4.n, n.i);
- occupancy, the street-segment limit, signs and parking (D.4.b, D.5.b, D.4.g, h);
- posting, listings, safety, compliance and conditions (D.4.c-e, i, j);
- the term, renewal and revocation (D.5.c, D.4.k.i, D.4.l);
- the penalties, which O-2026-50 left unchanged.

The title matches D.4.n: a tenant's hosting is subletting, and subletting is allowed only with a Type B license.

**1. The cautious course stops short.** Source, D.6.b.i: "Rental activity shall occur only during a designated Major Regional Event and only during the designated event window." D.6.b.ii: "Total rental activity for each unit authorized under a Type B license shall not exceed the number of designated days in the Event Window(s)". Under the cautious reading, a 30-day stay by an event's visitors needs a Type B license. But an event window is usually shorter than 30 days, and no Type B license can cover the days past it. So under that reading, such a stay can't run past the window at all. A landlord who gets a Type B license and then rents 30 days would break D.6.b.i under the very reading the row tells them to follow. The row's earlier bullet ("allowed only during that event and only within the event window") implies this, but the course should say so where the landlord acts.

Replace:
> The cautious course is to treat any rental to an event's visitors during its event window, whatever its length, as needing a Type B license.
with:
> The cautious course is to treat any rental to an event's visitors during its event window, whatever its length, as needing a Type B license, and a Type B license covers only the days within the window.

**2. The city's document rule has a condition the row drops.** Source, D.4.n.i(b): "A copy of a valid lease agreement, lease addendum, or similar document, signed by the property owner or owner's authorized agent and the tenant with that section of the document identified that allows the unit(s) to be sublet." The row says the signed lease section or addendum "also meets the city's rule". It meets the rule only when the copy given to the city has that section identified. The row states that condition two sentences earlier, so this is a sizing fix, not a change of meaning.

Replace:
> that document also meets the city's rule.
with:
> a copy of that document, given to the city with that section identified, also meets the city's rule.

### edu-accessory-dwelling-longmont: MINOR (the "30 consecutive days or more" course is unsafe beside the short-term rental row's event course, and leaves out the PUD case)

The rest of the row is right:
- The short-term rental paragraph is right against D.5.a.iii (quoted word for word), D.6.a.iii, D.6.b.i and D.4.k.ii.
- The E paragraphs are unchanged from the VERIFIED text, and the Code Comparative Table lists O-2026-50 as amending D only.
- "Doesn't limit long-term renting of either home" and "doesn't require the owner to live on the lot once the ADU is built" are still true. D.5.a.i(a) and D.4.m are short-term rental rules.
- Round 1's notes sentence on 29-35-403 matches the statute. (2)(b)(I) and (II) allow proof of residing on the parcel at application, and (3)(g) leaves local short-term rental laws on an ADU lot in place. 402(21) and the "MPO" reading are stated as not needed, which is right.

**3. The course needs to point to the event case.** Source, the short-term rental row as round 1 left it: the code doesn't say whether "a stay of 30 consecutive days or more by an event's visitors" needs a Type B license, and the cautious course treats any rental to an event's visitors during the window, whatever its length, as needing one. The ADU row's "Otherwise, rent an ADU for 30 consecutive days or more" would let a landlord rent an ADU for 30 days to an event's visitor during a window with no license. That is unsafe under the reading the other row treats as the cautious one. The sentence also skips the quoted PUD case, where a Type A license is possible. Round 1 said this sentence fits once its finding 2 was applied. It fits for ordinary leases, but not for an event visitor's long stay, which is the one case left open.

Replace:
> Otherwise, rent an ADU for 30 consecutive days or more.
with:
> Otherwise (outside such a PUD and without a Type B license), rent an ADU for 30 consecutive days or more, and not to an event's visitors during an event window (see the cautious course in the entry on short-term rentals).

### edu-on-bill-financing-longmont: OK

Every statement was read against the transcript, Charter 4.5(h), 14.20.080(G) and 6-1-737. Round 1's four body edits are right:
- "requested by the customer" is in the Eligible improvement definition.
- A's opening sentence says "to the customer's utility bill".
- The 6-1-737(4)(a) sentence now names "a landlord", and its exceptions are fairly described as narrow ones for billing utility costs through to tenants: 38-12-801(3)(a)(VI)'s capped markup or fee on a service the landlord is billed for, and (4.5)'s ratio billing.
- The 14.20.080(G) sentence matches G: "Owners ... shall be liable for all water delivered to the premises and any wastewater collected", and the rents and rates are "a charge and lien upon the premises".

Considered, no change:
- **The 14.20.080(G) doubt reaches only water and wastewater.** It is stated for any city-financed improvement. The row already says G covers water and wastewater charges. B.3 ties city-financed nonpayment to collection "consistent with any other utility service charges", so the question is open on any improvement billed with those charges. The cautious course (plan as if you could be asked to pay) is safe under every reading.
- **"Participation 'is voluntary and is not a condition of receiving utility service'" (A.3.d)** is a statement the city's form must include, and the row states it as the program's terms. The preamble also calls the programs "voluntary". Not wider than the text.
- **"An ordinance takes effect ten days after its final publication"** drops the five-day emergency case. The transcribed sections have no emergency recitation, and the notes and citation line 1263 record both. Accurate for this ordinance.
- **The owner-participant course** (agree in writing that you pay, how it shows, and how any amount reaching the tenant's bill is credited or repaid, and don't plan on the tenant paying) is safe under every reading of whose bill carries the repayment and of 6-1-737(4)(a).
- **The tenant-participant course** (the alterations clause, and agreeing on the remaining payments at move-out because a change of participant needs the city's approval) matches `no-alterations` and A's updated-form rule.

## Citation edits

In `citations-local-CO.csv`, line 614 (`edu-accessory-dwelling-longmont` / C.R.S. 29-35-403): its notes say "Re-read 2026-12-05", but last_checked is still 2026-12-03. Replace:
> edu-accessory-dwelling-longmont,LANDLORD_EDUCATION,0845970,C.R.S. 29-35-403,READ,VERIFIED,,2026-12-03,,
with:
> edu-accessory-dwelling-longmont,LANDLORD_EDUCATION,0845970,C.R.S. 29-35-403,READ,VERIFIED,,2026-12-05,,

The other lines are right:
- 555 (15.02.080.D, new numbering, D.2-D.6, the hash);
- 613 (E, plus D.4.k.ii, D.5.a.iii, D.6.a.iii, D.6.b.i);
- 1262 (O-2026-63; round 1's preamble and "requested by the customer" notes are in place);
- 1263 (Charter 4.5(h));
- 1264 (6-1-737(4)(a) with its two exceptions, and (4)(f)).
- The penalty lines, 556-558 and 615-617, are unchanged by O-2026-50 and stay VERIFIED.
