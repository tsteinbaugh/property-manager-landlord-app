// Renewing a lease (Taylor, 2026-12-04; research in docs/renewal-research.md,
// each place read from its official text on 2026-12-04 unless the text says
// "lead"). A renewal is a new full lease for the same tenants, starting the day
// after the old one ends; the deposits held carry over to it. This file holds
// what each place requires around a lease's end, for the lease page's Renewal
// card and the Dashboard's reminder. Everything here warns; nothing blocks.
//
// Each place:
//   increase   notice before a rent increase or changed terms at renewal takes
//              effect: { days, text } (days counted back from the renewal's
//              start; a function of the situation where the law varies), or
//              { text } where no statute sets a period.
//   nonrenewal what not renewing takes: { days, text, justCause }.
//   staying    what a tenant who stays on after the end becomes.
//   deposit    a rule that reaches the deposit at renewal, if any.
//   returnAtEnd  the deposit-return clock may literally start when the old
//              lease ends, even with the tenant staying: sign the renewal
//              before then, and the renewal lease says the deposit carries over.

const DAY = 86400000;
const ymd = (d) => (d ? new Date(d).toISOString().slice(0, 10) : null);
const asDate = (s) => new Date(`${(s instanceof Date ? s.toISOString() : String(s)).slice(0, 10)}T00:00:00Z`);
const addDays = (d, n) => new Date(asDate(d).getTime() + n * DAY);
const monthsBetween = (a, b) => (asDate(b) - asDate(a)) / (DAY * 30.4375);

// New York, RPP § 226-c: by how long the tenant has lived there or the lease's
// length, whichever is longer.
const nyDays = ({ occupancyMonths, termMonths }) => {
  const m = Math.max(occupancyMonths || 0, termMonths || 0);
  return m >= 24 ? 90 : m >= 12 ? 60 : 30;
};

const NONE = { text: "No statute sets a notice period for a rent increase at renewal; the new rent is whatever the new lease says." };
const NO_JC = { text: "Not renewing needs no notice or reason." };
const CONSENT_MTM = "If you let the tenant stay after the lease ends, the tenancy becomes month to month.";

const RULES = {
  AL: { increase: NONE, nonrenewal: NO_JC, staying: `${CONSENT_MTM} (week to week for weekly rent) (Ala. Code § 35-9A-441(c)). A tenant who stays without your consent, willfully and not in good faith, owes up to three months' rent or your actual damages, whichever is greater, plus attorney's fees. An older statute gives double the customary rent to a tenant who holds over without consent after 30 days' notice (§ 35-9-100(3)); which applies to a residential holdover is for the courts.` },
  AK: { increase: NONE, nonrenewal: NO_JC, staying: `${CONSENT_MTM} (AS 34.03.290(c)). A tenant who stays without consent, wilfully and not in good faith, owes up to 1.5 times your actual damages.` },
  AZ: { increase: NONE, nonrenewal: NO_JC, staying: "A tenant who stays becomes month to month only if you consent in writing (A.R.S. § 33-1375(C)); accepting rent without written consent isn't addressed. A willful, bad-faith holdover owes up to two months' rent or twice your actual damages, whichever is greater." },
  AR: { increase: { text: "No statute sets a notice period. During a declared state emergency (with a local one too) and for 30 days after, no more than 10% above the rent charged before it, unless added costs justify more (Ark. Code § 4-88-303)." }, nonrenewal: NO_JC, staying: "If you consent to the tenant staying, it becomes month to month (week to week for a roomer paying weekly) (Ark. Code §§ 18-17-704(c)(4), 18-17-401(c)). A willful holdover owes up to three months' rent or twice your actual damages, whichever is greater, plus fees." },
  CA: {
    increase: { text: "A renewal sets its own rent, but the statewide cap applies across leases: over any 12 months, 5% plus the regional cost of living or 10%, whichever is lower, in at most two steps, unless the property is exempt (Civ. Code § 1947.12). For a month-to-month tenancy, 30 days' notice for an increase of 10% or less, 90 for more (§ 827)." },
    nonrenewal: { justCause: true, text: "After a tenant has lived there 12 months, you may end the tenancy only for a just cause stated in the notice, unless the property is exempt (Civ. Code § 1946.2). A tenant's refusal, after your written request, to sign a renewal of similar length with similar terms is a cause." },
    staying: "If you accept rent after the lease ends, it is presumed renewed on the same terms for the rent period, a month at most for monthly rent (Civ. Code §§ 1945, 1946.1). A tenant who stays without consent owes your actual damages, plus up to $600 if malice is shown (CCP § 1174(b)).",
  },
  CO: {
    increase: { text: "A written lease needs no statutory notice of a new rent at renewal (60 days only without a written agreement, C.R.S. § 38-12-701). At most one increase in any 12 months of the tenant's stay (§ 38-12-702)." },
    nonrenewal: {
      days: 91,
      justCause: true,
      text: "Most tenancies are covered by the for-cause eviction law once the tenant has been there 12 months: you can't simply not renew. A tenant's refusal to sign a new lease with reasonable terms is a no-fault reason, with at least 90 days' written notice after the refusal (C.R.S. § 38-12-1303(3)(e)), so offer the renewal early. Only an exempt tenancy (under 12 months, or an owner living on the property in a single-family home, duplex or triplex) can be not renewed without a reason, by written notice at least 91 days before the end for a tenancy of a year or more (§ 13-40-107).",
    },
    staying: "No statute says what a tenant who stays on becomes; month to month is the likely result if you accept rent.",
  },
  CT: {
    increase: { days: 45, text: "At least 45 days' written notice before a rent increase takes effect, renewals included (Conn. Gen. Stat. § 47a-4e). A protected tenant (62 or older or with a disability, in a building of five or more units) may face only a fair and equitable increase (§ 47a-23c)." },
    nonrenewal: { text: "No nonrenewal notice is required, but a protected tenant (62 or older or with a disability, or living with such a relative, in a building of five or more units) can be removed only for a listed cause (Conn. Gen. Stat. § 47a-23c)." },
    staying: "Staying on isn't evidence of a new lease (Conn. Gen. Stat. § 47a-3d); with no fixed term, a tenancy is month to month.",
    deposit: "Connecticut lets the deposit be used for damage only after the tenancy ends (§ 47a-21(h)), so damage found at renewal is billed, not taken from the deposit.",
  },
  DE: {
    increase: { days: 60, text: "At least 60 days' written notice before the lease expires, stating each change (rent or deposit) and when it takes effect; the tenant accepts by not giving notice 45 days before the last day (25 Del. C. § 5107)." },
    nonrenewal: { days: 60, text: "Written notice at least 60 days before the lease expires; no reason needed (25 Del. C. § 5106(c))." },
    staying: "A lease of a year or more with neither notice given becomes month to month, its other terms continuing (25 Del. C. § 5108(a)). A tenant who stays without consent owes up to twice the monthly rent, prorated daily.",
    deposit: "A deposit increase must match a rent increase and be allowed by the lease; above 10% of the monthly rent, its payment is spread over the lease's term (25 Del. C. § 5514(j)). The cap is one month's rent for a lease of a year or more.",
    returnAtEnd: true,
  },
  DC: {
    increase: { days: 61, text: "No increase until the first rent day more than 60 days after written notice (D.C. Code § 42-3509.04(b)). No increase above the base rent unless the unit substantially complies with the housing code, the building is registered, you're licensed where required, and the tenant has the notice of the elderly and disability limit (§ 42-3502.08(a)). A rent-stabilized unit: at most one increase in 12 months, within the program's limit, given on the Rent Administrator's Notice to Tenant of Rent Adjustment form with your certificate that the unit substantially complies with the housing code, and a copy filed with the Rental Accommodations Division after it takes effect (14 DCMR 4205.4, 4205.7)." },
    nonrenewal: { justCause: true, text: "You can't decline to renew: the tenancy continues past the lease while rent is paid, and ends only on a listed ground (D.C. Code § 42-3505.01)." },
    staying: "The tenancy continues month to month, and only the tenant can end it by notice (D.C. Code §§ 42-3202(b), 42-3505.54).",
  },
  FL: {
    increase: NONE,
    nonrenewal: { text: "No notice is needed, unless the lease requires the tenant to give notice before leaving; then give your nonrenewal notice in the same window (Fla. Stat. § 83.575)." },
    staying: "Staying with your permission without the notice the lease requires costs the tenant an extra month's rent; staying without permission, double rent (Fla. Stat. §§ 83.575, 83.58).",
    deposit: "A renewal is a new rental agreement, and a deposit carried forward is a new deposit (Fla. Stat. § 83.49(6)): give the notice of how it is held again.",
  },
  GA: { increase: { text: "No statute sets a notice period. An increase within three months after the tenant's good-faith repair request or complaint can be retaliation, unless it comes under a written escalation clause for utilities, taxes or insurance (Ga. Code § 44-7-24)." }, nonrenewal: NO_JC, staying: "No statute read says what a tenant who stays becomes; with no end time, a tenancy at will, which you end on 60 days' notice (Ga. Code § 44-7-7). To remove a tenant who holds over, demand possession, then file a dispossessory affidavit (§ 44-7-50); no statute sets a holdover rent." },
  HI: {
    increase: { text: "A month-to-month tenancy needs 45 days' notice of a rent increase (HRS § 521-21(d)); a fixed-term renewal sets its own rent." },
    nonrenewal: { text: "A fixed term ends by itself; no notice is needed (HRS § 521-71(e))." },
    staying: "A tenant who stays without consent owes up to twice the monthly rent, prorated daily; after 60 days of holding over without a possession case, it becomes month to month at the old rent (HRS § 521-71(e)). Accepting rent while a possession case is pending doesn't recognize a new tenancy (HRS § 666-5).",
    returnAtEnd: true,
  },
  ID: { increase: { days: 30, text: "At least 30 days' written notice before a rent increase takes effect (Idaho Code § 55-304(2)); lease fees too (§ 55-305)." }, nonrenewal: { days: 30, text: "At least 30 days' notice before the lease ends if you won't renew (Idaho Code § 55-304(2))." }, staying: "No statute says what tenancy results if the tenant stays on; a tenancy at will ends on a month's written notice (Idaho Code § 55-208)." },
  IL: { increase: { text: "No statute sets a notice period. No fee for renewing a lease (765 ILCS 705/35)." }, nonrenewal: NO_JC, staying: "No statute names the tenancy that results; a tenant who wilfully stays after a written demand owes double the yearly value (735 ILCS 5/9-202)." },
  IN: { increase: { days: 30, text: "At least 30 days' written notice before changing the rental agreement, unless a written agreement says otherwise (IC 32-31-5-4)." }, nonrenewal: NO_JC, staying: "Staying on with your express or implied consent makes it month to month (IC 32-31-1-2)." },
  IA: { increase: { days: 30, text: "At least 30 days' written notice to each tenant, not effective before the lease ends (Iowa Code § 562A.13(5))." }, nonrenewal: { days: 30, text: "Give at least 30 days' written notice before the end (Iowa Code §§ 562A.34(3), 562.6 point different ways; 30 days is the cautious course)." }, staying: `${CONSENT_MTM} (Iowa Code § 562A.34(4)).` },
  KS: { increase: NONE, nonrenewal: NO_JC, staying: "With your consent the tenancy becomes month to month under the Act (K.S.A. 58-2570(c)), but after a lease of a year or more an older statute says year to year (58-2502); which controls is for the courts." },
  KY: { increase: NONE, nonrenewal: { text: "No notice or reason is needed, but not because of a tenant's protective order (KRS 383.300)." }, staying: "Where the uniform act applies, a tenancy that goes on after a written lease ends needs 10 days' written notice to end (KRS 383.695(3)); elsewhere, file within 30 or 90 days or wait (KRS 383.160)." },
  LA: {
    increase: NONE,
    nonrenewal: { text: "No notice is needed, but if the tenant stays a week after the end without your notice to vacate, the lease is reconducted month to month on the same terms; give the notice, no more than 30 days before the end, to prevent it (La. Civ. Code arts. 2721-2724; C.C.P. art. 4701)." },
    staying: "A week's possession after the end without notice reconducts the lease month to month on the same terms (La. Civ. Code arts. 2721-2724).",
    returnAtEnd: true,
  },
  ME: {
    increase: { days: ({ increasePercent }) => (increasePercent != null && increasePercent >= 10 ? 75 : 45), text: "45 days' written notice before a rent increase; 75 days for an increase of 10% or more (alone or added up over 12 months), except restricted affordable housing (14 M.R.S. § 6015). None while the warranty of habitability is breached (§ 6016)." },
    nonrenewal: NO_JC,
    staying: "No statute names it; after 7 days the tenant becomes a tenant at will (14 M.R.S. § 6001).",
  },
  MD: {
    increase: { days: ({ termMonths }) => (termMonths != null && termMonths <= 1 ? 60 : 90), text: "90 days' written notice for a lease over a month, 60 for month to month, by first-class mail with a certificate of mailing, or electronically if the tenant chose it (Real Prop. § 8-209(b))." },
    nonrenewal: { days: 60, text: "At least 60 days' written notice before the lease ends (Real Prop. § 8-402(c)(2))." },
    staying: "With your consent, month to month, unless the lease says otherwise and the tenant initialed it (Real Prop. § 8-402(d)).",
  },
  MA: { increase: NONE, nonrenewal: { text: "Not renewing needs no notice or reason, except for an owner who took the property by foreclosure, who may evict only for just cause (ch. 186A, § 2)." }, staying: "No statute says; a tenancy without a written term is at will, ended by 30 days' notice or the rent interval, whichever is longer (ch. 186, § 12).", returnAtEnd: true },
  MI: { increase: { text: "A renewal is a new agreement with its own rent; a lease can't let you change its terms during it without the tenant's written consent, except, on at least 30 days' written notice, changes the law requires, rule changes to protect tenants' health, safety or peaceful enjoyment, and rent changes covering higher property taxes, utilities or insurance premiums, if the lease provides for them (MCL 554.633(1)(l))." }, nonrenewal: NO_JC, staying: "No statute read says what a tenant who stays becomes." },
  MN: { increase: { text: "No days-of-notice statute, but your notice of an increase can't be shorter than the notice the lease asks of the tenant (Minn. Stat. § 504B.147), and you can't require an answer to a renewal offer earlier than 6 months before a lease over 10 months ends (§ 504B.144)." }, nonrenewal: { text: "No longer than the tenant's notice period under the lease (Minn. Stat. § 504B.147)." }, staying: "Nothing longer than the rent interval is implied without your express agreement (Minn. Stat. § 504B.141).", deposit: "Minnesota treats a renewal as the tenancy continuing for the deposit law (§ 504B.178 subd. 11)." },
  MS: { increase: NONE, nonrenewal: NO_JC, staying: "After your lawful notice to quit, a tenant who stays owes double rent (Miss. Code § 89-7-25)." },
  MO: { increase: NONE, nonrenewal: NO_JC, staying: "A tenant who wilfully stays after a written demand owes double the yearly value (Mo. Rev. Stat. § 441.080)." },
  MT: { increase: { text: "A month-to-month tenancy: notice 15 days before the month ends (MCA 70-26-109); a renewal lease sets its own rent." }, nonrenewal: { days: 30, text: "Unless the lease sets an extension period, give 30 days' notice before the end, or the tenancy continues month to month (MCA 70-24-205)." }, staying: `${CONSENT_MTM} (MCA 70-24-429(5)).` },
  NE: { increase: { text: "No statute sets a notice period, and no city or county may impose rent control (Neb. Rev. Stat. § 13-331)." }, nonrenewal: NO_JC, staying: `${CONSENT_MTM} (Neb. Rev. Stat. § 76-1437(3)).` },
  NV: { increase: { days: 60, text: "At least 60 days' written notice before the first increased payment (NRS 118A.300)." }, nonrenewal: NO_JC, staying: "A tenant who stays after the term is in unlawful detainer: rent plus three times your damages (NRS 40.360)." },
  NH: { increase: { days: 30, text: "Most rentals: refusing an increase is good cause to end the tenancy only after 30 days' written notice of the amount and date (RSA 540:2, IV)." }, nonrenewal: { days: 60, justCause: true, text: "Most rentals (all but an owner of three or fewer single-family houses or an owner-occupied building of four or fewer units) end only for a listed ground; after a lease of 12 months or more, 60 days' written nonrenewal notice is one (RSA 540:2, II(i))." }, staying: "No statute read names it." },
  NJ: { increase: { text: "No single notice period; a covered tenant can be removed for refusing reasonable changes proposed at the lease's end after written notice, or for not paying a lawful, not unconscionable increase (N.J.S.A. 2A:18-61.1(f), (i)). Check local rent control." }, nonrenewal: { justCause: true, text: "The Anti-Eviction Act covers most rentals: the lease's end isn't a reason to remove a tenant (N.J.S.A. 2A:18-61.1). Not covered: owner-occupied with two or fewer rental units, and a few others. For refusing reasonable changes, a month's written notice stating the cause before filing (2A:18-61.2(e)); a month-to-month tenancy the Act doesn't cover ends on one month's notice to quit (2A:18-56)." }, staying: "A covered tenant stays on under the old terms until removed for a listed ground. A tenant who gave notice of leaving and stays owes double rent while there (N.J.S.A. 2A:42-5).", returnAtEnd: true },
  NM: { increase: { days: 30, text: "At least 30 days' written notice before the end of a fixed term (NMSA 47-8-15(F)); lease fees, 60 days (47-8-19.4)." }, nonrenewal: NO_JC, staying: `${CONSENT_MTM} (week to week for weekly rent) (NMSA 47-8-37(C), 47-8-15(C)). A tenant who stays without your consent, willfully and not in good faith, owes your damages plus reasonable attorney's fees.` },
  NY: {
    increase: { days: nyDays, text: "An increase of 5% or more needs written notice of 30, 60 or 90 days, by how long the tenant has lived there or the lease's length (under a year, one to two, two or more); a late notice keeps the old terms until the period runs (RPP § 226-c)." },
    nonrenewal: { days: nyDays, justCause: true, text: "Not renewing needs the same 30, 60 or 90 days' written notice (RPP § 226-c). In a Good Cause unit (New York City and places that opted in; landlords with ten or fewer units exempt), only a listed ground, including refusing reasonable renewal terms noticed 30 to 90 days before the end (RPP § 216)." },
    staying: "A tenant who stays without consent owes reasonable use and occupancy (RPP § 220); double rent only if the tenant gave notice of leaving and didn't go (§ 229). Accepting rent after a lease of over a month makes it month to month unless agreed otherwise (§ 232-c).",
  },
  NC: { increase: { text: "No statute sets a notice period." }, nonrenewal: NO_JC, staying: "No statute read names it.", deposit: "The cap depends on the term: 1.5 months' rent for month to month, two months for longer (G.S. 42-51)." },
  ND: { increase: { text: "A month-to-month tenancy: written notice 30 days before the month ends (N.D.C.C. 47-16-07)." }, nonrenewal: NO_JC, staying: "If you accept rent after the lease ends, it is presumed renewed month to month, unless the lease has an automatic renewal clause (N.D.C.C. 47-16-06)." },
  OH: { increase: NONE, nonrenewal: NO_JC, staying: "No statute read names it.", returnAtEnd: true },
  OK: { increase: { text: "No statute sets a notice period. During a declared emergency and for a time after, no more than 10% above the rent before it (15 O.S. § 777.4)." }, nonrenewal: NO_JC, staying: "Two statutes point different ways (month to month on consent, 41 O.S. § 111(D), or a renewal for the same term on accepted rent, § 35); which controls is for the courts." },
  OR: {
    increase: { days: 90, text: "No increase in the first year of the tenancy; after that, 90 days' written notice, at most once in 12 months, within the yearly cap unless the building is under 15 years old (ORS 90.323)." },
    nonrenewal: { justCause: true, text: "After the first year, a fixed term that ends becomes month to month unless you sign a new lease, the tenant gives notice, or you have a qualifying reason (90 days' notice) or three warned violations (ORS 90.427)." },
    staying: "After the first year the tenancy becomes month to month on its own (ORS 90.427(4)).",
    deposit: "No new or increased deposit in the first year (except agreed, such as for a pet); after it, give the tenant at least three months to pay an increase (ORS 90.300(5)).",
  },
  PA: { increase: { text: "No statute sets a notice period. From December 21, 2026, every lease, a renewal too, must state whether parking is provided and any parking fee, which can't change during the lease except as the law allows (1951 Act § 207)." }, nonrenewal: { days: ({ termMonths }) => (termMonths != null && termMonths > 12 ? 30 : 15), text: "A notice to quit at the term's end: 15 days for a term of a year or less, 30 for more (68 P.S. § 250.501)." }, staying: "No statute read names it.", deposit: "In the second and later years, and on any renewal, the deposit can't exceed one month's rent; after five years, a rent increase can't raise it (68 P.S. § 250.511a).", returnAtEnd: true },
  RI: { increase: { days: 60, text: "At least 60 days' written notice (120 for a month-to-month tenant over 62) (R.I. Gen. Laws § 34-18-16.1)." }, nonrenewal: { text: "No notice or reason is needed (R.I. Gen. Laws § 34-18-38), except for an owner who took a building of four or fewer units by foreclosure, who needs a listed cause (§ 34-18-38.2)." }, staying: "No statute read names it.", deposit: "The cap is one month's rent, so an increase at renewal can't pass it." },
  SC: { increase: { text: "No statute sets a notice period; an increase above fair-market value after a tenant's complaint can be retaliation (S.C. Code § 27-40-910)." }, nonrenewal: { text: "No notice is needed, but not in retaliation for a complaint (S.C. Code § 27-40-910)." }, staying: "No statute read names it." },
  SD: { increase: { text: "A month-to-month tenancy: notice 30 days before the month ends (SDCL 43-32-13)." }, nonrenewal: NO_JC, staying: "No statute read names it." },
  TN: { increase: NONE, nonrenewal: NO_JC, staying: "With your consent, the Act's rules for a tenancy without agreed terms apply (Tenn. Code § 66-28-512(c)). Without consent: possession, back rent, fees and damages the lease provides; if willful and not in good faith, your actual damages and fees too. In the Act's counties only." },
  TX: { increase: { text: "No statute sets a notice period; watch the retaliation rules (Prop. Code §§ 92.331-.332)." }, nonrenewal: { text: "No notice or reason is needed, except in a public facility corporation's housing, which needs a listed reason and 30 days' notice (Loc. Gov't Code § 303.0425)." }, staying: "No statute says what tenancy results if you accept rent; a month-to-month tenancy ends on a month's notice (Prop. Code § 91.001)." },
  UT: { increase: NONE, nonrenewal: { text: "A fixed term ends without notice (Utah Code § 78B-6-802(1)(a))." }, staying: "A tenant who stays after the term is in unlawful detainer; the court awards rent plus three times your damages (Utah Code § 78B-6-811)." },
  VT: { increase: { days: 60, text: "60 days' actual notice; the new rent starts on the first day of a rental period (9 V.S.A. § 4455)." }, nonrenewal: { days: ({ occupancyMonths }) => (occupancyMonths > 24 ? 60 : 30), text: "Written notice at least 30 days before the term ends (60 for a tenancy of more than two years) (9 V.S.A. § 4467(e))." }, staying: "No statute read names it.", returnAtEnd: true },
  VA: { increase: { days: 60, text: "If you own more than four units and the lease has a renewal option or renews automatically, written notice of the new rent 60 days before the term ends (Va. Code § 55.1-1204(K))." }, nonrenewal: { text: "Owners of more than four units: 60 days' notice (Va. Code § 55.1-1204(K))." }, staying: "With your consent, a new rent takes effect on the rent date 30 days after notice (Va. Code § 55.1-1253).", deposit: "Virginia allows deductions during a tenancy, with an itemized written notice within 30 days (Va. Code § 55.1-1226(E))." },
  WA: {
    increase: { days: 90, text: "At least 90 days' written notice, not before the term ends; none in the first 12 months, and a yearly cap unless exempt (RCW 59.18.140, 59.18.700)." },
    nonrenewal: { justCause: true, text: "Only for a listed cause (RCW 59.18.650). A tenant's refusal to sign a reasonable new lease is one, if you offered it at least 30 days before the old one expires, and not once the tenancy is month to month." },
    staying: "If neither of you acts, the tenancy goes on month to month, and then ends only for a listed cause.",
  },
  WV: { increase: { text: "No statute sets a notice period. During a declared emergency, at most 10% for month-to-month housing (W. Va. Code § 46A-6J-3)." }, nonrenewal: NO_JC, staying: "No statute read names it." },
  WI: { increase: NONE, nonrenewal: NO_JC, staying: "If you accept rent for a period after the lease ends, you have elected to keep the tenant month to month on the lease's terms (Wis. Stat. § 704.25)." },
  WY: { increase: NONE, nonrenewal: NO_JC, staying: "A renewal needs a signed writing (Wyo. Stat. § 34-2-129); a lease that ended by its own terms has ended even if the tenant stays.", returnAtEnd: true },
  PR: { increase: { text: "No statute sets a notice period; a lease that continues keeps its terms, so a new rent needs a new agreement (Civil Code arts. 1335, 1340)." }, nonrenewal: { text: "A lease continues after its term until either party gives notice (Civil Code art. 1335)." }, staying: "The lease continues on its terms until either party gives notice." },
  GU: { increase: { text: "A month-to-month tenancy: written notice 30 days before the month ends (21 GCA § 9110)." }, nonrenewal: { text: "A written lease needs no notice or reason; an oral lease of a primary residence can be ended only for nonpayment or damage in its first year, then on 90 days' notice (18 GCA § 51111)." }, staying: "No statute read names it." },
  VI: { increase: { text: "No statute sets a notice period. The 1947 rent-control law stays in force until the Legislature declares its emergency over (28 V.I.C. § 846), and the code shows no such declaration; whether it still applies is for the courts. While it does, rent can't exceed the unit's ceiling (generally its first rent, § 834) except by a Rent Control Officer order for a major capital improvement (§ 836)." }, nonrenewal: { text: "If the rent-control law applies, you may recover possession only for your own good-faith use, demolition, nuisance or serious misconduct, or nonpayment, after 30 days' written notice to quit (28 V.I.C. §§ 840, 843); the lease ending isn't one. Otherwise a tenancy at will or by sufferance ends on three months' written notice, or the rent interval if shorter (§ 752)." }, staying: "No holdover statute. A tenancy at will or by sufferance ends on three months' written notice, or the rent interval if shorter (28 V.I.C. § 752)." },
  AS: { increase: { text: "No statute sets a notice period. During a declared emergency, at most 10% for month-to-month housing (A.S.C.A. § 27.0903)." }, nonrenewal: NO_JC, staying: "Summary possession after the term, with a written demand stating the reasons (A.S.C.A. §§ 43.1405-.1406)." },
  MP: { increase: { text: "No statute sets a notice period; no increase during a declared price freeze (4 CMC §§ 5142-5143). Since September 23, 2026, the Typhoon Sinlaku freeze is lifted on Saipan and Tinian and stays on Rota until rescinded or the Typhoon Bavi emergency ends there (Executive Order 2026-020)." }, nonrenewal: NO_JC, staying: "No statute read names it." },
};

// Where an unpaid charge can't simply be made a condition of signing the
// renewal: where nonrenewal is limited for most rentals (docs/renewal-research.md,
// "Unpaid charges and just cause"). Places that limit it only for some tenants
// (Connecticut's protected tenants, Rhode Island's foreclosing owners, Texas'
// public facility leases, Guam's oral leases) say so in their nonrenewal text.
const LIMITED_NONRENEWAL = ["CA", "CO", "DC", "NJ", "NY", "OR", "WA", "NH"];

// How far ahead the Dashboard starts reminding: 90 days, or earlier where a
// notice deadline needs it (with two weeks to spare).
const REMIND_DAYS = 90;

function resolveDays(days, ctx) {
  return typeof days === "function" ? days(ctx) : days ?? null;
}

// The Renewal card: { endsOn, remindFrom, deadlines, notes }. `lease` is the
// ending lease; ctx: { tenancyStart, newRent, renewalTermMonths, today }.
function renewalGuide({ state, lease, tenancyStart = null, newRent = null, today = new Date(), autoRenewalClause = null }) {
  const rule = RULES[state];
  if (!rule || !lease?.endDate) return null;
  const endsOn = ymd(lease.endDate);
  const renewalStart = ymd(addDays(endsOn, 1));
  const termStart = lease.currentTermStart || lease.startDate;
  const termMonths = termStart ? Math.round(monthsBetween(termStart, addDays(endsOn, 1))) : null;
  const occupancyMonths = tenancyStart ? Math.round(monthsBetween(tenancyStart, addDays(endsOn, 1))) : termMonths;
  const oldRent = Number(lease.monthlyRent) || null;
  const increasePercent = newRent != null && oldRent ? ((Number(newRent) - oldRent) / oldRent) * 100 : null;
  const ctx = { termMonths, occupancyMonths, increasePercent };
  const deadlines = [];
  const add = (key, label, days, text) => {
    if (!days) return;
    const by = ymd(addDays(renewalStart, -days));
    deadlines.push({ key, label, days, by, passed: ymd(today) > by, text });
  };
  add("increase", "Notice of a new rent or changed terms", resolveDays(rule.increase?.days, ctx), rule.increase?.text);
  add("nonrenewal", "Notice if you won't renew", resolveDays(rule.nonrenewal?.days, ctx), rule.nonrenewal?.text);
  if (autoRenewalClause) deadlines.push(...autoRenewalDeadlines({ clauseId: autoRenewalClause, lease, today }));
  deadlines.sort((a, b) => a.by.localeCompare(b.by));
  const earliest = deadlines.length ? Math.max(...deadlines.map((d) => d.days)) + 14 : 0;
  const remindDays = Math.max(REMIND_DAYS, earliest);
  return {
    state,
    endsOn,
    renewalStart,
    remindFrom: ymd(addDays(endsOn, -remindDays)),
    deadlines,
    increase: rule.increase?.days ? null : rule.increase?.text || null,
    nonrenewal: rule.nonrenewal?.days ? null : rule.nonrenewal?.text || null,
    justCause: Boolean(rule.nonrenewal?.justCause),
    staying: rule.staying || null,
    deposit: rule.deposit || null,
    returnAtEnd: Boolean(rule.returnAtEnd),
    unpaidChargesCanHoldSigning: !LIMITED_NONRENEWAL.includes(state),
    // The lease renews itself: on its renewal date the card asks "Did it renew?".
    autoRenewal: autoRenewalClause ? { clauseId: autoRenewalClause, renewsOn: renewalStart, monthly: renewsMonthly(autoRenewalClause, lease.facts || {}) } : null,
  };
}

// A lease that renews itself (Taylor, 2026-12-07). The dates come from the
// Renewal card's answers (the same ones the clause prints): your notice and the
// tenant's, counted back from the end of the current term, and the reminder the
// lease's own clause promises. Each reminder: days before `from` ("end" = the
// term's last day, "deadline" = the tenant's last day for notice, "renewal" =
// the day the renewal begins), at least `min` and at most `max` days.
const REMINDERS = {
  "automatic-renewal-nd": [{ min: 30, from: "end" }],
  "auto-renewal-ny": [{ min: 15, max: 30, from: "deadline" }],
  "auto-renewal-vt": [{ min: 30, max: 60, from: "end" }],
  "automatic-renewal-hi": [{ min: 30, max: 60, from: "deadline", yearOrLonger: true }],
  "automatic-renewal-la": [{ fact: "renewalReminderDays", from: "end" }],
  "automatic-renewal-co": [{ min: 25, max: 40, from: "renewal" }],
  "automatic-renewal-il": [{ min: 30, max: 60, from: "deadline" }],
  "automatic-renewal-id": [{ min: 30, max: 60, from: "renewal", onlyIf: ["renewalYearOrLonger", "yes"] }],
  "automatic-renewal-ca": [{ min: 15, from: "deadline" }],
  "automatic-renewal-ct": [{ min: 15, max: 60, from: "deadline" }],
  "automatic-renewal-dc": [{ min: 30, max: 60, from: "deadline", yearOrLonger: true }],
  "automatic-renewal-fl": [{ min: 30, max: 60, from: "deadline" }],
  "automatic-renewal-ga": [{ min: 30, max: 60, from: "deadline" }],
  "automatic-renewal-ma": [{ min: 5, max: 30, from: "deadline" }],
  "automatic-renewal-nc": [{ min: 15, max: 45, from: "renewal" }],
  "automatic-renewal-as": [{ min: 15, from: "deadline" }],
  "automatic-renewal-mp": [{ min: 15, from: "deadline" }],
  "automatic-renewal-tn": [{ min: 15, from: "deadline" }],
  "automatic-renewal-ar": [{ min: 15, max: 45, from: "renewal" }],
  "automatic-renewal-ri": [{ min: 30, from: "deadline" }],
  "automatic-renewal-mn": [{ min: 15, max: 30, from: "deadline" }],
  "automatic-renewal-va": [{ min: 30, from: "deadline" }],
  "auto-renewal-wi": [
    { min: 15, max: 30, from: "deadline", label: "First notice of the renewal" },
    { min: 15, max: 30, from: "renewal", label: "Second notice of the renewal" },
  ],
};
// Notice periods a clause sets itself, in place of the card's answers.
const FIXED_NOTICE = {
  "automatic-renewal-dc": { tenant: 30 },
  "automatic-renewal-de": { landlord: 60, tenant: 45 },
  "automatic-renewal-or": { tenant: 30 },
  "lease-end-continuation-mt": { landlord: 30, tenant: 30 },
  "lease-end-continuation-wa": { landlord: 60 },
};
// Clauses whose renewal is month to month, whatever the card says.
const MONTHLY = ["automatic-renewal-or", "automatic-renewal-de", "lease-end-continuation-wa"];

// How the lease renews, from the card: a further term, or month to month.
function renewsMonthly(clauseId, facts = {}) {
  if (MONTHLY.includes(clauseId)) return true;
  if (clauseId === "lease-end-continuation-mt") return facts.defaultExtension !== "term";
  return facts.renewalPeriodType === "monthly" || facts.renewalKind === "monthly";
}

// The dates for the current term's end: [{ key, label, days, by, from, passed, text }].
function autoRenewalDeadlines({ clauseId, lease, today = new Date() }) {
  if (!clauseId || !lease?.endDate) return [];
  const f = lease.facts || {};
  const end = ymd(lease.endDate);
  const renewalStart = ymd(addDays(end, 1));
  const fixed = FIXED_NOTICE[clauseId] || {};
  const num = (v) => (v === "" || v == null || !Number.isFinite(Number(v)) ? null : Number(v));
  const landlordDays = fixed.landlord ?? num(f.renewalNoticeDays);
  const tenantDays = fixed.tenant ?? num(f.tenantNonrenewalNoticeDays) ?? num(f.renewalNoticeDays);
  const out = [];
  const daysTo = (date) => Math.round((asDate(renewalStart) - asDate(date)) / DAY);
  const push = (key, label, by, from, text) => out.push({ key, label, by, from: from || null, days: daysTo(from || by), passed: ymd(today) > by, text, autoRenewal: true });
  if (landlordDays != null && clauseId !== "automatic-renewal-dc") {
    push("leaseLandlordNotice", "Your notice if it won't renew", ymd(addDays(end, -landlordDays)), null, `This lease asks for ${landlordDays} days' written notice before the term ends (your answer on the Renewal card). Any notice and reason the law requires still apply.`);
  }
  const deadline = tenantDays != null ? ymd(addDays(end, -tenantDays)) : null;
  if (deadline) push("leaseTenantNotice", "Tenant's last day to give notice", deadline, null, `After this the lease renews itself unless one of you has given notice (${tenantDays} days before the term ends).`);
  // The notice of a new rent or changed terms the lease's own clause promises.
  const changeDays = num(f.renewalChangeNoticeDays);
  if (changeDays != null) push("leaseChangeNotice", "Your notice of changed terms (this lease)", ymd(addDays(renewalStart, -changeDays)), null, `This lease says changed terms apply to the further term only with written notice at least ${changeDays} days before it begins.`);
  const rentDays = num(f.renewalRentNoticeDays);
  if (rentDays != null && deadline) push("leaseRentNotice", "Your notice of a new rent (this lease)", ymd(addDays(deadline, -rentDays)), null, `This lease keeps the rent then in effect unless you give written notice of a different rent at least ${rentDays} days before the tenant's last day to give notice.`);
  // Wisconsin: the landlord's notice that it won't store property left
  // behind is given "when the tenant enters into or renews a rental
  // agreement"; without it the 2009 storage rules apply (Wis. Stat.
  // § 704.05(5)(bf), read 2026-12-08). Whether a lease renewing itself counts
  // as renewing is for the courts; the cautious course is to give it again.
  const notStoring = (lease.leaseClauses || []).some((c) => !c.deleted && (c.standsInFor || c.sourceTemplateId) === "abandoned-property-wi");
  if (clauseId === "auto-renewal-wi" && notStoring) {
    push("wiWillNotStore", "Your notice that you won't store property left behind", end, null, "Wisconsin asks for this written notice when a lease is entered into or renewed, and a lease that renews itself may count. Give the tenant a copy of the lease's Handling of Property Left Behind section before the renewal begins; without it, older rules on storing property left behind apply (Wis. Stat. § 704.05(5)(bf)).");
  }
  const termStart = lease.currentTermStart || lease.startDate;
  const termMonths = termStart ? Math.round(monthsBetween(termStart, renewalStart)) : null;
  for (const [i, r] of (REMINDERS[clauseId] || []).entries()) {
    if (r.onlyIf && f[r.onlyIf[0]] !== r.onlyIf[1]) continue;
    if (r.yearOrLonger && termMonths != null && termMonths < 12) continue;
    const base = r.from === "end" ? end : r.from === "renewal" ? renewalStart : deadline;
    const min = r.fact ? num(f[r.fact]) : r.min;
    if (!base || min == null) continue;
    const by = ymd(addDays(base, -min));
    const from = r.max != null ? ymd(addDays(base, -r.max)) : null;
    const what = r.from === "end" ? "the term ends" : r.from === "renewal" ? "the renewal begins" : "the tenant's last day for notice";
    push(`leaseReminder${i}`, r.label || "Send the tenant the renewal reminder", by, from, `${from ? `Between ${longDay(from)} and ${longDay(by)}` : `By ${longDay(by)}`}: ${r.max != null ? `${min} to ${r.max}` : `at least ${min}`} days before ${what}, as this lease's renewal clause promises.`);
  }
  return out;
}

// The lease with its recorded renewal periods applied (Lease.renewalPeriods,
// Taylor 2026-12-07): the current term ends with the last one, and a period's
// rent applies from its start. The signed terms themselves never change.
function withRenewals(lease) {
  const periods = Array.isArray(lease?.renewalPeriods) ? lease.renewalPeriods.filter((p) => p?.startDate && p?.endDate) : [];
  if (!periods.length) return lease;
  const sorted = [...periods].sort((a, b) => ymd(a.startDate).localeCompare(ymd(b.startDate)));
  const f = lease.facts || {};
  const base = f.rentChanges === true && Array.isArray(f.rentSchedule) ? f.rentSchedule : [];
  const changes = sorted.filter((p) => p.monthlyRent != null && p.monthlyRent !== "").map((p) => ({ start: ymd(p.startDate), amount: Number(p.monthlyRent) }));
  const last = sorted[sorted.length - 1];
  return { ...lease, endDate: asDate(last.endDate), currentTermStart: asDate(last.startDate), facts: changes.length ? { ...f, rentChanges: true, rentSchedule: [...base, ...changes] } : f };
}

// Checks on a renewal draft against the lease it renews: the notice the new
// rent needs, and the deposit at renewal. Each is a warning.
function renewalWarnings({ state, renewal, prior, tenancyStart = null, carriedOver = 0, today = new Date() }) {
  const out = [];
  if (!prior || !renewal) return out;
  const guide = renewalGuide({ state, lease: prior, tenancyStart, newRent: renewal.monthlyRent, today });
  const oldRent = Number(prior.monthlyRent);
  const newRent = Number(renewal.monthlyRent);
  if (guide && newRent > oldRent) {
    const d = guide.deadlines.find((x) => x.key === "increase");
    if (d) {
      out.push(`${d.passed ? "The notice date has passed: " : ""}the rent goes up from ${money(oldRent)} to ${money(newRent)}, which needs written notice by ${longDay(d.by)} (${d.days} days before ${longDay(guide.renewalStart)}). ${d.text}`);
    }
  }
  if (renewal.startDate && ymd(renewal.startDate) !== guide?.renewalStart) {
    out.push(`This renewal starts on ${longDay(renewal.startDate)}, not the day after the earlier lease ends (${longDay(guide?.renewalStart)}). The tenant would have ${ymd(renewal.startDate) > guide?.renewalStart ? "a gap with no lease" : "two leases at once"}.`);
  }
  const required = renewal.securityDepositTaken === false ? 0 : Number(renewal.securityDepositAmount || 0);
  const extra = Math.round((required - carriedOver) * 100) / 100;
  // Whether the renewal starts within the tenancy's first year (by the calendar).
  const firstYear = tenancyStart && renewal.startDate ? (() => { const s = asDate(tenancyStart); return asDate(renewal.startDate) < new Date(Date.UTC(s.getUTCFullYear() + 1, s.getUTCMonth(), s.getUTCDate())); })() : null;
  if (state === "OR" && extra > 0) {
    if (firstYear) out.push("Oregon allows no new or increased deposit in the first year of a tenancy, except one you agree on for a change such as a pet (ORS 90.300(5)).");
    else out.push(`Oregon gives the tenant at least three months to pay a deposit increase after the first year (ORS 90.300(5)): don't make the extra ${money(extra)} due at signing.`);
  }
  if (state === "DE" && extra > 0 && newRent && extra > newRent * 0.1) {
    out.push(`In Delaware an increase over 10% of the monthly rent is paid over the lease's term, not at once (25 Del. C. § 5514(j)), and the lease must allow it; the extra ${money(extra)} is spread over the term.`);
  }
  if (state === "CT" && extra > 0) out.push("Connecticut doesn't let the deposit be used during a tenancy (§ 47a-21(h)); an increase at renewal stays within its cap of two months' rent (one for a tenant 62 or older).");
  if (state === "FL") out.push("In Florida a renewal is a new agreement and the carried-over deposit is a new deposit (Fla. Stat. § 83.49(6)): give the tenant the notice of how and where it is held again.");
  if (guide?.returnAtEnd) {
    const before = ymd(prior.endDate);
    if (renewal.stage !== "SIGNED") out.push(`Sign this renewal before ${longDay(before)}, when the earlier lease ends: ${STATE_NAMES[state] || state}'s deposit law starts its return clock when a lease ends, and says nothing about renewals.`);
  }
  return out;
}

// A renewal period recorded on the lease ("Did it renew?"): a higher rent is
// checked like a new lease's (the notice date the place sets, and the one this
// lease promises). Everything warns, nothing blocks. `before` is the lease as
// it stood before the period.
function renewalPeriodWarnings({ state, before, period, tenancyStart = null }) {
  const oldRent = Number(before.currentRent ?? before.monthlyRent);
  const newRent = Number(period.monthlyRent);
  if (!(newRent > oldRent)) return [];
  const out = [];
  const guide = renewalGuide({ state, lease: { ...before, monthlyRent: oldRent }, tenancyStart, newRent });
  const d = guide.deadlines.find((x) => x.key === "increase");
  const raise = `the rent went up from ${money(oldRent)} to ${money(newRent)} on ${longDay(period.startDate)}`;
  if (d) out.push(`Renewal: ${raise}, which needed written notice by ${longDay(d.by)} (${d.days} days before). ${d.text}`);
  const days = Number((before.facts || {}).renewalRentNoticeDays);
  if (!d && Number.isFinite(days) && days > 0) out.push(`Renewal: ${raise}. This lease keeps the rent then in effect unless written notice of a different rent was given as its renewal clause says.`);
  return out;
}

const STATE_NAMES = { WY: "Wyoming", DE: "Delaware", LA: "Louisiana", MA: "Massachusetts", HI: "Hawaii", NJ: "New Jersey", PA: "Pennsylvania", VT: "Vermont", OH: "Ohio" };

function money(n) {
  return `$${Number(n || 0).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}
function longDay(d) {
  return d ? asDate(d).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" }) : "";
}

// The new lease's dates: starting the day after the old one ends, for the same
// length (a year for a year), ending the day before the anniversary.
function renewalDates(lease) {
  const start = addDays(lease.endDate, 1);
  const oldStart = asDate(lease.currentTermStart || lease.startDate);
  const oldNext = addDays(lease.endDate, 1);
  const months = (oldNext.getUTCFullYear() - oldStart.getUTCFullYear()) * 12 + (oldNext.getUTCMonth() - oldStart.getUTCMonth());
  const m = months > 0 ? months : 12;
  const next = new Date(Date.UTC(start.getUTCFullYear(), start.getUTCMonth() + m, start.getUTCDate()));
  return { startDate: start, endDate: addDays(next, -1) };
}

module.exports = { RULES, LIMITED_NONRENEWAL, REMIND_DAYS, REMINDERS, renewalGuide, renewalWarnings, renewalDates, autoRenewalDeadlines, withRenewals, renewsMonthly, renewalPeriodWarnings };
