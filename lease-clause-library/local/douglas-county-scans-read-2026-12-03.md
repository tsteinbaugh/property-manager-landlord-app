# Douglas County (08035): scanned ordinances read, 2026-12-03

Corpus: `~/local-corpus-build/CO/douglas-county/ord/` (saved 2026-11-25 from douglasco.gov). Nothing was fetched and no CSV row of the library was edited.

**OCR.** 18 PDFs had no usable text layer: the 17 scans the ledger counts, plus O-025-001, whose PDF carries text only on its last page (Exhibit D). The other two (O-007-003, with an OCR layer, and O-019-002, the IFC, text) were read before. Each page was rendered at 300 dpi (pdftoppm, grayscale) and read with tesseract 5.3.4. The output is in `derived/<file>.ocr.txt`, with page markers, `derived/MANIFEST.sha256` and `derived/README.txt`. The originals are untouched. The OCR is clean body text; it drops some list letters (for example "Cc." for "c.") and garbles signatures and handwritten dates. The quotes below for O-016-002 (pp. 3, 4) and O-023-003 (p. 3) were compared with the page images, and they match.

**Folder count.** The 2026-11-25 log says "20 ordinance PDFs". The folder holds 19. The 20th link, O-23-001, returned 403. So the 17 scans plus O-007-003 and O-019-002 make up the 19.

**File-name note.** `o-223-003-...short-term-rentals.pdf` is Ordinance **O-023-003**. The county's URL has the typo; the recorded document reads "ORDINANCE NO. O-023-003".

## One line per ordinance

All apply in unincorporated Douglas County unless noted. "Binds rentals" means the ordinance puts a duty on a residential landlord or tenant as such, or on them in a way a landlord needs to know.

| Ordinance | Adopted (2nd reading) / effective | Subject | Binds rentals? | Amended or repealed by a later one seen here? |
|---|---|---|---|---|
| O-002-001 | Mar. 27, 2002 / May 10, 2002 | Soliciting occupants of vehicles in roadways ($100, class 2 petty offense) | No | None seen |
| O-007-004 | Jan. 23, 2008 / Mar. 8, 2008 | Alarm Ordinance: registration of alarm systems that summon the Sheriff, Alarm User duties, false alarm fees, suspension of response | **Yes, in part.** The duties fall on the "Alarm User", who may be the owner or the tenant (see below) | None seen. The fees may since have changed by a measure not on the page. |
| O-012-002 | 2012 (recorded May 30, 2012) | Curfew for minors; parents and custodians liable | No (tenant households only as parents) | None seen |
| O-012-003 | Dec. 2012 (recorded Jan. 2, 2013) | Bans marijuana cultivation facilities, product manufacturing, testing and retail stores | No (commercial only). It reaches a tenant only through the home-grow rules in O-016-002. | Not repealed. O-016-002 cites it as in force (2016). |
| O-012-004 | Dec. 18, 2012 / on adoption (emergency) | Open fires, open burning and fireworks: a standing Stage 1 ban unless the Sheriff suspends it, Stage 2 by the Sheriff | **Binds everyone, tenants included**, on private land too. There is no landlord duty. | None seen. It repeals O-996-001, O-997-003, O-011-602 and O-003-001. |
| O-013-001 | Jan. 22, 2013 | Stormwater: grading and erosion, operations and maintenance of stormwater facilities, illicit discharge | Generally (any person, owner or occupant) | **Superseded** by O-022-001 (2022), which covers the same subjects and repeals all prior inconsistent or overlapping measures (recital and § 14) |
| O-015-001 | Sept. 8, 2015 | Possession of tobacco and nicotine products by minors | No | It repeals O-001-003. |
| O-016-002 | Aug. 9, 2016 / Aug. 9, 2016 | Growing, cultivating and processing marijuana (home grows) | **Yes.** § III.g is a tenant rule that needs the owner's notarized permission. | None seen. O-016-002 itself isn't amended by any file here. |
| O-020-001 | Sept. 15, 2020 | Traffic and parking | Generally (vehicle owners) | **Superseded** by O-025-001 (same title, repeals all inconsistent measures) |
| O-022-001 (`stormwater-ordinance.pdf`) | Sept. 20, 2022 | Stormwater (replaces O-013-001) | Generally. Any person "owning, occupying, or otherwise responsible for a premises" may be ordered to install BMPs (§ 5.3(c)(ii)); abatement costs become a lien on the premises (§ 8.3). | None seen |
| O-023-002 (`camping-ban-ordinance.pdf`) | June 27, 2023 | Camping and temporary structures on county property | No (county property only) | None seen |
| **O-023-003** (`o-223-003-...pdf`) | July 11, 2023 / on adoption | Short-term rentals (under 30 days): license, local agent, life safety, occupancy, renter rules | **Yes.** It governs the owner between long-term leases, and a tenant can't hold the license. | None seen. O-23-001 (403, unread) is numbered before it and can't amend it. |
| O-024-001 | Apr. 2, 2024 | Unloading commercially transported passengers | No | **Repealed and replaced** by O-024-002 |
| O-024-002 | July 23, 2024 / on adoption (emergency) | The same, extended to towns that contract with the Sheriff | No | None seen |
| O-025-001 | Apr. 22, 2025 / 30 days after publication | Traffic and parking (replaces O-020-001): residential permit areas, commercial vehicles on residential streets, RV parking, impounds | **Tenant conduct, weakly:** RVs and trailers on public roads in the Exhibit D areas no more than 72 hours in 7 days (§ 4); no commercial vehicles on public streets in the Exhibit C areas (§ 3) | None seen |
| O-996-002 | July 30, 1996 | Registration of door-to-door sellers | No | None seen |
| O-996-003 | Aug. 28, 1996 | Raises the maximum fine to $600 in six named ordinances | No | Its targets are older ordinances, not saved (see "Leads"). |
| O-997-004 | Aug. 27, 1997 | Non-motorized travel on E-470 | No | None seen |

## The snow row (`edu-sidewalk-snow-douglas-county`)

**No change.** No OCR'd ordinance mentions O-007-003, sidewalks (apart from the curfew's list of places), snow removal, or the penalty for any other ordinance. Read whole, O-996-003 amends only these sections:
- O-992-001 § 2.0(B) (wild or exotic animals);
- O-995-001 § 32(C)(26) (traffic code);
- O-993-003 § 10 (nude entertainment);
- O-993-001 § 8(a) (1991 Uniform Fire Code);
- O-991-001 § 1.01.100 (noise);
- O-993-004 § 3 (curfew).

It was adopted Aug. 28, 1996, eleven years before O-007-003. The row's $50 cap and its notes ("O-996-003 ... amends only other named ordinances") stand. The only later ordinances in the folder that set penalties do so for their own subjects.

There is no bodyText fix. In the notes, only the closing clause goes out of date: "(17 scans to OCR, zoning resolution unsaved, O-23-001 403)". Optional notes edit at the next sync:
- old: `still NEEDS_REVIEW until the place is finished (17 scans to OCR, zoning resolution unsaved, O-23-001 403).`
- new: `still NEEDS_REVIEW until the place is finished (scans OCRd and read 2026-12-03, douglas-county-scans-read-2026-12-03.md: none amends O-007-003; zoning resolution unsaved, O-23-001 403).`

## Landlord rules found (quoted)

### O-016-002: home marijuana grows (cannabis)

§ III.g (p. 4, checked against the image):
> "g. Rental Property
> Any lessee or tenant that uses a rental property, in whole or in part, for growing, cultivating, or processing of marijuana shall obtain written, notarized permission from the property owner prior to establishing such use."

§ III.a and b (pp. 2-3, b checked against the image):
> "Marijuana may only be grown, cultivated, or processed as an accessory use at the primary residence of the person conducting such activity, and only for such person's own use, or by a primary caregiver on behalf of a patient."
> "1. Marijuana may only be grown, cultivated, or processed in a primary residence where residential use is the primary use of the structure or in an accessory structure to the primary residence on the same property.
> 2. The space used for the growing, cultivating, or processing of marijuana shall be limited to a contiguous 1000 cubic foot volume.
> 3. The use of an accessory structure ... shall only be permitted on a lot, parcel, or tract one acre in size or greater.
> 4. Marijuana shall not be grown, cultivated, or processed in more than one structure on any single lot, parcel, or tract.
> 5. Marijuana shall not be grown, cultivated, or processed within the common areas of a multi-family or attached residential development.
> 6. Any area used for the growing, cultivating, and processing of marijuana shall be fully enclosed and locked ...
> 9. Marijuana shall not be grown, cultivated, or processed outdoors."

§ III.c: "At any given time, no more than 12 marijuana plants, in any stage of maturity, may be grown, cultivated or processed at a primary residence."

§ III.d bans compressed flammable gas (butane) and flammable liquids. Under § III.e and f, the grow can't be perceptible from outside (sight, light, traffic), and its odor can't be detectable from any adjoining lot, the right-of-way or a "building unit".

Penalty (§ V): a class 2 petty offense under 30-15-402(1), up to $1,000 per violation plus the $10 surcharge, and each day is a separate offense. Under the penalty assessment (§ VI), the fine is $1,000 plus $10. "Class 2 petty offense" is the 2016 wording; current 30-15-402(1) makes it a civil infraction, as the snow row records.

### O-023-003: short-term rentals (sublet-assign)

§ I (p. 1): "This Ordinance shall not apply to: ... Properties with long-term leases of more than thirty (30) consecutive days. Lodging Units that are not leased more than 14 days in a calendar year and not advertised as a short-term rental on a regular basis." Also: "A Dwelling within a Planned Development (PD) shall not be licensed as a Short-Term Rental Property unless such PD specifically allows such use."

§ II: "'Licensee' means the Owner(s) of record"; "'Short-Term Rental' means the rental of a Lodging Unit for a term of less than thirty (30) consecutive days"; a "Lodging Unit" is "any Dwelling, but not a portion thereof".

§ III (p. 3, checked against the image):
> "A. It shall be unlawful for an Owner to use a Lodging Unit for Short-Term Rentals or to lease or advertise for lease, or to permit the leasing or advertising for lease any Short-Term Rental Property within the County without a valid license for the same issued pursuant to this Ordinance."
> "D. Lessees of the Short-Term Rental Property may not be issued a Short-Term Rental license."

§ IV.A.4: "An application may be submitted by the Owner or by a non-Owner applicant with notarized written consent of the Owner."

§ V.A: on a lot with a single-family residence and another residence, the owner may use only one as a short-term rental.

§ V.E sets the life safety conditions: smoke and CO detectors as the county residential code requires; fire extinguishers (one 2-A:10-B:C or two 1-A:10-B:C); no portable charcoal grills or other ember-producing equipment on the premises; and lease terms banning campfires, charcoal grills, recreational shooting, fireworks and ATVs. § V.G limits occupancy: two guests per bedroom on central sewer, or the septic design capacity.

§ V.T: "Any term of a Short-Term Rental Lease shall not overlap with the term of any other Lease."

§ V.R (OCR shows only "Owner Liable."): "Compliance with and ensuring compliance with the requirements set forth in this Ordinance shall be a nondelegable responsibility of the Owner of a Short-Term Rental Property."

§ XI.A: "It is unlawful for any Owner, Local Responsible Agent, Lessee, or occupant of a Short-Term Rental Property to violate or allow a violation of any provision of this Ordinance". § XI.F makes a violation a civil infraction, fined $250, then $500, then $1,000, each day a separate offense, plus the $10 surcharge (§ XI.G).

What this means for a long-term landlord: an ordinary lease (more than 30 consecutive days) is outside the ordinance. Because "a Dwelling, but not a portion thereof" is the unit and only the owner of record can be licensed, **a tenant can't lawfully run short-term rentals of the home in unincorporated Douglas County.** An owner who rents the home for under 30 days between long-term leases needs the license, unless the home is leased no more than 14 days a year and isn't regularly advertised.

### O-007-004: alarm systems (alarm-duties)

§ 2(J): "Alarm User means any person or entity, who has contracted for Monitoring, repair, installation or maintenance service from an Alarm Installation Company and/or Monitoring Company for an Alarm System, or who owns or operates an Alarm System which is not monitored, maintained or repaired under contract." § 2(EE): "Takeover means the transaction or process by which an Alarm User takes over control of an existing security Alarm System, which was previously controlled by another Alarm User."

§ 3(A): "No Alarm User shall operate, or cause to be operated, a security Alarm System at its Alarm Site without a valid Alarm Registration." The alarm company collects the registration ($40 a year), which is due within 10 business days after a Takeover (§ 3(B)).

§ 4 lists the Alarm User's duties:
- maintain the system to minimize false alarms;
- get a responder there within 30 minutes when asked;
- give the company at least two contacts;
- limit the exterior siren to 10 minutes;
- use no automatic voice dialers;
- keep written operating instructions at the site;
- after two false alarms in a calendar year, have the system inspected.

Under § 9, two false alarms in a calendar year let the Sheriff suspend response. Under § 12, a violation is a class 2 petty offense (now a civil infraction under 30-15-402(1)), with a fine up to $250.

For a rental, the tenant who signs a monitoring contract, or who takes over the landlord's monitored system, is the Alarm User. A landlord who keeps the contract stays the Alarm User. The ordinance doesn't name either party; it follows the contract.

## Proposed fix to `edu-sidewalk-snow-douglas-county`

None to the bodyText (see above). The optional notes edit is above.

## New-row candidates (not drafted)

1. **`edu-home-marijuana-grow-douglas-county`** (topic `cannabis`; parent `edu-cannabis-co`; ADDS). This is a strong candidate. The rule needs the owner's **written, notarized** permission before a tenant grows (§ III.g), and sets the 12-plant cap per primary residence, the enclosed and locked space, no common areas, no outdoor grows, no butane, an accessory structure only on a lot of 1 acre or more, and the odor limit. Before drafting:
   - read the current C.R.S. 18-18-406(3)(a)(II) and the residence plant limit, as the Jefferson and Boulder County rows did;
   - check the state's rule on a landlord barring cultivation (`edu-cannabis-co`);
   - state the penalty as a civil infraction under current 30-15-402(1).
2. **`edu-short-term-rental-douglas-county`** (topic `sublet-assign`; parent `no-sublet-assign`; CONSTRAINED). This is a strong candidate and would match the Boulder County and Jefferson County rows. Leases over 30 days are outside the ordinance. Only the owner of record can be licensed and lessees can't. An owner renting for under 30 days between leases needs a license, with its life safety, occupancy, local-agent and renter-instruction conditions, and a PD must allow the use. The zoning resolution (unsaved, needs-taylor item 21) may hold use limits of its own; read it before closing the row.
3. **`edu-alarm-registration-douglas-county`** (topic `alarm-duties`; parent `edu-alarm-duties-co`). This is a moderate candidate. Whoever holds the monitoring contract, or takes over the system, must register and carries the false-alarm duties. Caveat: the 2008 fee schedule may have been changed by a later measure not on the ordinances page. Read the Sheriff's current program terms before stating any fee, or state no figures.
4. **Fire ban, O-012-004** (topic `fire-safety-grilling`). This is a weak candidate; no row is recommended. Unless the Sheriff suspends it, a Stage 1 ban on open fires and fireworks applies on private land too. Small supervised recreational fires and gas grills are excepted, and charcoal grills stay allowed even in Stage 2. It binds whoever lights the fire and puts no duty on a landlord, so it's the same call as Boulder County's fire bans (no row). Revisit only if the library's grilling or fire clause needs a local note.
5. **RV and commercial vehicle parking, O-025-001 §§ 3-4** (topic `parking-vehicle-rules`). This is a weak candidate. It limits public roads only, it binds the vehicle owner, and its areas are in Exhibits C and D. One detail: § 2.B gives visitor permits in residential permit areas to "the owner or owners of each residential unit", while resident permits go to owners or lessees (§ 2.A). That's too small for a row on its own.
6. **Stormwater, O-022-001**. No row is recommended. It's a general duty on any person, and the BMP orders reach owners and occupants. The abatement lien falls on the premises, which an owner should know, but the rule isn't specific to rentals, and the state and other county rows haven't carried stormwater.

## Leads (not saved, not fetched)

- **O-991-001 (Noise Regulations)** and **O-992-001 (Wild or Exotic Animals)**: O-996-003 amended both in 1996. Neither is on the county's ordinances page as saved, so it's unknown whether they are still in force. Topics: `disturbance` and `pet-policy`.
- **O-993-001 (1991 Uniform Fire Code adoption)**: superseded at least by the IFC adoption O-019-002 (2018 IFC).
- **O-23-001**: still a 403. Its number places it in early 2023, before O-023-002 (adopted June 27, 2023) and O-023-003 (July 11, 2023), so it can't amend either. Its subject is unknown.
