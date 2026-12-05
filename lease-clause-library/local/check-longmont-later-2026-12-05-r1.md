# Independent check, round 1 (SOP rule 80): 3 Longmont rows (O-2026-50, O-2026-63), 2026-12-05

Checker: a fresh agent that drafted none of the rows. Read only: no CSV edits, nothing fetched, no backend tests. Sources, all from disk:
- `~/local-corpus-build/CO/longmont/municode-chrome-2026-12-05/`: README.txt; `15.02.080.D.txt` read whole, D.1 to D.6.c (SHA-256 recomputed here: 39a97062e87a37ce243b2a52c193c4b1c52adc809f7d86decb78b1f007a411e5, matching the README and the row); `O-2026-63-transcript.txt` read whole (preamble, the Section 2 definition excerpts, Section 3's 14.20.190.A-C, Section 4).
- Saved code (Supp. No. 9), `code-2026-12-03/derived/reading-order.txt`: Charter 4.1-4.6 (4.5(h) and (i) read whole); 14.20.010, 14.20.020, 14.20.030, 14.20.040, 14.20.080 (A)-(H); 15.09.040, 15.09.050(A)(1)-(6); the old 15.02.080.D (D.1 definition, D.2, D.16) for comparison; 15.02.080.E's location.
- 2026 C.R.S.: 6-1-737 whole ((1)-(7)); 29-35-401, 29-35-402(1)-(17), 29-35-403 whole.
- Parent rows in `lease-clauses.csv`: `no-sublet-assign`, `no-alterations`, `edu-no-meter-conservation-charge-rule-co`, `edu-accessory-dwelling-unit-co`. Citation rows 555-558, 613-617, 1258-1260 of `citations-local-CO.csv`. The decision log's section "Longmont: later ordinances read in Chrome; rows changed (2026-12-05)" with its open points.
- **Quotes, machine-checked** (whitespace and quote marks normalized): all 16 double-quoted passages in the three bodies match their sources (each body quote also checked against its own file: 15.02.080.D.txt, the transcript or the saved code). The notes' quotes match too; the script's three "misses" were extraction artifacts (an apostrophe span, and the meter parent's quote with "..." whose two halves match separately). **18 planted near misses, all caught** when checked against the right file: "fewer" to "less", "operate" to "offer, provide or operate", "Type A short-term rental" to "short-term rental", "Subletting is only allowed" to "is allowed only", "qualifying" to "qualified", "available" to "appropriated" funding, "utility service" to "electric service", "regular" to "monthly" bill, "may be subject" to "shall be subject", "written consent" to "consent", "established" to "occupied", "ten" to "fifteen" days, "voluntary" to "mandatory", "May 1, 2027" to "2028", and others. (One plant, "less than 30 consecutive days", is in the corpus as a whole because the old D.1 and other sections use it. Against 15.02.080.D.txt alone it is caught.)
- Pointer ids: the parents `no-sublet-assign`, `edu-accessory-dwelling-unit-co`, `edu-no-meter-conservation-charge-rule-co` and the clause `no-alterations` exist; topic keys `sublet-assign`, `accessory-dwelling-unit`, `meter-conservation-charge` exist; the entries pointed to (lodging taxes, short-term rentals) exist. `check-local.py`: OK.
- Old section numbers: every D reference in the two bodies and in citation rows 555 and 613 uses the new numbering (D.2 to D.6.c). "D.2.c" and "D.1 to D.16" appear only in notes as history. No other Longmont row cites 15.02.080.D by number. The household row's "Short-term rentals have their own occupancy limit" is still true (D.4.b).

**Result: 0 serious and 9 minor findings in 3 rows (9 bodyText replacements, 1 title replacement, 4 notes replacements, 2 citation-note replacements). No row is OK as it stands; the ADU row's fix is in notes only.**

- **No row says local law overrides state law.** The on-bill row says the city's program "doesn't change" the state rules. That is right: 6-1-737(4) binds a landlord, and nothing in O-2026-63 speaks to it. No research or team notes in any title or body (machine search plus reading).
- **Penalties** (15.09.040, 15.09.050, 2.97.040, 1.12.010) are unchanged by O-2026-50 and stated as before. D.4.l.i still says "In addition to any other remedies provided for under chapter 15.09".

## The drafter's open points
1. **Does D.4.n reach a long-term sublease?** No, on the text's structure. D.4 is headed "Regulations Applicable to All Short-Term Rentals". D.1 says the section "establishes two types of short-term rental licenses and provides regulations applicable to both license types". "Subletting is only allowed with a Type B license" is one of those regulations. Read alone, it would bar every sublease in the city, which the section's subject doesn't support. The body reads it that way implicitly ("can't sublet your rental as a short-term rental"). But the title drops the limit, and the body doesn't say it (finding 1).
2. **D.4.m "qualifying ownership" and a tenant applicant:** not reconcilable from the text. D.4 applies to every applicant, Type B included. m.ii names the "owner or lessor". m.ii(d) asks for proof that the rental is the applicant's primary dwelling or is owned by a city resident. A tenant subletting the home it lives in can show primary residency under (d) but has no ownership. How the director handles that is unpublished practice. The row states the rule and that the code doesn't say how a tenant shows it, which is the right course under `docs/local-law.md` (no questions to offices). The landlord's practical course (sign only if you choose to allow it) is safe either way. No change, apart from "That means" (finding 3).
3. **"A primary dwelling" (D.5.a.i):** stated as written, with D.4.m and D.5.a.i(a) beside it. No change.
4. **Type B "valid for one year" (D.2.b) against "will expire on May 1, 2027" (D.4.k.ii):** no conflict in practice. O-2026-50 is dated August 25, 2026, so a Type B license approved under it reaches its one-year mark after May 1, 2027, and the earlier date always controls. D.4.k.ii also makes it non-renewable and calls the program a pilot "through May 1, 2027". Stating the expiry alone is right. No change.
5. **The event-tied cautious course:** too wide, and the doubt isn't stated as one (finding 2).
6. **O-2026-63's three questions:** whose bill, a non-customer owner as "Participant", and 6-1-737(4). All three are rightly left to the courts. Two points are added: A's opening sentence also names the customer's bill (finding 6), and the eligible-improvement definition requires a customer request (finding 5). The state rule is sized too wide and its doubt isn't stated (finding 7).
7. **Other 14.20.020 definitions:** not checkable without the viewer. Section 2 is headed "excerpts" and nothing on disk shows more. The Longmont rows rely on Customer, Owner, Service address and Third party, and all four are in the transcript. Customer and Owner match the Supp. No. 9 text word for word. Third party adds only "or other party that is not the city or customer". Service address is unchanged.
8. **Effective date:** Charter 4.5(h) read here: "An ordinance, when passed, shall take effect and be in force ten days after final publication", five days for a public peace, health or safety ordinance approved by three-fourths with the recitation. 4.5(i) (publication by posting) doesn't change that. No emergency recitation is in Sections 1-4 as transcribed, and pages 7-9 are signatures and notices. The body states the ten-day rule, the adoption date, and that the ordinance isn't yet codified, which is accurate. The final publication date stays a recheck item (published later, not asked about). No change.

## FINDINGS

### edu-short-term-rental-longmont: MINOR (subletting scope in the title; event course too wide and the doubt not stated; signing only the city's form leaves the lease's bar; "That means" narrower than m.i)

**1. Subletting is limited to short-term rental, but the title and body don't say so.** Source, D.1 and the D.4 heading (open point 1). The title "a Tenant May Sublet Only Under the Event License" reads as a bar on every sublease. Without a scope sentence, the quoted rule reads the same way. The library clause already gives the landlord control of ordinary subleases.

In `title`, replace:
> and a Tenant May Sublet Only Under the Event License With Your Signed Consent
with:
> and a Tenant May Host Only Under the Event License With Your Signed Consent

Replace:
> "Subletting is only allowed with a Type B license" (section 15.02.080.D.4.n).
with:
> "Subletting is only allowed with a Type B license" (section 15.02.080.D.4.n). The rule sits among the rules for short-term rentals, so it governs subletting the home as a short-term rental, not an ordinary sublease, which your lease controls.

In `notes`, replace:
> (2) Subletting. D.4.n.i's two documents are stated as written;
with:
> (2) Subletting. D.4.n sits under D.4's heading 'Regulations Applicable to All Short-Term Rentals', and D.1 says the section provides regulations for the two short-term rental licenses, so D.4.n is read as governing short-term subletting only, not an ordinary sublease (stated in the body). D.4.n.i's two documents are stated as written;

**2. The event-tied cautious course.** Source, D.2.b: Type B "authorizes the temporary rental of a dwelling unit in connection with a designated Major Regional Event". D.6.b.i: "Rental activity shall occur only during a designated Major Regional Event and only during the designated event window." D.6.b.ii caps each unit's rental at the window's designated days. D.4.a's "short-term rental" is no longer defined. The row states a cautious course without saying the point is open, which CLAUDE.md asks for ("is for the courts" with the cautious course). "Any rental tied to such an event, whatever its length" also reaches a months-long lease to someone who comes for an event. Type B can't license such a lease, because rental is limited to the window's days. So the course is wider than the text and, read literally, not doable. The doubt is really about stays of 30 days or more by an event's visitors during the window.

Replace:
> A Type B license turns on a designated event, not on the length of the stay, so the cautious course is to treat any rental tied to such an event, whatever its length, as needing a Type B license.
with:
> A Type B license turns on a designated event, not on the length of the stay, and the code doesn't say whether a stay of 30 consecutive days or more by an event's visitors needs one; that is for the courts. The cautious course is to treat any rental to an event's visitors during its event window, whatever its length, as needing a Type B license.

In `notes`, replace:
> and gives the cautious course for any event-tied rental.
with:
> and leaves to the courts whether a stay of 30 consecutive days or more by an event's visitors needs a Type B license, with the cautious course limited to rentals to an event's visitors during its event window (Type B can't license a longer lease anyway: D.6.b.i, ii).

**3. Consent: signing only the city's form leaves the library clause's outright bar in place.** Source, `no-sublet-assign`: "Tenant will not rent the property, or any portion of the property, through any short-term rental program such as Airbnb, VRBO, or similar service, and doing so will be cause for termination of this Lease by Landlord." That sentence has no consent exception, as the row says. D.4.n.i(a) lets the owner sign only the city's application form. A landlord who does that, with the library clause in the lease, has consented for the city while the lease still makes the hosting cause for termination. Under every reading, the safe course is a signed lease document that both allows the sublet and lifts the bar. It also meets D.4.n.i(b).

Replace:
> If you choose to allow a Type B sublet, sign the city's form or add your own signed lease section or addendum that says so.
with:
> If you choose to allow a Type B sublet, put it in a lease section or addendum signed by you and the tenant that allows the sublet and lifts the subletting clause's bar on short-term rental programs for it; that document also meets the city's rule. Signing only the city's form leaves your lease's bar in place.

**4. "That means" reads m.ii as the whole of the documentation.** Source, D.4.m.i: "The director may, at the director's discretion, require additional documentation associated with the application as may be necessary to enforce the requirements of this section."

Replace:
> on the city's forms (section 15.02.080.D.4.m, m.i). That means a valid Colorado
with:
> on the city's forms, and the director may require more (section 15.02.080.D.4.m, m.i). The code names a valid Colorado

### edu-accessory-dwelling-longmont: MINOR (notes only: the new short-term rental limits on an ADU lot against 29-35-403)

The body is right against D.5.a.iii (quoted word for word), D.6.a.iii, D.6.b.i and D.4.k.ii, and against 15.02.080.E as read (O-2026-50 amended D only). "Otherwise, rent an ADU for 30 consecutive days or more" fits the short-term rental row once finding 2 is applied (only rentals to an event's visitors during a window are in doubt).

C.R.S. 29-35-403, where Longmont is a subject jurisdiction (a municipality in an MPO, 402; probable but not settled from disk): (2)(b) bars requiring an ADU "or any other dwelling on the same lot" to be owner-occupied. It allows a showing that the owner "resides on the parcel" at an application "(II) For a license or permit for a short-term rental on the parcel". (3)(g) says nothing prevents "Enacting or applying a local law concerning the short-term rental of an accessory dwelling unit or any other dwelling on the same lot as an accessory dwelling unit". So D.5.a.iii (no Type A in an ADU), D.5.a.i(a) (rooms only when the owner occupies) and D.4.m (Longmont residency) are within the city's room, whether or not Longmont is a subject jurisdiction. The body needs no change. The notes' reason ("since the code has no owner-occupancy rule") no longer covers the new text: D.5.a.i(a) is an owner-occupancy condition, and it can apply on an ADU lot.

In `notes`, replace:
> isn't needed for the row, since the code has no owner-occupancy rule.
with:
> isn't needed for the row: E has no owner-occupancy rule, and the short-term rental limits that can reach an ADU lot (D.4.m Longmont residency, D.5.a.i(a) rooms only when the owner occupies, D.5.a.iii no Type A in an ADU) are local laws concerning the short-term rental of an ADU or another dwelling on its lot, which 403(3)(g) leaves to a subject jurisdiction (403(2)(b)(II), (3)(g) read 2026-12-05).

### edu-on-bill-financing-longmont: MINOR (customer request left out; A's "customer's utility bill" left out; the state rule stated without its exceptions or the landlord limit, and its reach not stated as for the courts; the owner's water lien)

Correct as written: who may take part (A.1, both limbs, the four-unit limit); up to date on charges (A.2); the form's four items and changes needing an updated form (A.3); B.1's separate line item; third-party repayments not eligible for installments and not subject to collection or discontinuance, with the city remitting only what it receives and not answering for the participant's debt (B.2); city-financed nonpayment (B.3, quoted correctly with "may"); fees (C.2 and the repayment definition); confidentiality (C.1); city manager rules (C.3); the tenant participant and the alterations clause (`no-alterations` stated correctly, carve-out included); the Charter 4.5(h) sentence. The cautious course for an owner participant (agree in writing that you pay, how it shows, how amounts on the tenant's bill are credited or repaid) is doable and safe under every reading of whose bill carries it. It holds even if the repayment lands on the tenant's bill, since the tenant ends up paying nothing.

**5. "Requested by the customer."** Source, 14.20.020 as amended: "Eligible improvement means city-approved ... infrastructure or measures that are permanently affixed to or installed at a service address and requested by the customer." The row drops that condition. It matters most where the owner is the participant and the tenant is the customer.

Replace:
> permanently affixed to or installed at the service address, through the city
with:
> permanently affixed to or installed at the service address and requested by the customer, through the city

Replace:
> - **If you are the participant and your tenant is the customer.** You need the tenant's written consent.
with:
> - **If you are the participant and your tenant is the customer.** You need the tenant's written consent, and the improvement must be one the customer, your tenant, requested (section 14.20.020).

**6. A's opening sentence also names the customer's bill.** Source, 14.20.190.A: "Residential customers may ... apply for the city to impose an on-bill improvement repayment to the customer's utility bill in order for the customer to finance ..." So two of the three places (A, A.3.b) point to the customer's bill and only B.1 to the participant's. "For the courts" still fits, but the landlord should see that the text leans toward the tenant's bill. The cautious course already covers that case.

Replace:
> The ordinance says the repayment appears on "the customer utility bill" (section 14.20.190.A.3.b) and is billed on
with:
> The ordinance says the repayment is imposed on the customer's utility bill and appears on "the customer utility bill" (section 14.20.190.A, A.3.b), and is billed on

**7. The state rule is stated wider than 6-1-737(4)(a), and its reach isn't stated as a doubt.** Source, 6-1-737(4): "A landlord or the landlord's agent shall not require a tenant to pay a fee, charge, or amount: (a) Related to the provision of utilities that is above the amount charged by the utility provider for service to the tenant's dwelling unit, except for fees, charges, or amounts related to the provision of utilities that are charged to a tenant in accordance with: (I) Section 38-12-801 (3)(a)(VI); or (II) Subsection (4.5) of this section." The row's "bars requiring a tenant to pay any amount" names no landlord. It could be read as barring the city's own billing, which the statute doesn't reach. It also drops the exceptions, the same slip round 1 fixed in the electricity-resale row. Here the utility provider is the city, which itself puts the repayment on the bill. So whether the repayment line is an amount "above the amount charged by the utility provider for service to the tenant's dwelling unit" is a real doubt. The notes say it is for the courts, but the body doesn't. The parent's "very likely void" is about a landlord's own monthly charge, which the row correctly keeps separate.

Replace:
> Colorado law bars requiring a tenant to pay any amount related to utilities above what the utility provider charged for service to the tenant's unit (C.R.S. 6-1-737(4)(a)).
with:
> Colorado law bars a landlord from requiring a tenant to pay a fee, charge or amount related to utilities above what the utility provider charges for service to the tenant's unit, apart from narrow exceptions for billing utility costs through to tenants (C.R.S. 6-1-737(4)(a)). Whether a repayment line for your improvement on your tenant's bill is such an amount is for the courts.

**8. City-financed water improvements and the owner's liability.** Source, 14.20.080(G): "Owners of every building, premises, lot or structure ... shall be liable for all water delivered to the premises and any wastewater collected from the premises. All water and wastewater rents and rates shall be a charge and lien upon the premises ..." The rule continues: a tenant's contract to pay "does not relieve the property owner from such obligation and lien". B.3 puts city-financed nonpayment under "any city collection procedures ... consistent with any other utility service charges and as provided in this chapter". Whether a repayment is "water and wastewater rents and rates" isn't settled by the words. The notes record this as not stated. But it is the main way a tenant's participation could cost the owner, so a landlord deciding whether to agree to a tenant's improvement needs it. The cautious course below is doable and safe either way.

Replace:
> That could mean service is shut off at your rental.
with:
> That could mean service is shut off at your rental. The city code also makes the owner liable for water and wastewater charges at the property, with a lien on it (section 14.20.080(G)); whether that reaches an unpaid repayment for a city-financed improvement is for the courts. The cautious course, before agreeing to a tenant's city-financed improvement, is to plan as if you could be asked to pay what the tenant doesn't.

In `notes`, replace:
> isn't stated (not stated in the row).
with:
> isn't stated in the ordinance; the row leaves it to the courts, with the cautious course of planning as if the owner could be asked to pay.

## Citation edits

In `citations-local-CO.csv`, row `edu-on-bill-financing-longmont` / "Longmont Ord. No. O-2026-63 §§ 2-3 ...", in `notes`, replace:
> Definitions transcribed as excerpts (Customer, Eligible improvement,
with:
> The body's first quote ('to enable future voluntary on-bill financing and repayment programs') is from the preamble (p. 1). Definitions transcribed as excerpts (Customer, Eligible improvement (including 'requested by the customer'),

In `citations-local-CO.csv`, row `edu-accessory-dwelling-longmont` / "C.R.S. 29-35-403", in `notes`, replace:
> may require proof of residing on the parcel at application, except with a new primary dwelling."
with:
> may require proof of residing on the parcel at application, except with a new primary dwelling. Re-read 2026-12-05: (2)(b)(II) (proof of residing on the parcel for a short-term rental license) and (3)(g) (local laws on short-term rental of an ADU or another dwelling on its lot not prevented)."

Citation rows 555 (15.02.080.D, new numbering, D.2-D.6), 613 (E and the new D cites), 1259 (Charter 4.5(h)) and 1260 (6-1-737(4)(a), (f)) are otherwise right. The penalty rows 556-558 and 615-617 are unchanged by O-2026-50 and stay VERIFIED.
