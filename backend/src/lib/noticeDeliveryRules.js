// Formal notices' delivery, per place (Notifications part 4 research,
// 2026-12-11): how a landlord's rent increase notice, nonrenewal notice (not
// renewing a lease, or ending a month-to-month tenancy) and balance notice (a
// notice of rent and charges owed, not an eviction demand) may be delivered,
// and whether e-mail and the tenant portal count as delivery or are only a
// courtesy copy. Drawn from the place's VERIFIED clause-library rows and the
// statute reads in ~/notice-delivery-research/reads-1.md and reads-2.md
// (research table: docs/notice-delivery-research.md). Where a point is for the
// courts, or a source couldn't be reached, the entry takes the cautious course.
// Read the statute before changing an entry. Data only.
//
// methods: { list: ways the law lets a landlord deliver a written notice
//   (IN_HAND, LEFT_WITH_ADULT, FIRST_CLASS, CERTIFIED, POSTING_AND_MAIL,
//   POSTING; where the law is silent, the safe course), mailDays: days added
//   when mailed or null, text, cite }.
// email: { status: ALLOWED | BY_AGREEMENT | NOT_ALLOWED | SILENT, where
//   NOT_ALLOWED and SILENT mean e-mail delivers none of these three notices;
//   agreement: null | LEASE_TERM | SEPARATE_SIGNED | TENANT_CONSENT;
//   paperOnRequest: the tenant may ask for paper or stop dealing
//   electronically; proof: the sender must keep proof of sending or receipt;
//   text, cite, quote }.
// notices.RENT_INCREASE / NONRENEWAL / BALANCE: { email: COUNTS (e-mail
//   delivers it, given the agreement when status is BY_AGREEMENT) | COURTESY
//   (deliver on paper; e-mail is a copy) | NOT_APPLICABLE (not offered),
//   methods (optional override of methods.list), form (optional required
//   contents or form), text, cite }.
// lateFee: { noticeRequired, text, cite }. courts: a point only courts settle,
//   with the cautious course. text, form and courts are shown to landlords.
module.exports = {
  "AK": {
    "methods": {
      "list": [
        "IN_HAND",
        "POSTING",
        "CERTIFIED"
      ],
      "mailDays": 3,
      "text": "Alaska's landlord-tenant law sets no delivery method for most notices; hand it to the tenant or send it by certified mail. A notice ending the tenancy is a notice to quit: deliver it to the tenant, leave it at the home if the tenant is away, or send it by registered or certified mail, and add three days to its period when you mail it.",
      "cite": "AS 09.45.100(c); AS 09.45.090(c)"
    },
    "email": {
      "status": "BY_AGREEMENT",
      "agreement": "LEASE_TERM",
      "paperOnRequest": true,
      "proof": false,
      "text": "E-mail counts as a written notice only where you and the tenant have agreed to deal electronically, best shown by an e-mail notice clause in the lease, and the tenant can print or save it. The tenant may stop dealing electronically for later matters. A notice to quit, including the 30-day notice ending a month-to-month tenancy, goes by the methods the law names.",
      "cite": "AS 09.80.020(b)-(c); AS 09.80.050(b)(2), (c); AS 09.80.010(c)(1)(B)",
      "quote": "This chapter applies only to transactions between parties each of whom has agreed to conduct transactions by electronic means"
    },
    "notices": {
      "RENT_INCREASE": {
        "email": "COUNTS",
        "text": "Alaska sets no rent-increase notice period, cap or limit on how often. The safe course is written notice at least 30 days before the rent due date the new rent starts, the same notice that ends a month-to-month tenancy.",
        "cite": "AS 34.03.290(b)"
      },
      "NONRENEWAL": {
        "email": "COURTESY",
        "methods": [
          "IN_HAND",
          "POSTING",
          "CERTIFIED"
        ],
        "form": "State the reason for ending the tenancy, the date and time the tenancy ends, a direction to leave by then, and a warning that you may go to court if the tenant doesn't.",
        "text": "A fixed-term lease ends on its date without notice. A month-to-month tenancy ends by written notice at least 30 days before the rent due date named in the notice; week to week, 14 days while rent is current. This is a notice to quit: deliver it in hand, leave it at the home if the tenant is away, or send it by registered or certified mail (add three days when mailed).",
        "cite": "AS 34.03.290(a)-(c); AS 09.45.090(a)(2)(F), (c); AS 09.45.100(c); AS 09.45.105"
      },
      "BALANCE": {
        "email": "COUNTS",
        "text": "A statement of rent and charges owed has no set delivery method; e-mail counts where the tenant agreed to deal electronically. Leave late fees out of a seven-day nonpayment notice.",
        "cite": "AS 09.80.020(b)"
      }
    },
    "lateFee": {
      "noticeRequired": false,
      "text": "No notice is required before a late fee. Alaska's courts allow a late fee only if the lease provides for it, so put it in the lease.",
      "cite": "AS 34.03"
    },
    "courts": "Whether a no-fault notice ending a month-to-month tenancy is an eviction notice the electronic-transactions law excludes is for the courts; deliver it on paper."
  },
  "AL": {
    "methods": {
      "list": [
        "IN_HAND",
        "FIRST_CLASS"
      ],
      "mailDays": 3,
      "text": "Hand the notice to the tenant or mail it with postage prepaid to the tenant's last known home; a mailed notice counts as received three days after mailing. That rule doesn't cover a notice ending the tenancy: deliver that one in hand or by mail you can prove.",
      "cite": "Ala. Code § 35-9A-144(c), (e)"
    },
    "email": {
      "status": "BY_AGREEMENT",
      "agreement": "LEASE_TERM",
      "paperOnRequest": true,
      "proof": false,
      "text": "E-mail counts only where you and the tenant have each agreed to deal electronically, best shown by an e-mail notice clause in the lease. It can't replace a method another law names, and it doesn't cover notices of default, eviction or the right to cure for the tenant's home.",
      "cite": "Ala. Code §§ 8-1A-5(b), 8-1A-3(c)(2)b., 8-1A-8(b)(2)",
      "quote": "applies only to transactions between parties each of which has agreed to conduct transactions by electronic means"
    },
    "notices": {
      "RENT_INCREASE": {
        "email": "COUNTS",
        "text": "Alabama sets no notice period or limit for rent increases. Rent changes by agreement, at renewal, or on a new period after a proper notice ending the tenancy.",
        "cite": "Ala. Code § 35-9A-441"
      },
      "NONRENEWAL": {
        "email": "COURTESY",
        "text": "A fixed-term lease needs no notice to end. A periodic tenancy ends by written notice at least 30 days before the periodic rental date named in the notice; week to week, at least seven days before the end date. Deliver it in hand or by mail you can prove.",
        "cite": "Ala. Code § 35-9A-441(a)-(b)"
      },
      "BALANCE": {
        "email": "COURTESY",
        "text": "A notice of rent and late fees owed that puts the tenant on notice of a default to cure is outside the e-mail law: deliver it on paper, in hand or by mail.",
        "cite": "Ala. Code §§ 8-1A-3(c)(2)b., 35-9A-421(b)"
      }
    },
    "lateFee": {
      "noticeRequired": false,
      "text": "No notice is required before a late fee, and there's no cap or grace period. State the fee in the lease. The seven-business-day nonpayment notice may include late fees owed.",
      "cite": "Ala. Code § 35-9A-421(b)"
    },
    "courts": "Whether a no-fault notice ending a tenancy is an eviction notice outside the e-mail law is for the courts; deliver it on paper."
  },
  "AR": {
    "methods": {
      "list": [
        "IN_HAND",
        "CERTIFIED"
      ],
      "mailDays": null,
      "text": "A notice counts as received when it comes to the tenant's attention, or when it's handed to the tenant or sent by registered or certified mail to the address the tenant gave for notices (or the last known home). Proof of that mailing is notice without proof of receipt.",
      "cite": "Ark. Code Ann. § 18-17-303(b)"
    },
    "email": {
      "status": "BY_AGREEMENT",
      "agreement": "LEASE_TERM",
      "paperOnRequest": true,
      "proof": false,
      "text": "E-mail counts as written where you and the tenant agreed to deal electronically (the lease's e-mail notice clause shows it) and the tenant can print or save it. Either side may stop for later matters. An e-mail is received when it actually comes to the tenant's attention, so keep proof; it doesn't have the built-in receipt that hand delivery or certified mail has.",
      "cite": "Ark. Code Ann. §§ 25-32-105(b), 18-17-303(b)",
      "quote": "Whether the parties agree to conduct a transaction by electronic means is determined from the context and surrounding circumstances, including the parties' conduct"
    },
    "notices": {
      "RENT_INCREASE": {
        "email": "COUNTS",
        "text": "No law sets a rent-increase notice period. For a month-to-month tenancy, use the notice that ends it: written, at least 30 days before the end date named (week to week, 7 days). During a declared emergency and 30 days after, a rent increase over 10% needs added costs to justify it.",
        "cite": "Ark. Code Ann. §§ 18-17-704(a)-(b), 4-88-303"
      },
      "NONRENEWAL": {
        "email": "COURTESY",
        "text": "There's no duty to give notice that you won't renew a fixed-term lease. A month-to-month tenancy ends by written notice at least 30 days before the end date named (week to week, 7 days). Deliver it in hand or by certified mail so you can prove it arrived.",
        "cite": "Ark. Code Ann. §§ 18-17-704(a)-(b), 18-17-303(b)"
      },
      "BALANCE": {
        "email": "COUNTS",
        "text": "A statement of rent and charges owed may go by e-mail where the tenant agreed to deal electronically. Late charges count as rent under Arkansas's act.",
        "cite": "Ark. Code Ann. §§ 25-32-105(b), 18-17-301(10)"
      }
    },
    "lateFee": {
      "noticeRequired": false,
      "text": "Arkansas has no cap, grace period or notice before a late fee. Charge one only if the lease provides it.",
      "cite": "Ark. Code Ann. § 18-17-301(10)"
    }
  },
  "AS": {
    "methods": {
      "list": [
        "IN_HAND",
        "CERTIFIED"
      ],
      "mailDays": null,
      "text": "American Samoa's law sets delivery only for the written demand for possession or payment before a repossession case. For other notices, hand them to the tenant or send them by registered mail with a return receipt, and keep proof.",
      "cite": "A.S.C.A. § 43.1406"
    },
    "email": {
      "status": "BY_AGREEMENT",
      "agreement": "LEASE_TERM",
      "paperOnRequest": false,
      "proof": false,
      "text": "American Samoa has no electronic-transactions law of its own; federal law applies. Where no law requires a notice in writing, the lease's e-mail notice clause decides. Where a law requires written information, an electronic copy counts only after the tenant's consent with the federal disclosures. A notice of default or eviction for the tenant's home goes on paper.",
      "cite": "15 U.S.C. §§ 7001(c), 7003(b)(2)(B); A.S.C.A. § 43.1406",
      "quote": "any notice of ... default, acceleration, repossession, foreclosure, or eviction, or the right to cure"
    },
    "notices": {
      "RENT_INCREASE": {
        "email": "COUNTS",
        "text": "No law sets a rent-increase notice period or form. The safe course is written notice at least one full rental period before it takes effect, stating the date and amount. During a declared emergency (and 30 days after, plus extensions), month-to-month rent may not rise more than 10% above the rent before the declaration except for proven added costs.",
        "cite": "A.S.C.A. § 27.0903(a)"
      },
      "NONRENEWAL": {
        "email": "COUNTS",
        "text": "A fixed-term lease needs no notice to end. No law sets a month-to-month notice for private housing; the safe course is written notice one full rental period ahead. If the tenant stays, the later demand for possession must be on paper. Homes with a federally backed mortgage or in a covered federal program need a 30-day notice to vacate under federal law.",
        "cite": "A.S.C.A. §§ 43.1405(2)(B), 43.1406"
      },
      "BALANCE": {
        "email": "COUNTS",
        "text": "A statement of what's owed may go by e-mail under the lease's e-mail clause. A demand for payment before a court case must be on paper, dated and signed, and state any amount claimed. Keep late fees out of the rent figure in a nonpayment demand.",
        "cite": "A.S.C.A. § 43.1406"
      }
    },
    "lateFee": {
      "noticeRequired": false,
      "text": "No law caps late fees, sets a grace period or requires notice before one. A late fee is owed only if the lease provides for it.",
      "cite": "A.S.C.A. title 43"
    },
    "courts": "Whether a late fee counts as interest under the usury laws is for the courts; keep it in the signed lease, modest, and never charge interest on the same payment."
  },
  "AZ": {
    "methods": {
      "list": [
        "IN_HAND",
        "CERTIFIED"
      ],
      "mailDays": 5,
      "text": "A notice counts as received when it comes to the tenant's attention, or when it's handed to the tenant or sent by registered or certified mail to the address the tenant gave for notices (or the last known home). Certified mail counts as received on delivery or five days after mailing, whichever is first.",
      "cite": "A.R.S. § 33-1313(B)"
    },
    "email": {
      "status": "BY_AGREEMENT",
      "agreement": "SEPARATE_SIGNED",
      "paperOnRequest": true,
      "proof": false,
      "text": "With a paper lease, e-mail notices need the tenant's separate, express agreement that names which notices may go electronically and how, gives the tenant's e-mail address, and has the tenant agree to tell you of a new address or withdrawal. The tenant may later ask for paper. E-mail isn't one of the methods that counts as received automatically, so keep proof the tenant got it.",
      "cite": "A.R.S. §§ 44-7005(B)-(C), 44-7051(B)-(C), 44-7008(B)(2)",
      "quote": "the consumer makes a separate and express assent or signing either manually or electronically"
    },
    "notices": {
      "RENT_INCREASE": {
        "email": "COUNTS",
        "text": "Arizona sets no rent-increase notice period or cap, and cities can't impose rent control. A month-to-month rent changes through the 30-day written notice that ends the tenancy.",
        "cite": "A.R.S. § 33-1375(B)"
      },
      "NONRENEWAL": {
        "email": "COURTESY",
        "text": "A fixed-term lease needs no notice to end. A month-to-month tenancy ends by written notice at least 30 days before the periodic rental date named; week to week, 10 days. Deliver it in hand or by certified mail.",
        "cite": "A.R.S. §§ 33-1375(A)-(B), 33-1313(B)"
      },
      "BALANCE": {
        "email": "COUNTS",
        "text": "A statement of what's owed may go by e-mail under the tenant's separate e-mail agreement. If you accept a partial payment, get the tenant's written agreement at the time stating when the balance is due, or you may lose rights.",
        "cite": "A.R.S. § 33-1371(A)-(B)"
      }
    },
    "lateFee": {
      "noticeRequired": false,
      "text": "No notice is required before a late fee and there's no cap, but it must be reasonable and set out in a written lease to be collected through reinstatement or an eviction judgment.",
      "cite": "A.R.S. § 33-1368(B)"
    }
  },
  "CA": {
    "methods": {
      "list": [
        "IN_HAND",
        "LEFT_WITH_ADULT",
        "POSTING_AND_MAIL"
      ],
      "mailDays": 5,
      "text": "California sets no general method; each notice has its own. Notices ending a tenancy or changing its terms are served in person; if the tenant is away from home and work, by leaving a copy with someone of suitable age there and mailing a copy; or, if no one can be found, by posting it, handing a copy to someone living there if found, and mailing a copy. Mailing adds five days to a notice period within California. You may not charge a fee for serving any notice.",
      "cite": "Code Civ. Proc. §§ 1162(a), 1013(a), 1161(6)"
    },
    "email": {
      "status": "NOT_ALLOWED",
      "agreement": "SEPARATE_SIGNED",
      "paperOnRequest": true,
      "proof": false,
      "text": "E-mail can't replace the method a statute names, so it doesn't deliver a rent increase, a notice ending a tenancy or a notice served like an eviction notice. For messages no statute governs, e-mail needs a separate, optional agreement; it can't sit in a paper form lease or be a condition of renting, and the tenant may refuse later.",
      "cite": "Civ. Code §§ 1633.3(c), 1633.5(b)-(c), 1633.8(b)(2)",
      "quote": "An electronic record may not be substituted for any notice that is required to be sent pursuant to Section 1162 of the Code of Civil Procedure"
    },
    "notices": {
      "RENT_INCREASE": {
        "email": "COURTESY",
        "methods": [
          "IN_HAND",
          "FIRST_CLASS"
        ],
        "text": "For a month-to-month or shorter tenancy, give written notice 30 days ahead if the increase, with others in the past 12 months, is 10% or less, or 90 days if more; a longer period in another law or the contract controls. Deliver it in person or by mail (add five days in California). The statewide cap is the lower of 5% plus inflation or 10% in 12 months, in at most two steps, until January 1, 2030, with exemptions such as a single-family home or condo owned by a non-corporate owner who gave the exemption notice.",
        "cite": "Civ. Code §§ 827(b), 1947.12; Code Civ. Proc. § 1013(a)"
      },
      "NONRENEWAL": {
        "email": "COURTESY",
        "methods": [
          "IN_HAND",
          "LEFT_WITH_ADULT",
          "POSTING_AND_MAIL",
          "CERTIFIED"
        ],
        "form": "Under the just-cause rule, state the cause in the written notice.",
        "text": "Ending a periodic tenancy takes written notice: 60 days, or 30 if any tenant has lived there less than a year, served in person (as above) or by certified or registered mail. After 12 months' occupancy, most tenancies end only for a just cause stated in the notice; a lease simply expiring isn't one, though the tenant refusing a written request to sign a similar renewal is. Exemptions apply, including the single-family home exemption with its notice. Local just-cause rules may add more.",
        "cite": "Civ. Code §§ 1946.1, 1946.2(a)-(b), (e)"
      },
      "BALANCE": {
        "email": "COURTESY",
        "methods": [
          "IN_HAND",
          "FIRST_CLASS"
        ],
        "text": "Send a statement of what's owed on paper, in hand or by mail; an e-mail is a copy unless the tenant signed a separate, optional e-mail agreement. The three-day pay-or-quit notice is for rent only.",
        "cite": "Civ. Code § 1633.5(b); Code Civ. Proc. § 1161(2)"
      }
    },
    "lateFee": {
      "noticeRequired": false,
      "text": "No notice is required before a late fee and there's no statewide cap, but the fee is valid only as an agreed amount in the lease where the real loss would be impracticable or extremely difficult to fix. Some rent-stabilized cities cap late fees.",
      "cite": "Civ. Code § 1671(d)"
    },
    "courts": "Whether California's consumer debt-collection law reaches a landlord's own statement of rent owed is for the courts; state amounts accurately and make no threats."
  },
  "CO": {
    "methods": {
      "list": [
        "IN_HAND",
        "FIRST_CLASS"
      ],
      "mailDays": null,
      "text": "Colorado sets no method for a rent-increase, late-fee or balance notice; hand it over or mail it in a way you can prove. Notices ending a tenancy have their own methods.",
      "cite": "C.R.S. § 13-40-108"
    },
    "email": {
      "status": "BY_AGREEMENT",
      "agreement": "LEASE_TERM",
      "paperOnRequest": true,
      "proof": false,
      "text": "E-mail counts as written where you and the tenant have each agreed to deal electronically (the lease's e-mail clause and the tenant's conduct) and the tenant can save it. The tenant may refuse later. E-mail never delivers a notice ending the tenancy, a demand, or a notice of default or the right to cure.",
      "cite": "C.R.S. §§ 24-71.3-105(2)-(3), 24-71.3-108, 24-71.3-103(3)(b)(II)",
      "quote": "applies only to transactions between parties each of which has agreed to conduct transactions by electronic means"
    },
    "notices": {
      "RENT_INCREASE": {
        "email": "COUNTS",
        "text": "With no written lease, rent may rise only on at least 60 days' written notice; with a written lease, the lease's notice governs. Rent may rise only once in any 12 months of the tenant's occupancy, whatever the lease says, and a notice ending a tenancy can't be used mainly to raise rent around these rules.",
        "cite": "C.R.S. §§ 38-12-701(2), 38-12-702(1)"
      },
      "NONRENEWAL": {
        "email": "COURTESY",
        "methods": [
          "IN_HAND",
          "LEFT_WITH_ADULT",
          "POSTING"
        ],
        "form": "Describe the property, give the date the tenancy ends, and sign it (you, your agent or your attorney).",
        "text": "The notice must end at the end of the period or term, describe the property, give the date the tenancy ends, and be signed by you, your agent or attorney. Serve it on the tenant, leave it with a family member over 15 living there, or, after trying in person on two separate days, post it conspicuously. Most tenancies past 12 months need a cause; a no-fault ending needs 90 days' written notice with set contents. A tenant who told you they are a victim-survivor must be served in person first, then by posting plus certified mail or courier with proof.",
        "cite": "C.R.S. §§ 13-40-107(1), (3), 13-40-108, 38-12-1303(1), (3)"
      },
      "BALANCE": {
        "email": "COUNTS",
        "text": "A statement of what's owed, including the written late-fee notice, may go by e-mail where the tenant agreed to deal electronically.",
        "cite": "C.R.S. §§ 24-71.3-105, 38-12-105(1)(j)"
      }
    },
    "lateFee": {
      "noticeRequired": true,
      "text": "You may charge a late fee only if you gave the tenant written notice of it within 180 days after the rent was due. No fee until rent is 7 days late; the cap is the greater of $50 or 5% of the past-due rent; it must be in the lease; one fee per late payment (unless the total stays under the cap); no interest on it; and unpaid late fees are never grounds for eviction. Since January 1, 2026, no charge for late payment of anything other than rent.",
      "cite": "C.R.S. § 38-12-105(1)"
    }
  },
  "CT": {
    "methods": {
      "list": [
        "IN_HAND",
        "FIRST_CLASS"
      ],
      "mailDays": null,
      "text": "Connecticut sets no method for a rent-increase or balance notice; hand it over or mail it in a way you can prove. A notice to quit, which ends any tenancy, must be served by a state marshal.",
      "cite": "Conn. Gen. Stat. § 47a-23(c)"
    },
    "email": {
      "status": "BY_AGREEMENT",
      "agreement": "TENANT_CONSENT",
      "paperOnRequest": true,
      "proof": false,
      "text": "E-mail counts only where you and the tenant have each agreed to deal electronically, and since the rent increase notice must be written, get the tenant's consent with the federal e-consent disclosures. The tenant may refuse later. E-mail never replaces a notice to quit or a notice of default, eviction or the right to cure.",
      "cite": "Conn. Gen. Stat. §§ 1-270(b)-(c), 1-268(c)(2), 1-286",
      "quote": "apply only to transactions between parties each of which has agreed to conduct transactions by electronic means"
    },
    "notices": {
      "RENT_INCREASE": {
        "email": "COUNTS",
        "text": "No rent increase takes effect unless you gave written notice at least 45 days before; for a lease of one month or less, notice as long as one full term. The tenant's silence isn't agreement. Rent includes every periodic payment, so treat a recurring fee increase the same way. Tenants protected for age or disability in larger buildings may face only fair and equitable increases.",
        "cite": "Conn. Gen. Stat. §§ 47a-4e, 47a-1(8), 47a-23c(c)"
      },
      "NONRENEWAL": {
        "email": "COURTESY",
        "methods": [
          "IN_HAND"
        ],
        "form": "Use the notice to quit form set out in the statute, served by a state marshal.",
        "text": "There's no separate nonrenewal notice. Ending a tenancy takes a notice to quit in the statute's form, at least three days before the end, served by a state marshal; a written lease may waive the notice to quit when it simply runs out. Tenants protected for age or disability can be removed only for listed causes.",
        "cite": "Conn. Gen. Stat. §§ 47a-23(a)-(c), 47a-25, 47a-23c(b)"
      },
      "BALANCE": {
        "email": "COUNTS",
        "text": "A statement of what's owed may go by e-mail with the tenant's e-consent. A tenant may ask for a copy of the rent ledger, and cash payments need a receipt.",
        "cite": "Conn. Gen. Stat. § 47a-3a(c)-(d)"
      }
    },
    "lateFee": {
      "noticeRequired": false,
      "text": "No notice is needed before a late charge, but the lease must include a valid written late-charge agreement. No charge until rent is nine days late (four for week to week), five more days if your online payment system kept the tenant from paying; the cap is the lesser of $5 a day up to $50, or 5% of the late payment; one charge per late payment.",
      "cite": "Conn. Gen. Stat. § 47a-15a"
    }
  },
  "DC": {
    "methods": {
      "list": [
        "IN_HAND",
        "FIRST_CLASS"
      ],
      "mailDays": null,
      "text": "D.C. sets no method for a rent-increase notice or late-fee invoice; hand it over or mail it in a way you can prove. Notices to quit and nonpayment notices have their own methods.",
      "cite": "D.C. Code § 42-3206"
    },
    "email": {
      "status": "BY_AGREEMENT",
      "agreement": "TENANT_CONSENT",
      "paperOnRequest": true,
      "proof": false,
      "text": "E-mail counts where you and the tenant have each agreed to deal electronically; get the tenant's written consent. The tenant may refuse later, and the tenant must be able to keep the record. A notice whose method the law names (a notice to quit, a nonpayment notice) still goes that way.",
      "cite": "D.C. Code §§ 28-4904(b)-(c), 28-4907",
      "quote": "applies only to transactions between parties each of which has agreed to conduct transactions by electronic means"
    },
    "notices": {
      "RENT_INCREASE": {
        "email": "COUNTS",
        "form": "Rent-stabilized units: the Rent Administrator's Notice to Tenant of Rent Adjustment form, with its contents and housing-code certification.",
        "text": "An increase takes effect no sooner than the first rent day more than 60 days after you give notice (longer if the lease makes the tenant give more than 30 days' notice to leave). For rent-stabilized units, use the Rent Administrator's Notice to Tenant of Rent Adjustment form, give at least 60 days' written notice and file it within 30 days after the effective date; no adjustment during a lease that fixes the rent.",
        "cite": "D.C. Code §§ 42-3509.04(b), 42-3505.54(b), 42-3502.05(g)(1)(A), 42-3502.08(e); 14 DCMR § 4205.4"
      },
      "NONRENEWAL": {
        "email": "NOT_APPLICABLE",
        "text": "A D.C. landlord can't end a tenancy just because the lease is over: a tenant who keeps paying rent stays. Only the tenant may end it on 30 days' written notice. You may end a tenancy only on a ground the law lists, with that ground's notice, served in English and Spanish as the law requires.",
        "cite": "D.C. Code §§ 42-3505.01(a)(1), 42-3202(b), 42-3206"
      },
      "BALANCE": {
        "email": "COUNTS",
        "text": "A statement of what's owed, including a late-fee invoice, may go by e-mail with the tenant's consent. A late-fee invoice is payable within 30 days; unpaid lawful late fees may come from the deposit at the end. Receipts for payments other than personal checks must show any late or other charges still owed.",
        "cite": "D.C. Code § 42-3505.31(d); 14 DCMR § 306"
      }
    },
    "lateFee": {
      "noticeRequired": false,
      "text": "No notice is needed before a late fee, but the written lease must state the maximum fee and grace period. No fee until rent is more than 5 days late; cap 5% of the rent due; one per late payment, no interest. Unpaid late fees are never a ground for eviction.",
      "cite": "D.C. Code § 42-3505.31(a)-(c); 14 DCMR § 4306.1"
    }
  },
  "DE": {
    "methods": {
      "list": [
        "IN_HAND",
        "LEFT_WITH_ADULT",
        "CERTIFIED",
        "FIRST_CLASS",
        "POSTING_AND_MAIL"
      ],
      "mailDays": null,
      "text": "Serve notices on the tenant in person or leave a copy with an adult living there; or send it by registered or certified mail, or first-class mail with a certificate of mailing, to the rental unit; or post it on the unit together with a return receipt or certificate of mailing. Keep the receipt or certificate: it's your evidence of service.",
      "cite": "25 Del. C. § 5113"
    },
    "email": {
      "status": "NOT_ALLOWED",
      "agreement": null,
      "paperOnRequest": true,
      "proof": false,
      "text": "Delaware's electronic-transactions law can't replace the Landlord-Tenant Code's service methods, so e-mail doesn't deliver a Code notice; send a copy if you like, but serve it on paper. Routine messages no law requires may go by e-mail under the lease's consent clause.",
      "cite": "6 Del. C. §§ 12A-105(b), 12A-108(b)(2); 25 Del. C. § 5113",
      "quote": "the record must be sent, communicated or transmitted by the method specified in the other law"
    },
    "notices": {
      "RENT_INCREASE": {
        "email": "COURTESY",
        "form": "List each changed term, the amount of any rent or deposit, and the date each change takes effect.",
        "text": "Give at least 60 days' written notice before the lease expires that it will renew with changed terms. Deemed accepted unless the tenant gives notice ending the lease 45 days before its last day; a rejection works as a termination. Doesn't apply where rent follows income under HUD rules.",
        "cite": "25 Del. C. § 5107"
      },
      "NONRENEWAL": {
        "email": "COURTESY",
        "text": "Give at least 60 days' written notice before a lease (other than month to month) expires, saying it will end on its expiration date. Month to month: 60 days' written notice, counted from the first day of the month after the tenant actually receives it. Where the lease can end only for good cause, include the Right to Representation materials.",
        "cite": "25 Del. C. §§ 5106(c)-(d), 5602(b)(1)"
      },
      "BALANCE": {
        "email": "COURTESY",
        "text": "Serve a statement of what's owed by a Code method. A nonpayment demand must carry the Right to Representation materials.",
        "cite": "25 Del. C. §§ 5113, 5602(b)(1)"
      }
    },
    "lateFee": {
      "noticeRequired": false,
      "text": "No advance notice is required. A late charge is allowed only where the lease provides one, capped at 5% of monthly rent, and not within 5 days of the due date (8 if you have no office in the county to take rent).",
      "cite": "25 Del. C. § 5501(d)"
    }
  },
  "FL": {
    "methods": {
      "list": [
        "IN_HAND",
        "FIRST_CLASS",
        "POSTING"
      ],
      "mailDays": null,
      "text": "Notices ending a tenancy and the 7-day and 3-day notices go by mail, by handing over a copy, by e-mail under a signed e-mail addendum, or, if the tenant is away, by leaving a copy at the home. The lease can't waive these. Other notices have no set method; use one of these.",
      "cite": "Fla. Stat. §§ 83.56(4), 83.57"
    },
    "email": {
      "status": "BY_AGREEMENT",
      "agreement": "SEPARATE_SIGNED",
      "paperOnRequest": true,
      "proof": true,
      "text": "E-mail delivers notices only after you and the tenant sign an addendum in the statute's form agreeing to e-mail delivery and each give an e-mail address. Either side may revoke it or change the address by written notice. An e-mailed notice counts when sent unless it bounces. Keep a copy of the notice and proof it was sent. Text, app messages and portal posts aren't covered.",
      "cite": "Fla. Stat. § 83.505",
      "quote": "deemed delivered at the time it is sent, unless the e-mail is returned to the sender as undeliverable"
    },
    "notices": {
      "RENT_INCREASE": {
        "email": "COUNTS",
        "text": "Florida sets no rent-increase notice for ordinary rentals, and local rent control is barred. For a periodic tenancy, the safe course is the notice period that would end it (30 days before the end of a monthly period, 7 days week to week), delivered the same way. No mid-term increase unless the lease provides one.",
        "cite": "Fla. Stat. §§ 83.57, 83.56(4)"
      },
      "NONRENEWAL": {
        "email": "COUNTS",
        "text": "Month to month: written notice at least 30 days before the end of a monthly period; week to week 7 days; quarter to quarter 30; year to year 60. A fixed term needs no notice unless the lease requires the tenant to give notice before leaving; then you must give nonrenewal notice within the same period, with a written reminder of the tenant's duty.",
        "cite": "Fla. Stat. §§ 83.57, 83.575"
      },
      "BALANCE": {
        "email": "COUNTS",
        "text": "A statement of what's owed may go by e-mail under the signed addendum. Keep late fees out of a 3-day rent notice unless the lease makes them rent.",
        "cite": "Fla. Stat. § 83.505"
      }
    },
    "lateFee": {
      "noticeRequired": false,
      "text": "No notice is required before a late fee, and there's no cap or grace period; local caps are preempted. The fee comes from the lease.",
      "cite": "Fla. Stat. ch. 83, pt. II"
    }
  },
  "GA": {
    "methods": {
      "list": [
        "IN_HAND",
        "FIRST_CLASS"
      ],
      "mailDays": null,
      "text": "Georgia sets no delivery method for these notices; hand it over or mail it in a way you can prove, plus any method the lease names. The demand for possession and the three-day notice to vacate or pay go in a sealed envelope posted on the door, plus any method the lease agreed.",
      "cite": "O.C.G.A. § 44-7-50(d)"
    },
    "email": {
      "status": "BY_AGREEMENT",
      "agreement": "LEASE_TERM",
      "paperOnRequest": true,
      "proof": false,
      "text": "E-mail counts as written notice once you and the tenant have agreed to deal electronically (the lease's e-mail notice clause, and how you've dealt with each other), as long as the tenant can save or print it. Either of you may refuse to deal electronically later. For the demand for possession and the three-day notice, e-mail is only an extra method the lease adds, never a replacement for posting on the door.",
      "cite": "O.C.G.A. §§ 10-12-5(b)-(c), 10-12-8(a)-(b); 44-7-50(d)",
      "quote": "posted in a sealed envelope conspicuously on the door of the property and delivered via any additional method or methods agreed upon in the rental agreement"
    },
    "notices": {
      "RENT_INCREASE": {
        "email": "COUNTS",
        "text": "Georgia sets no rent-increase notice period, and local rent control is barred. A fixed-term lease follows its own terms; for a tenancy at will, the safe course is at least 60 days' written notice. An increase within three months after a tenant's protected act may look retaliatory, with listed exceptions.",
        "cite": "O.C.G.A. §§ 44-7-7, 44-7-24"
      },
      "NONRENEWAL": {
        "email": "COUNTS",
        "text": "A fixed-term lease ends on its date; then you may demand possession. A tenancy at will ends on 60 days' notice from the landlord; give it in writing.",
        "cite": "O.C.G.A. §§ 44-7-7, 44-7-50(a)"
      },
      "BALANCE": {
        "email": "COUNTS",
        "text": "A statement of what's owed may go by e-mail if the lease provides for e-mail notices. Unpaid late fees may be demanded in the three-day notice to vacate or pay.",
        "cite": "O.C.G.A. § 44-7-50"
      }
    },
    "lateFee": {
      "noticeRequired": false,
      "text": "No notice is required before a late fee, and there's no cap or grace period. The lease sets it as liquidated damages, so keep it a reasonable estimate of your loss.",
      "cite": "O.C.G.A. § 13-6-7"
    },
    "courts": "Whether the 60-day tenancy-at-will notice applies to a written month-to-month lease is for the courts; give 60 days in writing."
  },
  "GU": {
    "methods": {
      "list": [
        "IN_HAND",
        "CERTIFIED"
      ],
      "mailDays": null,
      "text": "Under Guam's rental law a tenant receives a notice when it's handed to the tenant or sent by registered or certified mail to the tenant's known home. First-class mail alone doesn't count.",
      "cite": "21 GCA § 48103(b)(2)"
    },
    "email": {
      "status": "NOT_ALLOWED",
      "agreement": null,
      "paperOnRequest": true,
      "proof": false,
      "text": "Guam's electronic-transactions law keeps any delivery method another law names, so e-mail doesn't deliver these notices, even by agreement. Routine messages may go by e-mail under the lease's e-mail clause.",
      "cite": "18 GCA §§ 91105(b)-(c), 91108(b)",
      "quote": "the record must be sent, communicated, or transmitted by the method specified in the other law"
    },
    "notices": {
      "RENT_INCREASE": {
        "email": "COURTESY",
        "text": "In a month-to-month tenancy, written notice at least 30 days before the month ends changes the terms from the end of the month (7 days if agreed in writing when the tenancy began). Deliver it in person or by registered or certified mail. Oral leases of a primary home: no more than 5% a year. Raising rent because of a disaster shortage is an unfair practice.",
        "cite": "21 GCA § 9110; 18 GCA § 51111; 5 GCA § 32201(c)(21)(A)"
      },
      "NONRENEWAL": {
        "email": "COURTESY",
        "text": "A written lease ends at its term without notice. Month to month: notice at least as long as the rent period, up to one month. Tenancy at will: at least 30 days' written notice. An oral lease of a primary home after its first year: 90 days' notice.",
        "cite": "18 GCA §§ 50109, 51106, 51111; 21 GCA § 5101"
      },
      "BALANCE": {
        "email": "COURTESY",
        "text": "Deliver a statement of what's owed in person or by registered or certified mail; an e-mail is a copy. Leave late charges out of the amount due in an unlawful-detainer notice. A tenant may ask for a written receipt.",
        "cite": "21 GCA §§ 48103(b)(2), 21103(b); 18 GCA § 82215"
      }
    },
    "lateFee": {
      "noticeRequired": false,
      "text": "No notice is required before a late fee, and there's no cap or grace period. It must be agreed in the lease, as an amount presumed to be your loss where the real loss would be impracticable or extremely difficult to fix.",
      "cite": "18 GCA §§ 88103, 88104"
    }
  },
  "HI": {
    "methods": {
      "list": [
        "IN_HAND",
        "FIRST_CLASS"
      ],
      "mailDays": null,
      "text": "Hawaii counts a notice given when you take reasonable steps to inform the tenant; it's received when it comes to the tenant's attention. Hand delivery or mail you can prove is safest.",
      "cite": "HRS § 521-9"
    },
    "email": {
      "status": "BY_AGREEMENT",
      "agreement": "SEPARATE_SIGNED",
      "paperOnRequest": true,
      "proof": false,
      "text": "E-mail counts only where both sides agreed to deal electronically. With a paper form lease, that agreement must be a separate, optional agreement whose main purpose is e-mail, and renting can't depend on it. The tenant may refuse later. It doesn't cover notices of default, eviction or the right to cure.",
      "cite": "HRS §§ 489E-5(b)-(c), 489E-3(b)(3)",
      "quote": "Except for a separate and optional agreement, the primary purpose of which is to authorize a transaction to be conducted by electronic means"
    },
    "notices": {
      "RENT_INCREASE": {
        "email": "COUNTS",
        "text": "Month to month: written notice 45 consecutive days before the increase; tenancies shorter than a month, 15 days. A fixed-term lease only as it provides. A notice ending a tenancy to get around these is void.",
        "cite": "HRS §§ 521-21(d)-(e), 521-71(f)"
      },
      "NONRENEWAL": {
        "email": "COURTESY",
        "text": "A fixed-term lease ends on its date without notice. Month to month: at least 45 days' written notice; 120 days for demolition, condominium conversion or vacation-rental use; less than month to month, 10 days.",
        "cite": "HRS § 521-71(a), (c)-(e)"
      },
      "BALANCE": {
        "email": "COURTESY",
        "text": "Deliver a statement of rent owed on paper, in hand or by mail; Hawaii's e-mail law doesn't cover notices of default. Give a written receipt for rent paid.",
        "cite": "HRS §§ 489E-3(b)(3), 521-43(e)"
      }
    },
    "lateFee": {
      "noticeRequired": false,
      "text": "No notice is required before a late charge. It must be in the lease and may not exceed 8% of the rent due.",
      "cite": "HRS § 521-21(f)"
    },
    "courts": "Whether a notice ending a month-to-month tenancy is a default or eviction notice outside the e-mail law is for the courts; deliver it on paper."
  },
  "IA": {
    "methods": {
      "list": [
        "IN_HAND",
        "LEFT_WITH_ADULT",
        "POSTING_AND_MAIL",
        "CERTIFIED",
        "POSTING"
      ],
      "mailDays": 4,
      "text": "Serve notices by hand; by delivery acknowledged in writing, signed and dated by a resident 18 or older; by personal service as for court papers; by both regular and certified mail to the unit or the address the tenant gave; by posting on the main entrance door within the notice period, dated; or by any method that actually reaches the tenant. Mailed notice is complete four days after mailing.",
      "cite": "Iowa Code § 562A.8"
    },
    "email": {
      "status": "ALLOWED",
      "agreement": null,
      "paperOnRequest": false,
      "proof": false,
      "text": "Any method that results in the tenant actually receiving the notice counts, including e-mail or a text, with no lease term needed. Keep proof the tenant actually received it, such as a reply. E-mail never delivers a notice ending the tenancy or a notice to quit.",
      "cite": "Iowa Code §§ 562A.8(1)(a)(6), 562A.29A",
      "quote": "A method of providing notice that results in the notice actually being received by the tenant"
    },
    "notices": {
      "RENT_INCREASE": {
        "email": "COUNTS",
        "text": "Give each tenant written notice of a rent increase at least 30 days before it takes effect, and not before the lease (or renewal) ends. Rent includes every payment under the lease, so a fee increase is treated the same.",
        "cite": "Iowa Code §§ 562A.13(5), 562A.6(10)"
      },
      "NONRENEWAL": {
        "email": "COURTESY",
        "methods": [
          "LEFT_WITH_ADULT",
          "IN_HAND",
          "POSTING_AND_MAIL"
        ],
        "text": "Month to month: written notice at least 30 days before the periodic rental date named; week to week, 10 days. A fixed-term lease ends on its agreed date; the safe course is 30 days' written notice. Serve it only by a delivery acknowledgment signed and dated by a resident 18 or older, personal service, or posting on the main entrance door plus both regular and certified mail (complete four days after mailing).",
        "cite": "Iowa Code §§ 562A.34(1)-(3), 562.6, 562A.29A"
      },
      "BALANCE": {
        "email": "COUNTS",
        "text": "A statement of what's owed may go by e-mail if the tenant actually receives it; keep proof.",
        "cite": "Iowa Code § 562A.8(1)(a)(6)"
      }
    },
    "lateFee": {
      "noticeRequired": false,
      "text": "No notice is required before a late fee. If rent is $700 a month or less, the lease may not set more than $12 a day or $60 a month; above $700, $20 a day or $100 a month.",
      "cite": "Iowa Code § 562A.9(4)"
    },
    "courts": "Whether an e-mail that reaches the tenant's inbox but isn't opened is actually received is for the courts; get a reply or acknowledgment."
  },
  "ID": {
    "methods": {
      "list": [
        "IN_HAND",
        "FIRST_CLASS"
      ],
      "mailDays": null,
      "text": "Idaho names no method for rent-increase, nonrenewal or fee-change notices; hand it over or mail it in a way you can prove. A notice ending a month-to-month tenancy is served as court rules provide.",
      "cite": "Idaho Code § 55-208(1)"
    },
    "email": {
      "status": "BY_AGREEMENT",
      "agreement": "LEASE_TERM",
      "paperOnRequest": true,
      "proof": false,
      "text": "Where the tenant agreed to deal electronically and can print or save it, an e-mailed notice meets a writing rule. A law that names a delivery method still controls, and either side may stop dealing electronically.",
      "cite": "Idaho Code §§ 28-50-105, 28-50-107, 28-50-108",
      "quote": "a law that specifies a delivery method still controls"
    },
    "notices": {
      "RENT_INCREASE": {
        "email": "COUNTS",
        "text": "Give written notice of a rent increase at least 30 days before it takes effect. Other month-to-month term changes: written notice at least 15 days before the month ends.",
        "cite": "Idaho Code § 55-304(1)-(2)"
      },
      "NONRENEWAL": {
        "email": "COURTESY",
        "methods": [
          "IN_HAND",
          "LEFT_WITH_ADULT",
          "POSTING_AND_MAIL"
        ],
        "text": "For a lease, give written notice of nonrenewal at least 30 days before it ends. A month-to-month tenancy (at will) ends by written notice of at least one month, served as court rules provide: in person, or with someone of suitable age at the home or work plus mailing, or by posting plus mailing.",
        "cite": "Idaho Code §§ 55-304(2), 55-208(1), 6-304"
      },
      "BALANCE": {
        "email": "COUNTS",
        "text": "A statement of what's owed may go by e-mail where the tenant agreed to deal electronically. A tenant may ask for a written receipt.",
        "cite": "Idaho Code § 29-111"
      }
    },
    "lateFee": {
      "noticeRequired": true,
      "text": "Fees must be reasonable. You can't charge a late fee higher than the lease states or one the lease doesn't include, unless the lease is oral, or it's written and you give the tenant 30 days' written notice of the change. This applies to leases signed or renewed on or after July 1, 2023.",
      "cite": "Idaho Code § 55-305"
    },
    "courts": "Whether the 30-day nonrenewal notice also applies to a month-to-month tenancy is for the courts; give both: 30 days and at least a full month, served as court rules provide."
  },
  "IL": {
    "methods": {
      "list": [
        "IN_HAND",
        "LEFT_WITH_ADULT",
        "CERTIFIED",
        "POSTING"
      ],
      "mailDays": null,
      "text": "Demands and notices ending a tenancy are delivered to the tenant, left with someone 13 or older living there, or sent by certified or registered mail with a return receipt; posting is allowed only if no one is living there. Notices no statute governs may go as the lease says.",
      "cite": "735 ILCS 5/9-211"
    },
    "email": {
      "status": "BY_AGREEMENT",
      "agreement": "LEASE_TERM",
      "paperOnRequest": true,
      "proof": false,
      "text": "E-mail counts where you and the tenant have each agreed to deal electronically and the tenant can keep the record. Either side may stop later. A notice whose method the law names (a demand or notice ending the tenancy) still goes that way.",
      "cite": "815 ILCS 333/5(b), 333/8(a)",
      "quote": "This Act applies only to transactions between parties each of which has agreed to conduct transactions by electronic means"
    },
    "notices": {
      "RENT_INCREASE": {
        "email": "COUNTS",
        "text": "Illinois sets no rent-increase notice or cap. A month-to-month rent changes by ending the tenancy on 30 days' written notice and offering new terms (that notice goes on paper). Leases under the rental fee law can't charge a fee to renew or change the lease. Local ordinances such as Chicago's may add rules.",
        "cite": "735 ILCS 5/9-207(b); 765 ILCS 705/35"
      },
      "NONRENEWAL": {
        "email": "COURTESY",
        "text": "A fixed-term lease ends on its date without notice. Month to month: 30 days' written notice; week to week 7 days; year to year 60 days in writing.",
        "cite": "735 ILCS 5/9-205, 9-207, 9-213"
      },
      "BALANCE": {
        "email": "COUNTS",
        "text": "A statement of what's owed may go by e-mail by agreement. The five-day rent demand is a separate written notice served as the law requires.",
        "cite": "735 ILCS 5/9-209"
      }
    },
    "lateFee": {
      "noticeRequired": false,
      "text": "No statewide notice, cap or grace period. Under the rental fee law, a late fee is collectible only if stated on the lease's first page (treat it as in force from July 1, 2026). Chicago caps late fees.",
      "cite": "765 ILCS 705/35"
    }
  },
  "IN": {
    "methods": {
      "list": [
        "IN_HAND",
        "LEFT_WITH_ADULT",
        "POSTING"
      ],
      "mailDays": null,
      "text": "Notices ending a tenancy or demanding rent are served on the tenant; if the tenant can't be found, on a person living there, who must have it explained; if no one is found, by attaching it to a conspicuous part of the home. Other notices have no set method.",
      "cite": "Ind. Code § 32-31-1-9"
    },
    "email": {
      "status": "BY_AGREEMENT",
      "agreement": "LEASE_TERM",
      "paperOnRequest": true,
      "proof": false,
      "text": "E-mail counts where you and the tenant have agreed to deal electronically, best by a lease clause that also offers paper on request, withdrawal at no charge and a test e-mail. The tenant may stop later. Notices ending the tenancy or demanding rent go by the statutory methods.",
      "cite": "Ind. Code § 26-2-8-104(b)-(c)",
      "quote": "only applies to transactions between parties each of which has agreed to conduct transactions electronically"
    },
    "notices": {
      "RENT_INCREASE": {
        "email": "COUNTS",
        "text": "Unless the written lease says otherwise, give at least 30 days' written notice before changing the lease. A month-to-month rent may also change by ending the tenancy and offering new terms. Local rent regulation is barred.",
        "cite": "Ind. Code §§ 32-31-5-4, 32-31-1-20"
      },
      "NONRENEWAL": {
        "email": "COURTESY",
        "text": "A fixed-term lease ends on its date without notice. Month to month: one month's written notice; periods of three months or less, notice equal to the period; year to year, at least three months before the year ends.",
        "cite": "Ind. Code §§ 32-31-1-1, -3, -4, -8"
      },
      "BALANCE": {
        "email": "COUNTS",
        "text": "A statement of what's owed may go by e-mail by agreement; a rent demand goes by the statutory methods.",
        "cite": "Ind. Code § 32-31-1-9"
      }
    },
    "lateFee": {
      "noticeRequired": false,
      "text": "No notice, cap or grace period; local fee rules are void. Put the fee in the lease.",
      "cite": "Ind. Code § 32-31-1-20(c)(7)"
    }
  },
  "KS": {
    "methods": {
      "list": [
        "IN_HAND",
        "LEFT_WITH_ADULT",
        "POSTING",
        "CERTIFIED"
      ],
      "mailDays": 2,
      "text": "Kansas has no general method. To cover every rule that may apply to a notice ending a tenancy: hand it to the tenant or to a person over 12 living there and keep a signed record; if no one can be found, post it conspicuously; if you mail it, use certified mail with return receipt and allow two extra days.",
      "cite": "K.S.A. 58-2564(b), 58-2570"
    },
    "email": {
      "status": "BY_AGREEMENT",
      "agreement": "LEASE_TERM",
      "paperOnRequest": true,
      "proof": false,
      "text": "Kansas has no landlord-tenant e-mail rule. The electronic-transactions law lets a notice no statute routes go by e-mail by agreement, but where another law names a delivery method, that method must be used. Either side may stop dealing electronically.",
      "cite": "Kansas Uniform Electronic Transactions Act",
      "quote": "where another law requires a record to be sent by a specified method, the record must be sent by that method"
    },
    "notices": {
      "RENT_INCREASE": {
        "email": "COURTESY",
        "form": "A tenant notice-to-vacate form you supply that adds terms must carry the statutory warning in ten-point boldface.",
        "text": "Kansas sets no rent-increase notice, cap or limit. A periodic rent changes through the notice that ends the tenancy: month to month, written notice ending it on a rent day at least 30 days after the tenant receives it (week to week, 7 days). If you hand the tenant a document that would serve as the tenant's own notice to leave and it adds any term (new rent included), it must carry the statutory warning in ten-point bold.",
        "cite": "K.S.A. 58-2570(b), 58-2572"
      },
      "NONRENEWAL": {
        "email": "COURTESY",
        "text": "A fixed-term lease needs no notice to end. Month to month: written notice ending the tenancy on a rent day at least 30 days after the tenant receives it, so mail timing matters.",
        "cite": "K.S.A. 58-2570(b)-(c)"
      },
      "BALANCE": {
        "email": "COUNTS",
        "text": "A statement of what's owed may go by e-mail by agreement. Accepting rent knowing of a default, without reserving your rights, may waive it.",
        "cite": "K.S.A. 58-2566"
      }
    },
    "lateFee": {
      "noticeRequired": false,
      "text": "No cap, grace period, daily limit or notice before a late fee. It must be in the lease to be charged at all.",
      "cite": "Kansas Residential Landlord and Tenant Act"
    }
  },
  "KY": {
    "methods": {
      "list": [
        "IN_HAND",
        "CERTIFIED"
      ],
      "mailDays": null,
      "text": "Where a city or county has adopted the uniform act, a tenant receives a notice when it comes to the tenant's attention, is handed over, or is sent by registered or certified mail to the address the tenant gave (or the last known home). Elsewhere no statute sets a method; hand delivery or certified mail is the safe course.",
      "cite": "KRS 383.560(3)"
    },
    "email": {
      "status": "BY_AGREEMENT",
      "agreement": "LEASE_TERM",
      "paperOnRequest": true,
      "proof": false,
      "text": "Notices may go by e-mail only where both sides agreed to deal electronically and the tenant can keep and print it. An e-mailed notice counts once it actually comes to the tenant's attention, and you must be able to prove that. A statute's required method still applies.",
      "cite": "KRS 369.105(2)-(3), 369.108(2)(b)",
      "quote": "the record must be sent, communicated, or transmitted by the method specified in the other law"
    },
    "notices": {
      "RENT_INCREASE": {
        "email": "COUNTS",
        "text": "Kentucky sets no rent-increase notice. A fixed-term lease follows its terms; periodic rent changes with at least the notice that ends the tenancy (30 days before a rental date month to month where the uniform act applies; one month's written notice elsewhere).",
        "cite": "KRS 383.695(2), 383.195"
      },
      "NONRENEWAL": {
        "email": "COURTESY",
        "text": "A fixed-term lease ends on its date. Where the uniform act applies: written notice of 7 days (week to week), 30 days before the rental date (month to month), or 10 days (a tenancy that began when a written lease ended). Elsewhere, one month's written notice. Deliver it in hand or by certified mail.",
        "cite": "KRS 383.695(1)-(3), 383.195, 383.160"
      },
      "BALANCE": {
        "email": "COUNTS",
        "text": "A statement of what's owed may go by e-mail by agreement, counting once it reaches the tenant's attention. Unpaid rent bears 6% a year interest from its due date.",
        "cite": "KRS 383.010(1)"
      }
    },
    "lateFee": {
      "noticeRequired": false,
      "text": "No cap, grace period or notice before a late fee. State it in the lease; without an agreement there's no right to one.",
      "cite": "KRS 383.505-383.705"
    }
  },
  "LA": {
    "methods": {
      "list": [
        "IN_HAND",
        "FIRST_CLASS"
      ],
      "mailDays": null,
      "text": "A notice ending a lease must be in writing, with no method named; hand it over or mail it in a way you can prove. A notice to vacate is delivered to the tenant, and may be attached to a door only if the home is abandoned or the tenant's whereabouts are unknown.",
      "cite": "La. Civ. Code art. 2729; La. Code Civ. Proc. arts. 4701, 4703"
    },
    "email": {
      "status": "BY_AGREEMENT",
      "agreement": "LEASE_TERM",
      "paperOnRequest": true,
      "proof": false,
      "text": "Where both sides agreed to deal electronically, an e-mail the tenant can keep meets a writing rule. Either side may stop later. Louisiana's e-mail law doesn't cover notices of default, eviction or the right to cure for the tenant's home.",
      "cite": "La. R.S. 9:2603, 9:2605, 9:2607, 9:2608",
      "quote": "does not cover notices of default, eviction or the right to cure for a tenant's primary residence"
    },
    "notices": {
      "RENT_INCREASE": {
        "email": "COUNTS",
        "text": "No rent-increase notice statute. Month to month: written notice ending the tenancy at least ten days before the month ends, and a new lease the tenant agrees to. A fixed-term rent stays unless the lease provides otherwise; to change it at the end, give notice or the lease continues on its old terms.",
        "cite": "La. Civ. Code arts. 2676, 2721-2724, 2728(2)"
      },
      "NONRENEWAL": {
        "email": "COURTESY",
        "text": "A fixed-term lease ends on its date, but if the tenant stays a week without objection it continues month to month; to prevent that, give a notice to vacate no more than 30 days before the end. Month to month: written notice at least 10 days before the month ends; week to under a month, 5 days; longer periods, 30 days.",
        "cite": "La. Civ. Code arts. 2720-2724, 2728, 2729; La. Code Civ. Proc. art. 4701"
      },
      "BALANCE": {
        "email": "COURTESY",
        "text": "Deliver a notice of late rent owed on paper; e-mail doesn't cover default notices. Under an oral lease, a rent demand must be written.",
        "cite": "La. R.S. 9:2603, 9:3259"
      }
    },
    "lateFee": {
      "noticeRequired": false,
      "text": "No cap, grace period or notice before a late fee; charge one only if the lease provides it. A court can reduce it only if manifestly unreasonable.",
      "cite": "La. Civ. Code art. 2007"
    },
    "courts": "Whether a landlord's no-fault notice ending a month-to-month lease is an eviction notice outside the e-mail law is for the courts; deliver it on paper."
  },
  "MA": {
    "methods": {
      "list": [
        "IN_HAND",
        "CERTIFIED",
        "FIRST_CLASS"
      ],
      "mailDays": null,
      "text": "Massachusetts requires notices to quit in writing but doesn't say how to deliver them. Use a method you can prove, such as hand delivery by a constable, or certified and first-class mail.",
      "cite": "Mass. Gen. Laws ch. 186, §§ 11, 12"
    },
    "email": {
      "status": "BY_AGREEMENT",
      "agreement": "LEASE_TERM",
      "paperOnRequest": true,
      "proof": false,
      "text": "Ordinary notices may go by e-mail by agreement, and either side may stop later. The e-mail law doesn't cover notices of default, eviction or the right to cure for the tenant's home, so notices to quit and nonpayment notices go on paper.",
      "cite": "Mass. Gen. Laws ch. 110G, §§ 3(b)(3)(iv), 5(b)-(c), 8",
      "quote": "applies only to transactions between parties each of which has agreed to conduct transactions by electronic means"
    },
    "notices": {
      "RENT_INCREASE": {
        "email": "COURTESY",
        "text": "No separate rent-increase statute for ordinary housing. A tenancy at will changes rent through a written notice to quit (the rental interval or 30 days, whichever is longer), which may offer a new tenancy on new terms; deliver it on paper. A fixed-term lease only as it provides, and an automatic increase must be stated clearly and conspicuously. An increase within six months after protected activity is presumed retaliatory.",
        "cite": "Mass. Gen. Laws ch. 186, §§ 12, 18; 940 CMR 3.17(3)(a)2"
      },
      "NONRENEWAL": {
        "email": "COURTESY",
        "text": "A fixed-term lease ends on its own without notice. A tenancy at will ends by written notice of the rental interval or 30 days, whichever is longer. A lease can't waive these notices. Deliver on paper by a method you can prove.",
        "cite": "Mass. Gen. Laws ch. 186, §§ 12, 15A; ch. 239, § 1"
      },
      "BALANCE": {
        "email": "COUNTS",
        "text": "A balance statement may go by e-mail by agreement; a 14-day nonpayment notice to quit goes on paper. Keep any statement accurate and itemized, and don't add fees the lease doesn't allow.",
        "cite": "Mass. Gen. Laws ch. 186, § 11; 940 CMR 7.07(16)"
      }
    },
    "lateFee": {
      "noticeRequired": false,
      "text": "No notice is required, but no interest or penalty may be charged until rent is 30 days late; a lease term otherwise is void. Put it in the lease.",
      "cite": "Mass. Gen. Laws ch. 186, § 15B(1)(c)"
    },
    "courts": "Whether the Attorney General's debt collection rules reach a landlord's own balance notice is for the courts; keep it accurate, itemized, with no threats and no fees the lease doesn't allow."
  },
  "MD": {
    "methods": {
      "list": [
        "IN_HAND",
        "FIRST_CLASS"
      ],
      "mailDays": null,
      "text": "Maryland sets methods notice by notice. A rent increase goes by first-class mail with a certificate of mailing, or electronically if the tenant chose it. A notice ending the tenancy names no method; send it first-class with a certificate of mailing and hand it over too, and keep proof.",
      "cite": "Md. Code, Real Prop. §§ 8-209(b)(2), 8-402(c)"
    },
    "email": {
      "status": "BY_AGREEMENT",
      "agreement": "TENANT_CONSENT",
      "paperOnRequest": true,
      "proof": true,
      "text": "A rent increase may go by e-mail, text or the tenant portal only if the tenant chose electronic delivery, and the method must give you proof of transmission. A lease can't require it and you can't make it a condition of accepting an application; the tenant may change the choice by written notice. Notices ending the tenancy go on paper.",
      "cite": "Md. Code, Real Prop. §§ 8-209(b)(2), 8-208(d)(9); Com. Law § 21-102(b)(4)(ii)",
      "quote": "If elected by the tenant, sent by electronic delivery in at least one of the following forms"
    },
    "notices": {
      "RENT_INCREASE": {
        "email": "COUNTS",
        "methods": [
          "FIRST_CLASS"
        ],
        "text": "Notify the tenant in writing before raising rent: at least 90 days ahead for a term over one month, 60 days for more than a week up to a month; a week or less, 7 days with a written lease or 21 without. Local law may require more. Not needed once a notice ending the tenancy has been given.",
        "cite": "Md. Code, Real Prop. § 8-209(b)-(c)"
      },
      "NONRENEWAL": {
        "email": "COURTESY",
        "text": "Give written notice of intent to end the tenancy 60 days before it expires (a stated term over one week, or month to month), 90 days for year to year, and 7 days for week to week with a written lease (21 without). Not needed if you can prove the tenant gave notice to leave 30 days ahead (90 for year to year), except in Baltimore City. Shorter periods apply to small landlords facing foreclosure outside Baltimore City and Montgomery County.",
        "cite": "Md. Code, Real Prop. § 8-402(c)"
      },
      "BALANCE": {
        "email": "COUNTS",
        "text": "A statement of what's owed may go electronically only if the tenant chose electronic delivery; otherwise send it on paper. Give receipts for cash or on request.",
        "cite": "Md. Code, Real Prop. §§ 8-205(b)-(c), 8-208.3"
      }
    },
    "lateFee": {
      "noticeRequired": false,
      "text": "No notice is required before a late fee and there's no grace period, but a lease may not set more than 5% of the rent due for that period (weekly leases $3 a week, $12 a month).",
      "cite": "Md. Code, Real Prop. § 8-208(d)(3)"
    }
  },
  "ME": {
    "methods": {
      "list": [
        "IN_HAND",
        "FIRST_CLASS"
      ],
      "mailDays": null,
      "text": "Maine sets methods statute by statute; a rent-increase or balance notice must be written with no method named, so hand it over or mail it in a way you can prove. A notice ending a tenancy at will is handed to the tenant; after three good-faith tries, mail it first class and leave it at the tenant's home.",
      "cite": "14 M.R.S. § 6002(1)"
    },
    "email": {
      "status": "BY_AGREEMENT",
      "agreement": "LEASE_TERM",
      "paperOnRequest": true,
      "proof": false,
      "text": "A notice with no required method may go by e-mail by agreement if the tenant can print or store it. Either side may stop later. A notice ending a tenancy goes only by its statutory methods.",
      "cite": "10 M.R.S. §§ 9405(2)-(3), 9408(2)(B)",
      "quote": "the record must be sent, communicated or transmitted by the method specified in the other law"
    },
    "notices": {
      "RENT_INCREASE": {
        "email": "COUNTS",
        "text": "Rent or mandatory recurring fees may rise only after at least 45 days' written notice; 75 days for an increase of 10% or more (or one that brings the 12-month total to 10%), except deed-restricted affordable or subsidized housing. A waiver is void. No increase while the unit breaks the warranty of habitability, unless the tenant caused it.",
        "cite": "14 M.R.S. §§ 6015, 6016"
      },
      "NONRENEWAL": {
        "email": "COURTESY",
        "methods": [
          "IN_HAND",
          "POSTING_AND_MAIL"
        ],
        "form": "Include language telling the tenant of the right to contest the termination in court.",
        "text": "A fixed-term lease needs no notice to end. A tenancy at will ends on at least 30 days' written notice, served as the statute says; if rent is paid through a later date, the notice must end on or after it.",
        "cite": "14 M.R.S. §§ 6001(1), 6002(1)"
      },
      "BALANCE": {
        "email": "COUNTS",
        "text": "A statement of what's owed may go by e-mail by agreement. A late fee is not rent for the 7-day nonpayment notice. Give a written receipt for cash.",
        "cite": "14 M.R.S. §§ 6022, 6028"
      }
    },
    "lateFee": {
      "noticeRequired": true,
      "text": "You may charge a late penalty only if you told the tenant in writing when the lease was signed that a penalty of up to 4% of one month's rent may be charged. Rent is late only after 15 days; the cap is 4% of the amount due for one month.",
      "cite": "14 M.R.S. § 6028"
    }
  },
  "MI": {
    "methods": {
      "list": [
        "IN_HAND",
        "FIRST_CLASS"
      ],
      "mailDays": null,
      "text": "Michigan sets methods only for a demand for possession or payment: personal delivery, delivery at the home to a household member or employee of suitable age, first-class mail, or e-mail with the tenant's specific consent. For a notice to quit, no statute names a method: hand it over or mail it first class, and keep proof.",
      "cite": "MCL 600.5718; MCL 554.134"
    },
    "email": {
      "status": "BY_AGREEMENT",
      "agreement": "TENANT_CONSENT",
      "paperOnRequest": true,
      "proof": false,
      "text": "Ordinary notices may go by e-mail where both sides agreed to deal electronically. A demand for possession or payment may go by e-mail only if the tenant consented in writing specifically to e-mail service and the consent was confirmed by an e-mail exchange (one side sends, the other replies). You can't refuse to lease to someone who declines.",
      "cite": "MCL 600.5718(1)(d), (2); MCL 450.835(2)-(3), 450.838",
      "quote": "has in writing specifically consented to electronic service of the demand"
    },
    "notices": {
      "RENT_INCREASE": {
        "email": "COUNTS",
        "text": "No rent-increase statute. A lease may allow adjustments on at least 30 days' written notice only for listed reasons (laws, certain rules, and cost increases in property taxes, utilities or listed insurance). Otherwise a periodic rent changes by ending the tenancy or by agreement. Local rent control is barred.",
        "cite": "MCL 554.633(1)(l); MCL 123.411"
      },
      "NONRENEWAL": {
        "email": "COURTESY",
        "text": "A fixed-term lease needs no notice to end. A periodic tenancy ends on one month's notice, or notice equal to the rent interval where rent is paid more often; a notice naming the wrong day still ends it at the end of a full period. Give it in writing.",
        "cite": "MCL 554.134(1), (3); MCL 600.5714(1)(c)(ii)"
      },
      "BALANCE": {
        "email": "COUNTS",
        "text": "A balance statement may go by e-mail by agreement. A formal demand for payment must be written, state the premises, reasons, time to cure and amount, be dated and signed, and may go by e-mail only with the specific consent above.",
        "cite": "MCL 600.5716, 600.5718"
      }
    },
    "lateFee": {
      "noticeRequired": false,
      "text": "No cap or notice before a late fee. The lease can't let you raise the late fee mid-term without the tenant's written consent, and at least one way to pay rent must be free of added fees.",
      "cite": "MCL 554.633"
    }
  },
  "MN": {
    "methods": {
      "list": [
        "IN_HAND",
        "FIRST_CLASS"
      ],
      "mailDays": null,
      "text": "Minnesota sets methods statute by statute. A rent-increase notice and a notice ending a tenancy at will name no method; hand it over or mail it first class in a way you can prove.",
      "cite": "Minn. Stat. §§ 504B.135, 504B.321"
    },
    "email": {
      "status": "BY_AGREEMENT",
      "agreement": "LEASE_TERM",
      "paperOnRequest": true,
      "proof": false,
      "text": "E-mail counts only where both sides agreed to deal electronically, judged by conduct, not a lease recital alone: use the e-mail notices clause and actually deal with each other by e-mail. The tenant may refuse later and must be able to keep the record. A notice with a set method goes that way.",
      "cite": "Minn. Stat. ch. 325L",
      "quote": "a writing requirement is met only if the tenant can retain the record at receipt"
    },
    "notices": {
      "RENT_INCREASE": {
        "email": "COUNTS",
        "text": "No set period for ordinary leases, but where the lease gives you a different rent-increase or notice-to-quit period than the tenant's move-out notice, yours can't be shorter than the tenant's. Local rent stabilization (St. Paul, and Minneapolis if adopted) may add rules.",
        "cite": "Minn. Stat. § 504B.147"
      },
      "NONRENEWAL": {
        "email": "COURTESY",
        "text": "A fixed-term lease needs no statutory notice, but a nonrenewal notice can't be shorter than the tenant's notice period. Tenancy at will: written notice at least the rent interval or three months, whichever is less. Where a lease of two months or more renews automatically, give a written notice pointing to the renewal clause by personal service or certified mail, 15 to 30 days before the tenant's own notice deadline.",
        "cite": "Minn. Stat. §§ 504B.135, 504B.145, 504B.147"
      },
      "BALANCE": {
        "email": "COUNTS",
        "text": "An informal balance statement may go by e-mail by agreement. The 14-day notice before a nonpayment eviction is different: delivered personally or by first-class mail, never e-mail, with set contents.",
        "cite": "Minn. Stat. § 504B.321, subd. 1a"
      }
    },
    "lateFee": {
      "noticeRequired": false,
      "text": "No notice before a late fee. It must be agreed in writing, capped at 8% of the overdue rent, and with housing assistance only on the tenant's share. Before a nonpayment eviction, the 14-day notice must give the total due, an itemized accounting of unpaid rent, late fees and other charges, the name and address of who takes payment, and the statute's three statements.",
      "cite": "Minn. Stat. §§ 504B.177(a), 504B.321, subd. 1a"
    }
  },
  "MO": {
    "methods": {
      "list": [
        "IN_HAND",
        "LEFT_WITH_ADULT"
      ],
      "mailDays": null,
      "text": "Unless a statute names another method, hand the notice to the tenant or leave it at the tenant's home with a family member over 15. Mail isn't one of these methods, and periods run from receipt.",
      "cite": "Mo. Rev. Stat. § 1.190"
    },
    "email": {
      "status": "BY_AGREEMENT",
      "agreement": "LEASE_TERM",
      "paperOnRequest": true,
      "proof": false,
      "text": "Routine written notices may go by e-mail where both sides agreed to deal electronically (the lease's e-mail clause) and the tenant can keep the record. Either side may stop later. Use the statutory method for notices that end the tenancy.",
      "cite": "Mo. Rev. Stat. §§ 432.220(2)-(3), 432.235",
      "quote": "applies only to transactions between parties each of which has agreed to conduct transactions by electronic means"
    },
    "notices": {
      "RENT_INCREASE": {
        "email": "COURTESY",
        "text": "No rent-increase statute; local rent control is barred. A fixed-term lease only as it allows. Month to month, the new rent comes through a written notice ending the tenancy on a rent day at least one month after receipt, with an offer of new terms: deliver that notice in hand or to a family member over 15 at the home. An offer the tenant signs may go by e-mail.",
        "cite": "Mo. Rev. Stat. §§ 441.060(4)(1), 441.043"
      },
      "NONRENEWAL": {
        "email": "COURTESY",
        "text": "A fixed-term lease needs no notice. Month to month: written notice ending on a rent day at least one month after receipt; tenancy at will or under a year, one month's written notice; year to year, 60 days before the year ends, in writing.",
        "cite": "Mo. Rev. Stat. §§ 441.050, 441.060, 441.070"
      },
      "BALANCE": {
        "email": "COUNTS",
        "text": "A statement of what's owed may go by e-mail by agreement. A late fee is not rent for possession purposes.",
        "cite": "Mo. Rev. Stat. § 535.020"
      }
    },
    "lateFee": {
      "noticeRequired": false,
      "text": "No cap, grace period or notice before a late fee. Put it in the lease.",
      "cite": "Mo. Rev. Stat. ch. 441"
    },
    "courts": "Whether Missouri's general hand-delivery rule is a set method that rules out e-mail for a notice ending a tenancy is for the courts; deliver it on paper."
  },
  "MP": {
    "methods": {
      "list": [
        "IN_HAND",
        "FIRST_CLASS"
      ],
      "mailDays": null,
      "text": "The Commonwealth sets no method for a notice ending a periodic tenancy, a rent change or a balance notice; deliver on paper in a way you can prove. The three-day unpaid-rent notice is handed to the tenant, or left at the home if the tenant is away.",
      "cite": "2 CMC §§ 40203, 40204(b)"
    },
    "email": {
      "status": "BY_AGREEMENT",
      "agreement": "TENANT_CONSENT",
      "paperOnRequest": true,
      "proof": false,
      "text": "There's no Commonwealth electronic-transactions law; federal law applies. Where no law requires writing, the lease decides. Where a law requires written notice, e-mail counts only after the tenant's federal e-consent: a clear statement of the right to paper and to withdraw, and consent given electronically in a way that shows access. Notices of default or eviction for the tenant's home go on paper.",
      "cite": "15 U.S.C. §§ 7001(c), 7003(b)(2)(B)",
      "quote": "a clear and conspicuous statement"
    },
    "notices": {
      "RENT_INCREASE": {
        "email": "COUNTS",
        "text": "No set period. A fixed-term lease only as it allows. For a periodic tenancy, give written notice at least as far ahead as the notice ending it (15 days before a monthly period ends), effective at a new period. No increase while a Governor's price freeze is in effect.",
        "cite": "2 CMC § 40203; 2 CMC § 5142"
      },
      "NONRENEWAL": {
        "email": "COURTESY",
        "text": "A fixed-term lease needs no notice; accepting rent alone doesn't renew it. A periodic tenancy ends by written notice, unless otherwise agreed: 15 days before a monthly period ends, 7 weekly, 30 quarterly, 60 yearly.",
        "cite": "2 CMC §§ 40203, 40204(a)"
      },
      "BALANCE": {
        "email": "COUNTS",
        "text": "A statement of what's owed may go by e-mail under the lease. The three-day unpaid-rent notice goes on paper.",
        "cite": "2 CMC § 40204(b)"
      }
    },
    "lateFee": {
      "noticeRequired": false,
      "text": "No cap, grace period or notice before a late fee. Put it in the lease; a collection agency can't add a fee the lease doesn't expressly allow.",
      "cite": "No Commonwealth late-fee statute"
    },
    "courts": "Whether a late fee counts as interest under the usury laws is for the courts; charge one reasonable fee, with no daily or compounding charge."
  },
  "MS": {
    "methods": {
      "list": [
        "IN_HAND",
        "CERTIFIED"
      ],
      "mailDays": null,
      "text": "Mississippi's landlord-tenant act doesn't say how a written notice is delivered. Hand it over with a witness or signed receipt, or send it by certified mail, and keep a copy.",
      "cite": "Miss. Code Ann. §§ 89-8-19, 89-8-33(b)"
    },
    "email": {
      "status": "BY_AGREEMENT",
      "agreement": "LEASE_TERM",
      "paperOnRequest": true,
      "proof": false,
      "text": "Breach and nonpayment notices may go by e-mail or text only if the tenant agreed in writing to be notified that way. Other notices may go by e-mail where both sides agreed to deal electronically, but that law doesn't cover notices of default or eviction for the tenant's home. Send notices that end the tenancy on paper.",
      "cite": "Miss. Code Ann. §§ 89-8-13(3), (5)(a), 75-12-9(b)-(c), 75-12-5(b)(4)",
      "quote": "in writing, or by email or text message if the breaching party has agreed in writing to be notified by email or text message"
    },
    "notices": {
      "RENT_INCREASE": {
        "email": "COURTESY",
        "text": "No rent-increase statute. Month to month, change rent by written notice at least 30 days (week to week, 7) before the new rent starts, saying the tenancy ends unless the tenant stays at the new rent. Deliver it on paper.",
        "cite": "Miss. Code Ann. § 89-8-19(2)-(3)"
      },
      "NONRENEWAL": {
        "email": "COURTESY",
        "text": "A fixed-term lease ends on its date without notice. Month to month: written notice at least 30 days before the end date; week to week, 7 days.",
        "cite": "Miss. Code Ann. §§ 89-8-17(1), 89-8-19(2)-(3)"
      },
      "BALANCE": {
        "email": "COUNTS",
        "text": "A notice of rent owed may go by e-mail or text only if the tenant agreed in writing to be notified that way; otherwise deliver it on paper.",
        "cite": "Miss. Code Ann. § 89-8-13(5)(a)"
      }
    },
    "lateFee": {
      "noticeRequired": false,
      "text": "No cap, grace period or notice before a late fee. Late fees count as rent only if the lease requires them.",
      "cite": "Miss. Code Ann. § 89-8-7(1)(k)"
    },
    "courts": "Whether a notice ending a month-to-month tenancy is an eviction notice outside the e-mail law is for the courts; deliver it on paper."
  },
  "MT": {
    "methods": {
      "list": [
        "IN_HAND",
        "FIRST_CLASS",
        "CERTIFIED"
      ],
      "mailDays": 3,
      "text": "Notice is given by hand delivery, or by mail with a certificate of mailing or by certified mail to the address the tenant named (or the last known address); mailed notice counts as served three days after mailing.",
      "cite": "Mont. Code Ann. § 70-24-108(1)(d)"
    },
    "email": {
      "status": "BY_AGREEMENT",
      "agreement": "LEASE_TERM",
      "paperOnRequest": true,
      "proof": true,
      "text": "Notice may go to an e-mail address the tenant gave in the lease under a clause letting a party choose e-mail notice; the lease can't require an e-mail address. E-mail notice is complete only when a read receipt or a reply (not an automatic one) comes back, so keep it. Either side may stop dealing electronically. Portal and text messages count only if you can prove the tenant actually knew.",
      "cite": "Mont. Code Ann. §§ 70-24-108(1)(c), 70-24-202(4), 30-18-104(3)",
      "quote": "Notice by electronic mail is complete on receipt of a read receipt generated by an electronic mail system or an electronic mail reply other than an automatically generated electronic mail reply"
    },
    "notices": {
      "RENT_INCREASE": {
        "email": "COUNTS",
        "text": "Month to month: written notice at least 15 days before the month ends changes the terms from the end of the month. A fixed-term lease only as it provides.",
        "cite": "Mont. Code Ann. § 70-26-109"
      },
      "NONRENEWAL": {
        "email": "COUNTS",
        "text": "At least 30 days' written notice before the date named (week to week, 7 days). A 30-day written notice before a lease's original end date stops it continuing month to month.",
        "cite": "Mont. Code Ann. §§ 70-24-441(1)-(2), 70-24-205"
      },
      "BALANCE": {
        "email": "COUNTS",
        "text": "A statement of what's owed may go by e-mail under the lease's e-mail clause, complete on a read receipt or reply.",
        "cite": "Mont. Code Ann. § 70-24-108(1)(c)"
      }
    },
    "lateFee": {
      "noticeRequired": false,
      "text": "No notice, cap or grace period. Late fees count as rent only as agreed in the lease, and a penalty fixed in advance is void unless actual damage is impracticable to fix.",
      "cite": "Mont. Code Ann. §§ 70-24-103(14), 28-2-721"
    }
  },
  "NC": {
    "methods": {
      "list": [
        "IN_HAND",
        "FIRST_CLASS"
      ],
      "mailDays": null,
      "text": "North Carolina sets no general method for a landlord's notice; the lease's notice clause governs ordinary notices. Hand it over or mail it in a way you can prove.",
      "cite": "N.C. Gen. Stat. ch. 42"
    },
    "email": {
      "status": "BY_AGREEMENT",
      "agreement": "LEASE_TERM",
      "paperOnRequest": true,
      "proof": false,
      "text": "E-mail counts where both sides agreed to deal electronically; a lease e-mail notice clause is the clearest proof. Either side may stop later. The e-mail law doesn't cover notices of default, eviction or the right to cure for the tenant's home.",
      "cite": "N.C. Gen. Stat. §§ 66-315(b)-(c), 66-313(e)(2)",
      "quote": "This Article applies only to transactions between parties each of which has agreed to conduct transactions by electronic means"
    },
    "notices": {
      "RENT_INCREASE": {
        "email": "COUNTS",
        "form": "On an automatic-renewal notice, show any changing terms clearly and conspicuously in at least 12-point bold type.",
        "text": "No rent-increase statute; local rent control is barred. A fixed-term lease only as it allows. For a lease that renews automatically for more than 60 days with changed terms, give written notice by personal delivery, e-mail or first-class mail 15 to 45 days before renewal.",
        "cite": "N.C. Gen. Stat. §§ 42-14.1, 75-41(a)(3)-(4)"
      },
      "NONRENEWAL": {
        "email": "COURTESY",
        "text": "Month to month: 7 days' notice; week to week, 2 days; year to year, one month before the year ends. Give it in writing. A fixed-term lease ends on its date.",
        "cite": "N.C. Gen. Stat. §§ 42-14, 42-26(a)(1)"
      },
      "BALANCE": {
        "email": "COURTESY",
        "text": "A late-rent notice is a notice of default outside the e-mail law: deliver it on paper, in hand or by mail. Keep it accurate and itemized and make no threats.",
        "cite": "N.C. Gen. Stat. § 66-313(e)(2)"
      }
    },
    "lateFee": {
      "noticeRequired": false,
      "text": "No notice before a late fee, but it must be agreed and may be charged only once rent is five days late; cap the greater of $15 or 5% monthly ($4 or 5% weekly); once per late payment.",
      "cite": "N.C. Gen. Stat. § 42-46(a)"
    },
    "courts": "Whether the state's debt-collection law reaches a landlord's own rent statement, and whether a notice ending a tenancy is an eviction notice outside the e-mail law, are for the courts; keep statements accurate and itemized, and deliver notices ending a tenancy on paper."
  },
  "ND": {
    "methods": {
      "list": [
        "IN_HAND",
        "FIRST_CLASS"
      ],
      "mailDays": null,
      "text": "North Dakota sets methods notice by notice; for anything else, hand it over or mail it in a way you can prove.",
      "cite": "N.D.C.C. ch. 47-16"
    },
    "email": {
      "status": "BY_AGREEMENT",
      "agreement": "LEASE_TERM",
      "paperOnRequest": true,
      "proof": false,
      "text": "E-mail counts where both sides agreed to deal electronically and the tenant can store or print it. Where a statute names a method (the automatic-renewal notice, notice ending a tenancy at will), e-mail doesn't replace it.",
      "cite": "N.D.C.C. §§ 9-16-04(2), 9-16-07(3)",
      "quote": "This chapter applies only to transactions between parties each of which has agreed to conduct transactions by electronic means"
    },
    "notices": {
      "RENT_INCREASE": {
        "email": "COUNTS",
        "text": "Month to month: written notice at least 30 days before the month ends changes the terms from the end of the month, served in any reasonable manner that actually informs the tenant. The tenant may then end the tenancy at month's end on 25 days' notice.",
        "cite": "N.D.C.C. §§ 47-16-07, 47-16-15(3)"
      },
      "NONRENEWAL": {
        "email": "COURTESY",
        "methods": [
          "IN_HAND",
          "LEFT_WITH_ADULT",
          "POSTING"
        ],
        "text": "Month to month: at least one calendar month's written notice, unless otherwise agreed in writing. A tenancy at will ends by written notice handed to the tenant or a person of discretion living there, or posted if neither can be found. A lease of two months or more with an automatic renewal clause can't be enforced unless you notified the tenant of it in writing, personally or by first-class mail, at least 30 days before it expires.",
        "cite": "N.D.C.C. §§ 47-16-15(2), (5), 47-16-06.1, 47-17-02"
      },
      "BALANCE": {
        "email": "COUNTS",
        "text": "A statement of what's owed may go by e-mail by agreement.",
        "cite": "N.D.C.C. § 9-16-04(2)"
      }
    },
    "lateFee": {
      "noticeRequired": false,
      "text": "No cap, grace period or notice for ordinary rentals. Put the fee in the lease as a defensible estimate of loss.",
      "cite": "N.D.C.C. §§ 9-08-03, 9-08-04"
    }
  },
  "NE": {
    "methods": {
      "list": [
        "IN_HAND",
        "FIRST_CLASS"
      ],
      "mailDays": null,
      "text": "A tenant receives a notice when it comes to the tenant's attention, or it's handed over, mailed to the address the tenant gave (or the last known home), or delivered electronically as the statute allows.",
      "cite": "Neb. Rev. Stat. § 76-1413(2)"
    },
    "email": {
      "status": "BY_AGREEMENT",
      "agreement": "TENANT_CONSENT",
      "paperOnRequest": true,
      "proof": false,
      "text": "Electronic delivery needs the tenant's own consent, given after a clear statement of the right to withdraw at any time, which notices it covers, the right to paper by mail, and how to withdraw or update the address, plus the hardware and software needs; the tenant must consent electronically in a way that shows access. A lease can't require it. A portal post counts only with a separate e-mail telling the tenant of it. If two e-mails bounce in 30 days, or you have reason to think a notice wasn't received, send by mail.",
      "cite": "Neb. Rev. Stat. § 76-1413(4)-(15)",
      "quote": "The tenant has affirmatively consented to such method of delivery and has not withdrawn the consent"
    },
    "notices": {
      "RENT_INCREASE": {
        "email": "COUNTS",
        "text": "No rent-increase statute. A fixed-term lease changes only by its schedule or a signed amendment. Month to month, the new rent comes through the 30-day notice ending the tenancy.",
        "cite": "Neb. Rev. Stat. § 76-1437(2)"
      },
      "NONRENEWAL": {
        "email": "COUNTS",
        "text": "Month to month: written notice at least 30 days before the periodic rental date named (week to week, 7 days). A fixed-term lease needs no notice to end.",
        "cite": "Neb. Rev. Stat. § 76-1437(1)-(2)"
      },
      "BALANCE": {
        "email": "COUNTS",
        "text": "A statement of what's owed may go electronically with the tenant's consent.",
        "cite": "Neb. Rev. Stat. § 76-1413"
      }
    },
    "lateFee": {
      "noticeRequired": false,
      "text": "Nebraska's act doesn't mention late fees: no cap, grace period or notice. It exists only as a lease term.",
      "cite": "Neb. Rev. Stat. § 76-1414(1)"
    }
  },
  "NH": {
    "methods": {
      "list": [
        "IN_HAND",
        "POSTING"
      ],
      "mailDays": null,
      "text": "A rent demand or eviction notice may be served by anyone, on the tenant in person or left at the tenant's home; keep a true copy and an affidavit of service. A warning before an eviction for tenant conduct may also go by certified mail.",
      "cite": "RSA 540:5, I; 540:2, III"
    },
    "email": {
      "status": "NOT_ALLOWED",
      "agreement": null,
      "paperOnRequest": true,
      "proof": false,
      "text": "New Hampshire's e-mail law doesn't authorize electronic delivery of notices of default, eviction or the right to cure, and these notices tie into eviction grounds. Serve them in person or at the home; an e-mail is a copy. Routine messages no statute governs may go by e-mail by agreement.",
      "cite": "RSA 294-E:3, IV; 294-E:5, II-III; 294-E:8, II(b)",
      "quote": "the record must be sent, communicated, or transmitted by the method specified in the other law"
    },
    "notices": {
      "RENT_INCREASE": {
        "email": "COURTESY",
        "form": "State the amount of the increase and the date it takes effect.",
        "text": "For restricted property, a tenant's refusal of a rent increase is good cause only if you gave written notice of the amount and effective date at least 30 days before. Give the same written notice for other property.",
        "cite": "RSA 540:2, IV"
      },
      "NONRENEWAL": {
        "email": "COURTESY",
        "form": "State the reason with specificity and include the information on the court's form.",
        "text": "For restricted property with a lease of 12 months or more, nonrenewal is a ground only if you gave written notice at least 60 days before the term ends that it won't renew and the tenant must leave, and you file within 6 months after it expires. Any eviction notice: 30 days (7 for listed grounds), stating the reason specifically, with the court form's information.",
        "cite": "RSA 540:2, II(i); 540:3, II-III; 540:5, II"
      },
      "BALANCE": {
        "email": "COURTESY",
        "text": "A demand for rent is served in person or at the home and carries the court form's information; an e-mail is a copy.",
        "cite": "RSA 540:5, I-II"
      }
    },
    "lateFee": {
      "noticeRequired": false,
      "text": "No cap, grace period or notice. Put the fee in the lease: a tenant can stop a nonpayment case by paying rent plus lawful charges in the lease, $15 and costs.",
      "cite": "RSA 540:9"
    }
  },
  "NJ": {
    "methods": {
      "list": [
        "IN_HAND",
        "LEFT_WITH_ADULT",
        "CERTIFIED"
      ],
      "mailDays": null,
      "text": "For tenancies under the Anti-Eviction Act, a notice ending the tenancy is served in person, left at the home with a family member over 14, or by certified mail (by regular mail if the certified letter isn't claimed). Use the same methods for other notices.",
      "cite": "N.J.S.A. 2A:18-61.2"
    },
    "email": {
      "status": "BY_AGREEMENT",
      "agreement": "LEASE_TERM",
      "paperOnRequest": true,
      "proof": false,
      "text": "Ordinary notices may go by e-mail where both sides agreed, and either side may stop later. E-mail doesn't cover notices of default, eviction or the right to cure for the tenant's home, and no statute lets e-mail replace a set method.",
      "cite": "N.J.S.A. 12A:12-5(b)-(c), 12A:12-3(c)(2)(b)",
      "quote": "notices of default, eviction or the right to cure under a rental agreement for a primary residence"
    },
    "notices": {
      "RENT_INCREASE": {
        "email": "COURTESY",
        "text": "Under the Anti-Eviction Act, a rent increase is enforced through a notice to quit plus a notice of increase; the increase must not be unconscionable and must follow local rent control. Give the period of a notice to quit (one month for month to month, three months for year to year), served as above.",
        "cite": "N.J.S.A. 2A:18-61.1(f), 2A:18-56"
      },
      "NONRENEWAL": {
        "email": "COURTESY",
        "text": "For most tenancies, the end of a lease isn't a ground to remove a tenant, so a no-cause nonrenewal isn't available. You may propose reasonable changes at the end of a lease; if the tenant refuses after written notice, serve a notice to quit. Owner-occupied buildings with two or fewer units follow the ordinary notice-to-quit periods.",
        "cite": "N.J.S.A. 2A:18-61.1(i), 2A:18-61.3, 2A:18-56"
      },
      "BALANCE": {
        "email": "COUNTS",
        "text": "A statement of what's owed may go by e-mail by agreement. Cash payments need a receipt, printed or e-mailed.",
        "cite": "N.J.S.A. 46:8-49.2"
      }
    },
    "lateFee": {
      "noticeRequired": false,
      "text": "No general cap or grace period. Seniors and some benefit recipients whose rent is due on the 1st get a five-business-day grace period before any late charge. State the fee in the lease.",
      "cite": "N.J.S.A. 2A:42-6.1, -6.3"
    }
  },
  "NM": {
    "methods": {
      "list": [
        "IN_HAND",
        "FIRST_CLASS",
        "POSTING_AND_MAIL"
      ],
      "mailDays": null,
      "text": "A tenant receives written notice when it's handed over or mailed to the address the tenant gave (or the last known home). A notice other than a nonpayment notice may be posted only if also mailed first class or handed over; a posted notice must be taped on all sides or placed in a mail or notice box. State the date on the notice.",
      "cite": "NMSA 1978, § 47-8-13"
    },
    "email": {
      "status": "BY_AGREEMENT",
      "agreement": "LEASE_TERM",
      "paperOnRequest": true,
      "proof": false,
      "text": "Routine notices may go by e-mail where both sides agreed (the lease's e-mail clause), and either side may stop later. E-mail doesn't cover notices of nonpayment, default, eviction or the right to cure, and a lease can't replace a required written notice with a call or text.",
      "cite": "NMSA 1978, §§ 14-16-5(b)-(c), 14-16-7(c), 14-16-3(B)(2)(b)",
      "quote": "applies only to transactions between parties each of which has agreed to conduct transactions by electronic means"
    },
    "notices": {
      "RENT_INCREASE": {
        "email": "COUNTS",
        "text": "Month to month: written notice at least 30 days before the periodic rental date; a fixed term, at least 30 days before it ends; periods under a month, one period ahead. A fee increase needs 60 days' written notice. Handing or mailing it too is the safe course.",
        "cite": "NMSA 1978, §§ 47-8-15(F), 47-8-19.4"
      },
      "NONRENEWAL": {
        "email": "COURTESY",
        "text": "A week-to-week or month-to-month tenancy ends by written notice (30 days month to month, 7 week to week), served by the methods above.",
        "cite": "NMSA 1978, §§ 47-8-37(A)-(B), 47-8-13"
      },
      "BALANCE": {
        "email": "COURTESY",
        "text": "A notice of rent owed is effective only handed over, mailed or posted on an exterior door; e-mail doesn't cover nonpayment notices. A late fee alone can't support a nonpayment notice.",
        "cite": "NMSA 1978, §§ 47-8-13, 47-8-3(P)"
      }
    },
    "lateFee": {
      "noticeRequired": true,
      "text": "A late fee is allowed only if the lease provides it, capped at 5% of the rent for each period in default, figured only on rent; to charge it, give notice of the fee no later than the last day of the next rental period. Put that notice in writing.",
      "cite": "NMSA 1978, § 47-8-15(D)"
    },
    "courts": "Whether a notice ending a tenancy is an eviction notice outside the e-mail law is for the courts; deliver it on paper."
  },
  "NV": {
    "methods": {
      "list": [
        "IN_HAND",
        "LEFT_WITH_ADULT",
        "POSTING_AND_MAIL"
      ],
      "mailDays": null,
      "text": "Written notices under Nevada's landlord-tenant chapter are served the way eviction notices are: handed to the tenant; if the tenant is away from home and work, left with a person of suitable age there and mailed; or, if that fails, posted on the property, handed to someone living there if found, and mailed. Mail alone isn't a method. The safe course is to have a sheriff, constable, licensed process server or an attorney's agent serve it.",
      "cite": "NRS 118A.190(2), 40.280(1)"
    },
    "email": {
      "status": "NOT_ALLOWED",
      "agreement": null,
      "paperOnRequest": false,
      "proof": false,
      "text": "Because the statute fixes how these notices are served, e-mail doesn't deliver them, even by agreement; an e-mail is a copy.",
      "cite": "NRS 118A.190(2), 719.220(2), 719.250",
      "quote": "Written notices to the tenant prescribed by this chapter shall be served in the manner provided by NRS 40.280."
    },
    "notices": {
      "RENT_INCREASE": {
        "email": "COURTESY",
        "text": "Serve written notice of a rent increase 60 days before the first increased payment (30 days for a periodic tenancy under a month), even for increases the lease schedules. Because Nevada's rent is one figure, raising a required monthly fee is treated as a rent increase with the same notice.",
        "cite": "NRS 118A.300, 118A.200(6)-(7)"
      },
      "NONRENEWAL": {
        "email": "COURTESY",
        "text": "A fixed-term lease ends without notice. Periodic: at least 7 days (week to week) or 30 days (other periods). A tenant 60 or older or with a disability may ask in writing, with proof, for 30 more days. Serve it as above, by a sheriff, constable, licensed process server or attorney's agent, and keep proof of service.",
        "cite": "NRS 40.250, 40.251(1)(b)(1), (2), 40.280"
      },
      "BALANCE": {
        "email": "COURTESY",
        "text": "Deliver a statement of what's owed on paper as well; an e-mail is a copy.",
        "cite": "NRS 118A.190(2)"
      }
    },
    "lateFee": {
      "noticeRequired": false,
      "text": "No notice before a late fee. It must be reasonable and set out in the lease; none until rent is 3 days late (for tenancies longer than week to week); cap 5% of the periodic rent. No late fee on rent lawfully withheld.",
      "cite": "NRS 118A.210(4)"
    },
    "courts": "Whether every written notice under the landlord-tenant chapter must be served by a sheriff, constable, licensed process server or attorney's agent is for the courts; use one."
  },
  "NY": {
    "methods": {
      "list": [
        "IN_HAND",
        "CERTIFIED"
      ],
      "mailDays": null,
      "text": "New York sets methods notice by notice. A notice with no named method (such as the renewal and nonrenewal notice outside New York City) must be written; hand it over or send it by certified mail with proof. A late-rent notice goes by certified mail.",
      "cite": "N.Y. Real Prop. Law §§ 226-c, 235-e(d)"
    },
    "email": {
      "status": "SILENT",
      "agreement": null,
      "paperOnRequest": false,
      "proof": false,
      "text": "New York's landlord-tenant laws don't provide for e-mail notices, and the electronic records law doesn't override a statute's service method. Deliver these notices on paper; an e-mail is a copy.",
      "cite": "N.Y. State Tech. Law §§ 305(3), 309",
      "quote": "does not displace statutes that prescribe a method of service"
    },
    "notices": {
      "RENT_INCREASE": {
        "email": "COURTESY",
        "form": "Append or include the Good Cause Eviction Law notice.",
        "text": "If you'll offer a renewal with a rent increase of 5% or more, give written notice: 30, 60 or 90 days ahead depending on how long the tenant has lived there or the lease length, whichever is longer. Late notice keeps the old terms until the notice period runs. Good Cause units: renewal changes at least 30 but no more than 90 days before the lease ends.",
        "cite": "N.Y. Real Prop. Law §§ 226-c(1)(a), (2), 216(1)(j)"
      },
      "NONRENEWAL": {
        "email": "COURTESY",
        "form": "Append or include the Good Cause Eviction Law notice.",
        "text": "If you won't renew, give the same written notice, 30, 60 or 90 days ahead, with the Good Cause notice. Outside New York City a residential landlord uses this notice to end a month-to-month tenancy; in the City, that notice is served like court papers. Good Cause units can be ended only on a listed ground.",
        "cite": "N.Y. Real Prop. Law §§ 226-c, 232-a, 232-b, 216(1)"
      },
      "BALANCE": {
        "email": "COURTESY",
        "methods": [
          "CERTIFIED"
        ],
        "text": "If rent isn't received within five days of the due date, send the tenant a written notice by certified mail saying so; failing to send it is a defense in a later nonpayment case. E-mail doesn't satisfy this.",
        "cite": "N.Y. Real Prop. Law § 235-e(d)"
      }
    },
    "lateFee": {
      "noticeRequired": true,
      "text": "No late fee until rent is more than five days late, capped at the lesser of $50 or 5% of the monthly rent; a lease term otherwise is void. Separately, rent not received within five days requires a certified-mail notice of nonpayment.",
      "cite": "N.Y. Real Prop. Law §§ 238-a(2)-(3), 235-e(d)"
    },
    "courts": "Whether an e-mailed renewal or nonrenewal notice is actual written notice between parties who agreed to e-mail is for the courts; deliver it on paper."
  },
  "OH": {
    "methods": {
      "list": [
        "IN_HAND",
        "FIRST_CLASS"
      ],
      "mailDays": null,
      "text": "Ohio sets no method for a landlord's ordinary notices; hand it over or mail it in a way you can prove. A lease may add methods but can't make one the only way.",
      "cite": "R.C. 5321.13(A), 5321.17"
    },
    "email": {
      "status": "BY_AGREEMENT",
      "agreement": "LEASE_TERM",
      "paperOnRequest": true,
      "proof": false,
      "text": "Ohio's electronic-transactions law excludes nothing for eviction, default or cure notices. Since the notice ending a tenancy has no set method, an e-mailed or portal notice counts where both sides agreed to deal electronically. Either side may refuse later. The eviction notice to leave can't go by e-mail.",
      "cite": "R.C. 1306.02(B), 1306.04(B)-(C)",
      "quote": "only between parties who have each agreed to conduct transactions by electronic means"
    },
    "notices": {
      "RENT_INCREASE": {
        "email": "COUNTS",
        "text": "No rent-increase notice statute. A periodic rent changes by ending the tenancy on statutory notice and offering new terms; a fixed term only by agreement. Local rent control is barred.",
        "cite": "R.C. 5321.17, 5321.19"
      },
      "NONRENEWAL": {
        "email": "COUNTS",
        "text": "Month to month: notice at least 30 days before the periodic rental date (week to week, 7 days). The statute doesn't require writing; write it anyway. A fixed term has no nonrenewal notice rule.",
        "cite": "R.C. 5321.17(A)-(B)"
      },
      "BALANCE": {
        "email": "COUNTS",
        "text": "A statement of what's owed may go by e-mail by agreement.",
        "cite": "R.C. 1306.04(B)"
      }
    },
    "lateFee": {
      "noticeRequired": false,
      "text": "No cap, grace period or notice; only the unconscionability rule limits it. Put it in the lease.",
      "cite": "R.C. 5321.14"
    }
  },
  "OK": {
    "methods": {
      "list": [
        "IN_HAND",
        "LEFT_WITH_ADULT",
        "POSTING_AND_MAIL"
      ],
      "mailDays": null,
      "text": "A written notice ending a tenancy is served on the tenant in person; if the tenant can't be found, on a family member over 12 living there; if neither, posted on the home and mailed by certified mail. Use the same service for a notice of a lease violation.",
      "cite": "41 O.S. § 111(E)"
    },
    "email": {
      "status": "BY_AGREEMENT",
      "agreement": "LEASE_TERM",
      "paperOnRequest": true,
      "proof": false,
      "text": "E-mail works only for notices the lease requires and no law requires, under an e-mail notice clause either side may withdraw. It doesn't replace the statutory service for a notice ending the tenancy, a rent demand or a lease-violation notice.",
      "cite": "12A O.S. §§ 15-105(b)-(c), 15-108(b)(2)",
      "quote": "the record must be sent, communicated, or transmitted by the method specified in the other law"
    },
    "notices": {
      "RENT_INCREASE": {
        "email": "COUNTS",
        "text": "No rent-increase notice, limit or cap in ordinary times; cities can't regulate rent. A pure rent-increase letter may go by agreed e-mail; if the increase comes by ending a periodic tenancy, serve that notice at least 30 days ahead as above. During a declared emergency and 30 days after (180 more days for dwellings), no more than 10% above the pre-declaration price.",
        "cite": "41 O.S. § 111; 15 O.S. § 777.4"
      },
      "NONRENEWAL": {
        "email": "COURTESY",
        "text": "A fixed-term lease expires on its end date without notice unless otherwise agreed. Month to month or at will: written notice at least 30 days before the end date, counted from the day it's served; shorter periods, 7 days.",
        "cite": "41 O.S. § 111(A)-(C), (E)"
      },
      "BALANCE": {
        "email": "COURTESY",
        "text": "Serve a notice of unpaid rent as you would a notice ending the tenancy; an e-mail is a copy.",
        "cite": "41 O.S. § 111(E)"
      }
    },
    "lateFee": {
      "noticeRequired": false,
      "text": "No cap, grace period or notice. It must be agreed in the lease as an amount for damage that would be impracticable or extremely difficult to fix; a penalty is void.",
      "cite": "15 O.S. §§ 213-215"
    }
  },
  "OR": {
    "methods": {
      "list": [
        "IN_HAND",
        "FIRST_CLASS",
        "POSTING_AND_MAIL"
      ],
      "mailDays": 3,
      "text": "Where Oregon's landlord-tenant law requires written notice, deliver it in person, by first-class mail, or, if the written rental agreement allows, by both first-class mail and attaching it securely to the main entrance. If mailed, add three days to the notice period and say so in the notice.",
      "cite": "ORS 90.155(1)-(2)"
    },
    "email": {
      "status": "BY_AGREEMENT",
      "agreement": "SEPARATE_SIGNED",
      "paperOnRequest": true,
      "proof": false,
      "text": "E-mail delivers written notices only under a written addendum signed by both of you after the tenant has moved in, naming both e-mail addresses, letting either side stop or change addresses on 3 days' written notice, and including the statute's warning. A notice ending the tenancy must also go by first-class mail. Portal and text are only extra methods.",
      "cite": "ORS 90.155(1)(d), (3), (5)",
      "quote": "Is executed by both parties after the tenancy begins and the tenant has occupied the premises"
    },
    "notices": {
      "RENT_INCREASE": {
        "email": "COUNTS",
        "form": "State the amount of the increase, the new rent, the date it takes effect, and the facts for any exemption if above the cap.",
        "text": "Week to week: written notice at least 7 days ahead. Other tenancies: no increase in the first year, at least 90 days' written notice, no more than once in 12 months, and no more than the state cap (the lesser of 10% or 7% plus inflation) unless exempt. A fixed-term lease can't be changed alone, and scheduled increases still follow these rules.",
        "cite": "ORS 90.323, 90.324(1), 90.220"
      },
      "NONRENEWAL": {
        "email": "COURTESY",
        "text": "In the first year: 30 days' written notice without cause. After the first year, only for a qualifying landlord reason with its period, stated reason and facts (and a relocation payment unless you have four or fewer units), or after three violations. Week to week, 10 days. E-mail counts only under the addendum and must be sent with first-class mail too.",
        "cite": "ORS 90.427, 90.155(5)"
      },
      "BALANCE": {
        "email": "COUNTS",
        "text": "A statement of what's owed may go by e-mail under the addendum. Keep late charges clearly separate from rent.",
        "cite": "ORS 90.155(1)(d), 90.260(6)"
      }
    },
    "lateFee": {
      "noticeRequired": false,
      "text": "No notice before a late charge, but it needs a written lease stating it, its type and amount, and when rent and late charges are due, and rent must be unpaid by the fourth day. In a periodic tenancy, changing the type or amount takes 30 days' written notice. Unpaid late charges alone don't support a nonpayment termination.",
      "cite": "ORS 90.260"
    }
  },
  "PA": {
    "methods": {
      "list": [
        "IN_HAND",
        "FIRST_CLASS"
      ],
      "mailDays": null,
      "text": "Pennsylvania sets a method only for the notice to quit; the lease decides how other notices are given. Hand it over or mail it in a way you can prove.",
      "cite": "68 P.S. § 250.501(f)"
    },
    "email": {
      "status": "BY_AGREEMENT",
      "agreement": "SEPARATE_SIGNED",
      "paperOnRequest": true,
      "proof": false,
      "text": "E-mail notices need the tenant's agreement to deal electronically: an electronically signed lease with that consent, or, for a paper lease, a separate signed acknowledgment naming which notices go electronically and how. Paying electronically isn't agreement. Either side may refuse later.",
      "cite": "73 P.S. §§ 2260.303, 2260.901",
      "quote": "unless the consumer agrees to such a provision by a separate and express acknowledgment"
    },
    "notices": {
      "RENT_INCREASE": {
        "email": "COUNTS",
        "text": "No rent-increase statute or statewide rent control. Month to month, end the tenancy with a notice to quit and offer new terms (that notice on paper). From December 21, 2026, a parking fee can't change or be added during a lease, with narrow exceptions.",
        "cite": "68 P.S. § 250.501; Landlord and Tenant Act of 1951 § 207(a)(2) (Act 64 of 2026)"
      },
      "NONRENEWAL": {
        "email": "COURTESY",
        "methods": [
          "IN_HAND",
          "POSTING"
        ],
        "text": "At the end of a term you may notify the tenant in writing to leave: 15 days for a term of a year or less or an indefinite term, 30 days for more than a year, unless the lease sets a shorter notice or waives it. Serve it in person, leave it at the main building on the property, or post it conspicuously.",
        "cite": "68 P.S. § 250.501(a)-(b), (f)"
      },
      "BALANCE": {
        "email": "COUNTS",
        "text": "A statement of what's owed may go by e-mail under the tenant's agreement.",
        "cite": "73 P.S. § 2260.303"
      }
    },
    "lateFee": {
      "noticeRequired": false,
      "text": "No cap, grace period or notice; the amount comes from the lease.",
      "cite": "Landlord and Tenant Act of 1951"
    },
    "courts": "Whether the federal exclusion of eviction notices limits an electronic notice to quit under Pennsylvania's own law is for the courts; serve the notice to quit on paper."
  },
  "PR": {
    "methods": {
      "list": [
        "IN_HAND",
        "CERTIFIED"
      ],
      "mailDays": null,
      "text": "Puerto Rico has no statute listing how lease notices are delivered; the lease sets the methods. Hand it over with a signed receipt, or send it by certified mail with return receipt.",
      "cite": "31 L.P.R.A. § 10105"
    },
    "email": {
      "status": "BY_AGREEMENT",
      "agreement": "LEASE_TERM",
      "paperOnRequest": true,
      "proof": false,
      "text": "Routine notices may go by e-mail where both sides agreed to deal electronically and the tenant can print or save it; either side may stop later. E-mail doesn't cover notices of default, eviction or the right to cure for the tenant's home.",
      "cite": "10 L.P.R.A. §§ 4082, 4084",
      "quote": "aplicará solamente a Transacciones entre dos o más partes, cada una de las cuales haya acordado realizar Transacciones por medios electrónicos"
    },
    "notices": {
      "RENT_INCREASE": {
        "email": "COUNTS",
        "text": "No statute sets a notice period or form. A change to a lease needs the same formalities as the original, so a new rent needs a written agreement, or notice ending the lease with an offer of a new one (at least 30 days is a reasonable lead time). The offer may go by agreed e-mail; a notice ending the lease goes on paper.",
        "cite": "31 L.P.R.A. § 10105; Civil Code arts. 1340, 1344"
      },
      "NONRENEWAL": {
        "email": "COURTESY",
        "text": "A lease doesn't end at its term: it continues on the same terms until either side gives notice that it wants to end it. The law sets no period or form; the lease may. Leases begun before November 28, 2020 end on their last day without notice, renewing tacitly after 15 days' acquiescence.",
        "cite": "31 L.P.R.A. § 10105; Civil Code art. 1350 (2020); arts. 1455-1456 (1930 Code)"
      },
      "BALANCE": {
        "email": "COUNTS",
        "text": "A statement of what's owed may go by e-mail by agreement. Before cutting a service the lease includes for a tenant three or more months behind, send a payment demand by certified mail with return receipt giving five working days.",
        "cite": "10 L.P.R.A. § 4084"
      }
    },
    "lateFee": {
      "noticeRequired": false,
      "text": "No cap, grace period or notice. A late fee is a penalty clause a court enforces and may reduce only in extreme cases; state it clearly in the lease.",
      "cite": "31 L.P.R.A. § 9832"
    },
    "courts": "Whether a notice ending a lease is an eviction-related notice outside the e-mail law is for the courts; deliver it on paper."
  },
  "RI": {
    "methods": {
      "list": [
        "IN_HAND",
        "FIRST_CLASS"
      ],
      "mailDays": null,
      "text": "A tenant receives a notice when it comes to the tenant's attention, or it's handed over or sent first class to the address the tenant gave (or the last known home). The statutory notice forms end with a certificate of first-class mailing.",
      "cite": "R.I. Gen. Laws §§ 34-18-14(b), 34-18-56"
    },
    "email": {
      "status": "BY_AGREEMENT",
      "agreement": "LEASE_TERM",
      "paperOnRequest": true,
      "proof": false,
      "text": "E-mail counts where both sides agreed to deal electronically and the tenant can keep it; either side may stop later. A statute's set method still controls. An e-mail that actually comes to the tenant's attention counts as received, but you must prove it.",
      "cite": "R.I. Gen. Laws §§ 42-127.1-5(b)-(c), 42-127.1-8(b)-(c), 34-18-14(b)(1)",
      "quote": "applies only to transactions between parties each of which has agreed to conduct transactions by electronic means"
    },
    "notices": {
      "RENT_INCREASE": {
        "email": "COUNTS",
        "text": "Give written notice at least 60 days before an increase (not for independent living, assisted living or congregate care); 120 days for month-to-month tenants over 62. Changes in required fees need 30 days' written notice. Handing or mailing it too is the safe course.",
        "cite": "R.I. Gen. Laws §§ 34-18-16.1, 34-18-15(a)(2)"
      },
      "NONRENEWAL": {
        "email": "COURTESY",
        "methods": [
          "FIRST_CLASS",
          "IN_HAND"
        ],
        "form": "Use the statute's periodic termination form, ending with a certificate of first-class mailing.",
        "text": "A fixed-term lease ends without notice. Periodic: written notice substantially in the statute's form, delivered at least 30 days before the date named (month to month), 10 days (week to week), or three months before the end of the year (year to year). The form ends with a certificate of first-class mailing; mail it first class.",
        "cite": "R.I. Gen. Laws §§ 34-18-37, 34-18-56(c)"
      },
      "BALANCE": {
        "email": "COUNTS",
        "text": "A statement of what's owed may go by e-mail by agreement. A late fee is not rent, so leave it out of the five-day nonpayment demand.",
        "cite": "R.I. Gen. Laws §§ 34-18-11, 34-18-35"
      }
    },
    "lateFee": {
      "noticeRequired": false,
      "text": "No notice, cap or grace period for ordinary tenancies, but the lease must disclose fees beyond rent in the same section as the rent and say additional fees may apply.",
      "cite": "R.I. Gen. Laws § 34-18-15(a)(1)"
    }
  },
  "SC": {
    "methods": {
      "list": [
        "IN_HAND",
        "CERTIFIED"
      ],
      "mailDays": null,
      "text": "A tenant receives a notice when it comes to the tenant's attention, or it's handed over or sent by registered or certified mail to the address the tenant gave (or the last known home). Proof of that mailing is notice without proof of receipt.",
      "cite": "S.C. Code § 27-40-240(B)"
    },
    "email": {
      "status": "SILENT",
      "agreement": null,
      "paperOnRequest": false,
      "proof": false,
      "text": "South Carolina's landlord-tenant act doesn't address e-mail; an e-mail that actually comes to the tenant's attention counts, but you must prove it. The electronic-transactions law doesn't apply to notices of default, eviction or the right to cure for the tenant's home. Deliver these notices in hand or by registered or certified mail; an e-mail is a copy.",
      "cite": "S.C. Code §§ 27-40-240(B)(1), 26-6-30(B)(2)(c)",
      "quote": "does not apply to a notice required by law regarding"
    },
    "notices": {
      "RENT_INCREASE": {
        "email": "COURTESY",
        "text": "No rent-increase statute. A fixed-term lease only as it allows; month to month, through the 30-day notice ending the tenancy. After a protected complaint, no increase above fair-market value (with exceptions for uniform increases by larger landlords).",
        "cite": "S.C. Code §§ 27-40-770(b), 27-40-910"
      },
      "NONRENEWAL": {
        "email": "COURTESY",
        "text": "Written notice at least 30 days before the end date named (week to week, 7 days); a tenant at will, 20 days' written notice. A fixed-term lease needs no notice.",
        "cite": "S.C. Code §§ 27-40-770, 27-35-130"
      },
      "BALANCE": {
        "email": "COURTESY",
        "text": "A notice of unpaid rent is outside the e-mail law: deliver it on paper, in hand or by registered or certified mail.",
        "cite": "S.C. Code § 26-6-30(B)(2)(c)"
      }
    },
    "lateFee": {
      "noticeRequired": false,
      "text": "No cap, grace period or notice before a late fee. Late charges count as rent; state the fee in the lease.",
      "cite": "S.C. Code § 27-40-210(11)"
    },
    "courts": "Whether a notice ending a tenancy is an eviction notice outside the e-mail law is for the courts; deliver it on paper."
  },
  "SD": {
    "methods": {
      "list": [
        "IN_HAND",
        "FIRST_CLASS"
      ],
      "mailDays": null,
      "text": "South Dakota sets methods statute by statute; for a rent change or balance notice, hand it over or mail it in a way you can prove.",
      "cite": "SDCL 43-32-13, 43-8-9"
    },
    "email": {
      "status": "BY_AGREEMENT",
      "agreement": "LEASE_TERM",
      "paperOnRequest": true,
      "proof": false,
      "text": "E-mail counts where both sides agreed to deal electronically, judged from the context and conduct; either side may stop later, and the tenant must be able to keep it. Where a statute fixes the manner, a lease term adding e-mail doesn't replace it.",
      "cite": "SDCL 53-12-8, 53-12-9, 53-12-19",
      "quote": "may not be waived by agreement"
    },
    "notices": {
      "RENT_INCREASE": {
        "email": "COUNTS",
        "text": "Month to month: written notice at least 30 days before the month ends changes the terms from the end of the month if the tenant stays; the tenant may instead give notice within 15 days to end the tenancy. Handing it over too is the safe course. A fixed-term lease only as it provides.",
        "cite": "SDCL 43-32-13"
      },
      "NONRENEWAL": {
        "email": "COURTESY",
        "methods": [
          "IN_HAND",
          "LEFT_WITH_ADULT",
          "POSTING"
        ],
        "text": "A fixed-term lease needs no notice, and not renewing isn't retaliation. A residential tenancy at will ends on at least 15 days' written notice (two months if the tenant or an immediate family member is elderly or disabled), handed to the tenant or a person of discretion living there, or posted if neither can be found.",
        "cite": "SDCL 43-32-27, 43-8-8, 43-8-9"
      },
      "BALANCE": {
        "email": "COUNTS",
        "text": "A statement of what's owed may go by e-mail by agreement.",
        "cite": "SDCL 53-12-8"
      }
    },
    "lateFee": {
      "noticeRequired": false,
      "text": "No cap, grace period or notice. Set a defensible amount in the lease; penalties are void.",
      "cite": "SDCL 53-9-4, 53-9-5"
    }
  },
  "TN": {
    "methods": {
      "list": [
        "IN_HAND",
        "FIRST_CLASS"
      ],
      "mailDays": null,
      "text": "In counties under the uniform act, written notice goes to the last known or designated address in the lease. Elsewhere the lease governs. Hand it over or mail it in a way you can prove.",
      "cite": "Tenn. Code Ann. § 66-28-106"
    },
    "email": {
      "status": "BY_AGREEMENT",
      "agreement": "LEASE_TERM",
      "paperOnRequest": true,
      "proof": false,
      "text": "If the tenant gives an e-mail address in the lease, notices may be sent there unless a provision requires another form; you can't require an e-mail address to rent. Outside the act's counties, the tenant's e-mail entry is the agreement to deal electronically. Texts are extra, not a replacement.",
      "cite": "Tenn. Code Ann. §§ 66-28-108, 47-10-105(b), 47-10-107(c)",
      "quote": "shall not require the tenant to provide an electronic mail address as a condition of entering into a rental agreement"
    },
    "notices": {
      "RENT_INCREASE": {
        "email": "COUNTS",
        "text": "No rent-increase notice statewide. Month to month, end with the required notice and offer new terms; 30 days' written notice before a rental date is the safe course. In the act's counties, no retaliatory increase.",
        "cite": "Tenn. Code Ann. § 66-28-514"
      },
      "NONRENEWAL": {
        "email": "COUNTS",
        "text": "In the act's counties: written notice at least 30 days before the periodic rental date named (week to week, 10 days), to the lease address or the tenant's e-mail address if given. Elsewhere, the general notice periods and the lease govern.",
        "cite": "Tenn. Code Ann. §§ 66-28-512(a)-(b), 66-7-109"
      },
      "BALANCE": {
        "email": "COUNTS",
        "text": "A statement of what's owed may go to the tenant's e-mail address from the lease.",
        "cite": "Tenn. Code Ann. § 66-28-108"
      }
    },
    "lateFee": {
      "noticeRequired": false,
      "text": "No notice before a late fee. In the act's counties, none until a five-day grace period ends, capped at 10% of the rent past due. Elsewhere it's a lease term a court may refuse as a penalty.",
      "cite": "Tenn. Code Ann. § 66-28-201(d)"
    }
  },
  "TX": {
    "methods": {
      "list": [
        "IN_HAND",
        "FIRST_CLASS"
      ],
      "mailDays": null,
      "text": "Texas has no general rule on how lease notices are delivered; hand it over or mail it in a way you can prove.",
      "cite": "Tex. Prop. Code § 91.001"
    },
    "email": {
      "status": "BY_AGREEMENT",
      "agreement": "LEASE_TERM",
      "paperOnRequest": true,
      "proof": false,
      "text": "E-mail counts where both sides agreed to deal electronically and the tenant can print or save it; either side may refuse later. Texas excludes nothing for eviction, default or cure notices.",
      "cite": "Tex. Bus. & Com. Code §§ 322.003(b), 322.005(b)-(c), 322.008(a)",
      "quote": "may not be waived by agreement"
    },
    "notices": {
      "RENT_INCREASE": {
        "email": "COUNTS",
        "text": "No rent-increase statute. A fixed-term lease only as it allows; month to month, through the notice ending the tenancy. No increase within six months after a tenant's protected act, with exceptions.",
        "cite": "Tex. Prop. Code §§ 91.001, 92.331(b)(4), 92.332(a)"
      },
      "NONRENEWAL": {
        "email": "COUNTS",
        "text": "Month to month: the tenancy ends on the later of the day named or one month after notice is given; shorter periods by the period; unless both signed for a different period. No writing or method required. A fixed-term lease needs no notice.",
        "cite": "Tex. Prop. Code § 91.001"
      },
      "BALANCE": {
        "email": "COUNTS",
        "text": "A statement of what's owed may go by e-mail by agreement.",
        "cite": "Tex. Bus. & Com. Code § 322.005"
      }
    },
    "lateFee": {
      "noticeRequired": false,
      "text": "No separate notice: a late fee is allowed only if notice of it is in a written lease, it's reasonable, and rent is unpaid two full days after due. Reasonable means no more than 12% of the period's rent (four or fewer units) or 10% (more).",
      "cite": "Tex. Prop. Code § 92.019"
    }
  },
  "UT": {
    "methods": {
      "list": [
        "IN_HAND",
        "CERTIFIED",
        "LEFT_WITH_ADULT",
        "POSTING"
      ],
      "mailDays": null,
      "text": "Notices in the eviction part, including the notice ending a periodic tenancy, may be served in person; by registered or certified mail to the tenant's home, the property or work; by leaving a copy with a person of suitable age at the home if the tenant is away; or, only if no such person is found, by posting on the property.",
      "cite": "Utah Code § 78B-6-805(1)"
    },
    "email": {
      "status": "BY_AGREEMENT",
      "agreement": "LEASE_TERM",
      "paperOnRequest": true,
      "proof": false,
      "text": "Notices no statute governs may go by e-mail where both sides agreed to deal electronically. Notices served in the eviction part go by the statutory methods.",
      "cite": "Utah Code § 46-4-105",
      "quote": "excludes only wills, codicils and testamentary trusts, and most of the UCC"
    },
    "notices": {
      "RENT_INCREASE": {
        "email": "COUNTS",
        "text": "No rent-increase statute. A fixed-term lease only as it allows; month to month, end with the 15-day notice and offer new terms, or get the tenant's signed agreement. A fee not in the lease needs a month-to-month lease and 15 days' notice.",
        "cite": "Utah Code §§ 78B-6-802(1)(b), 57-22-4(5)(b)"
      },
      "NONRENEWAL": {
        "email": "COURTESY",
        "text": "A fixed-term lease ends without notice. Periodic: serve notice at least 15 calendar days before the end of the period; at will, at least five calendar days.",
        "cite": "Utah Code § 78B-6-802(1)"
      },
      "BALANCE": {
        "email": "COUNTS",
        "text": "A statement of what's owed may go by e-mail by agreement.",
        "cite": "Utah Code § 46-4-105"
      }
    },
    "lateFee": {
      "noticeRequired": true,
      "text": "The late fee must be in the lease (on a month-to-month lease, it may be added on 15 days' notice), capped at the greater of 10% of the rent or $75.",
      "cite": "Utah Code § 57-22-4(5)"
    },
    "courts": "Whether e-mail or text is an equivalent means to registered or certified mail for eviction-part notices is for the courts; serve them on paper."
  },
  "VA": {
    "methods": {
      "list": [
        "IN_HAND",
        "FIRST_CLASS"
      ],
      "mailDays": null,
      "text": "Notice means written notice by regular mail or hand delivery, at the tenant's last known home (which may be the unit), with a certificate of service you prepare confirming the mailing.",
      "cite": "Va. Code §§ 55.1-1200, 55.1-1202(B)"
    },
    "email": {
      "status": "BY_AGREEMENT",
      "agreement": "LEASE_TERM",
      "paperOnRequest": true,
      "proof": true,
      "text": "If the lease provides for it, you and the tenant may send notices electronically, but any tenant may ask for paper instead. Keep proof of electronic delivery: an electronic receipt, a fax confirmation or a certificate of service.",
      "cite": "Va. Code § 55.1-1202(A)",
      "quote": "If the rental agreement so provides, the landlord and tenant may send notices in electronic form"
    },
    "notices": {
      "RENT_INCREASE": {
        "email": "COUNTS",
        "text": "Landlords with more than four Virginia units, where the tenant has a renewal option or automatic renewal: written notice of a rent increase for the next term at least 60 days before the term ends (90 days, with a response deadline at least 30 days out, from July 1, 2027). Month to month after a lease: the new rent takes effect on the next rent due date coming 30 days after written notice. Mid-lease changes need notice and both sides' written consent.",
        "cite": "Va. Code §§ 55.1-1204(I), (K), 55.1-1253(D)"
      },
      "NONRENEWAL": {
        "email": "COUNTS",
        "form": "For a tenant with a Housing Choice Voucher or other housing program, put the statewide legal aid phone number and website on the first page, in type at least as large as the rest.",
        "text": "Month to month: written notice at least 30 days before the next rent due date unless the lease sets another period (week to week, 7 days). Larger landlords: 60 days' written nonrenewal notice before a renewable term ends. Nonrenewing many month-to-month tenancies at once needs 60 days.",
        "cite": "Va. Code §§ 55.1-1253(A)-(B), 55.1-1204(K)"
      },
      "BALANCE": {
        "email": "COUNTS",
        "text": "A statement of what's owed may go electronically if the lease provides. On written request, give a statement of all charges and payments within 10 business days.",
        "cite": "Va. Code §§ 55.1-1202(A), 55.1-1204"
      }
    },
    "lateFee": {
      "noticeRequired": false,
      "text": "No notice before a late fee, but it must be in the written lease, capped at the lesser of 10% of the periodic rent or 10% of the remaining balance.",
      "cite": "Va. Code § 55.1-1204(E)"
    }
  },
  "VI": {
    "methods": {
      "list": [
        "IN_HAND",
        "POSTING"
      ],
      "mailDays": null,
      "text": "A notice to quit must be written and delivered to the tenant, or left at the home if the tenant is away. Other notices have no set method; deliver in hand or leave at the home, and keep proof.",
      "cite": "28 V.I.C. § 790"
    },
    "email": {
      "status": "BY_AGREEMENT",
      "agreement": "LEASE_TERM",
      "paperOnRequest": true,
      "proof": false,
      "text": "Notices with no set method may go by e-mail where both sides agreed to deal electronically and the tenant can keep it; either side may stop later. Serve notices to quit and default notices on paper.",
      "cite": "11 V.I.C. §§ 105(b)-(c), 107(c), 108(b)(2)",
      "quote": "This chapter applies only to transactions between parties each of which has agreed to conduct transactions by electronic means"
    },
    "notices": {
      "RENT_INCREASE": {
        "email": "COUNTS",
        "text": "No notice period or form. A periodic rent changes by ending the tenancy with the required notice (one month for month to month); written notice at least 30 days ahead is the safe course. During a declared emergency, the Governor may freeze rents.",
        "cite": "28 V.I.C. § 752; 23 V.I.C. § 1005(g)(10)"
      },
      "NONRENEWAL": {
        "email": "COURTESY",
        "text": "A tenancy at will ends on three months' written notice, or notice equal to the rent interval when rent is due more often (one month for month to month). Serve the notice to quit in hand or at the home. If the rent-control subchapter applies, possession only on its four grounds, with 30 days' written notice.",
        "cite": "28 V.I.C. §§ 752, 790, 840(a)"
      },
      "BALANCE": {
        "email": "COUNTS",
        "text": "A statement of what's owed may go by e-mail by agreement. Give receipts for payments of $5 or more.",
        "cite": "12A V.I.C. § 453"
      }
    },
    "lateFee": {
      "noticeRequired": false,
      "text": "No cap, grace period or notice. The amount comes from the lease.",
      "cite": "28 V.I.C."
    },
    "courts": "Whether the rent-control subchapter is still in force is for the courts; if a tenant relies on it, follow its grounds and notice."
  },
  "VT": {
    "methods": {
      "list": [
        "IN_HAND",
        "FIRST_CLASS",
        "CERTIFIED"
      ],
      "mailDays": 3,
      "text": "Actual notice means receipt of written notice hand-delivered or mailed to the last known address. Proof of first-class or certified mailing creates a presumption that it arrived three days later; count notice periods from receipt.",
      "cite": "9 V.S.A. § 4451(1)"
    },
    "email": {
      "status": "NOT_ALLOWED",
      "agreement": null,
      "paperOnRequest": false,
      "proof": false,
      "text": "Vermont has no rule letting you and the tenant agree that e-mail or text counts as actual notice, and its electronic-transactions law excludes notices of default, eviction or the right to cure for the tenant's home. Hand-deliver or mail these notices; an e-mail is a copy.",
      "cite": "9 V.S.A. §§ 272(b)(5)(B), 277(b)(2), 4451(1)",
      "quote": "'Actual notice' means receipt of written notice hand-delivered or mailed to the last known address."
    },
    "notices": {
      "RENT_INCREASE": {
        "email": "COURTESY",
        "text": "An increase takes effect on the first day of the rental period after at least 60 days' actual notice. Raising or adding a recurring fee is a rent increase. Age-restricted private housing uses the state's form.",
        "cite": "9 V.S.A. §§ 4455(b), 4451(7), 4468a"
      },
      "NONRENEWAL": {
        "email": "COURTESY",
        "form": "State the termination date specifically.",
        "text": "A written lease, no cause: at least 30 days before the term ends if the tenancy has lasted two years or less, 60 days if longer, 7 days for a written week-to-week agreement; state the termination date. No written lease, monthly rent: 60 days (two years or less) or 90 days. The notice supports an eviction only if filed within 60 days after the termination date. An automatic renewal needs a bold clause, the tenant's opt-in, and a written or electronic notice 30 to 60 days before.",
        "cite": "9 V.S.A. §§ 4467(c), (e)-(f), (k), 2454a(a)"
      },
      "BALANCE": {
        "email": "COURTESY",
        "text": "Hand-deliver or mail a statement of what's owed; an e-mail is a copy.",
        "cite": "9 V.S.A. § 4451(1)"
      }
    },
    "lateFee": {
      "noticeRequired": false,
      "text": "No cap, grace period or notice. Put it in the written lease from the start: adding or raising a late fee during the tenancy is a rent increase needing 60 days' actual notice.",
      "cite": "9 V.S.A. §§ 4451(7), 4455(b)"
    },
    "courts": "Whether an agreed e-mail could be receipt of written notice for a rent increase is for the courts; deliver it on paper."
  },
  "WA": {
    "methods": {
      "list": [
        "IN_HAND",
        "LEFT_WITH_ADULT",
        "POSTING_AND_MAIL"
      ],
      "mailDays": null,
      "text": "Notices ending a tenancy, nonrenewal notices and rent-increase notices are served in person; if the tenant is away, by leaving a copy with a person of suitable age there and mailing a copy; or, if no one is found, by posting it, handing a copy to someone living there if found, and mailing a copy. Mail alone doesn't count.",
      "cite": "RCW 59.12.040; RCW 59.18.650(6)(a), 59.18.140(3)"
    },
    "email": {
      "status": "BY_AGREEMENT",
      "agreement": "LEASE_TERM",
      "paperOnRequest": true,
      "proof": false,
      "text": "Notices with no named method may go by e-mail where both sides agreed to deal electronically; either side may refuse later. Notices ending a tenancy, nonrenewal notices and rent-increase notices must be served the statutory way; e-mail alone isn't enough.",
      "cite": "RCW 1.80.040(2)-(3); RCW 59.18.230(1)(a)",
      "quote": "This chapter applies only to transactions between parties each of which has agreed to conduct transactions by electronic means"
    },
    "notices": {
      "RENT_INCREASE": {
        "email": "COURTESY",
        "form": "Use the state's Rent and Fee Increase Notice form, with exemption facts if claimed.",
        "text": "Give at least 90 days' written notice to each affected tenant (30 days for income-based subsidized tenancies), not effective before the term ends, on the state's Rent and Fee Increase Notice form. A new or higher recurring fee is a rent increase. No increase in the first 12 months, and no more than 7% plus inflation or 10%, whichever is less, in any 12 months, unless exempt.",
        "cite": "RCW 59.18.140(3), 59.18.700(1)(a), (2), 59.18.720"
      },
      "NONRENEWAL": {
        "email": "COURTESY",
        "text": "You may refuse to continue a tenancy only for a listed cause. Without cause only at the end of an initial 6-12 month agreement that would continue month to month, or a term of 12 months or more, with at least 60 days' written notice; otherwise the lease becomes month to month. Listed causes carry their own notices.",
        "cite": "RCW 59.18.650(1)-(2)"
      },
      "BALANCE": {
        "email": "COUNTS",
        "text": "A statement of what's owed may go by e-mail by agreement. Rent excludes late fees, so don't count late fees as rent.",
        "cite": "RCW 59.18.030"
      }
    },
    "lateFee": {
      "noticeRequired": false,
      "text": "No notice needed, but no late fee for rent paid within five days of the due date. A nonpayment judgment may include late fees only if due under the lease and no more than $75 in total.",
      "cite": "RCW 59.18.170(2), 59.18.410(1)"
    }
  },
  "WI": {
    "methods": {
      "list": [
        "IN_HAND",
        "LEFT_WITH_ADULT",
        "POSTING_AND_MAIL",
        "CERTIFIED"
      ],
      "mailDays": null,
      "text": "A landlord's notice is given in person, or left at the home with a competent family member at least 14 who is told what it says; or left with a competent person in charge of the premises and mailed; or, if those fail, posted and mailed; or sent by registered or certified mail. First-class mail alone doesn't count. A notice not properly given still counts if actually received, but you must prove it clearly and convincingly. Notice to one co-tenant is notice to all.",
      "cite": "Wis. Stat. § 704.21"
    },
    "email": {
      "status": "NOT_ALLOWED",
      "agreement": null,
      "paperOnRequest": false,
      "proof": false,
      "text": "A lease may allow electronic delivery only of the lease and related documents, deposit documents, pre-lease promises to clean or repair, and advance notice of entry. Rent increase, nonrenewal and balance notices go by a statutory method; an e-mail is a copy.",
      "cite": "Wis. Stat. §§ 704.10, 137.12(2r)",
      "quote": "A rental agreement may include a provision that permits the landlord to provide and indicate agreement by electronic means any of the following"
    },
    "notices": {
      "RENT_INCREASE": {
        "email": "COURTESY",
        "text": "No rent-increase statute. A fixed-term lease only as it provides. Month to month, the safe course is written notice by a statutory method at least 28 days before the end of a rental period. No retaliatory increases.",
        "cite": "Wis. Stat. §§ 704.19(2)(b)1., (3), 704.45"
      },
      "NONRENEWAL": {
        "email": "COURTESY",
        "text": "A fixed-term lease needs no notice. A periodic tenancy ends only at the end of a rental period, with at least 28 days' written notice stating the intent to end and the date. An automatic renewal clause binds the tenant only if you give written notice of it 15 to 30 days before the tenant's notice deadline, by a statutory method.",
        "cite": "Wis. Stat. §§ 704.19(2)-(4), 704.15"
      },
      "BALANCE": {
        "email": "COURTESY",
        "text": "Deliver a statement of what's owed by a statutory method; an e-mail is a copy.",
        "cite": "Wis. Stat. § 704.21"
      }
    },
    "lateFee": {
      "noticeRequired": false,
      "text": "No notice, cap or grace period, but a late fee only as the lease specifically provides; apply prepayments first; no fee for not paying a late fee.",
      "cite": "Wis. Admin. Code ATCP § 134.09(8)"
    },
    "courts": "Whether an e-mailed notice the tenant actually received counts under the actual-receipt rule is for the courts; the burden is clear and convincing proof, so use a statutory method."
  },
  "WV": {
    "methods": {
      "list": [
        "IN_HAND",
        "FIRST_CLASS"
      ],
      "mailDays": null,
      "text": "West Virginia sets methods statute by statute; a notice ending a tenancy may be served on the tenant or anyone holding the premises under the tenant. For other notices, hand it over or mail it in a way you can prove.",
      "cite": "W. Va. Code § 37-6-5"
    },
    "email": {
      "status": "BY_AGREEMENT",
      "agreement": "TENANT_CONSENT",
      "paperOnRequest": true,
      "proof": false,
      "text": "Notices may go electronically only where the tenant agreed to deal electronically and, where a law requires writing, the tenant gave e-consent after a clear statement of the right to paper and to withdraw (and any conditions), what the consent covers, how to withdraw or update the address and get a paper copy, and the hardware and software needs, consenting electronically in a way that shows access. Either side may refuse later. Notices of default, eviction or the right to cure go on paper.",
      "cite": "W. Va. Code §§ 39A-1-5(b)-(c), 39A-1-8, 39A-2-1, 39A-2-11(2)(B)",
      "quote": "The consumer has affirmatively consented to such use and has not withdrawn such consent"
    },
    "notices": {
      "RENT_INCREASE": {
        "email": "COUNTS",
        "text": "No notice period, limit or cap, except during a declared emergency (and 30 days after): no more than 10% above the price before the declaration unless cost-driven. A fixed-term lease only as it provides; periodic, written notice at least one full rental period before the end of a period is the safe course. E-mail counts only with the tenant's full e-consent; paper is safer.",
        "cite": "W. Va. Code §§ 46A-6J-3(a), 39A-2-1"
      },
      "NONRENEWAL": {
        "email": "COURTESY",
        "text": "A fixed-term lease needs no notice. Periodic: written notice of one full period before the end of a period (year to year, three months before the year ends), unless agreed otherwise. Homes under the federal CARES Act need a 30-day notice.",
        "cite": "W. Va. Code § 37-6-5"
      },
      "BALANCE": {
        "email": "COURTESY",
        "text": "Deliver a notice of unpaid rent on paper; an e-mail is a copy. The deposit may cover reasonable late charges the lease specifies.",
        "cite": "W. Va. Code §§ 39A-2-11(2)(B), 37-6A-2"
      }
    },
    "lateFee": {
      "noticeRequired": false,
      "text": "No notice, cap or grace period. Put a reasonable fee in the lease.",
      "cite": "W. Va. Code § 37-6A-2"
    },
    "courts": "Whether the consumer debt-collection law reaches rent and late fees is for the courts; specify the fee in the lease and keep balance notices accurate."
  },
  "WY": {
    "methods": {
      "list": [
        "IN_HAND",
        "FIRST_CLASS"
      ],
      "mailDays": null,
      "text": "Wyoming sets methods statute by statute; for a rent-change offer or nonrenewal letter, the lease's notice clause governs. Hand it over or mail it in a way you can prove.",
      "cite": "Wyo. Stat. § 1-21-1003"
    },
    "email": {
      "status": "BY_AGREEMENT",
      "agreement": "LEASE_TERM",
      "paperOnRequest": true,
      "proof": false,
      "text": "Wyoming's electronic-transactions law excludes nothing for residential leases or eviction notices, so notices with no set method may go by e-mail where both sides agreed; either side may refuse later. The three-day notice to quit goes by physical delivery.",
      "cite": "Wyo. Stat. §§ 40-21-103(b), (d), 40-21-105(b)-(c)",
      "quote": "may not be waived by agreement"
    },
    "notices": {
      "RENT_INCREASE": {
        "email": "NOT_APPLICABLE",
        "text": "You can't change rent by sending a notice: a term changes only by a written agreement signed by both, and an expired lease renews only by a signed written contract. Send any new rent as an offer, with an amendment or renewal for both to sign.",
        "cite": "Wyo. Stat. §§ 1-21-1202(d), 34-2-128, 34-2-129"
      },
      "NONRENEWAL": {
        "email": "COUNTS",
        "text": "No notice is needed: a lease ends on its date, and there's no periodic-tenancy statute. A nonrenewal letter is a courtesy and may go by e-mail by agreement. If the tenant holds over, the three-day notice to quit goes by physical delivery.",
        "cite": "Wyo. Stat. §§ 34-2-128, 1-21-1003"
      },
      "BALANCE": {
        "email": "COUNTS",
        "text": "A statement of what's owed may go by e-mail by agreement.",
        "cite": "Wyo. Stat. § 40-21-105"
      }
    },
    "lateFee": {
      "noticeRequired": false,
      "text": "No cap, grace period, notice or disclosure rule. If the lease doesn't create the charge, you can't collect it or deduct it.",
      "cite": "Wyo. Stat. § 1-21-1208(a)"
    }
  }
};
