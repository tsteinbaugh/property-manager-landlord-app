// A tenant leaving under a victim protection law (Taylor, 2026-12-06): the
// tenant's own notice, recorded on the Addenda card (lib/addenda.js kind
// VICTIM_NOTICE). Nobody signs it, so it's recorded rather than locked and
// signed, and it never prints. The app reads who else is on the lease: if no
// other tenant stays, the tenancy ends and the Move-out card fills in;
// otherwise that tenant is marked as having left and been released.
//
// Each place's rule is read from its statute before it's added here.
//
// Colorado: C.R.S. 38-12-402, read 2026-12-06 in the official 2026 C.R.S.
// title 38 (~/deposit-caps-2026-11-30/CO/crs2026-title-38.txt):
//   (2)(a), (a.5)  written notice from the tenant or a qualified third party,
//                  with one of four documents (self-attestation affidavit;
//                  qualified third party's letter; police report from the
//                  prior 120 days; protection or restraining order); nothing
//                  more is required; if not yet given, within 7 days after
//                  the landlord's written request.
//   (2)(b)         at most one month's rent for economic damages from the
//                  early termination, with documentation within 30 days,
//                  due 90 days after vacating; none if another tenant
//                  remains; the deposit may wait until it's paid; where the
//                  victim-survivor and the responsible party are both on the
//                  lease, the victim-survivor is presumed to get the full
//                  deposit less lawful deductions, settled at the end of the
//                  victim-survivor's tenancy; no charge for damage from the
//                  conduct (pursue the responsible party).
//   (2)(c)         a written statement of actual damages within 30 days after
//                  the tenant vacates, or no future rent can be charged.
//   (2)(d)         no assignment to a debt collector without 90 days' written
//                  notice.
//   (4)            the status and any new address are confidential, co-tenants
//                  included, without written consent or a court order.

// Each place's rule (all optional unless noted):
//   law (required)       the statute, as cited on screen.
//   proofs (required)    { KEY: label } the documents the law accepts; any one is enough
//                        unless proofsHelp says otherwise (shown under the question).
//                        proofNotes: { KEY: line shown
//                        under the picker }. proofWarn: { KEY: warning on the record }.
//   proofLater           when the document may come after the notice: { requestDays } (the
//                        landlord asks in writing, then N days), { afterNoticeDays }, {} (later,
//                        no deadline), { notRequired } (no copy at all) or { afterLeaveDays } (N
//                        days after moving out; its arrival date is asked); absent: the law
//                        wants it with the notice, and "Not received yet" warns.
//   allLeave             the notice ends the lease for every tenant (the Move-out card,
//                        whoever else lives there); otherwise only the victim is released.
//   minNoticeDays        the earliest the tenancy can end, counted from the notice (warns);
//                        minNoticeDaysYearLease replaces it for a lease of a year or more.
//   maxNoticeDays        the latest it can end, counted from the notice (warns).
//   endsText             when the tenancy ends, one plain sentence.
//   rentThrough          the last day rent may be charged for, as an expression:
//                        "LEAVE" | "PROOF" (the day the document arrived, else the move-out) | { notice: N }
//                        | { leave: N } | { endOfMonth: "LEAVE"|"NOTICE", plus: N } (calendar months)
//                        | { periodEnd: "LEAVE"|"NOTICE", plus: N } (the lease's rent periods, from its
//                        rent due day) | { fromNextMonth: "NOTICE", day: N } (day N counting the first of
//                        the next month as day 1) | { later: [..] } | { earlier: [..] }; rentText says it.
//   earliest             the earliest end as such an expression, where minNoticeDays can't say it.
//   actDate              { beforeNotice: N, endWithin: N }: the law counts from the most recent act,
//                        so its date is asked (optional): within N days before the notice, and the
//                        tenancy ending within N days of it.
//   variants             { KEY: { label, help, rule: { ...fields that replace the place's } } }: a
//                        second route under the same law, picked on the notice ("Which applies?").
//   charge               { months, needsClause, statementDays, dueDays, text }: what may be
//                        charged for ending early (`months` of the lease's rent at most);
//                        absent: nothing may be (noChargeText says so).
//   noChargeIfOthersStay, fullDepositIfResponsibleOnLease, collectionsNoticeDays (Colorado).
//   confidential         the landlord's confidentiality duty under this law: a sentence, or
//                        true for a narrower duty (the general line; the specifics in notes).
//   noAbuseDamage        the abuse's damage can't be charged to the victim.
//   notes                [plain sentences] added to the record.
//   scope                { leaseFrom: "YYYY-MM-DD" (made or renewed on or after),
//                          maxTermMonths, text } warns when the lease may be outside the law.
const RULES = {
  CO: {
    law: "C.R.S. § 38-12-402",
    proofs: {
      AFFIDAVIT: "The tenant's signed self-attestation affidavit",
      THIRD_PARTY_LETTER: "A letter from a qualified third party",
      POLICE_REPORT: "A police report from the prior 120 days",
      PROTECTION_ORDER: "A protection or restraining order",
    },
    // Shown under the picker once picked (a picker's choices can't wrap; Taylor, 2026-12-06).
    proofNotes: {
      THIRD_PARTY_LETTER: "A qualified third party is an advocate, attorney, social worker, medical professional, faith leader or mental health provider.",
    },
    proofsHelp: "Any one of these is enough; the law doesn't let you ask for more.",
    proofWarn: { POLICE_REPORT: "A police report counts if it's from the 120 days before the notice." },
    proofLater: { requestDays: 7 },
    endsText: "The tenancy ends on the move-out date the tenant gives.",
    rentThrough: "LEAVE",
    rentText: "Rent is owed through the move-out date.",
    charge: { months: 1, statementDays: 30, dueDays: 90, text: "For losses from the early termination you may charge at most one month's rent, and only with a written statement of those losses given within 30 days after the tenant moves out; it's due 90 days after they move out. You can't send it to collections without 90 days' written notice." },
    noChargeIfOthersStay: true,
    fullDepositIfResponsibleOnLease: true,
    collectionsNoticeDays: 90,
    confidential: "You may not tell anyone, other tenants included, why the tenant left or where they went, without the tenant's written consent or a court order.",
    noAbuseDamage: true,
  },
  // Every other place: drafted 2026-12-06 from each statute's official text
  // (research in ~/dv-rules-research/<ST>.md, judgment calls in calls-batch1.md
  // and calls-batch2.md there), reviewed in the main session.

  // Nevada: NRS 118A.345 (and 118A.347, the affidavit form; 118A.242(4) deposit),
  // official NRS chapter 118A page (leg.state.nv.us), Rev. 4/15/2026, read 2026-12-06.
  // law: 118A.345
  // proofs: (2)(a)-(c) domestic violence; (3)(a)-(b) harassment, sexual assault, stalking
  // proofNotes: (2)(a), (3)(b) orders; (2)(c), (12)(f), 118A.347 affidavit
  // proofWarn: (4) acts within 90 days
  // proofLater: absent, (2), (3) "accompanied by"
  // allLeave: false, silent (judgment call)
  // endsText, rentThrough, rentText: (1), (5)
  // charge: absent, (5), (6) (losses go to the adverse party)
  // confidential: (7), (11)
  // noAbuseDamage: absent, not stated (judgment call)
  // notes: (5) deposit and prepaid rent, 118A.242(4); (11); (9) keys; (7)
  NV: {
    law: "NRS 118A.345",
    proofs: {
      PROTECTION_ORDER: "A protection order",
      POLICE_REPORT: "A police report",
      THIRD_PARTY_AFFIDAVIT: "A qualified third party's affidavit",
    },
    proofNotes: {
      PROTECTION_ORDER: "For domestic violence, an order for protection against domestic violence. For harassment, sexual assault or stalking, a temporary or extended order against harassment or stalking.",
      POLICE_REPORT: "A written police report showing the victim told the police about the abuse.",
      THIRD_PARTY_AFFIDAVIT: "Counts for domestic violence only, not for harassment, sexual assault or stalking. It must be in the form the law sets out, signed by a qualified third party such as a licensed physician, psychologist, social worker, therapist, a trained domestic violence agency worker, or clergy.",
    },
    proofWarn: {
      PROTECTION_ORDER: "The abuse must have happened in the 90 days before the notice.",
      POLICE_REPORT: "The abuse must have happened in the 90 days before the notice.",
      THIRD_PARTY_AFFIDAVIT: "The abuse must have happened in the 90 days before the notice.",
    },
    endsText: "The lease ends at the end of the current rental period or 30 days after you receive the notice, whichever comes first.",
    rentThrough: { earlier: [{ periodEnd: "NOTICE" }, { notice: 30 }] },
    rentText: "Rent is owed through the end of the current rental period or 30 days after the notice, whichever comes first. You may keep prepaid rent for that rental period, but refund any amount over what's owed for it.",
    noChargeText: "The law doesn't let you charge the tenant for ending early. Your losses from the early ending (unpaid rent, fees, repairs, rent breaks) can be claimed from the abuser.",
    confidential: true,
    notes: [
      "You can't keep the security deposit because the lease ended early; the usual itemized accounting and refund are due within 30 days after the tenancy ends.",
      "Never tell the abuser anything about where the tenant or their household is.",
      "Don't describe this as an early termination to a future landlord.",
      "The tenant may have the locks changed at their own cost, and you must not give the abuser a key.",
    ],
  },

  // Arizona: A.R.S. § 33-1318, azleg.gov, read 2026-12-06.
  // law: 33-1318
  // proofs: (A)(1), (A)(2)
  // proofNotes: (A)(1) receipt for service; (A)(2)
  // proofWarn: (C) 30 days unless waived; (A) sexual assault in the dwelling
  // proofLater: absent, (A) "accompanied by"
  // allLeave: (J)
  // maxNoticeDays: (A) "release date within the next thirty days"
  // endsText: (A)
  // rentThrough, rentText: (D)
  // charge: absent, (A) "shall not incur early termination penalties or fees"; (I)
  // noAbuseDamage: absent; (D) keeps withholding for 33-1341 damage (judgment call)
  // notes: (D) deposit; (J) other tenants; (B) name and address; (G) access
  AZ: {
    law: "A.R.S. § 33-1318",
    proofs: {
      PROTECTION_ORDER: "A protective order",
      POLICE_REPORT: "A police departmental report",
    },
    proofNotes: {
      PROTECTION_ORDER: "You may also ask for a receipt or signed statement that the order was given to the court for service.",
      POLICE_REPORT: "A written report from a law enforcement agency saying the tenant told them they were a victim of domestic violence or sexual assault.",
    },
    proofWarn: {
      PROTECTION_ORDER: "The abuse must have happened in the 30 days before the notice, unless you waive that. Sexual assault counts only if it happened in the tenant's home.",
      POLICE_REPORT: "The abuse must have happened in the 30 days before the notice, unless you waive that. Sexual assault counts only if it happened in the tenant's home.",
    },
    allLeave: true,
    maxNoticeDays: 30,
    endsText: "The lease ends on a release date you and the tenant agree on, within 30 days after the notice.",
    rentThrough: "LEAVE",
    rentText: "Rent is owed through the release date, plus anything already owed then, paid by the day the tenant moves out. You may keep prepaid rent for the month the lease ends.",
    noChargeText: "The law bars early termination fees or penalties. Your losses from the early ending (unpaid rent, fees, repairs, rent breaks) can be claimed from the person named in the order or report.",
    // Reviewed 2026-12-06: A.R.S. § 33-1318.01, read on the official site: a law enforcement
    // officer protected by an injunction against harassment ends the lease the same way.
    variants: {
      OFFICER: {
        label: "A law enforcement officer protected by an injunction against harassment",
        rule: {
          law: "A.R.S. §§ 33-1318.01, 33-1318",
          proofs: { HARASSMENT_INJUNCTION: "An injunction against harassment" },
          proofNotes: { HARASSMENT_INJUNCTION: "The officer's written notice says they're protected by an injunction against harassment (A.R.S. § 12-1809)." },
          proofWarn: { HARASSMENT_INJUNCTION: "The injunction must have been issued in the 30 days before the notice, unless you waive that." },
          notesFirst: ["Any lease concession or benefit the officer actually received or used must be repaid to you before they move out."],
        },
      },
    },
    notes: [
      "You can't keep the security deposit because the lease ended early, but you may keep it for damage caused by the tenant breaking their duties as a tenant.",
      "The lease ends for every tenant on it; you may release the other tenants (not the person named in the order or report) from the old lease and offer them a new one if they meet your current application rules.",
      "You may ask in writing for the name and address of the person named in the order or report, if the tenant knows it.",
      "If that person is a tenant served with the order, let them in to get their things only with a police escort.",
    ],
  },

  // California: Civ. Code § 1946.7 (and 1950.5(h)(1)), leginfo.legislature.ca.gov,
  // read 2026-12-06 in Chrome.
  // law: 1946.7
  // proofs: (b)(1)-(4)
  // proofNotes: (b)(1); (b)(2); (b)(3)(A)-(C), (h)(2), (4), (5); (b)(4); (c) extra statement
  // proofWarn: (d) 180 days
  // proofLater: absent, (b) "attached"
  // allLeave: false, (g)
  // endsText: (e) (no end date set; judgment call)
  // rentThrough, rentText: (e)
  // charge: absent, (e), (f)
  // confidential: (i)(1)
  // notes: (g) household; 1950.5(h)(1), (h)(1)(C)(iii); (j); (i)(2)
  CA: {
    law: "Civ. Code § 1946.7",
    proofs: {
      PROTECTION_ORDER: "A restraining or protective order",
      POLICE_REPORT: "A peace officer's written report",
      THIRD_PARTY_LETTER: "A qualified third party's statement",
      OTHER_DOCUMENT: "Other documentation of the act",
    },
    proofNotes: {
      PROTECTION_ORDER: "A temporary, emergency or regular protective order protecting the tenant or a household or family member.",
      POLICE_REPORT: "A peace officer's report saying the victim filed a report of the act or crime.",
      THIRD_PARTY_LETTER: "It must be in substantially the law's form, Tenant Statement and Qualified Third Party Statement. A qualified third party is a health practitioner, a victim of violent crime advocate, or a domestic violence, sexual assault or human trafficking counselor or caseworker; a counselor, caseworker or advocate's statement must be on their organization's letterhead.",
      OTHER_DOCUMENT: "Any other document that reasonably shows the act or crime happened.",
    },
    proofWarn: {
      PROTECTION_ORDER: "The notice must come within 180 days of the order's date or of the act.",
      POLICE_REPORT: "The notice must come within 180 days of the report's date or of the act.",
      THIRD_PARTY_LETTER: "The notice must come within 180 days of the act.",
      OTHER_DOCUMENT: "The notice must come within 180 days of the act.",
    },
    endsText: "The law sets no end date; the tenant's rent stops at most 14 days after the notice.",
    rentThrough: { notice: 14 },
    rentText: "Rent is owed for at most 14 days after the notice, or a shorter period if the lease or the law's periodic-tenancy notice rule sets one. If you re-rent sooner, prorate it.",
    noChargeText: "The tenant is released without penalty from any further rent or other payment. You can't keep the security deposit or advance rent because the lease ended early.",
    confidential: true,
    notes: [
      "Members of the tenant's household are released too; other tenants stay bound by the lease.",
      "Where the victim is a family member who didn't live with the tenant and the act didn't happen within 1,000 feet of the home, the tenant must also give a written statement that they're moving for safety.",
      "The deposit is due back within 21 days after the tenant moves out; if they ask, you may return it other than by one check to all adult tenants.",
      "You may contact the third party who signed a statement to confirm it, and you can't refuse to rent to someone because they used this right.",
    ],
  },

  // Utah: Utah Code § 57-22-5.1, le.utah.gov (versions effective 5/7/2025 and
  // 1/1/2027; (4)-(9) the same in both), read 2026-12-06.
  // law: 57-22-5.1
  // proofs: (4)(b)(i), (ii); (1)(a)
  // proofNotes: (1)(a)(ii) ex parte; (4)(b)(ii) predominant aggressor
  // proofLater: absent, (4)(b)
  // allLeave: false, (9)
  // maxNoticeDays: (6)(a) "within 15 days"
  // endsText: (1)(e), (4), (6)(a)
  // rentThrough, rentText: (6)(b), (8)
  // charge: (1)(h), (4)(d)
  // notes: (7); (4)(a), (5); (8); (4)(c)
  UT: {
    law: "Utah Code § 57-22-5.1",
    proofs: {
      PROTECTION_ORDER: "A court protective order or injunction",
      POLICE_REPORT: "A police report",
    },
    proofNotes: {
      PROTECTION_ORDER: "A civil or criminal protective order or stalking injunction protecting the tenant from a domestic violence perpetrator. An ex parte order doesn't count if a hearing on it has been requested.",
      POLICE_REPORT: "The report must show the tenant is a domestic violence victim and not the predominant aggressor.",
    },
    maxNoticeDays: 15,
    endsText: "The tenant's obligations end on the day they move out, which must be within 15 days after the notice.",
    rentThrough: "LEAVE",
    rentText: "Rent is owed for the days the tenant stays after the notice, through the move-out date, plus anything owed before the notice.",
    charge: { months: 1, text: "The tenant must pay a termination fee of one month's rent, due on the later of the notice date or the move-out date." },
    notes: [
      "The right covers domestic violence only.",
      "A tenant can't use it after you've served an eviction notice.",
      "The tenant must otherwise be keeping the lease, though a lapse from the abuse in the 30 days before the notice is excused if the tenant shows it with the notice.",
      "The notice must give the date the tenant will move out.",
    ],
  },

  // Washington: RCW 59.18.575 (definitions 59.18.570; 59.18.580), app.leg.wa.gov,
  // read 2026-12-06.
  // law: 59.18.575
  // proofs: (1)(a)(i), (ii)
  // proofNotes: (1)(a)(i); (1)(b) record contents and form; 59.18.570(5)
  // proofWarn: (1)(b) 90 days
  // proofLater: absent, (1)(b) "made available"; (3) landlord-perpetrator route not encoded
  // allLeave: false, (2)(c)
  // endsText: (1)(b)
  // rentThrough, rentText: (2)(a) (judgment call on 59.18.200(1))
  // charge: absent, (1)(b) "without further obligation"
  // notes: (2)(c); (2)(b)(i); (2)(b)(ii); 59.18.580(2)
  WA: {
    law: "RCW 59.18.575",
    proofs: {
      PROTECTION_ORDER: "A protection order",
      THIRD_PARTY_LETTER: "A qualified third party's signed record",
    },
    proofNotes: {
      PROTECTION_ORDER: "A domestic violence, sexual assault, stalking or antiharassment protection order, or another valid order for protection, for the tenant or a household member.",
      THIRD_PARTY_LETTER: "Signed and dated by a law enforcement officer, licensed health or mental health professional, court employee, trained victim advocate or clergy member, stating the act, its date, time and place, and that the victim named the perpetrator to them. It won't include the perpetrator's name.",
    },
    proofWarn: {
      PROTECTION_ORDER: "The tenant must ask to end the lease within 90 days of the act the order is based on.",
      THIRD_PARTY_LETTER: "The tenant must ask to end the lease within 90 days of the reported act.",
    },
    endsText: "The tenant may end the lease and move out with no notice period.",
    rentThrough: { endOfMonth: "LEAVE", plus: 0 },
    rentText: "Rent is owed through the last day of the month the tenant moves out, and no later. The law makes an exception for a tenant who also gave the usual 20 days' notice before the end of a month; what that changes is for the courts.",
    // Reviewed 2026-12-06: RCW 59.18.575(3), read on the official site.
    variants: {
      LANDLORD: {
        label: "The landlord or the landlord's employee did it (sexual assault, stalking or harassment)",
        rule: {
          proofLater: { afterLeaveDays: 7 },
          proofsHelp: "The tenant may move out first and get the document to you by mail, fax or a third party within 7 days after.",
          endsText: "The tenant may end the lease and move out at once, before giving you the document.",
          rentThrough: { later: ["LEAVE", "PROOF"] },
          rentText: "Rent is owed through the later of the day the tenant moved out and the day the document and a written notice that they've moved out reached you; nothing after.",
          notes: [
            "Refund any prepaid rent for the time after, and give a full and specific statement for any deposit you keep, with any refund due.",
            "The third party's record won't name the person; on your written request they must name them within 7 days, but only if it was the landlord or the landlord's employee.",
            "The tenant may change or add locks at their own cost.",
          ],
        },
      },
    },
    noChargeText: "The tenant leaves without further obligation; the law doesn't let you charge for ending early.",
    notes: [
      "Other tenants stay bound by the lease, except household members on it who are victims themselves.",
      "The tenant gets the full deposit back, less the usual lawful deductions with the usual statement.",
      "If you seek reimbursement from the state's landlord mitigation program, you can't keep any of the deposit or pursue the tenant for more than the deposit for damage.",
      "You can't end or refuse to renew a tenancy, or refuse to rent, because someone is a victim or used this right.",
    ],
  },

  // Oregon: ORS 90.453, 90.456, ORS chapter 90 page (oregonlegislature.gov),
  // read 2026-12-06.
  // law: 90.453
  // proofs: (1)(c)(A)-(D)
  // proofNotes: (1)(c)(A); (1)(c)(D), (3) form; (1)(b) qualified third party
  // proofWarn: (2)(c)(A), (B) 90 days, incarceration and 100 miles
  // proofLater: absent, (2)(c) "accompanied by"
  // allLeave: false, (5); 90.456
  // minNoticeDays: (2)(a)
  // endsText: (2)(a), (b)
  // rentThrough, rentText: (4)(a)
  // charge: absent, (4)(b)
  // confidential: (6)
  // notes: (2)(b), (1)(a); 90.456; (4)(a)
  OR: {
    law: "ORS 90.453",
    proofs: {
      PROTECTION_ORDER: "A protection order",
      POLICE_REPORT: "A police report",
      CONVICTION: "A conviction",
      THIRD_PARTY_LETTER: "A qualified third party statement",
    },
    proofNotes: {
      PROTECTION_ORDER: "A valid order of protection, or any court order that keeps a person from contacting the tenant.",
      POLICE_REPORT: "A police or federal agency report about the abuse against the tenant.",
      CONVICTION: "A copy of someone's conviction for the abuse against the tenant.",
      THIRD_PARTY_LETTER: "In substantially the law's form, signed by the tenant and a law enforcement officer, attorney, licensed health professional, or victim's advocate who has met with the tenant.",
    },
    proofWarn: {
      POLICE_REPORT: "The abuse must be in the 90 days before the notice, not counting time the abuser was jailed or lived more than 100 miles away.",
      CONVICTION: "The abuse must be in the 90 days before the notice, not counting time the abuser was jailed or lived more than 100 miles away.",
      THIRD_PARTY_LETTER: "The abuse must be in the 90 days before the notice, not counting time the abuser was jailed or lived more than 100 miles away.",
    },
    minNoticeDays: 14,
    endsText: "The tenant is released on the date in the notice, at least 14 days after it.",
    rentThrough: "LEAVE",
    rentText: "Rent is owed through the release date; nothing after it.",
    noChargeText: "The law bars any fee just for ending the lease, and damage after the release date can't be charged to the tenant.",
    confidential: true,
    notes: [
      "The notice must name any immediate family members released with the tenant; other tenants stay bound by the lease.",
      "If other tenants stay, the deposit and prepaid rent are settled when their tenancy ends, not when this tenant leaves.",
      "You may share the information only with the tenant's written consent, in an eviction case, with a qualified third party, or where the law requires.",
    ],
  },

  // Minnesota: Minn. Stat. § 504B.206, revisor.mn.gov (2026 Minnesota Statutes),
  // read 2026-12-06.
  // law: 504B.206
  // proofs: subd. 6(3)(i)-(v)
  // proofNotes: subd. 6(3)(ii) "currently in effect"; 6(3)(iii), (iv), 6(1); 6(3)(v), 6(2)
  // proofLater: absent, subd. 1(c) "accompanied by"
  // allLeave: subd. 3(b)
  // endsText: subd. 1(c), 3(a), 3(b)
  // rentThrough, rentText: subd. 3(a), (b)
  // charge: absent, subd. 1(a) "without penalty or liability", 3(a)
  // confidential: subd. 2(a)-(c)
  // notes: subd. 3(a), (b) deposit; 1(b) notice; 1(d) perpetrator's name; 3(d), 7
  MN: {
    law: "Minn. Stat. § 504B.206",
    proofs: {
      PROTECTION_ORDER: "An order for protection",
      NO_CONTACT_ORDER: "A no contact order",
      COURT_OFFICIAL_LETTER: "A court official's signed writing",
      LAW_ENFORCEMENT_LETTER: "A law enforcement official's writing",
      THIRD_PARTY_LETTER: "A qualified third party statement",
    },
    proofNotes: {
      NO_CONTACT_ORDER: "It must be in effect now.",
      COURT_OFFICIAL_LETTER: "Signed by a judge, referee, court administrator, prosecutor, probation officer or court victim's advocate, saying the tenant or an authorized occupant is a victim and naming the perpetrator if known.",
      LAW_ENFORCEMENT_LETTER: "Signed by a law enforcement official, saying the tenant or an authorized occupant is a victim and naming the perpetrator if known.",
      THIRD_PARTY_LETTER: "In the law's form, Statement by Qualified Third Party, signed by a licensed health care professional, domestic abuse advocate or sexual assault counselor who has served the tenant.",
    },
    allLeave: true,
    endsText: "The tenant's tenancy ends on the date in the notice; with other tenants, the lease ends for them at the end of that month (or rent period, if later).",
    rentThrough: { endOfMonth: "LEAVE", plus: 0 },
    rentText: "Every tenant owes rent for the full month the tenancy ends, plus anything owed before; nothing after. If the rent period ends later than the month, the other tenants' lease runs to the end of it.",
    noChargeText: "The tenant ends the lease without penalty; the law doesn't let you charge for ending early.",
    confidential: true,
    notes: [
      "The tenants give up their claim to the security deposit, and you can't charge them later rent or other charges.",
      "The notice must be signed and dated, give the end date, and say what to do with belongings left behind.",
      "You may ask for the perpetrator's name, saying it's to protect other tenants, but the tenant may decline.",
      "You can't start an eviction against a tenant who ended the lease this way, and in federally subsidized housing a conflicting federal rule controls.",
    ],
  },

  // North Dakota: N.D.C.C. § 47-16-17.1, ndlegis.gov chapter 47-16 PDF, read 2026-12-06.
  // law: 47-16-17.1
  // proofs: sub. 2(a) (the notice names the order or record; no copy required, judgment call)
  // proofNotes: sub. 2(a), 4
  // proofLater: absent (no document required; judgment call)
  // allLeave: false, sub. 9
  // endsText: sub. 2(c), 7
  // rentThrough, rentText: sub. 5, 6
  // charge: sub. 5, 7
  // confidential: sub. 4
  // notes: sub. 2, 3; sub. 8(a), (b); sub. 10
  ND: {
    // Reviewed 2026-12-06 (call 32): no copy of the order or record is required.
    proofLater: { notRequired: true },
    law: "N.D.C.C. § 47-16-17.1",
    proofs: {
      PROTECTION_ORDER: "A civil protection order",
      CONTACT_ORDER: "An order prohibiting contact",
      COURT_RECORD: "Another court order or record",
    },
    proofNotes: {
      PROTECTION_ORDER: "The law doesn't require a copy; the notice must say the tenant fears domestic violence from a person named in it.",
      CONTACT_ORDER: "The law doesn't require a copy; the notice must say the tenant fears domestic violence from a person named in it.",
      COURT_RECORD: "The law doesn't require a copy; the notice must say the tenant fears domestic violence from a person named in it.",
    },
    endsText: "The tenancy ends on the date in the notice.",
    rentThrough: { endOfMonth: "LEAVE", plus: 0 },
    rentText: "Rent is owed for the full month the tenancy ends, plus anything owed before; no rent after that month.",
    charge: { months: 1, text: "The tenant also owes an amount equal to one month's rent, less what you recover by re-renting. It must be paid by the end date for the tenant to be released from the rest of the lease." },
    confidential: true,
    notes: [
      "The notice must be delivered by mail, fax or in person before the end date, and say the tenant fears domestic violence against them or their minor children, needs to end the tenancy, and the end date.",
      "If the tenant (with their minor children) is the only tenant, the deposit timeline starts the first day of the month after they move out; if other tenants stay, it starts when the lease expires.",
      "Information the tenant gives you about the abuse can't be shared or put in a shared database, except as evidence in an eviction or a claim for rent or damages, or where the law requires.",
      "You can't refuse to rent to or retaliate against someone for using this right.",
    ],
  },

  // South Dakota: SDCL 43-32-19.1, 43-32-19.2, sdlegislature.gov, read 2026-12-06 in Chrome.
  // law: 43-32-19.1
  // proofs: 43-32-19.1(2)(a)-(c)
  // proofNotes: (2)(c)
  // proofWarn: (2)(a)-(c) 30 days
  // proofLater: absent, (2) "attached"
  // allLeave: false, silent (judgment call)
  // endsText: 43-32-19.1 "on or before a specified date"
  // rentThrough, rentText: 43-32-19.1 last paragraph (judgment call)
  // charge: absent, 43-32-19.1 "without penalty for early termination"
  // confidential: 43-32-19.2
  // notes: (1); 43-32-19.2
  SD: {
    law: "SDCL 43-32-19.1",
    proofs: {
      POLICE_REPORT: "A police report",
      PROTECTION_ORDER: "A protection order",
      HEALTH_PROVIDER_LETTER: "A health care provider's document",
    },
    proofNotes: {
      HEALTH_PROVIDER_LETTER: "Signed by a licensed health care provider who examined the tenant or a household member and has reasonable cause to believe they were a victim.",
    },
    proofWarn: {
      POLICE_REPORT: "The report must be signed in the 30 days before the notice.",
      PROTECTION_ORDER: "The order must be issued in the 30 days before the notice.",
      HEALTH_PROVIDER_LETTER: "The examination must be in the 30 days before the notice.",
    },
    endsText: "The lease ends on the date the tenant gives in the notice, when they move out.",
    rentThrough: { endOfMonth: "LEAVE", plus: 0 },
    rentText: "Rent is owed through the month the tenant moves out; nothing for the month after or later.",
    noChargeText: "The law bars an early termination fee.",
    confidential: true,
    notes: [
      "The notice must say the tenant is ending the lease because they fear danger or injury to themselves or a household member.",
      "If the tenant gives you a forwarding address or other contact information, don't share it without their consent unless the law requires.",
    ],
  },

  // Nebraska: Neb. Rev. Stat. § 76-1431.01 (and 76-1431(5)(a)(iii), 76-1410(11),
  // 76-1431.02), nebraskalegislature.gov, read 2026-12-06.
  // law: 76-1431.01
  // proofs: (1), (2)(a); 76-1431(5)(a)(iii)
  // proofNotes: (1); 76-1410(11)
  // proofLater: absent, (2)(a)
  // allLeave: false, (5)
  // minNoticeDays, maxNoticeDays: (2)(b)(i)
  // endsText: (2)(b)(i)
  // rentThrough, rentText: (3), (4)(a) (judgment call)
  // charge: absent, (4)(b)
  // notes: (2)(b)(ii), (5); (6); 76-1431.02; (4)(a)
  NE: {
    law: "Neb. Rev. Stat. § 76-1431.01",
    proofs: {
      PROTECTION_ORDER: "A protection or restraining order",
      THIRD_PARTY_CERTIFICATION: "A qualified third party's certification",
    },
    proofNotes: {
      PROTECTION_ORDER: "A protective order, restraining order or similar relief against the perpetrator, obtained by the tenant or a household member.",
      THIRD_PARTY_CERTIFICATION: "From a nonprofit or tribe with an agreement with the state Department of Health and Human Services to serve domestic violence and sexual assault victims.",
    },
    minNoticeDays: 14,
    maxNoticeDays: 30,
    endsText: "The tenant is released on the date in the notice, 14 to 30 days after the tenant gives the notice and document.",
    rentThrough: { endOfMonth: "LEAVE", plus: 0 },
    rentText: "Rent is owed for the month the lease ends; nothing for later months.",
    noChargeText: "The law bars any fee just for ending the lease, and rent or damage after the release date can't be charged to the tenant.",
    notes: [
      "The notice must name any household members released with the tenant; other tenants stay bound by the lease.",
      "A tenant who is the perpetrator can't use this right.",
      "If the perpetrator is a co-tenant or occupant, the tenant may ask you in writing to remove them, and the law then has you serve a termination notice on the perpetrator only.",
    ],
  },

  // Kansas: K.S.A. 58-25,137, ksrevisor.gov, read 2026-12-06.
  // law: 58-25,137
  // proofs: (c); (c)(1), (2)
  // proofNotes: (c); (c)(1)
  // proofWarn: (f)(1) 12 months
  // proofLater: absent; (c) no deadline stated (judgment call)
  // allLeave: false, (h)
  // endsText: (b)(1) (no notice period)
  // rentThrough, rentText: (b)(1), (b)(3)
  // charge: (e)
  // notes: (b)(3); (d)
  KS: {
    // Reviewed 2026-12-06 (call 2): documents only if the landlord asks, no deadline.
    proofLater: {},
    law: "K.S.A. 58-25,137",
    proofs: {
      STATEMENT: "The tenant's statement",
      PROVIDER_DOCUMENT: "A licensed provider's signed document",
      PROTECTION_ORDER: "A court order",
    },
    proofNotes: {
      STATEMENT: "The tenant's statement about the abuse is enough unless you ask for documentation; then the tenant gives one of the other two.",
      PROVIDER_DOCUMENT: "Signed by the victim and a licensed physician, physician assistant, nurse or behavioral sciences licensee they sought help from, declaring under penalty of perjury that the incident occurred.",
      PROTECTION_ORDER: "A court order giving the tenant relief for the conduct.",
    },
    proofWarn: {
      STATEMENT: "The abuse, or the danger of it, must be within the 12 months before.",
      PROVIDER_DOCUMENT: "The abuse, or the danger of it, must be within the 12 months before.",
      PROTECTION_ORDER: "The abuse, or the danger of it, must be within the 12 months before.",
    },
    endsText: "The law sets no notice period; the tenant's rent stops when they move out.",
    rentThrough: "LEAVE",
    rentText: "Rent is owed through the move-out date, plus anything owed before it.",
    charge: { months: 1, needsClause: true, text: "You may charge a reasonable termination fee of at most one month's rent, only if the lease includes it." },
    notes: [
      "Other tenants stay bound by the lease.",
      "False information from the tenant may be grounds for eviction or a lease violation.",
    ],
  },

  // Texas: Tex. Prop. Code §§ 92.016, 92.0161, statutes.capitol.texas.gov, read
  // 2026-12-06 in Chrome.
  // law: 92.016, 92.0161
  // proofs: 92.016(b-1)(1), (2); 92.0161(c)(1)-(4), (c-1)(1), (2)
  // proofNotes: 92.016(b-1)(1)(A)-(D), (c)(1), (c-1); 92.016(b-1)(2), 92.0161(c)(1)-(3);
  //             92.0161(c-1)(2)(A), (B)
  // proofWarn: 92.0161(c), (c-1) six months; (c-1) on the premises
  // proofLater: absent, 92.016(c)(2), 92.0161(d)(1)
  // allLeave: false, silent (judgment call)
  // minNoticeDays: 92.016(c)(3), (4); 92.0161(d)(2), (3)
  // endsText: 92.016(c); 92.0161(d)
  // rentThrough, rentText: 92.016(c), (d); 92.0161(d), (e)
  // charge: absent, 92.016(b); 92.0161(b)
  // confidential: 92.0161(j) only (judgment call)
  // notes: 92.016(c-1); 92.016(f), 92.0161(g); 92.0161(j); 92.0161(i)
  TX: {
    law: "Tex. Prop. Code §§ 92.016, 92.0161",
    proofs: {
      PROTECTION_ORDER: "A protective order",
      PROVIDER_DOCUMENT: "A health or mental health provider's document",
      ADVOCATE_DOCUMENT: "An advocate's document",
      PROVIDER_AND_POLICE: "Provider document and police report",
    },
    proofNotes: {
      PROTECTION_ORDER: "For family violence: a temporary injunction, temporary ex parte order, protective order or emergency protection order, signed by a judge. A temporary ex parte order doesn't count for sexual offenses or stalking, or where the abuser is a co-tenant or occupant.",
      PROVIDER_DOCUMENT: "From a licensed health care or mental health provider who examined or evaluated the victim. For stalking, it counts only with a police report.",
      ADVOCATE_DOCUMENT: "For family violence, from a family violence advocate who helped the victim; for sexual offenses, from a sexual assault program worker who served the victim. For stalking, it counts only with a police report.",
      PROVIDER_AND_POLICE: "For stalking: a provider's or advocate's document together with a police incident report, and the pseudonym form if the report uses a pseudonym.",
    },
    proofWarn: {
      PROTECTION_ORDER: "For sexual offenses or stalking, the act must be within the six months before; stalking counts only if it happened on the property.",
      PROVIDER_DOCUMENT: "For sexual offenses or stalking, the act must be within the six months before; stalking counts only if it happened on the property.",
      ADVOCATE_DOCUMENT: "For sexual offenses or stalking, the act must be within the six months before; stalking counts only if it happened on the property.",
      PROVIDER_AND_POLICE: "The stalking must be within the six months before and on the property.",
    },
    minNoticeDays: 30,
    // Reviewed 2026-12-06: § 92.016(c-1), read on the official site: family violence by a
    // cotenant or occupant needs no 30-day notice, and a temporary ex parte order doesn't count.
    variants: {
      HOUSEHOLD: {
        label: "Family violence by a co-tenant or someone living there",
        rule: {
          minNoticeDays: null,
          proofsHelp: "A temporary ex parte order doesn't count on this route.",
          endsText: "No 30-day notice is needed: the tenant is released the day after they've given you the documents and moved out.",
          rentThrough: { later: ["LEAVE", { notice: 0 }] },
          rentText: "Rent is owed through the later of the day the documents reached you and the move-out date, plus anything owed before; nothing after.",
        },
      },
    },
    endsText: "The tenant is released the day after the latest of: the documents are given, 30 days pass after the written notice, and the tenant moves out.",
    rentThrough: { later: ["LEAVE", { notice: 30 }] },
    rentText: "Rent is owed through the later of the 30th day after the notice and the move-out date, plus anything owed before; nothing after.",
    noChargeText: "The tenant isn't liable for future rent or any other sum for ending the lease early.",
    confidential: true,
    notes: [
      "If the lease lacks the law's sentence about special rights to end the lease early, the tenant is also released from rent already past due.",
      "Information given for sexual offenses or stalking can't be shared except for a legitimate business purpose or where the law requires.",
      "A parent or guardian who lives with a victim of a sexual offense or stalking may use the right too.",
    ],
  },

  // Michigan: MCL 554.601b, legislature.mi.gov, read 2026-12-06.
  // law: 554.601b
  // proofs: (3)(a)-(e)
  // proofNotes: (2) statement; (3)(a), (b); (3)(c), (d); (3)(e), (8)(c)
  // proofLater: absent, (1)-(3)
  // allLeave: false, (5)
  // endsText: (1), (2) (a release of rent, not an end date)
  // rentThrough, rentText: (2) (judgment call on due dates)
  // charge: absent, not stated (judgment call)
  // confidential: (4)
  // scope: (6), 2010 PA 199 effective October 5, 2010 (judgment call on the date)
  // notes: (1) certified mail; (2) prepaid, 554.613(1)(d); (1) lease sentence; (4)
  MI: {
    law: "MCL 554.601b",
    proofs: {
      PROTECTION_ORDER: "A protection order in effect",
      RELEASE_ORDER: "A probation, release or parole order",
      POLICE_REPORT: "A police report with charges filed",
      THIRD_PARTY_LETTER: "A qualified third party's verified report",
    },
    proofNotes: {
      PROTECTION_ORDER: "A personal or foreign protection order, or an order removing an abuser from the home, still in effect. It comes with the tenant's written statement of reasonable fear of present danger.",
      RELEASE_ORDER: "Still in effect, with conditions protecting the tenant or child, such as no contact. It comes with the tenant's written statement of reasonable fear of present danger.",
      POLICE_REPORT: "If charges were filed more than 14 days before the notice, the tenant must also show a verifiable threat of present danger, such as a qualified third party's report. It comes with the tenant's written statement of reasonable fear of present danger.",
      THIRD_PARTY_LETTER: "In the law's form, verified by a domestic violence or sexual assault counselor, licensed health or mental health professional, or clergy. It comes with the tenant's written statement of reasonable fear of present danger.",
    },
    endsText: "The law releases the tenant from rent rather than ending the lease on a set date.",
    rentThrough: { later: ["LEAVE", { periodEnd: "NOTICE", plus: 1 }] },
    rentText: "Rent is owed until the second rent due date after the notice, and until the tenant moves out if that's later. You keep prepaid amounts, such as first and last month's rent.",
    noChargeText: "The law doesn't provide for a fee for ending early.",
    confidential: true,
    scope: { leaseFrom: "2010-10-06", text: "The law covers leases made, renewed or renegotiated after October 5, 2010." },
    notes: [
      "The notice must come by certified mail.",
      "You may still take unpaid rent for the time the tenant had the home, and other lawful charges, from the deposit.",
      "Share a forwarding address only as your business needs, and never give it or the documents to the person the tenant fears.",
      "Other tenants stay bound by the lease.",
    ],
  },

  // Indiana: Ind. Code 32-31-9 (§§ 1, 7, 12, 13, 14), iga.in.gov 2026 Title 32,
  // read 2026-12-06 in Chrome.
  // law: 32-31-9-12
  // proofs: § 12(c)(1)(A), (B); § 12(c)(2)
  // proofsHelp: § 12(c)(1), (2)
  // proofNotes: § 12(c)(1), § 7; § 12(c)(2)(A)-(C)
  // proofWarn: § 12(c)(2)(A)
  // proofLater: absent, § 12(c)
  // allLeave: false, § 13
  // minNoticeDays: § 12(b)
  // endsText: § 12(b)
  // rentThrough, rentText: § 12(d)
  // charge: absent, § 12(d)
  // scope: § 1(a), (b)
  // notes: § 12(e), § 13; § 12(d); § 14
  IN: {
    law: "Ind. Code § 32-31-9-12",
    proofs: {
      PROTECTION_ORDER: "A civil order for protection",
      NO_CONTACT_ORDER: "A criminal no contact order",
      SAFETY_PLAN: "A safety plan",
    },
    proofsHelp: "For domestic violence or sexual assault, the tenant gives both an order and a safety plan; for stalking alone, the order is enough.",
    proofNotes: {
      PROTECTION_ORDER: "It must keep the perpetrator from contacting the tenant. For domestic violence or sexual assault, it comes with a safety plan.",
      NO_CONTACT_ORDER: "It must keep the perpetrator from contacting the tenant. For domestic violence or sexual assault, it comes with a safety plan.",
      SAFETY_PLAN: "Counts only together with an order. From an accredited domestic violence or sexual assault program, recommending that the tenant move.",
    },
    proofWarn: { SAFETY_PLAN: "The safety plan must be dated in the 30 days before the notice." },
    minNoticeDays: 30,
    endsText: "The tenant's lease ends on the date in the notice, at least 30 days after it.",
    rentThrough: "LEAVE",
    rentText: "Rent is owed prorated to the end date, payable when it would normally be due.",
    noChargeText: "The tenant isn't liable for rent or fees owed only because the lease ended early; if it ends at least 14 days before the tenant could move in, no damages or penalties either.",
    scope: { leaseFrom: "2007-07-01", text: "The law covers leases made or renewed after June 30, 2007." },
    notes: [
      "Other adult tenants stay bound by the lease.",
      "The tenant gets deposits and refunds back as if the lease had simply expired, on the usual schedule, even if other tenants stay.",
      "A perpetrator who is a tenant and is kept out by a court order stays liable for rent and damage with the other tenants.",
    ],
  },

  // Kentucky: KRS 383.300, saved official copy (~/kentucky-corpus-build/,
  // fetched 2026-11-19 from apps.legislature.ky.gov), read 2026-12-06.
  // law: 383.300
  // proofs: (2)(b)1.a., b.; (5)(a)2., (5)(b)2.
  // proofNotes: (2)(b)1., 2.
  // proofWarn: (5)(b)3. (judgment call on what "demonstrate" needs)
  // proofLater: absent, (5)
  // allLeave: false, (7)
  // minNoticeDays: (5)(a)1., (5)(b)1. (counted from the landlord's receipt)
  // endsText: (5)(a)1.
  // rentThrough, rentText: (5)(c)1.
  // charge: absent, (5)(c)2., 3.; (5)(d)
  // scope: (1)(a)
  // notes: (1)(b) named individual; (5)(c)2.; (5)(d); (6)
  KY: {
    law: "KRS 383.300",
    proofs: {
      DV_ORDER: "A domestic violence order",
      INTERPERSONAL_ORDER: "An interpersonal protective order",
    },
    proofNotes: {
      DV_ORDER: "It must protect the tenant or a minor household member. Emergency or temporary orders and pretrial no-contact orders don't count for ending the lease.",
      INTERPERSONAL_ORDER: "It must protect the tenant or a minor household member. Temporary orders and pretrial no-contact orders don't count for ending the lease.",
    },
    proofWarn: {
      DV_ORDER: "If the order was issued before the lease was signed, the tenant must also show you a safety concern that arose after.",
      INTERPERSONAL_ORDER: "If the order was issued before the lease was signed, the tenant must also show you a safety concern that arose after.",
    },
    minNoticeDays: 30,
    endsText: "The tenant's lease ends on the date in the notice, at least 30 days after you receive it.",
    rentThrough: "LEAVE",
    rentText: "Rent is owed prorated to the end date, payable when it would normally be due.",
    noChargeText: "The tenant isn't liable for other rent or fees owed only because the lease ended early. Your losses from the early ending can be claimed from the person named in the order.",
    scope: { leaseFrom: "2017-06-29", text: "The law covers leases made or renewed on or after June 29, 2017." },
    notes: [
      "Other tenants who live there stay on the lease.",
      "Don't report the early ending as a negative credit entry or give a negative reference because of it.",
      "You may refuse the person named in the order access unless a court order allows it, and may end their lease or evict them.",
      "A person who is both protected and named in the order can't use this right.",
    ],
  },

  // Wisconsin: Wis. Stat. § 704.16 (notice by § 704.21), docs.legis.wisconsin.gov
  // (published 12-4-26), read 2026-12-06.
  // law: 704.16
  // proofs: (1)(b)1.-4., 6., 7.; (1m)(a), (b)
  // proofNotes: (1)(b), (1m) "certified copy"; (1)(b)1.-3., (1m)(a); (1)(b)4.; (1)(b)6., 7., (1m)(b)
  // proofWarn: (1)(a) imminent threat route
  // proofLater: absent, (1)(b), (1m)
  // allLeave: false, silent (judgment call)
  // endsText: (1), (1m) (no end date set)
  // rentThrough, rentText: (2), (2m); 704.29(2)
  // charge: absent, not stated (judgment call)
  // notes: 704.21(2), (5); (2) mitigation; (3) offending tenant
  WI: {
    law: "Wis. Stat. § 704.16",
    proofs: {
      INJUNCTION: "An injunction order",
      RELEASE_CONDITION: "A no-contact condition of release",
      CRIMINAL_COMPLAINT: "A criminal complaint",
    },
    proofNotes: {
      INJUNCTION: "A certified copy of a domestic abuse, child abuse or harassment injunction protecting the tenant or their child (a harassment injunction counts if based on stalking or sexual assault).",
      RELEASE_CONDITION: "A certified copy of a condition of release ordering the person not to contact the tenant.",
      CRIMINAL_COMPLAINT: "A certified copy of a criminal complaint for stalking or sexual assault of the tenant or their child, or for domestic abuse of the tenant after an arrest.",
    },
    proofWarn: {
      INJUNCTION: "Except for sexual assault, the tenant or their child must face an imminent threat of serious physical harm if the tenant stays.",
      RELEASE_CONDITION: "The tenant or their child must face an imminent threat of serious physical harm if the tenant stays.",
      CRIMINAL_COMPLAINT: "Except for sexual assault, the tenant or their child must face an imminent threat of serious physical harm if the tenant stays.",
    },
    endsText: "The law sets no end date; the tenant ends the tenancy by giving notice and moving out.",
    rentThrough: { later: [{ endOfMonth: "NOTICE", plus: 1 }, { endOfMonth: "LEAVE", plus: 1 }] },
    rentText: "Rent is owed through the end of the month after the month of the notice or of the move-out, whichever is later, less what you recover by re-renting.",
    noChargeText: "The law doesn't provide for a fee or damages for ending early.",
    notes: [
      "The notice must be given personally, left with an adult family member at your home or with the person in charge where rent is paid, sent by registered or certified mail, or served like a summons; a notice you actually received counts.",
      "You must try to re-rent, and re-renting cuts off the rent owed.",
      "If the person threatening the tenant is a co-tenant named in one of these documents, you may end that tenant's tenancy with at least 5 days' written notice.",
    ],
  },
  // New York: N.Y. Real Prop. Law § 227-c (nysenate.gov, revision from 2019-12-27, read 2026-12-06).
  //   law: § 227-c
  //   proofs: (2)(c)(i)-(iv); qualified third party (2)(c)(iv)(A); sworn or notarized (B)
  //   proofLater: (2)(c) (within 25 days of the notice)
  //   allLeave: false, (4)(b)(i) (no ending or severing the co-tenancy without the others' consent)
  //   minNoticeDays: (2)(a) (no earlier than 30 days after delivery; mail deemed delivered 5 days after)
  //   endsText: (2)(a), (1)
  //   rentThrough / rentText: (3)(a) (pro rata to the termination date), (1), (3)(c)
  //   noChargeText: (1) ("other payments in lieu of rent"), (3)(d) (no deposit withheld for the termination)
  //   confidential: (5)
  //   notes: (3)(b) prepaid rent; (3)(d) deposit; (4)(b)(i) co-tenants' 30 days; (2)(a) notice to co-tenants
  //   scope: (1) (any lease of premises occupied for dwelling purposes)
  NY: {
    // Reviewed 2026-12-06 (call 9): Soc. Serv. Law § 459-a read in Chrome: the abuse must be by a
    // family or household member (relatives, spouses and former spouses, a co-parent, a present or
    // past household member, a present or past intimate partner).
    proofsHelp: "This right covers abuse by a family or household member (a relative, spouse or former spouse, co-parent, present or past household member, or present or past intimate partner).",
    law: "N.Y. Real Prop. Law § 227-c",
    proofs: {
      PROTECTION_ORDER: "A temporary or final order of protection",
      POLICE_REPORT: "A law enforcement record or report",
      HEALTH_RECORD: "A health care provider's treatment record",
      THIRD_PARTY_LETTER: "A qualified third party's written statement",
    },
    proofNotes: {
      THIRD_PARTY_LETTER: "A qualified third party is a law enforcement officer, a court employee, a licensed attorney, physician, psychiatrist, psychologist, social worker, registered nurse, therapist or clinical counselor, a staff member of a government or nonprofit domestic violence service, or a member of the clergy. A sworn or notarized statement is enough.",
      POLICE_REPORT: "The record can be of an act of domestic violence or a family offense, or certify that the tenant or a household member was subjected to domestic violence.",
    },
    proofLater: { afterNoticeDays: 25 },
    minNoticeDays: 30,
    endsText: "The tenancy ends on the termination date in the notice, which must be at least 30 days after the notice is delivered.",
    rentThrough: "LEAVE",
    rentText: "Rent is owed, prorated, through the termination date in the notice, and nothing after it.",
    noChargeText: "The law doesn't let you charge a fee or anything else for ending early, and you can't keep any of the deposit because of it.",
    confidential: true,
    notes: [
      "A notice sent by first-class mail counts as delivered 5 days after it's mailed.",
      "Refund any rent paid for the time after the termination date within 10 days of the notice, once the tenant has moved out.",
      "The notice also goes to every other tenant except the abuser, and you can't end or split the other tenants' lease without their consent; give them at least 30 days from the termination date to decide.",
      "Documentation is due within 25 days of the notice.",
    ],
    scope: { text: "The law covers any lease of a home." },
  },

  // New Jersey: N.J.S.A. 46:8-9.4 to 9.12 (Safe Housing Act), deposit 46:8-21.1 (official statutes
  // text file, current through P.L.2026, c.70, read 2026-12-06).
  //   law: 46:8-9.6 (right), 46:8-9.7 (effect), 46:8-21.1 (deposit)
  //   proofs: 46:8-9.6b(1)-(6)
  //   proofLater: absent, 46:8-9.6 (document given with the notice)
  //   allLeave: true, 46:8-9.7c (co-tenants' lease also terminates)
  //   minNoticeDays / maxNoticeDays: 46:8-9.7a (30th day after the landlord receives the notice, unless agreed earlier)
  //   endsText: 46:8-9.7a
  //   rentThrough / rentText: 46:8-9.7a (pro rata up to termination)
  //   noChargeText: Act silent on a fee (46:8-9.4 to 9.12); judgment call
  //   confidential: 46:8-9.11
  //   notes: 46:8-21.1 (15 business days, 3 business days notice, municipal copy); 46:8-9.7c (new lease at landlord's option); 46:8-9.6 (receipt)
  //   scope: 46:8-9.12 (seasonal leases), 46:8-9.8 (public and assisted housing), 46:8-9.6 (dwelling use)
  NJ: {
    law: "N.J.S.A. 46:8-9.6, 46:8-9.7 and 46:8-21.1",
    proofs: {
      PROTECTION_ORDER: "A permanent restraining order",
      POLICE_REPORT: "A law enforcement record",
      MEDICAL_RECORD: "Medical records from a health care provider",
      DV_SPECIALIST: "A domestic violence specialist's certification",
      SOCIAL_WORKER: "A licensed social worker's documentation",
    },
    proofNotes: {
      PROTECTION_ORDER: "It must be a certified copy of a permanent order, from New Jersey or another state, protecting the tenant from the person named in the notice.",
      DV_SPECIALIST: "A certified Domestic Violence Specialist or the director of a designated domestic violence agency signs it.",
    },
    proofWarn: { PROTECTION_ORDER: "A temporary restraining order isn't one of the listed documents; it must be a permanent one." },
    allLeave: true,
    minNoticeDays: 30,
    maxNoticeDays: 30,
    endsText: "The lease ends for every tenant on the 30th day after you receive the notice, unless you and the tenant agree on an earlier date.",
    rentThrough: { notice: 30 },
    rentText: "Rent is owed, prorated, through the day the lease ends, and nothing after it.",
    noChargeText: "The law doesn't provide for a fee or damages for ending early, so don't charge one.",
    confidential: true,
    notes: [
      "Count the 30 days from the date you received the notice, not the date it was sent.",
      "Within 3 business days after the lease ends, tell the tenant in writing where and when the deposit can be picked up, and send a copy to the municipal relocation officer or, if there isn't one, the municipal clerk.",
      "Have the deposit and any advance rent, with interest and an itemized statement, ready on demand within 15 business days after the lease ends, at a place in the same municipality, for 30 days.",
      "The other tenants' lease ends too; you may offer them a new lease or let them stay on, but you don't have to.",
    ],
    scope: { text: "The law covers a lease of a home the tenant lives in. It doesn't cover a seasonal lease of 125 days or less to someone with a permanent home elsewhere. Public housing and assisted housing follow their own notice rules." },
  },

  // Massachusetts: Mass. Gen. Laws ch. 186, § 24 (definitions § 23) (malegislature.gov, read 2026-12-06).
  //   law: § 24
  //   proofs: § 24(e)(1)-(3); qualified third party § 23(a)
  //   proofLater: § 24(a), (e) (only if the owner asks; no deadline)
  //   allLeave: false, § 24(d)
  //   maxNoticeDays: § 24(b) (quit within 3 months or the notice is void)
  //   endsText: § 24(b), § 23(a) ("quitting date")
  //   rentThrough: omitted (later of 30 days or 1 full rental period after the quitting date can't be expressed); rentText: § 24(c)
  //   noChargeText: § 24 silent on a fee; § 28 (no waiver); judgment call
  //   confidential: § 24(f)
  //   notes: § 24(a) (3 months or present fear); § 24(c) (prepaid rent, deposit statement within 30 days of all occupants leaving); § 24(d) (belongings)
  //   scope: § 23(a) (oral or written leases)
  MA: {
    // Reviewed 2026-12-06 (call 14): the later of 30 days or one full rental period after the
    // quitting date (the end of the rent period after the one the tenant moves out in).
    rentThrough: { later: [{ leave: 30 }, { periodEnd: "LEAVE", plus: 1 }] },
    law: "Mass. Gen. Laws ch. 186, § 24",
    proofs: {
      PROTECTION_ORDER: "A valid protection order",
      POLICE_REPORT: "A court or police record",
      THIRD_PARTY_LETTER: "A qualified third party's written verification",
    },
    proofNotes: {
      PROTECTION_ORDER: "An abuse prevention or harassment prevention order obtained by the tenant, a co-tenant or a household member.",
      POLICE_REPORT: "A record from a court or law enforcement of the act, with the perpetrator's name if known.",
      THIRD_PARTY_LETTER: "A qualified third party is a police or law enforcement professional (including a prosecutor, victim-witness advocate, probation or parole officer), an address confidentiality program assistant, a licensed medical provider, a licensed social worker or mental health professional, certain DCF or DTA staff, or a sexual assault or domestic violence counselor. It must name the organization, the date of the act and the perpetrator if known, and an adult victim who can must add a statement under penalty of perjury that it's true.",
    },
    proofLater: {},
    maxNoticeDays: 90,
    endsText: "The tenant must move out within 3 months of the written notice, or the notice is void.",
    rentText: "Rent is owed through the later of 30 days after the tenant moves out or one full rental period after it, and nothing after that.",
    noChargeText: "The law doesn't provide for a fee or damages for ending early, so don't charge one.",
    confidential: true,
    notes: [
      "The tenant qualifies if the notice comes within 3 months of the most recent act, or if a household member reasonably fears imminent serious physical harm.",
      "You may ask for one of the listed documents and the perpetrator's name if known; the law sets no deadline for the answer.",
      "Refund any rent paid for the time after the last day rent is owed, and give the deposit statement and any refund within 30 days after the tenancy ends and every occupant has moved out.",
      "Anything the tenant leaves behind counts as abandoned unless the tenant says in writing that they're responsible for it.",
    ],
    scope: { text: "The law covers oral and written leases and rental agreements." },
  },

  // Connecticut: Conn. Gen. Stat. § 47a-11e (cga.ct.gov, 2025 revision, not amended in the 2026 Supplement; read 2026-12-06).
  //   law: § 47a-11e
  //   proofs: (b)(2)(A)-(B); with (b)(1) sworn statement on each
  //   proofLater: absent, (b) (in the notice)
  //   allLeave: false, (c)(2)
  //   minNoticeDays: (a) (at least 30 days before the date the tenant intends to terminate)
  //   endsText: (a), (b)(1)(B)-(C)
  //   rentThrough / rentText: (c)(1) (arrearage incurred prior to termination), (a) (no liability for the remaining term)
  //   noChargeText: (a) ("without penalty or liability")
  //   notes: (c)(1) (property damage); (d)-(e) (occupants); (f) (injunction); (b)(1)(C) (belongings)
  //   scope: (a) (made or renewed on or after Jan. 1, 2011, family violence; Jan. 1, 2014, sexual assault)
  CT: {
    law: "Conn. Gen. Stat. § 47a-11e",
    proofs: {
      POLICE_REPORT: "A police or court record",
      VICTIM_SERVICES_STATEMENT: "A victim services statement",
    },
    proofNotes: {
      POLICE_REPORT: "The notice must also include the tenant's sworn statement that the tenant or a dependent is a victim, the termination date, and that the tenant will have moved out and removed everything by then.",
      VICTIM_SERVICES_STATEMENT: "Signed by an employee of the Office of Victim Services in the Judicial Department or the Office of Victim Advocate. The notice must also include the tenant's sworn statement that the tenant or a dependent is a victim, the termination date, and that the tenant will have moved out and removed everything by then.",
    },
    proofWarn: {
      POLICE_REPORT: "The record must be dated no more than 90 days before the notice.",
      VICTIM_SERVICES_STATEMENT: "The statement must be dated no more than 30 days before the notice.",
    },
    minNoticeDays: 30,
    endsText: "The tenancy ends on the date the tenant gives, at least 30 days after the written notice.",
    rentThrough: "LEAVE",
    rentText: "Rent is owed through the termination date, and nothing after it.",
    noChargeText: "The tenant leaves without penalty or liability for the rest of the lease, so nothing may be charged for ending early.",
    notes: [
      "The tenant still owes rent from before the termination and any damage the tenant caused.",
      "Anything the tenant leaves after the termination date counts as abandoned.",
      "Anyone living there without a right to stay must leave before the termination date; if the tenant or they don't, you may bring an eviction case.",
      "If the notice doesn't meet the law's requirements, your remedy is to ask the housing court to stop the termination.",
    ],
    scope: { leaseFrom: "2011-01-01", text: "The law covers leases made or renewed on or after January 1, 2011 for family violence, and on or after January 1, 2014 for sexual assault." },
  },

  // Rhode Island: R.I. Gen. Laws § 34-18-63 (P.L. 2026, chs. 147-148, eff. July 1, 2026), definitions § 34-18-11
  // (rilegislature.gov, read 2026-12-06).
  //   law: § 34-18-63
  //   proofs: (a)(3)(i), (ii)(A)-(C)
  //   proofLater: absent, (a)(3) (the right is conditioned on the verification)
  //   allLeave: false, statute silent; (d) "solely or jointly liable", (f) "remaining tenant" (judgment call)
  //   maxNoticeDays: (c) (vacate within 30 days of notice, or as agreed)
  //   endsText: (c)
  //   rentThrough / rentText: (d) (later of termination date and actual move-out)
  //   noChargeText: (a) ("without penalty or fees for early termination, or liability for future rent")
  //   confidential: (b)
  //   notes: (a)(1)-(2) (150 days); (e) (deposit, prepaid rent, 20 days); (f)
  //   scope: P.L. 2026, chs. 147-148 (effective July 1, 2026)
  RI: {
    law: "R.I. Gen. Laws § 34-18-63",
    proofs: {
      PROTECTION_ORDER: "Proof of a protective order",
      ORDER_PETITION: "Proof a protective order was asked for",
      POLICE_REPORT: "Proof of a police report",
      THIRD_PARTY_LETTER: "A professional's or advocate's verification",
    },
    proofNotes: {
      THIRD_PARTY_LETTER: "From a law enforcement official, attorney, health care provider, social worker, mental health counselor, therapist, or a domestic violence, sexual assault, child abuse or other victim's advocate at a nonprofit, college, university or state agency.",
    },
    maxNoticeDays: 30,
    endsText: "The tenant must move out within 30 days of the notice, or at another time you and the tenant agree on.",
    rentThrough: "LEAVE",
    rentText: "Rent is owed through the later of the termination date and the day the tenant actually moves out, and nothing after it.",
    noChargeText: "The law bars any penalty or fee for ending early and any rent for the time after.",
    confidential: true,
    notes: [
      "The tenant qualifies if the abuse, domestic violence, sexual assault or stalking happened within the last 150 days, or if something in that time, together with past abuse, makes the victim fear for their safety.",
      "The verification, the fact that someone is a victim, and the tenants' and household members' personal details, like a new address or phone number, must be kept in strict confidence.",
      "Once the tenant has turned over full possession without damage, give a statement of any deposit or prepaid rent kept, with any refund, within 20 days after the tenancy ends.",
    ],
    scope: { text: "The law took effect July 1, 2026." },
  },

  // New Hampshire: RSA 540:11-b (eff. Jan. 1, 2025); RSA 540:1-a, 540:2, 540:3 (gc.nh.gov, read 2026-12-06).
  //   law: RSA 540:11-b
  //   proofs: I(c)(1), (2)(A)-(D)
  //   proofLater: absent, I(c) ("Provided that")
  //   allLeave: false, IV (deposit stays until all tenants have vacated); statute doesn't end others' lease
  //   maxNoticeDays: III (vacate within 30 days of notice, or as agreed)
  //   endsText: III
  //   rentThrough / rentText: IV (later of termination date and actual move-out)
  //   noChargeText: statute silent on a fee (judgment call)
  //   confidential: II
  //   notes: I(a)-(b) (150 days); IV (deposit); 540:2, II(h) and 540:3, II (perpetrator co-tenant, restricted property)
  //   scope: 540:1-a, IV (exclusions); 2024, 9:2 (eff. Jan. 1, 2025)
  NH: {
    law: "RSA 540:11-b",
    proofs: {
      PROTECTION_ORDER: "Proof of a protective order",
      ORDER_PETITION: "Proof a protective order was asked for",
      POLICE_REPORT: "Proof of a police report",
      THIRD_PARTY_LETTER: "A professional's or advocate's verification",
      SELF_CERTIFICATION: "The circuit court's self-certification form",
    },
    proofNotes: {
      THIRD_PARTY_LETTER: "From a law enforcement official, victim's advocate, attorney or health care provider.",
      SELF_CERTIFICATION: "It must be the circuit court's own form, signed by the tenant.",
    },
    maxNoticeDays: 30,
    endsText: "The tenant must move out within 30 days of the notice, or at another time you and the tenant agree on.",
    rentThrough: "LEAVE",
    rentText: "Rent is owed through the later of the termination date and the day the tenant actually moves out, and nothing after it.",
    noChargeText: "The law doesn't provide for a fee or damages for ending early, so don't charge one.",
    confidential: true,
    notes: [
      "The tenant qualifies if the victim was subjected to domestic violence, sexual assault or stalking within the last 150 days, or if something in that time, together with past abuse, makes the victim fear for their safety.",
      "The deposit stays applied to the rent until every tenant has moved out, and is then returned under the usual deposit rules.",
      "On restricted property, if a tenant or occupant who stays is the accused perpetrator, you may evict that person on 7 days' notice.",
    ],
    scope: { text: "The law doesn't cover hotels, motels, vacation rentals, rooming or boarding house stays under 90 days, or a room in the owner's own single-family home without a lease." },
  },

  // Maine: 14 M.R.S. § 6002(4), § 6001(6)(B)-(D), (H); definitions § 6000 (legislature.maine.gov,
  // extracted 10/05/2026, read 2026-12-06).
  //   law: § 6002(4), § 6001(6)
  //   proofs: § 6001(6)(H)(1)-(6), list "includes, but is not limited to" (OTHER)
  //   proofLater: absent, § 6002(4) ("written notice and documentation")
  //   allLeave: false, statute silent ("the victim's tenancy", § 6002(4)); judgment call
  //   minNoticeDays: § 6002(4) (7 days; 30 for a lease of one year or more); judgment call
  //   endsText: § 6002(4), § 6001(6)(D)(1)-(2)
  //   rentThrough: omitted (notice period depends on the lease term); rentText: § 6002(4)
  //   noChargeText: statute silent on a fee (judgment call)
  //   notes: § 6001(6)(H) (perpetrator's name); § 6002(4) (prepaid month); § 6001(6)(B) (damage up to deposit); § 6001(6)(D-1) (landlord's harassment)
  ME: {
    // Reviewed 2026-12-06 (call 26): 30 days' notice for a lease of a year or more, § 6002(4).
    minNoticeDaysYearLease: 30,
    law: "14 M.R.S. § 6002(4) and § 6001(6)",
    proofs: {
      ADVOCATE_STATEMENT: "A Maine victim advocate's signed statement",
      PROFESSIONAL_STATEMENT: "A health, mental health or police statement",
      PROTECTION_ORDER: "A protection from abuse complaint or order",
      HARASSMENT_ORDER: "A harassment complaint or order",
      POLICE_REPORT: "A police report",
      CRIMINAL_CHARGE: "A criminal complaint, indictment or conviction",
      OTHER: "Other documentation of the conduct",
    },
    proofNotes: {
      ADVOCATE_STATEMENT: "Signed by a Maine-based sexual assault counselor, domestic violence advocate or victim witness advocate.",
      PROFESSIONAL_STATEMENT: "Signed by a health care provider, mental health care provider or law enforcement officer, with a license number if licensed.",
      OTHER: "The law's list of documents isn't complete; other documentation of the conduct may count.",
    },
    minNoticeDays: 7,
    endsText: "The tenancy ends 7 days after the written notice for a tenancy at will or a lease shorter than a year, or 30 days after it for a lease of a year or more.",
    rentText: "Rent is owed through the later of the day the notice period ends (7 days, or 30 for a lease of a year or more) and the day the tenant moves out, and nothing after it.",
    noChargeText: "The law doesn't provide for a fee or damages for ending early, so don't charge one.",
    notes: [
      "The documentation must include the perpetrator's name.",
      "If the tenant prepaid the rent for the month, you don't have to refund that month's rent.",
      "If the perpetrator is a tenant and the victim gives written notice of the damage and documentation within 30 days of it, the victim isn't liable for damage from the incident beyond the security deposit; you may hold the perpetrator liable.",
      "A tenant may also end the tenancy this way because of sexual harassment by the landlord or the landlord's agent.",
    ],
  },

  // Vermont: 9 V.S.A. §§ 4471-4475 (legislature.vermont.gov, read 2026-12-06).
  //   law: § 4472
  //   proofs: § 4472(b)(2)(A)-(D)
  //   proofLater: absent, § 4472(b) (notice and documentation together, 30 days before termination)
  //   allLeave: false, statute silent (judgment call)
  //   minNoticeDays: § 4472(b)
  //   endsText: § 4472(b), (c)
  //   rentThrough / rentText: § 4472(a)-(b) (termination date; "without penalty or liability")
  //   noChargeText: § 4472(a)
  //   confidential: § 4474
  //   notes: § 4472(c) (revocation); § 4472(a)(1)-(2); § 4475 (good-faith immunity)
  VT: {
    law: "9 V.S.A. § 4472",
    proofs: {
      AGENCY_RECORD: "A court, police or government agency record",
      ASSISTANCE_PROGRAM: "A victim assistance program's documentation",
      THIRD_PARTY_LETTER: "A professional's documentation",
      SELF_CERTIFICATION: "A self-certification on a standard form",
    },
    proofNotes: {
      THIRD_PARTY_LETTER: "From a legal, clerical, medical or other professional who counseled or helped the tenant, or the tenant's minor or dependent, about the abuse, sexual assault or stalking.",
      SELF_CERTIFICATION: "Signed under penalty of perjury, on a standard form adopted by a federal or state agency (such as HUD or the Department for Children and Families) or a nonprofit that supports victims.",
    },
    minNoticeDays: 30,
    endsText: "The tenancy ends on the termination date the tenant gives, at least 30 days after the notice and documentation.",
    rentThrough: "LEAVE",
    rentText: "Rent is owed through the termination date, and nothing after it.",
    noChargeText: "The tenant leaves without penalty or liability, so nothing may be charged for ending early.",
    confidential: true,
    notes: [
      "The tenant may revoke the notice in writing, and the lease stays in effect, if you haven't signed a lease with someone else by then.",
      "If the tenant hasn't moved out by the termination date and you haven't signed a lease with someone else by then, the notice is revoked and the lease stays in effect.",
    ],
  },

  // Delaware: 25 Del. C. § 5314(b)(6); definitions § 5141(9), (35); deposit § 5514(c)(3), (e)
  // (delcode.delaware.gov, read 2026-12-06).
  //   law: § 5314(b)(6), § 5514(c)(3)
  //   proofs: § 5141(9), (35) (official document such as a court order, or a reliable third-party professional)
  //   proofLater: {} (statute doesn't say when; judgment call)
  //   allLeave: false, statute silent (judgment call)
  //   minNoticeDays: omitted (the 30 days start on the first of the next month; can't be expressed); endsText: § 5314(b)
  //   rentThrough: omitted (same reason); rentText: § 5314(a)-(b)
  //   charge: § 5514(c)(3) (renovating and rerenting costs from the deposit, at most 1 month's rent); statementDays: § 5514(e) (20 days)
  //   notes: § 5141(9), (35) (victim provides the statement); § 5514(g)(1)
  DE: {
    law: "25 Del. C. § 5314(b)(6) and § 5514(c)(3)",
    proofs: {
      COURT_ORDER: "An official document, like a court order",
      THIRD_PARTY_LETTER: "A reliable professional's statement",
    },
    proofNotes: {
      THIRD_PARTY_LETTER: "From a law enforcement agency or officer, a domestic violence, domestic abuse or sexual assault service provider, or a health care provider. It's the victim's job to provide it.",
    },
    proofLater: {},
    // Reviewed 2026-12-06: § 5314(b)'s 30 days run from the first day of the next month (day 1).
    earliest: { fromNextMonth: "NOTICE", day: 30 },
    endsText: "The tenancy ends 30 days after the first day of the month following the day you get the notice (notice on January 10 ends it March 2 in most years).",
    rentThrough: { fromNextMonth: "NOTICE", day: 30 },
    rentText: "Rent is owed through the end of that 30-day period, and nothing after it.",
    charge: {
      months: 1,
      statementDays: 20,
      text: "From the security deposit only, you may keep your actual, reasonable costs of getting the home ready and renting it again, at most one month's rent. List them in the itemized deposit statement within 20 days after the tenancy ends.",
    },
    notes: [
      "Return the rest of the deposit with the itemized list within 20 days after the tenancy ends; wrongly keeping it can cost double the amount.",
    ],
  },

  // Maryland: Md. Code, Real Prop. §§ 8-5A-01 to 8-5A-06 (mgaleg.maryland.gov, read 2026-12-06).
  //   law: §§ 8-5A-02, 8-5A-03
  //   proofs: § 8-5A-03(b)(1)-(3); qualified third party § 8-5A-01(g); report contents § 8-5A-01(h)
  //   proofLater: absent, § 8-5A-03(b) (notice "shall include")
  //   allLeave: false, § 8-5A-02(a) ("the tenant's future liability"); judgment call for co-tenants
  //   maxNoticeDays: § 8-5A-02(b) (30 days to vacate)
  //   endsText: § 8-5A-02(b), (d)
  //   rentThrough / rentText: § 8-5A-02(c)(1), (c)(2)(iv)
  //   noChargeText: subtitle silent on a fee (judgment call)
  //   confidential: § 8-5A-06
  //   notes: § 8-5A-03(a) (delivery); § 8-5A-02(c)(2) (notarized early-vacate notice and landlord's statement); § 8-5A-02(d); § 8-5A-02(e)
  MD: {
    law: "Md. Code, Real Prop. §§ 8-5A-02 and 8-5A-03",
    proofs: {
      PROTECTION_ORDER: "A final protective order",
      PEACE_ORDER: "A final peace order for an act of abuse",
      THIRD_PARTY_LETTER: "A qualified third party's report",
    },
    proofNotes: {
      THIRD_PARTY_LETTER: "A qualified third party is a physician, psychologist, social worker or caseworker of a health or social services agency, or a domestic violence or sexual assault program advocate. The report is notarized, signed by the tenant or occupant under penalty of perjury, and describes the incident.",
    },
    proofWarn: {
      THIRD_PARTY_LETTER: "The report must have been signed within the 60 days before the notice, and the perpetrator's name and description must be blacked out.",
    },
    maxNoticeDays: 30,
    endsText: "The tenant has 30 days from the written notice to move out.",
    rentThrough: { earlier: ["LEAVE", { notice: 30 }] },
    rentText: "Rent is owed from the notice until the tenant moves out, at most 30 days; a tenant who leaves early without the signed, notarized notice of moving out owes the full 30 days.",
    noChargeText: "The law doesn't provide for a fee or damages for ending early, so don't charge one.",
    confidential: true,
    notes: [
      "The notice comes by first-class mail or hand delivery and must include one of the listed documents.",
      "When you get the tenant's notarized notice of moving out early, inspect and give the tenant a written statement confirming the vacancy, the rent owed and any overpayment you'll refund.",
      "If the tenant hasn't moved out within 30 days, you may, with written notice, treat the tenant as holding over or treat the notice as withdrawn and the lease in force.",
      "A tenant who is the respondent in the order stays fully liable under the lease.",
    ],
  },

  // District of Columbia: D.C. Code § 42-3505.07 (definition § 16-1001(8)) (code.dccouncil.gov, read 2026-12-06).
  //   law: § 42-3505.07
  //   proofs: (b) (order under § 16-1005), (c); qualified third party (a)(1)-(4)
  //   proofLater: absent, (d)(1) (release runs from receipt of both notice and documentation)
  //   allLeave: false, statute silent (judgment call)
  //   maxNoticeDays: (d)(1) (release 14 days after receipt of notice and documentation)
  //   endsText: (d)
  //   rentThrough / rentText: (f) (earlier of a new tenancy and 14 days after the request)
  //   noChargeText: (f) ("Notwithstanding any penalty"); § 2-1402.21(f)(3)(B)
  //   notes: (e) (90 days); (g) (earlier debts, deposit rules)
  DC: {
    law: "D.C. Code § 42-3505.07",
    proofs: {
      PROTECTION_ORDER: "A civil protection order",
      THIRD_PARTY_LETTER: "A qualified third party's signed record",
    },
    proofNotes: {
      PROTECTION_ORDER: "An order issued on a petition filed by or for the tenant.",
      THIRD_PARTY_LETTER: "It shows the tenant reported the offense to a law enforcement officer, a D.C. Housing Authority public safety officer, a health professional or a domestic violence counselor, acting in that role.",
    },
    maxNoticeDays: 14,
    endsText: "The tenant is released 14 days after you receive both the written notice and the document, or when a new tenancy starts, if that's sooner.",
    rentThrough: { notice: 14 },
    rentText: "Rent is owed, prorated, through 14 days after the request, or through the day a new tenant's tenancy starts if that's sooner.",
    noChargeText: "No penalty in the lease may be charged for ending early.",
    notes: [
      "The request must come within 90 days of the act reported in the order or to the third party.",
      "The tenant still owes unpaid rent and other sums from before the lease ended, and the usual deposit rules apply.",
    ],
  },

  // Hawaii: HRS § 521-80 (definition § 521-79) (saved official copy of capitol.hawaii.gov hrscurrent,
  // 2026-10-17; read 2026-12-06).
  //   law: § 521-80
  //   proofs: (a)(1)-(3); written statement (a) on each
  //   proofLater: absent, (a) ("shall be accompanied by")
  //   allLeave: false, (c)
  //   minNoticeDays: (a) (at least 14 days before the termination date)
  //   endsText: (a) (also no more than 104 days from the most recent act), (b)
  //   rentThrough / rentText: (a), (b)
  //   noChargeText: (a), (d)(2)
  //   confidential: (d)(3)
  //   notes: (d)(1), (c) (deposit and prepaid rent); (c) (other tenants' ability to pay); (e) (perpetrator on the lease); (a) (90 days)
  //   scope: (a) (term of one year or less)
  HI: {
    law: "HRS § 521-80",
    proofs: {
      COURT_DOCUMENT: "A certified order or criminal case papers",
      PROGRAM_LETTER: "A victim services program's documentation",
      THIRD_PARTY_LETTER: "A professional's documentation",
    },
    proofNotes: {
      COURT_DOCUMENT: "Certified or exemplified restraining orders, injunctions against harassment, or documents from criminal cases. The tenant must also give a written statement that the abuser knows where the victim lives, unless the abuser lives in the same unit.",
      PROGRAM_LETTER: "From a victim services organization or domestic violence program, agency, shelter or safe house. The tenant must also give a written statement that the abuser knows where the victim lives, unless the abuser lives in the same unit.",
      THIRD_PARTY_LETTER: "From a medical professional, mental health provider, attorney, advocate, social worker or member of the clergy the victim went to for help. The tenant must also give a written statement that the abuser knows where the victim lives, unless the abuser lives in the same unit.",
    },
    minNoticeDays: 14,
    // Reviewed 2026-12-06: § 521-80(a) counts from the most recent act.
    actDate: { beforeNotice: 90, endWithin: 104 },
    endsText: "The tenancy ends on the date in the notice, at least 14 days after the notice and no more than 104 days after the most recent act of domestic violence.",
    rentThrough: "LEAVE",
    rentText: "Rent is owed through the early termination date, plus anything owed before it, paid on or before that date.",
    noChargeText: "The law bars any fee or penalty for ending early and any rent for the time after.",
    confidential: true,
    notes: [
      "The violence must have happened within the 90 days before the notice, to the tenant or an immediate family member living there.",
      "After the tenant moves out, return a prorated share of the deposit and prepaid rent; with other tenants staying, you may wait until the lease ends for everyone, and the shares are equal unless a court or written agreement says otherwise.",
      "The others' lease continues if they show they can pay the rent; if they can't, you may end it with notice at least 14 days before the termination date, without penalty or fees.",
      "If the abuser is on the lease, you may hold them liable for all future rent or end their tenancy on at least 5 days' written notice.",
    ],
    scope: { maxTermMonths: 12, text: "The law covers rental agreements of one year or less." },
  },

  // Louisiana: La. R.S. 9:3261.1 (domestic abuse, stalking, cyberstalking) and 9:3261.2 (sexual assault)
  // (legis.la.gov, read 2026-12-06).
  //   law: 9:3261.1, 9:3261.2
  //   proofs: 9:3261.1(B)(7), (H); 9:3261.2(A)(2), (D) ("exclusively confined" to these two)
  //   proofLater: absent, 9:3261.1(E)(2), 9:3261.2(B)(2)
  //   allLeave: true, 9:3261.1(F)(3), 9:3261.2(C)(3)
  //   maxNoticeDays: 9:3261.1(F)(1), 9:3261.2(C)(1) (agreed date within 30 days of the written request)
  //   endsText: same
  //   rentThrough / rentText: 9:3261.1(F)(1)-(2), 9:3261.2(C)(1)-(2) (judgment call: earlier of the agreed date and 30 days)
  //   noChargeText: (F)(2), (C)(2) ("liable only for rent ... and any previous obligations"); judgment call
  //   notes: (E)(2), (B)(2) (30 / 60 days); (E)(3), (B)(3) (offender access); (E)(5) (name and address); (F)(2), (C)(2) (payment, deposit)
  //   scope: 9:3261.1(A) (6+ units; not 10 or fewer with owner living there)
  LA: {
    law: "La. R.S. 9:3261.1 and 9:3261.2",
    proofs: {
      CERTIFICATION: "The law's certification form",
      PROTECTION_ORDER: "A Uniform Abuse Prevention Order",
    },
    proofNotes: {
      CERTIFICATION: "The Certification of Domestic Abuse or of Sexual Assault, signed under oath by a qualified third party: for domestic abuse or stalking, a licensed clinical social worker at a state-contracted shelter, a licensed professional counselor, or the prosecutor or investigating officer on the case; for sexual assault, a sexual assault center's program director, a licensed sexual assault advocate, the provider who did the forensic exam, or the prosecutor or investigating officer on the case.",
    },
    proofWarn: {
      CERTIFICATION: "Domestic abuse must have happened on the leased premises within the past 30 days; sexual assault in Louisiana within the past 60 days, after the lease was signed.",
      PROTECTION_ORDER: "Domestic abuse must have happened on the leased premises within the past 30 days; sexual assault in Louisiana within the past 60 days, after the lease was signed.",
    },
    allLeave: true,
    maxNoticeDays: 30,
    endsText: "The whole lease ends on a date you and the tenant agree on, within 30 days of the written request; the tenant must be out by then.",
    rentThrough: { earlier: ["LEAVE", { notice: 30 }] },
    rentText: "Rent is owed through the agreed termination date, plus anything owed before it, paid on or before the day the tenant moves out.",
    noChargeText: "The law makes the tenant liable only for rent through the termination date and earlier debts, so nothing may be charged for ending early.",
    notes: [
      "The tenant must also state in writing that they won't knowingly let the offender back in, and for domestic abuse you may ask in writing for the offender's name and address.",
      "Stalking that didn't happen on the premises needs the tenant's written statement of why living there is a danger; so does sexual assault that didn't happen there.",
      "You may keep the deposit only for the usual reasons the deposit law allows.",
      "With the documentation, a court can order the immediate eviction of every tenant after the agreed date, or of a tenant who is the named offender.",
    ],
    scope: { text: "For domestic abuse and stalking, the law covers only buildings of six or more homes, and not one of ten or fewer where the owner lives. For sexual assault, any building." },
  },

  // North Carolina: N.C. Gen. Stat. § 42-45.1 (definition § 42-40(4); deposit § 42-51(a)(3))
  // (ncleg.gov, read 2026-12-06).
  //   law: § 42-45.1
  //   proofs: (a)(i)-(iii); safety plan (a) on each
  //   proofLater: absent, (a) ("shall be accompanied by")
  //   allLeave: false, (c)
  //   minNoticeDays: (a) (at least 30 days after the landlord's receipt)
  //   endsText: (a)
  //   rentThrough / rentText: (b)
  //   noChargeText: (b); § 42-51(a)(3)
  //   notes: (a) (receipt); (b) (14 days before occupancy); (c) (perpetrator)
  NC: {
    law: "N.C. Gen. Stat. § 42-45.1",
    proofs: {
      PROTECTION_ORDER: "A protective order (not ex parte)",
      CRIMINAL_ORDER: "A criminal no-contact order",
      ACP_CARD: "An Address Confidentiality Program card",
    },
    proofNotes: {
      PROTECTION_ORDER: "For domestic violence or sexual assault, the notice also needs a safety plan dated during this tenancy, from a qualifying domestic violence or sexual assault program, recommending relocation.",
      CRIMINAL_ORDER: "For domestic violence or sexual assault, the notice also needs a safety plan dated during this tenancy, from a qualifying domestic violence or sexual assault program, recommending relocation.",
      ACP_CARD: "Issued to the victim or a minor in the household. For domestic violence or sexual assault, the notice also needs a safety plan dated during this tenancy, from a qualifying domestic violence or sexual assault program, recommending relocation.",
    },
    minNoticeDays: 30,
    endsText: "The tenancy ends on the date in the notice, at least 30 days after you receive it.",
    rentThrough: "LEAVE",
    rentText: "Rent is owed, prorated, through the termination date, paid when the lease would have had it due, and nothing after it.",
    noChargeText: "The tenant isn't liable for any other rent or fees due only to ending early, and the deposit can't be used for losses from the early end.",
    notes: [
      "Count the 30 days from the date you received the notice.",
      "If the tenant ends the lease 14 days or more before moving in, nothing may be charged.",
      "A perpetrator kept out of the home by court order stays liable with the other tenants for rent and damage.",
    ],
  },

  // South Carolina: S.C. Code Ann. § 27-40-350, definitions § 27-40-210(19)-(20) (2026 Act No. 184, eff. May 18, 2026)
  // (scstatehouse.gov, read 2026-12-06).
  //   law: § 27-40-350
  //   proofs: § 27-40-210(20) and § 27-40-350(B) (restraining order, order of protection, conviction)
  //   proofLater: absent, (B) ("must be accompanied by")
  //   allLeave: false, (C)
  //   minNoticeDays: (B) (at least 30 days after receipt, unless the landlord consents in writing to earlier)
  //   endsText: (B), (D)(1)
  //   rentThrough / rentText: (B), (C)
  //   noChargeText: (A)(2), (B)
  //   notes: § 27-40-210(20) (both on the lease); (A)(1), (B) (60 days); (A)(2) (deposit, damage); (C) (co-tenants, perpetrator)
  //   scope: 2026 Act No. 184, SECTION 3 (effective May 18, 2026)
  SC: {
    law: "S.C. Code Ann. § 27-40-350",
    proofs: {
      PROTECTION_ORDER: "A restraining order or order of protection",
      CONVICTION: "The perpetrator's conviction",
    },
    minNoticeDays: 30,
    endsText: "The tenancy ends on the date in the notice, at least 30 days after you receive it, unless you agree in writing to an earlier date.",
    rentThrough: "LEAVE",
    rentText: "Rent and other amounts are owed through the termination date, and nothing after it.",
    noChargeText: "The law bars any fee or penalty for ending early.",
    notes: [
      "The law applies only when the victim and the perpetrator are both on the lease, and the notice must come within 60 days of the incident; you can't make the tenant leave before those 60 days are up.",
      "The tenant stays liable for damage they caused, and you don't have to return a deposit until the lease's end date.",
      "The other tenants stay responsible for the full rent for the rest of the lease.",
      "If the perpetrator is the only tenant left, you may end the lease on 5 days' written notice and collect actual damages from them.",
    ],
    scope: { text: "The law took effect May 18, 2026." },
  },

  // Virginia: Va. Code Ann. § 55.1-1236 (law.lis.virginia.gov, read 2026-12-06).
  //   law: § 55.1-1236
  //   proofs: (A)(1)-(3), (B)
  //   proofLater: absent, (B) ("shall also provide")
  //   allLeave: false, (E)
  //   minNoticeDays / maxNoticeDays: (B) (effective 28 days after service)
  //   endsText: (B)
  //   rentThrough / rentText: (C)
  //   noChargeText: (D)
  //   notes: (A)(1)-(3) (during the lease; order still in effect); (A)(3) (one later lease); (E)
  VA: {
    law: "Va. Code Ann. § 55.1-1236",
    proofs: {
      PROTECTION_ORDER: "A protective order",
      CONVICTION: "A conviction order",
      CRIMINAL_CHARGE: "A warrant, summons, information or indictment",
    },
    proofWarn: {
      PROTECTION_ORDER: "The order must have been issued during this lease and still be in effect when the notice is given.",
      CONVICTION: "The order must have been entered during this lease or the one before it.",
      CRIMINAL_CHARGE: "It must have been issued during this lease.",
    },
    minNoticeDays: 28,
    maxNoticeDays: 28,
    endsText: "The tenancy ends 28 days after the tenant serves the written notice.",
    rentThrough: { notice: 28 },
    rentText: "Rent is owed through the termination date, when the lease has it due.",
    noChargeText: "The law bars liquidated damages for ending early.",
    notes: [
      "The other tenants stay responsible for the rent for the rest of the lease.",
      "If the perpetrator is the only tenant left, you may end the lease and collect actual damages from them.",
    ],
  },

  // Guam: 21 GCA §§ 48501-48506 (Compiler of Laws, Title 21 Ch. 48 PDF, COL 2026-04-23, read 2026-12-06).
  //   law: § 48501
  //   proofs: § 48501(b)(1)-(3)
  //   proofLater: absent, § 48501(a)
  //   allLeave: false, § 48501(d)
  //   endsText: § 48501(a) (no notice period)
  //   rentThrough / rentText: § 48501(a), (c)
  //   charge: § 48501(c) (one month's rent after vacating, due within 90 days)
  //   confidential: § 48505(a)
  //   notes: § 48501(c) (earlier debts); § 48502(b) (damage beyond deposit); § 48505(b) (verify); § 48506(a) (false notice)
  //   scope: P.L. 35-093:3 (compiler's note)
  GU: {
    law: "21 GCA § 48501",
    proofs: {
      POLICE_REPORT: "A police report from the prior 30 days",
      PROTECTION_ORDER: "A valid restraining or protective order",
      THIRD_PARTY_LETTER: "A medical or mental health professional's statement",
    },
    proofNotes: {
      THIRD_PARTY_LETTER: "From a licensed medical or mental health professional who examined or consulted with the victim.",
    },
    proofWarn: {
      POLICE_REPORT: "The report must have been written within the 30 days before it's given to you.",
      THIRD_PARTY_LETTER: "The statement must have been written within the 30 days before it's given to you.",
    },
    endsText: "The tenancy ends when the tenant moves out after giving the written notice and evidence.",
    rentThrough: "LEAVE",
    rentText: "Rent is owed through the move-out date.",
    charge: {
      months: 1,
      dueDays: 90,
      text: "The tenant owes one month's rent for the time after moving out, due within 90 days after the move-out; after that, nothing more may be charged for ending early.",
    },
    confidential: true,
    notes: [
      "The tenant still owes unpaid rent and other amounts from before the notice.",
      "If the abuser is a tenant and the victim gives written notice of the damage and evidence within 30 days of it, the victim isn't liable for damage from the incident beyond the security deposit.",
      "You may contact the source of the evidence to check it; that isn't a forbidden disclosure.",
    ],
    scope: { text: "The law covers all residential leases, including renewals and extensions." },
  },
  // Read on Lexis in Chrome 2026-12-06 (research in ~/dv-rules-research/GA.md, TN.md, VI.md).
  // GA: O.C.G.A. § 44-7-23. Proofs (a), (c); 30 days fixed (b); rent prorated (d); no fee (d);
  // co-tenants: silent, so only the victim (cautious); scope: 2018 Act (family violence), 2021 Act.
  GA: {
    law: "O.C.G.A. § 44-7-23",
    proofs: {
      PROTECTION_ORDER: "A family violence or stalking protective order",
      TEMP_ORDER_AND_POLICE: "A temporary protective order and police report",
      CRIMINAL_ORDER: "A criminal court's release or probation order",
    },
    proofNotes: {
      PROTECTION_ORDER: "A protective order issued after a hearing the respondent attended or had notice of, protecting the tenant or the tenant's minor child.",
      TEMP_ORDER_AND_POLICE: "An ex parte temporary protective order counts only with a copy of a police report showing a basis for it.",
      CRIMINAL_ORDER: "A pretrial release order after an arrest, or a probation order after a conviction or plea, for family violence or stalking.",
    },
    minNoticeDays: 30,
    maxNoticeDays: 30,
    endsText: "The lease ends 30 days after the tenant's written notice; the tenant may stay until then.",
    rentThrough: { notice: 30 },
    rentText: "Rent is owed prorated to the day the termination takes effect, paid when the lease would have it due, plus anything already owed.",
    noChargeText: "The tenant isn't liable for any other fees, rent or damages because of the early ending.",
    notes: [
      "If the notice comes 14 or more days before the tenant moves in, nothing at all may be charged.",
      "The law can't be waived or changed by the lease.",
    ],
    scope: { leaseFrom: "2021-07-01", text: "This lease began before July 1, 2021: the right covers it only for a family violence protective order (leases from July 1, 2018), unless it was renewed or changed on or after July 1, 2021." },
  },
  // TN: Tenn. Code Ann. §§ 66-28-205 and 66-7-112 (same text; every county). Proofs (b)(1)(C),
  // 60 days (b)(2); agreed date within 30 days (b)(1)(B), (b)(4); full month's rent (c);
  // co-tenants stay bound (d)(1); confidentiality (b)(3); leases from July 1, 2021 (b)(1).
  TN: {
    law: "Tenn. Code Ann. §§ 66-28-205, 66-7-112",
    proofs: {
      PROTECTION_ORDER: "An order of protection",
      CRIMINAL_CHARGE: "Documents showing a criminal charge",
    },
    proofNotes: {
      PROTECTION_ORDER: "A valid order of protection issued or extended after a hearing where the court found the tenant or a family member in the household is a victim.",
      CRIMINAL_CHARGE: "Documents showing a criminal charge of domestic abuse, sexual assault or stalking, based on a police report.",
    },
    proofWarn: {
      PROTECTION_ORDER: "The document must be dated no more than 60 days before the notice.",
      CRIMINAL_CHARGE: "The document must be dated no more than 60 days before the notice.",
    },
    maxNoticeDays: 30,
    endsText: "The tenancy ends on a release date you and the tenant agree on, within 30 days after the notice; the tenant moves out within 30 days unless you agree otherwise.",
    rentThrough: { endOfMonth: "LEAVE" },
    rentText: "Rent is owed for the full month in which the tenancy ends, plus anything already owed then.",
    noChargeText: "The tenant isn't liable for future rent or early termination penalties or fees.",
    confidential: "Unless the law or a court requires it, you may not reveal anything that could be used to find the former tenant or their household (a home or work address, phone number or Social Security number) without the tenant's written consent.",
    notes: [
      "Other tenants on the lease stay bound by it.",
      "Only the move-out timing can be changed by agreement; the rest can't be waived.",
    ],
    scope: { leaseFrom: "2021-07-01", text: "This lease began before July 1, 2021: the right covers it only if it was renewed on or after that date." },
  },
  // VI: 28 V.I.C. § 753. Police report within 90 days, 14 days' notice giving the date (a)(2);
  // no fee, no damage after release (a)(3); co-tenants stay bound, deposit to the victim (a)(4).
  VI: {
    law: "28 V.I.C. § 753",
    proofs: {
      POLICE_REPORT: "A police report",
    },
    proofWarn: {
      POLICE_REPORT: "The police report must have been written in the 90 days before the notice.",
    },
    proofsHelp: "The law covers a tenant leaving for fear of imminent danger to themselves or their children.",
    minNoticeDays: 14,
    endsText: "The tenancy ends on the termination date the tenant's notice gives, at least 14 days after it.",
    rentThrough: "LEAVE",
    rentText: "Rent is owed through the termination date, with no further obligation after it.",
    noChargeText: "The tenant can't be charged any fee just for ending the lease. Your losses from the early ending (unpaid rent, fees, repairs, rent breaks) can be claimed from the person named in a court order as the abuser.",
    notes: [
      "Other tenants on the lease stay bound by it.",
      "Return the security deposit to the tenant when the lease ends; you may keep it only for damage not caused by the domestic violence.",
      "The tenant isn't liable for damage to the home after the release date.",
    ],
  },
  // OK: 41 O.S. § 111(F), read 2026-12-06 in the Legislature's Title 41 file (research in
  // ~/dv-rules-research/OK.md). Notice and a protective order within 30 days of the incident
  // unless waived; "without penalty" (no fee); silent on the end date, rent and co-tenants
  // (cautious: ends on the move-out the notice gives, rent to then, only the victim released).
  OK: {
    law: "41 O.S. § 111(F)",
    proofs: { PROTECTION_ORDER: "A protective order" },
    proofNotes: { PROTECTION_ORDER: "A protective order for an incident of domestic violence, sexual violence or stalking." },
    proofWarn: { PROTECTION_ORDER: "The notice and the order must come within 30 days of the incident, unless you waive that." },
    endsText: "The law sets no notice period: the lease ends when the tenant moves out under the notice.",
    rentThrough: "LEAVE",
    rentText: "Rent is owed through the move-out date, plus anything already owed.",
    noChargeText: "The tenant ends the lease without penalty: no early-termination fee, reletting charge or rent for the rest of the term.",
    notes: [
      "You can't refuse to rent to someone, or retaliate against them, because they ended a lease this way.",
    ],
  },
};

// The place's rule, with the route the notice picked (terms.variant) applied.
const victimRule = (state, terms = null) => {
  const r = RULES[state];
  if (!r) return null;
  const v = terms?.variant && r.variants?.[terms.variant];
  if (!v) return r;
  const { notesFirst, ...rule } = v.rule;
  return { ...r, ...rule, notes: [...(notesFirst || []), ...(rule.notes || r.notes || [])] };
};

const ymd = (d) => (d == null ? null : (d instanceof Date ? d.toISOString() : String(d)).slice(0, 10));
const addDays = (date, n) => {
  const d = new Date(`${ymd(date)}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
};
// The last day of the month `plus` months after the date's month.
// The last day of the rent period holding `date` (rent due on `dueDay`), N periods on.
const periodEnd = (date, dueDay, plus = 0) => {
  const d = new Date(`${ymd(date)}T00:00:00Z`);
  const due = (y, m) => new Date(Date.UTC(y, m, Math.min(dueDay || 1, new Date(Date.UTC(y, m + 1, 0)).getUTCDate())));
  let y = d.getUTCFullYear(), m = d.getUTCMonth();
  if (due(y, m) <= d) m += 1;
  const next = due(y, m + plus);
  return addDays(next, -1);
};
const endOfMonth = (date, plus = 0) => {
  const d = new Date(`${ymd(date)}T00:00:00Z`);
  return new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1 + plus, 0)).toISOString().slice(0, 10);
};

// The tenants who stay: still bound, not guarantors, not this tenant, and not
// already leaving.
function othersWhoStay(lease, tenantId) {
  return (lease.leaseTenants || []).filter((lt) => lt.tenantId !== tenantId && lt.role !== "GUARANTOR" && !lt.leftOn);
}

// A rentThrough expression worked out from the notice's dates (null while one is missing).
function throughDate(expr, t) {
  if (!expr) return null;
  if (expr === "LEAVE") return t.leaveDate || null;
  if (expr === "PROOF") return t.proofReceivedOn || t.leaveDate || null;
  if (expr.periodEnd) {
    const from = expr.periodEnd === "NOTICE" ? t.noticeDate : t.leaveDate;
    return from ? periodEnd(from, t.dueDay, expr.plus || 0) : null;
  }
  if (expr.fromNextMonth) return t.noticeDate ? addDays(endOfMonth(t.noticeDate), expr.day) : null;
  if (expr.notice != null) return t.noticeDate ? addDays(t.noticeDate, expr.notice) : null;
  if (expr.leave != null) return t.leaveDate ? addDays(t.leaveDate, expr.leave) : null;
  if (expr.endOfMonth) {
    const from = expr.endOfMonth === "NOTICE" ? t.noticeDate : t.leaveDate;
    return from ? endOfMonth(from, expr.plus || 0) : null;
  }
  const parts = (expr.later || expr.earlier || []).map((e) => throughDate(e, t));
  if (!parts.length || parts.some((d) => !d)) return null;
  return parts.sort()[expr.later ? parts.length - 1 : 0];
}

// What the law means for this notice: { soleTenant (the tenancy ends: no one
// else stays, or the law ends it for all), chargeLimit, statementBy, dueBy,
// proofDueBy, depositToVictim, rentThrough, earliestEnd }.
function victimOutcome(addendum, lease) {
  const t = { ...(addendum.terms || {}), dueDay: lease.rentDueDay || 1 };
  const rule = victimRule(lease.property?.state, t);
  if (!rule) return null;
  const soleTenant = Boolean(rule.allLeave) || othersWhoStay(lease, t.tenantId).length === 0;
  const rent = Number(lease.monthlyRent) || 0;
  const c = rule.charge;
  const may = c && (soleTenant || !rule.noChargeIfOthersStay);
  return {
    soleTenant,
    allLeave: Boolean(rule.allLeave),
    chargeLimit: may ? Math.round(rent * c.months * 100) / 100 : 0,
    statementBy: may && c.statementDays && t.leaveDate ? addDays(t.leaveDate, c.statementDays) : null,
    dueBy: may && c.dueDays && t.leaveDate ? addDays(t.leaveDate, c.dueDays) : null,
    proofDueBy:
      t.proofKind === "NOT_YET"
        ? rule.proofLater?.requestDays && t.proofRequestedOn
          ? addDays(t.proofRequestedOn, rule.proofLater.requestDays)
          : rule.proofLater?.afterNoticeDays && t.noticeDate
            ? addDays(t.noticeDate, rule.proofLater.afterNoticeDays)
            : rule.proofLater?.afterLeaveDays && t.leaveDate
              ? addDays(t.leaveDate, rule.proofLater.afterLeaveDays)
              : null
        : null,
    depositToVictim: !soleTenant && Boolean(rule.fullDepositIfResponsibleOnLease) && t.responsibleOnLease === true,
    rentThrough: throughDate(rule.rentThrough, t),
    earliestEnd: (() => {
      if (rule.earliest) return throughDate(rule.earliest, t);
      const yearLease = lease.startDate && lease.endDate && new Date(lease.endDate) - new Date(lease.startDate) >= 364 * 86400000;
      const days = (yearLease && rule.minNoticeDaysYearLease) || rule.minNoticeDays;
      return days && t.noticeDate ? addDays(t.noticeDate, days) : null;
    })(),
    latestEnd: [rule.maxNoticeDays && t.noticeDate ? addDays(t.noticeDate, rule.maxNoticeDays) : null, rule.actDate && t.actDate ? addDays(t.actDate, rule.actDate.endWithin) : null].filter(Boolean).sort()[0] || null,
    actBy: rule.actDate && t.noticeDate ? addDays(t.noticeDate, -rule.actDate.beforeNotice) : null,
  };
}

// Tenants whose recorded notice makes where they went confidential (the
// law bars telling anyone, other tenants included): ids from a lease's signed addenda.
const confidentialTenants = (addenda = []) => [...new Set(addenda.filter((a) => a.kind === "VICTIM_NOTICE" && a.stage === "SIGNED" && a.terms?.tenantId).map((a) => a.terms.tenantId))];

// Places where only a court decides (no notice to record; 2026-12-06): the
// right exists, so the portal still offers it (Taylor, 2026-12-10).
const COURT_DECIDED = ["IL", "MO", "WY"];

module.exports = { COURT_DECIDED, RULES, victimRule, victimOutcome, othersWhoStay, addDays, throughDate, periodEnd, confidentialTenants };
