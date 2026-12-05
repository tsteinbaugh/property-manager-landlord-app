# [Court research] Targeted check: firearms left in a vehicle at court (C.R.S. 18-12-105.3(5) and 18-12-114.5)

Checked 2026-12-05 against `legal-tracker/research/court-rules-CO.csv` as committed at 58edc20. Read only; nothing in the CSV was edited.

Sources read whole, from `~/local-corpus-build/CO/_state/statutes/crs2026-title-18.txt` (official 2026 text) with the ANNOTATION blocks cut: C.R.S. 18-12-105.3 ((1)-(6), source note) and 18-12-114.5 ((1)(a)-(d), (2), (3)(a)-(g), (4), (5), source note). 18-12-114 was also read ((1)-(2)): it governs storage on premises a person owns or controls, not a vehicle, so 114.5 is the state law 105.3(5)'s "as required by state law" points to for a firearm left in a vehicle.

What state law requires: 105.3(1)(c) bars knowingly carrying a firearm in a courthouse "including their adjacent parking areas"; (2)(e) lets a permit holder carry a concealed handgun only in the adjacent parking area; (5) lets a person "securely stor[e] a firearm in a vehicle, as required by state law" there. 114.5(1): a handgun left in an unattended vehicle must be in a locked hard-sided container out of plain view, any other firearm in a locked hard-sided or locked soft-sided container (a soft-sided one with a locking device on the firearm), in a locked vehicle, the locked trunk of a locked vehicle or a locked recreational vehicle; a locked glove compartment or center console is a locked hard-sided container. (2): a violation is a civil infraction. (3) exceptions: antique firearms; non-handguns in a vehicle used for farm or ranch operations on the person's farm or ranch; a person living in the vehicle; peace officers; licensed hunters engaged in lawful hunting; hunter education instructors; active-duty armed forces on duty. (4): a person with a disability (42 U.S.C. 12102) may use a locked soft-sided container. None of (3) reaches an ordinary landlord at court except possibly (4), which the added text states; the rest are pointed to, not listed, to keep the fix minimal. (5): "vehicle" as in 42-1-102.

Search run (Python over every row of the CSV): rows whose `rule` matches /firearm|weapon|\bgun|handgun|concealed carry/i (18 rows), split into sentences, keeping sentences that also match /vehicle|\bcars?\b|\btrucks?\b|automobile|glove|trunk|lock(ed|er|box)|parking|outside|may be stored|stored|store it|return (it|them)|take (it|them) back/i; plus a pass over `quote` and `notes` for vehicle/car words in rows that mention a firearm. Hits beyond the three named rows: crt-co-12jd-courthouse-conduct ("at home or in the car"; in scope, below); crt-co-montrose-sheriff-civil-service, crt-co-otero-sheriff-civil-service, crt-co-moffat-sheriff-service-fees (a service information sheet asking about the served person's vehicles and weapons); crt-co-broomfield-bpd-property-pets, crt-co-garfield-sheriff-eviction-day (towing tenants' vehicles); crt-co-summit-sheriff-service-fees (4x4 mileage). None of those six tells a landlord to leave or return a firearm to a vehicle; not in scope. No row tells a landlord to "return" a firearm to a vehicle; the 22nd JD order's "leave the building with the weapon" is covered by that row's directive.

Serious = a landlord following the rule text could act wrongly or lose a right; minor = a narrower fix. Every added quote fragment was machine-checked (whitespace-normalized substring search, page footers cut) against the statute text: 11 of 11 fragments match. Every old text was checked to occur exactly once in its field of its row, and each row's fixes were applied in a scratch copy without error.

## FINDINGS

### crt-co-7jd-ao-2003-02-weapons: MINOR (vehicle storage course incomplete: 18-12-114.5 missing)

The statute summary and the directive both say a firearm may be (stay) "securely stored" in the vehicle, from 18-12-105.3(5), but (5) only permits storing "as required by state law", and the law that sets the requirement, 18-12-114.5, isn't stated. A landlord who reads "securely" as "out of sight under the seat" or an unlocked glove box, or who leaves the car unlocked, commits unlawful storage of a firearm in a vehicle, a civil infraction (114.5(2)). The course is otherwise right: leaving it at home is always safe, and 105.3(5) does permit a properly stored firearm in a vehicle in the adjacent parking area. Minor rather than serious because the row already says "securely" and the breach is a civil infraction, not the class 1 misdemeanor. Fix: state 114.5's rule after the 105.3 cite (with (4)'s disability exception and a pointer to (3)'s others), tie the directive to it, and add the quote and citation. Directive text kept; only words added.

Replace:
> (C.R.S. 18-12-105.3(1)(c), (2), (3), (5)); a concealed carry permit doesn't
with:
> (C.R.S. 18-12-105.3(1)(c), (2), (3), (5)); a firearm left in an unattended vehicle must be in a locked container in a locked vehicle or the locked trunk of a locked vehicle: a handgun in a locked hard-sided container placed out of plain view (a locked glove compartment or center console counts), any other firearm in a locked hard-sided or soft-sided container, with a locking device installed on the firearm in a soft-sided one; a person with a disability (42 U.S.C. 12102) may use a locked soft-sided container instead, and there are a few other exceptions (antique firearms and peace officers among them); a violation is a civil infraction (18-12-114.5(1)-(4)); a concealed carry permit doesn't

Replace:
> (a firearm may stay securely stored in your vehicle)
with:
> (a firearm may stay securely stored in your vehicle, locked as state law requires above)

In `quote`, replace:
> as required by state law, that is at a location described in this section.
with:
> as required by state law, that is at a location described in this section. [...] A person shall not knowingly leave a handgun in an unattended vehicle unless the handgun is in a locked hard-sided container that is placed out of plain view, including a locked container that is permanently affixed to the vehicle's interior, and the container is in any of the following: [...] A locked vehicle; [...] The locked trunk of a locked vehicle; or [...] A person shall not knowingly leave a firearm that is not a handgun in an unattended vehicle unless the firearm is in a locked hard-sided or locked soft-sided container, including a locked container that is permanently affixed to the vehicle's interior, and the container is in any of the following: [...] A firearm that is not a handgun that is stored in a soft-sided container must have a locking device installed on the firearm while the firearm is stored in the soft-sided container. [...] For the purposes of this subsection (1), a locked glove compartment or the locked center console of a vehicle is a locked hard-sided container. [...] A person who violates subsection (1) of this section commits unlawful storage of a firearm in a vehicle. Unlawful storage of a firearm in a vehicle is a civil infraction. [...] This section does not apply to: [...] Storing an antique firearm, as defined in 18 U.S.C. sec. 921 (a)(16), as amended; [...] A peace officer; [...] Notwithstanding the requirement in subsection (1) of this section to store a firearm in a locked hard-sided container, a person who is considered to have a disability, as defined in 42 U.S.C. sec. 12102, who stores a firearm in a locked soft-sided container does not violate this section with respect to the storage of the firearm that is in the locked soft-sided container.

In `citation`, replace:
> (4)(b), (5), 18-12-214
with:
> (4)(b), (5), 18-12-114.5(1)-(4), 18-12-214

### crt-co-22jd-ao-2018-03-weapons: MINOR (vehicle storage course incomplete: 18-12-114.5 missing)

Same gap as the 7th JD row: "a firearm may be securely stored in a vehicle there" and the directive "or a firearm securely stored in your vehicle" rest on 105.3(5) without the 114.5 requirement it points to. It matters more here, since the order sends a person carrying a legal weapon back out with it and security won't store it, so the car is the natural place a landlord would leave it. The permit parenthetical (a concealed handgun on you only in the parking area) matches 105.3(2)(e). Fix as for 7th JD.

Replace:
> (C.R.S. 18-12-105.3(1)(c), (2), (3), (5)); and a concealed carry permit
with:
> (C.R.S. 18-12-105.3(1)(c), (2), (3), (5)); a firearm left in an unattended vehicle must be in a locked container in a locked vehicle or the locked trunk of a locked vehicle: a handgun in a locked hard-sided container placed out of plain view (a locked glove compartment or center console counts), any other firearm in a locked hard-sided or soft-sided container, with a locking device installed on the firearm in a soft-sided one; a person with a disability (42 U.S.C. 12102) may use a locked soft-sided container instead, and there are a few other exceptions (antique firearms and peace officers among them); a violation is a civil infraction (18-12-114.5(1)-(4)); and a concealed carry permit

Replace:
> or a firearm securely stored in your vehicle, even with
with:
> or a firearm securely stored in your vehicle (locked as state law requires above), even with

In `quote`, replace:
> as required by state law, that is at a location described in this section.
with:
> as required by state law, that is at a location described in this section. [...] A person shall not knowingly leave a handgun in an unattended vehicle unless the handgun is in a locked hard-sided container that is placed out of plain view, including a locked container that is permanently affixed to the vehicle's interior, and the container is in any of the following: [...] A locked vehicle; [...] The locked trunk of a locked vehicle; or [...] A person shall not knowingly leave a firearm that is not a handgun in an unattended vehicle unless the firearm is in a locked hard-sided or locked soft-sided container, including a locked container that is permanently affixed to the vehicle's interior, and the container is in any of the following: [...] A firearm that is not a handgun that is stored in a soft-sided container must have a locking device installed on the firearm while the firearm is stored in the soft-sided container. [...] For the purposes of this subsection (1), a locked glove compartment or the locked center console of a vehicle is a locked hard-sided container. [...] A person who violates subsection (1) of this section commits unlawful storage of a firearm in a vehicle. Unlawful storage of a firearm in a vehicle is a civil infraction. [...] This section does not apply to: [...] Storing an antique firearm, as defined in 18 U.S.C. sec. 921 (a)(16), as amended; [...] A peace officer; [...] Notwithstanding the requirement in subsection (1) of this section to store a firearm in a locked hard-sided container, a person who is considered to have a disability, as defined in 42 U.S.C. sec. 12102, who stores a firearm in a locked soft-sided container does not violate this section with respect to the storage of the firearm that is in the locked soft-sided container.

In `citation`, replace:
> (4)(b), (5), 18-12-214
with:
> (4)(b), (5), 18-12-114.5(1)-(4), 18-12-214

### crt-co-5jd-ao-2026-9-exhibits: MINOR (statute summary drops "as required by state law")

The row gives no vehicle directive (its course is "never bring a firearm or ammunition into the courthouse as evidence (use photographs)", which is safe), but its statute summary says "a firearm may be securely stored in a vehicle there" without the requirement 105.3(5) points to. A landlord bringing a firearm exhibit, then told to use photographs, would likely leave it in the car. Fix: add the 114.5 rule after the 105.3 cite, with quote and citation.

Replace:
> (C.R.S. 18-12-105.3(1)(c), (2), (3), (5)); a concealed carry permit
with:
> (C.R.S. 18-12-105.3(1)(c), (2), (3), (5)); a firearm left in an unattended vehicle must be in a locked container in a locked vehicle or the locked trunk of a locked vehicle: a handgun in a locked hard-sided container placed out of plain view (a locked glove compartment or center console counts), any other firearm in a locked hard-sided or soft-sided container, with a locking device installed on the firearm in a soft-sided one; a person with a disability (42 U.S.C. 12102) may use a locked soft-sided container instead, and there are a few other exceptions (antique firearms and peace officers among them); a violation is a civil infraction (18-12-114.5(1)-(4)); a concealed carry permit

In `quote`, replace:
> as required by state law, that is at a location described in this section.
with:
> as required by state law, that is at a location described in this section. [...] A person shall not knowingly leave a handgun in an unattended vehicle unless the handgun is in a locked hard-sided container that is placed out of plain view, including a locked container that is permanently affixed to the vehicle's interior, and the container is in any of the following: [...] A locked vehicle; [...] The locked trunk of a locked vehicle; or [...] A person shall not knowingly leave a firearm that is not a handgun in an unattended vehicle unless the firearm is in a locked hard-sided or locked soft-sided container, including a locked container that is permanently affixed to the vehicle's interior, and the container is in any of the following: [...] A firearm that is not a handgun that is stored in a soft-sided container must have a locking device installed on the firearm while the firearm is stored in the soft-sided container. [...] For the purposes of this subsection (1), a locked glove compartment or the locked center console of a vehicle is a locked hard-sided container. [...] A person who violates subsection (1) of this section commits unlawful storage of a firearm in a vehicle. Unlawful storage of a firearm in a vehicle is a civil infraction. [...] This section does not apply to: [...] Storing an antique firearm, as defined in 18 U.S.C. sec. 921 (a)(16), as amended; [...] A peace officer; [...] Notwithstanding the requirement in subsection (1) of this section to store a firearm in a locked hard-sided container, a person who is considered to have a disability, as defined in 42 U.S.C. sec. 12102, who stores a firearm in a locked soft-sided container does not violate this section with respect to the storage of the firearm that is in the locked soft-sided container.

In `citation`, replace:
> (3), (5), 18-12-214
with:
> (3), (5), 18-12-114.5(1)-(4), 18-12-214

### crt-co-12jd-courthouse-conduct: SERIOUS (directs a firearm "in the car" with no storage requirement)

Found by the file-wide search. The landlord directive says to "leave firearms ... at home or in the car, even with a concealed carry permit", with no qualifier at all, and the row cites no statute (its notes say the concealed-carry statutes weren't read). A landlord following it literally could leave a handgun on the seat or in an unlocked car while in court, which 114.5(1)-(2) makes a civil infraction; the row's course leads straight to it. Leaving a properly stored firearm in a car at the courthouse is permitted (105.3(5)); the requirement is 114.5's. Fix: add 114.5's rule after the directive (directive kept as is), with quote and citation, and correct the notes line that says the row states only the order.

Replace:
> at home or in the car, even with a concealed carry permit; expect
with:
> at home or in the car, even with a concealed carry permit; under state law, a firearm left in an unattended vehicle must be in a locked container in a locked vehicle or the locked trunk of a locked vehicle: a handgun in a locked hard-sided container placed out of plain view (a locked glove compartment or center console counts), any other firearm in a locked hard-sided or soft-sided container, with a locking device installed on the firearm in a soft-sided one; a person with a disability (42 U.S.C. 12102) may use a locked soft-sided container instead, and there are a few other exceptions (antique firearms and peace officers among them); a violation is a civil infraction (C.R.S. 18-12-114.5(1)-(4)); expect

In `quote`, replace:
> housed in buildings that do not contain other county offices.
with:
> housed in buildings that do not contain other county offices. [...] A person shall not knowingly leave a handgun in an unattended vehicle unless the handgun is in a locked hard-sided container that is placed out of plain view, including a locked container that is permanently affixed to the vehicle's interior, and the container is in any of the following: [...] A locked vehicle; [...] The locked trunk of a locked vehicle; or [...] A person shall not knowingly leave a firearm that is not a handgun in an unattended vehicle unless the firearm is in a locked hard-sided or locked soft-sided container, including a locked container that is permanently affixed to the vehicle's interior, and the container is in any of the following: [...] A firearm that is not a handgun that is stored in a soft-sided container must have a locking device installed on the firearm while the firearm is stored in the soft-sided container. [...] For the purposes of this subsection (1), a locked glove compartment or the locked center console of a vehicle is a locked hard-sided container. [...] A person who violates subsection (1) of this section commits unlawful storage of a firearm in a vehicle. Unlawful storage of a firearm in a vehicle is a civil infraction. [...] This section does not apply to: [...] Storing an antique firearm, as defined in 18 U.S.C. sec. 921 (a)(16), as amended; [...] A peace officer; [...] Notwithstanding the requirement in subsection (1) of this section to store a firearm in a locked hard-sided container, a person who is considered to have a disability, as defined in 42 U.S.C. sec. 12102, who stores a firearm in a locked soft-sided container does not violate this section with respect to the storage of the firearm that is in the locked soft-sided container.

In `citation`, replace:
> (June 26, 2012; media/17342)
with:
> (June 26, 2012; media/17342); C.R.S. 18-12-114.5(1)-(4)

In `notes`, replace:
> the row states only the order and claims no conflict.
with:
> the row states the order and claims no conflict; its car course now carries C.R.S. 18-12-114.5's storage rule (read 2026-12-05 in the official 2026 text, annotations cut).

## Spot-check

1. **C.R.S. 18-12-105.3(5)** read against the text: "Nothing in this section prohibits a person from securely storing a firearm in a vehicle, as required by state law, that is at a location described in this section." Confirms the vehicle course is lawful at the courthouse and its adjacent parking area only when the storage meets state law; the rows' "securely stored" restatement dropped "as required by state law".
2. **C.R.S. 18-12-114.5(1)(a), (d) and (2)** read against the text: a handgun in an unattended vehicle must be "in a locked hard-sided container that is placed out of plain view" and the container in a locked vehicle, the locked trunk of a locked vehicle or a locked recreational vehicle; "a locked glove compartment or the locked center console of a vehicle is a locked hard-sided container"; "Unlawful storage of a firearm in a vehicle is a civil infraction." Matches the added text (which leaves out the recreational-vehicle option, a narrower but always-compliant course).
3. **C.R.S. 18-12-105.3(1)(c), (2)(e) and (3)** read against the text: carrying is barred in "A courthouse or any other building or portion of a building used for court proceedings" "including their adjacent parking areas"; a permit holder may carry "a concealed handgun in the adjacent parking area"; a violation is "a class 1 misdemeanor". Matches the 7th JD, 22nd JD and 5th JD rows as they stand (the 22nd JD parenthetical "a concealed handgun may stay on you only in the parking area, not inside" is right).
