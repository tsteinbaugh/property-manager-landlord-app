# Independent check, round 3 (SOP rule 80, last round): 9 Jefferson County rows, 2026-12-03

Checker: a fresh agent. I worked from disk only, fetched nothing and edited no CSV. The solid-fuel row is out of scope.

Sources, all read from disk:
- `~/local-corpus-build/CO/jefferson-county/pdf/1828.txt` (the Zoning Resolution, March 10, 2026 edition). Read:
  - sections 2.Q, 10.A, 10.B.3, 10.C.8.c and 10.C.10;
  - 19 whole, 34 whole, 39 whole and 46 whole;
  - the special-use tables in 25.D, 26.E, 27.D and 30.D to 34.D (every column checked against the row's list of districts);
  - the pet entries in 26.D, 30.C, 31.C, 32.C and 33.C;
  - the definitions Accessory Dwelling Unit, Camping, Detached Living Space, Dwelling 1 to 8, Family, Kennel-Private, Manufactured Home, Mobile Home, Mobile Home Park, Recreational Vehicle, Registered Sex Offender and Short-Term Rental 1 to 7.
- `pdf/57852_.txt` (Wildfire Resiliency Code): 101, 301 to 304 and 501 to 503.
- `ord/54696_Vacation-Rental-Services-Ordinance.txt`, whole.
- `jcph-2026-12-03/owts-regs-2026.txt`: 1.0, 2.1 to 2.6, 4.6, 4.7, 6.0, 6.1, 9.0 to 9.7, the Covered Transaction definition, 10.0 to 10.6, 12.1, 12.2, 14.26 and 19.0 to 19.4.
- `currency-2026-12-03/Regulation-Updates.html`.
- State statutes (2026 C.R.S.):
  - 30-28-124 whole, as amended in 2026;
  - 30-15-402;
  - 29-20-111;
  - 29-35-402(9) and (21), and 29-35-403 whole;
  - 18-18-406(3)(a);
  - 25-10-113;
  - 38-12-503, 38-12-505 and 38-12-904(1)(b).

**Result: 0 serious, 1 minor.**

Round 2's fixes all match their sources:
- RV row: the title and the 10.C.10.c Board of Adjustment extension;
- registrant row: the 26.E LR/MR columns;
- pets row: the 10.C.8.c wording;
- ADU row: the 403(2)(b)(I) exception;
- marijuana row: "structure";
- defensible-space row: the mature-tree exception and the Regulation Updates citation row;
- septic row: the 10.3.D reduced frequency, limited to treatment units.

State-law interplay:
- **30-28-124 (2026):** the shared penalty paragraph matches (1)(a), (1)(d), (1)(f), (2) and (3)(a), and ZR 10.B.3.d.
- **30-15-402(1):** the $1,000 cap is stated against the ordinance's schedule with its 5% increases.
- **29-20-111(3):** stated with its "based only on" limits, as for the courts, with the cautious course.
- **29-35-402(21)(b) and 403:** both conditions, the exempt parcel and both 403(2)(b) exceptions are stated.
- **38-12:** the 38-12-904(1)(b)(III) screening pointer and the 38-12-505 sewage duty are correct.

No row says local law overrides state law. No title or bodyText holds research or team notes. Every cited source has a citation row, and every title matches its row.

## FINDINGS

### edu-home-marijuana-grow-jefferson-county: MINOR (the state-law sentence drops "knowingly" from growing)

Source, C.R.S. 18-18-406(3)(a)(II)(A): "it is unlawful for a person to knowingly cultivate, grow, or produce more than twelve marijuana plants on or in a residential property; or to knowingly allow more than twelve marijuana plants to be cultivated, grown, or produced on or in a residential property."

The statute requires knowledge for both acts. The row attaches "knowingly" only to allowing, so it reads as if growing over the limit were unlawful even without knowledge. That is wider than the text.

Replace:
> State law also makes it unlawful to grow, or knowingly allow, more than 12 plants on or in a residential property

with:
> State law also makes it unlawful to knowingly grow, or knowingly allow, more than 12 plants on or in a residential property

## OK

- **edu-short-term-rental-jefferson-county:** checked against these sources:
  - 46.A to J and the STR definitions 1 to 7;
  - the whole ordinance: A.2, B.1, E.1.a and E.1.b (the $10 surcharge isn't stated, which is not an error);
  - 30-15-402(1) and 30-28-124.

  B.4, B.5, B.7, B.8, B.12 to B.14, B.21, B.22, B.24 to B.27, C, D.1, E.1, F.6, G.5 to G.9 and H.3 match.
- **edu-accessory-dwelling-jefferson-county:** checked against these sources:
  - 19.D whole (a(1) to (3), the b intro and b(1), b(3), b(10) to b(12), and c);
  - the ADU definition;
  - 46.B.13 and B.14;
  - OWTS 2.6(D);
  - 29-20-111(3), 29-35-402(21)(b) and 403(2)(b) and (4).

  The CDP population is hedged as "appear to be smaller", and the citation row records that it is still open.
- **edu-household-roomers-jefferson-county:** checked the Dwelling 1 to 5 and Family definitions, 19.A.1, 10.A and 29-20-111(3).
- **edu-registered-offenders-jefferson-county:** checked the Family and Registered Sex Offender definitions, all eight special-use tables (every listed district, column by column) and 38-12-904(1)(b)(III).
- **edu-pets-chickens-bees-jefferson-county:**
  - 26.D (LR and MR), the 30.C footnote (R-1 to R-3A), 31.C, 32.C and 33.C;
  - 19.C.1 and C.2 whole, including the lessee permission in a(1)(d) and C.2.a(1)(e) and revocation;
  - 10.C.8.c.
- **edu-rvs-mobile-homes-guest-quarters-jefferson-county:**
  - the Detached Living Space, Camping, Mobile Home and Manufactured Home definitions;
  - 34.B, 34.G.3 and G.4;
  - 46.B.22, 10.A and 10.C.10.a to d.
- **edu-defensible-space-jefferson-county:**
  - 39.B.1, D.1, D.3, D.5.b, D.5.d and G;
  - 46.F.6;
  - WRC 101.2, 101.2.1, 101.4, 101.6, 501.1 Exception 1, 502.1 to 502.2 and 503.1 to 503.6;
  - the Regulation Updates page ("expands the WUI boundary into the plains").
- **edu-septic-permits-upkeep-jefferson-county:**
  - OWTS 1.0, 2.1, 2.4, 2.5(B), 2.6(B)(1) and (D), 4.6, 4.7, 6.0, 6.1, 9.0 to 9.5, 10.0 to 10.5, 12.1(F), 14.26(A), 19.0, 19.2 and 19.4;
  - ZR 46.B.20;
  - 25-10-113;
  - 38-12-505 (plumbing and sewage disposal).
- **Citation rows:** every source each row cites is covered. That includes the Regulation Updates page added after round 2.
