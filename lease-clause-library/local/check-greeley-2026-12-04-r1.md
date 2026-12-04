# Independent check, round 1 (SOP rule 80): 19 Greeley rows, 2026-12-04

Checker: a fresh agent that did not draft the rows. Read only: no CSV edits, nothing fetched. Sources, all from disk:
- `~/local-corpus-build/CO/greeley/code-2026-12-03/derived/columns.txt`: a full column-split copy of the publication PDF made for this check with the drafter's `tools/cols.py` (pages 1-1,330, no character-count mismatches); page 1033 (24-706.a.3) checked against the page's own layout text. Sections read whole: 1-5; 1-229 to 1-231; 1-261, 1-262; 1-291 to 1-298; 2-914, 2-915, 2-945, 2-983; 2-1029, 2-1035, 2-1036, 2-1045 to 2-1051; 6-90(4), 6-112, 6-113; 6-277 to 6-295; 12-2(a), 12-3, 12-6 to 12-12; 12-151 to 12-158; 12-240 to 12-245; 12-269 to 12-273; 12-325, 12-329; 12-409 to 12-414; 12-502, 12-503, 12-564, 12-565, 12-568; 12-606 to 12-608; 14-1, 14-2 (opening); 14-283, 14-285; 14-382 to 14-386; 14-490 to 14-492; 16-610; 18-194 to 18-196; 20-151 to 20-158; 20-193; 20-223; 20-226; 20-328 to 20-331; 20-973, 20-974 (opening); 22-192 to 22-206; 24-104; 24-402 (Dwelling, single-family; Boarding house; Lodging short-term rental) and table 24-4-2 (rows read in the layout text); 24-403.c; 24-706; 24-1104 (f to h); 24-1301 (Family; Dwelling unit).
- State corpus (2026 C.R.S.): 13-10-102, 13-10-103, 13-10-113 (whole); 18-18-406(3); 25-1.5-106(8.5), (8.6)(a); 25-14-204(1)(p); 25-18.5-103, 25-18.5-104; 29-20-111 (whole); 30-11-107.5(1); 31-15-401(1)(c); 38-12-402(1); 40-10.1-405(1) to (3)(c); 6-1 "total price" definition (government charges excluded).
- Library rows: `snow-removal`, `parking-vehicle-rules`, `edu-heating-duty-co`, `edu-maintenance-duty-shift-co`, `edu-municipal-utility-lien-co`, `edu-nuisance-co`, `edu-cannabis-co`, `edu-rent-tax-co`, `edu-meth-contamination-co`, `edu-no-sex-offender-occupancy-rule-co`, `edu-home-business-co`, `edu-habitability-operational-duties-co`, `edu-towing-co`.

**Result: 0 serious and 11 minor findings in 8 rows (9 text replacements, 2 title replacements, 6 citation rows added); 11 rows OK.**

- **Quotes** match the column copy in every row.
- **No row says local law overrides state law.** The household row says the state rule controls; the home grow row applies the state plant limits. No research or team notes in any title or bodyText; no field wrapped in literal quotation marks.
- **Penalties:** chapter 9 of title 1 (1-229(b), misdemeanor $1,000 or one year; (c), misdemeanor infraction $500) and chapter 10 (1-261, administrative, up to $1,000 with $100/$250/$500 minimums) are matched to each chapter's own penalty section in every row. Greeley has no "conduct identical to a state offense" limit (searched; none). The municipal court is a qualified court of record (2-914), so 13-10-113(1)(a) is the state section in play, not (1.5). But 13-10-103 (read) lets a home rule city's charter or ordinance supersede article 10, excepting only listed provisions, among them 13-10-113(1.5) but not (1)(a). So the three rows that say state law caps Greeley's one-year jail term at 364 days state it too firmly (below). This may also touch earlier home rule places' rows; not checked here.
- **Drafter's open points:**
  - 1-292 against 1-293 counts: both quoted right; the cautious course (act on the first violation) holds.
  - 22-204: 1-5(a) (read) says catchlines "shall not be deemed or taken to be the titles of such sections, nor any part of the section". So the heading's "Section 308 deleted" can't settle it, while 22-193's operative list names 308 and 22-204's operative text deletes 307. The row treats the rubbish and garbage section as gone (below).
  - 24-plant exception: Greeley limits area, not plant count (24-1104.f.2); the row states the exception and its conditions correctly.
- **Self-referral (2-1036):** the lease-wording condition is quoted exactly, with the written-evidence condition and the once-per-violation-per-property-per-lease-period limit; 2-1046(3)'s same-violation limit is stated.
- **31-15-401(1)(c):** "for the courts" on its reach over a home rule city is consistent with earlier places, and the row wording keeps "on the property" and "tenant in lawful possession".

## FINDINGS

### edu-property-maintenance-code-greeley: MINOR (the row follows 22-204's catchline, which 1-5(a) says is no part of the section)

Source, 22-193: "Sections 108.1, 109.4, 111.1.1, 111.4, 202, 302.4, 302.8, 304.7, 304.14, 306.2, 308, 602.3 and 602.4 of the property maintenance code are hereby enacted as amended, added or deleted to read as set out in sections 22-194 through 22-196."

Source, 22-204: "Sec. 22-204. Section 308 deleted; rubbish and garbage. Sec. 307 of the property maintenance code is deleted in its entirety."

Source, 1-5(a): "The catchlines of the several sections of this Code, printed in italicized type, are intended as mere catchwords to indicate the contents of the sections and shall not be deemed or taken to be the titles of such sections, nor any part of the section, nor, unless expressly so provided, shall they be so deemed when any of such sections, including the catchlines, are amended or reenacted."

The operative text deletes 307; 22-193's list names 308; the heading names 308 but isn't part of the section. The row tells the landlord the rubbish and garbage section is gone and the city's trash rules apply instead. The cautious course must cover both sections.

Replace:
> - **Taken out of the model code.** Its weeds and motor vehicle sections are deleted (sections 22-199, 22-200), and its rubbish and garbage section is listed as deleted (sections 22-193, 22-204); the city's own rules on weeds, vehicles and trash apply instead (see those entries). The text of section 22-204 names a different section number from its heading, so the cautious course is to keep handrails and guardrails in good repair as the model code requires.
with:
> - **Taken out of the model code.** Its weeds and motor vehicle sections are deleted, and the city's own rules on weeds and vehicles apply instead (sections 22-199, 22-200; see those entries). Section 22-204 is headed as deleting the model code's rubbish and garbage section (308), and section 22-193 lists section 308, but the text of section 22-204 deletes section 307, and the code says a section's heading is no part of the section (sections 22-193, 22-204, 1-5(a)). Because it isn't clear which section is gone, the cautious course is to meet both: keep handrails and guardrails in good repair, and meet the model code's rubbish and garbage rules as well as the city's own trash rules (see the entry on refuse).

In `citations-local-CO.csv`, add:
> edu-property-maintenance-code-greeley,LANDLORD_EDUCATION,0832155,Greeley Municipal Code § 1-5(a) (section catchlines),READ,NEEDS_REVIEW,,2026-12-04,,"Read whole 2026-12-04. Section catchlines are mere catchwords and are not the titles of sections nor any part of a section. 22-204's catchline names section 308 (rubbish and garbage); its text deletes section 307; 22-193 lists 308."

### edu-drug-lab-cleanup-greeley: MINOR (state-law duties stated without a citation or citation row)

Source, C.R.S. 25-18.5-103(1)(a): "Upon notification from a peace officer that chemicals, equipment, or supplies of an illegal drug laboratory are located on a property, or when an illegal drug laboratory is otherwise discovered and the property owner has received notice, the owner of any contaminated property shall meet the clean-up standards for property established by the board in section 25-18.5-102; except that a property owner may, subject to paragraph (b) of this subsection (1), elect instead to demolish the contaminated property."

Source, C.R.S. 25-18.5-104(1): "If a structure or vehicle has been determined to be contaminated or if a governing body or law enforcement agency issues a notice of probable contamination, the owner of the structure or vehicle shall not permit any person to have access to the structure or vehicle unless: (a) The person is trained or certified to handle contaminated property under board rules or federal law; or (b) The owner has received certificates of compliance under section 25-18.5-102 (1)(e)."

The row's statement is right; it has no citation and no citation row.

Replace:
> State law runs alongside: you must meet the state cleanup standards or demolish, and until the property is certified you may not let in anyone who isn't trained or certified to handle contaminated property.
with:
> State law runs alongside: you must meet the state cleanup standards or demolish, and once the property is found contaminated, or a notice of probable contamination is issued, you may not let in anyone who isn't trained or certified to handle contaminated property until you have the certificates of compliance (C.R.S. 25-18.5-103(1)(a), 25-18.5-104(1)).

In `citations-local-CO.csv`, add:
> edu-drug-lab-cleanup-greeley,LANDLORD_EDUCATION,0832155,"C.R.S. 25-18.5-103(1)(a), 25-18.5-104(1) (illegal drug laboratory cleanup; entry)",READ,NEEDS_REVIEW,,2026-12-04,,"Read 2026-12-04 in the 2026 C.R.S. title 25 (state corpus). On a peace officer's notification or other discovery with notice, the owner meets the board's clean-up standards or demolishes (103(1)(a)); once a structure is determined contaminated or a notice of probable contamination issues, the owner permits access only to persons trained or certified under board rules or federal law, until certificates of compliance are received (104(1))."

### edu-lodging-tax-greeley: MINOR ("or similar place" isn't in 6-277's list; the 364-day cap stated as binding a home rule city)

Source, 6-277: "Lodging means the transaction of furnishing rooms or accommodations by any person, partnership, association, corporation, estate, receiver, trustee, assignee, lessee, marketplace facilitator, marketplace seller, or multi-channel seller engaged in business in the city ... who, for a consideration, uses, possesses or has the right to use or possess any room or rooms in a hotel, apartment, hotel, lodging house, motor hotel, guest house, guest ranch, mobile home, auto camps, trailer courts and parks, under any concession, permit, right of access, license to use or other agreement, or otherwise."

The list is closed: no "similar place", and no house. The row's later cautious course (license and tax for short stays) stays right, but the definition must be stated as written.

Replace:
> to someone who for consideration uses or has the right to use any room or rooms in a hotel, apartment, lodging house, guest house, mobile home or similar place, under any permit, license or other agreement (section 6-277).
with:
> to someone who for consideration uses or has the right to use any room or rooms in a hotel, apartment, lodging house, motor hotel, guest house, guest ranch, mobile home, auto camp, trailer court or park, under any permit, license or other agreement (section 6-277). The list doesn't name houses; the cautious course is to treat a short stay in a house or its rooms as lodging.

Source, C.R.S. 13-10-103: "Except for the provisions relating to ... the sentencing limitation in section 13-10-113 (1.5); and the right to counsel for certain indigent defendants pursuant to section 13-10-114.5, this article 10 may be superseded by charter or ordinance enacted by a home rule city." Source, 13-10-113(1)(a): "any person convicted of violating a municipal ordinance in a municipal court of record may be incarcerated for a period not to exceed three hundred sixty-four days". Source, 1-229(b)(2): "by a fine of not more than $1,000.00 or by imprisonment not to exceed one year, or by both".

13-10-113(1)(a) is not among the provisions a home rule city can't supersede, and Greeley's ordinance prints one year.

Replace:
> imprisonment of up to one year as the code prints it (state law caps a municipal jail sentence at 364 days)
with:
> imprisonment of up to one year (state law's 364-day cap on municipal jail sentences is one a home rule city's charter or ordinances may supersede, C.R.S. 13-10-103, 13-10-113(1)(a))

In `citations-local-CO.csv`, add:
> edu-lodging-tax-greeley,LANDLORD_EDUCATION,0832155,C.R.S. 13-10-103 (municipal courts; home rule may supersede),READ,NEEDS_REVIEW,,2026-12-04,,"Read whole 2026-12-04 in the 2026 C.R.S. title 13 (state corpus). Article 10 may be superseded by a home rule city's charter or ordinance except listed provisions, which include 13-10-113(1.5) but not 13-10-113(1)(a)'s 364-day cap. Greeley's municipal court is a qualified court of record (2-914); 1-229(b) prints one year."

### edu-registered-offenders-greeley: MINOR (the 364-day cap stated as binding a home rule city)

Source: as in the lodging finding (C.R.S. 13-10-103; 13-10-113(1)(a); 1-229(b)(2)).

Replace:
> imprisonment of up to one year as the code prints it (state law caps a municipal jail sentence at 364 days)
with:
> imprisonment of up to one year (state law's 364-day cap on municipal jail sentences is one a home rule city's charter or ordinances may supersede, C.R.S. 13-10-103, 13-10-113(1)(a))

In `citations-local-CO.csv`, add:
> edu-registered-offenders-greeley,LANDLORD_EDUCATION,0832155,C.R.S. 13-10-103 (municipal courts; home rule may supersede),READ,NEEDS_REVIEW,,2026-12-04,,"Read whole 2026-12-04 in the 2026 C.R.S. title 13 (state corpus). Article 10 may be superseded by a home rule city's charter or ordinance except listed provisions, which include 13-10-113(1.5) but not 13-10-113(1)(a)'s 364-day cap. Greeley's municipal court is a qualified court of record (2-914); 1-229(b) prints one year."

### edu-camping-greeley: MINOR (title widens the exception; the 364-day cap stated as binding a home rule city)

Source, 14-491(a): "It is unlawful for any person to camp on any public or private property, except in any location where camping is expressly authorized by the city. It is not a violation of this section if a person is camping on a residential property with permission of the property owner for less than seven days in a calendar year." (b) is the same for an owner who allows it.

Without the owner's permission any camping is unlawful; the title reads as if fewer than seven days were always allowed.

In `title`, replace:
> No Camping or Sleeping in a Vehicle on the Property for Seven Days or More a Year
with:
> No Camping or Sleeping in a Vehicle on the Property Without the Owner's Permission, and Never for Seven Days or More a Year

Source for the penalty: as in the lodging finding (C.R.S. 13-10-103; 13-10-113(1)(a); 1-229(b)(2)).

Replace:
> imprisonment of up to one year as the code prints it (state law caps a municipal jail sentence at 364 days)
with:
> imprisonment of up to one year (state law's 364-day cap on municipal jail sentences is one a home rule city's charter or ordinances may supersede, C.R.S. 13-10-103, 13-10-113(1)(a))

In `citations-local-CO.csv`, add:
> edu-camping-greeley,LANDLORD_EDUCATION,0832155,C.R.S. 13-10-103 (municipal courts; home rule may supersede),READ,NEEDS_REVIEW,,2026-12-04,,"Read whole 2026-12-04 in the 2026 C.R.S. title 13 (state corpus). Article 10 may be superseded by a home rule city's charter or ordinance except listed provisions, which include 13-10-113(1.5) but not 13-10-113(1)(a)'s 364-day cap. Greeley's municipal court is a qualified court of record (2-914); 1-229(b) prints one year."

### edu-chronic-nuisance-greeley: MINOR (state police-call protection stated wider than 38-12-402(1))

Source, C.R.S. 38-12-402(1): "A landlord shall not include in a residential rental agreement or lease agreement for housing a provision authorizing the landlord to terminate the agreement, or to impose a penalty on or take any adverse action against a tenant, for calls made by the tenant for peace officer assistance or other emergency assistance in response to a situation involving unlawful sexual behavior, stalking, domestic violence, or domestic abuse. A residential rental agreement, lease agreement, or other agreement must not contain a waiver of the tenant's right to call for police or other emergency assistance."

The protection against adverse action is tied to those situations; the row states it for any call.

Replace:
> Any eviction follows state law, including its protections for tenants who call the police or for emergency help (see Colorado's entry on municipal nuisance fines).
with:
> Any eviction follows state law, including its bar on penalizing a tenant for calling the police or for emergency help in a situation involving domestic violence, domestic abuse, unlawful sexual behavior or stalking, and on any lease waiver of the right to call (C.R.S. 38-12-402(1); see Colorado's entry on municipal nuisance fines).

In `citations-local-CO.csv`, add:
> edu-chronic-nuisance-greeley,LANDLORD_EDUCATION,0832155,C.R.S. 38-12-402(1) (calls for police or emergency assistance),READ,NEEDS_REVIEW,,2026-12-04,,"Read 2026-12-04 in the 2026 C.R.S. title 38 (state corpus). No lease provision may let the landlord terminate, penalize or take adverse action against a tenant for calls for peace officer or other emergency assistance in a situation involving unlawful sexual behavior, stalking, domestic violence or domestic abuse; no agreement may waive the tenant's right to call for police or other emergency assistance."

### edu-vehicles-rvs-greeley: MINOR (abandonment drops the intent element; state towing rules omitted)

Source, 14-283: "(a) ... Abandon means to leave a thing with the intention not to retain possession of or assert ownership over it. The intent need not coincide with the act of leaving. (b) Any person who abandons any motor vehicle ... upon any private property without the express consent of the owner or person in lawful charge of such private property commits the violation of abandonment of a motor vehicle. Any vehicle so left on property other than public rights-of-way for a period longer than 24 hours, following placement of notice of removal on the vehicle by the property owner or lessee, shall be presumed to be abandoned unless prior arrangements with the owner or lessee of the property have been made."

Source, 16-610(b): "Any owner or lessee of such private property, or such owner's or lessee's authorized agent, may have an abandoned motor vehicle removed from such property by having it towed and stored by a towing operator, subject to compliance with the terms of this article."

Source, C.R.S. 40-10.1-405(3)(a), (c): "A towing carrier shall not nonconsensually tow a vehicle from private property unless: ... (IV) The towing carrier has received documented permission, which must not be automated or preapproved, for each individual tow of the vehicle, within the twenty-four hours immediately preceding the tow ..."; "In order for a towing carrier to conduct a nonconsensual tow, the property owner must have posted signage that ..." Colorado's entry on towing (`edu-towing-co`) covers these.

Replace:
> **Abandoned vehicles.** A vehicle left on private property without the consent of the owner or person in lawful charge of it is abandoned, and one left for more than 24 hours after the property owner or lessee puts a notice of removal on it is presumed abandoned, unless arrangements were made beforehand (section 14-283(b)). The owner or lessee of the property, or an authorized agent, may have an abandoned vehicle towed and stored by a towing operator under the city's towing rules (section 16-610(b)).
with:
> **Abandoned vehicles.** Leaving a vehicle on private property, meaning to give up possession of it, without the express consent of the owner or person in lawful charge of the property is a violation, and a vehicle left for more than 24 hours after the property owner or lessee puts a notice of removal on it is presumed abandoned, unless arrangements were made beforehand (section 14-283). The owner or lessee of the property, or an authorized agent, may have an abandoned vehicle towed and stored by a towing operator under the city's towing rules (section 16-610(b)). State law's rules for towing from private property, such as posted signs and the towing carrier's permission for each tow, apply too (see Colorado's entry on towing).

### edu-lead-service-lines-greeley: MINOR (title drops the later six-month deadline; 48 hours' notice is only for digging)

Source, 20-193(d): "the property owner shall replace the lead pipe service line at their own expense with a service line made from materials approved by the city on or before December 31, 2026, or within six months of receiving such notice or knowledge, whichever occurs later in time."

Source, 20-193(c): "The city is authorized to access any property in such areas as it deems necessary and appropriate to identify lead pipe service lines or water lines through potholing or other appropriate testing techniques. Without limiting the city's authority under section 20-85, the city will provide no less than 48 hours notice to the property owner if testing requires potholing or similar ground disturbance, except in cases of emergencies."

In `title`, replace:
> Lead Water Service Lines Must Be Replaced by December 31, 2026
with:
> Lead Water Service Lines Must Be Replaced by December 31, 2026, or Six Months After You Learn of One if Later

Replace:
> - **Testing access.** The city may test for lead lines on any property, including by digging test holes, with at least 48 hours' notice to the owner except in emergencies; once notified, the owner must ensure safe access (section 20-193(c)).
with:
> - **Testing access.** The city may test for lead lines on any property, and gives the owner at least 48 hours' notice, except in emergencies, if testing means digging test holes or similar ground disturbance; once notified, the owner must ensure safe access (section 20-193(c)).

## OK

- edu-self-referral-lease-greeley
- edu-indoor-heat-greeley
- edu-water-sewer-owner-liable-greeley
- edu-home-marijuana-grow-greeley
- edu-smoking-common-areas-greeley
- edu-home-occupation-greeley
- edu-sidewalk-snow-greeley
- edu-weeds-greeley
- edu-watering-rules-greeley
- edu-refuse-graffiti-greeley
- edu-household-definition-greeley
