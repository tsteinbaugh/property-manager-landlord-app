// Each place's e-mail notice agreement in the clause library (2026-12-11,
// drafted from the statute reads in ~/notice-delivery-research/, drafting-notes.md):
// `clause` the lease clause a Yes picks, `addendum` the separate signed
// addendum where the law wants one, `tenantConsent` the disclosures each tenant
// sees before agreeing (and `confirmReply`: the tenant confirms electronically
// that they can open what will be sent), `notCovered` the notices the clause's
// own wording leaves out, so e-mail is a courtesy copy for them even where the
// law would let it count. Places without either have no e-mail question.
// Used by lib/emailNotices.js; generated once, edited by hand since. Michigan's
// tenant consent (MCL 600.5718) covers only the demand for possession, not these
// notices, so it's left for the Legal Tracker; Michigan uses its lease clause.
const AGREEMENTS = {
  "AK": {
    "clause": "electronic-notice-ma",
    "addendum": null,
    "notCovered": [
      "BALANCE"
    ]
  },
  "AL": {
    "clause": "electronic-notice-ma",
    "addendum": null,
    "notCovered": [
      "BALANCE"
    ]
  },
  "AR": {
    "clause": "electronic-notice-ma",
    "addendum": null,
    "notCovered": [
      "BALANCE"
    ]
  },
  "AS": {
    "clause": "electronic-notice-ma",
    "addendum": null,
    "notCovered": [
      "BALANCE"
    ]
  },
  "AZ": {
    "clause": null,
    "addendum": "electronic-notice-addendum-az"
  },
  "CA": {
    "clause": null,
    "addendum": null
  },
  "CO": {
    "clause": "electronic-notice-co",
    "addendum": null
  },
  "CT": {
    "clause": "electronic-notice-ma",
    "addendum": null,
    "tenantConsent": {
      "disclosures": [
        "Agreeing is your choice. You don't have to agree to rent or renew, and you can say no and get every notice on paper.",
        "Your consent covers notices of a rent increase, statements of rent and charges you owe, and other notices from your landlord about your lease that the law lets go by e-mail. It applies to every notice of those kinds for as long as you rent this home, until you withdraw it.",
        "It never covers a notice to quit, a notice ending your tenancy, a demand to pay or leave, or a notice of default, eviction or the right to cure: those always come on paper.",
        "You may withdraw your consent at any time, at no charge and with no other consequence: use \"Send my notices on paper instead\" in the portal, or tell your landlord in writing. Notices already sent by e-mail still count.",
        "To change the e-mail address your notices go to, update it in the portal or tell your landlord in writing.",
        "You can get a paper copy of any notice sent by e-mail: use \"Ask for a paper copy\" in the portal or ask your landlord in writing. There is no charge.",
        "To open and keep these notices you need internet access, an e-mail account, and a device and software (a web browser or PDF reader) that can open, save and print PDF files.",
        "To confirm, open the test notice we send you (a PDF) and enter the code it shows. That shows you can open notices in the form they'll come in.",
        "If what you need to open or keep notices changes in a way that might stop you, you'll be told first and asked to confirm again, and you may withdraw at no charge."
      ],
      "cite": "15 U.S.C. § 7001(c)(1)(A)-(D), preserved by Conn. Gen. Stat. § 1-286; Conn. Gen. Stat. §§ 1-270(b)-(c), 1-268(c)(2)(B)",
      "confirmReply": true
    },
    "notCovered": [
      "BALANCE"
    ]
  },
  "DC": {
    "clause": "electronic-notice-ma",
    "addendum": null,
    "tenantConsent": {
      "disclosures": [
        "Agreeing is your choice. You can say no and get every notice on paper.",
        "Your consent covers notices of a rent increase, statements of rent and charges you owe (including late-fee invoices) and other notices from your landlord about your lease that District law doesn't require to be delivered in a particular way.",
        "It never replaces the delivery the law requires: a notice to quit, a nonpayment notice and other notices with their own delivery rules come as the law requires, with any e-mail only a copy.",
        "You may stop receiving notices by e-mail at any time: use \"Send my notices on paper instead\" in the portal, or tell your landlord in writing. Notices already sent by e-mail still count.",
        "Every notice comes in a form you can save and print. You can also ask for a paper copy (\"Ask for a paper copy\" in the portal)."
      ],
      "cite": "D.C. Code §§ 28-4904(b)-(c), 28-4907(a)-(d)",
      "confirmReply": false
    },
    "notCovered": [
      "BALANCE"
    ]
  },
  "DE": {
    "clause": null,
    "addendum": null
  },
  "FL": {
    "clause": null,
    "addendum": "electronic-notice-addendum-fl"
  },
  "GA": {
    "clause": "electronic-notice-ma",
    "addendum": null,
    "notCovered": [
      "BALANCE"
    ]
  },
  "GU": {
    "clause": null,
    "addendum": null
  },
  "HI": {
    "clause": null,
    "addendum": "electronic-notice-addendum-hi"
  },
  "IA": {
    "clause": "electronic-notice-ia",
    "addendum": null
  },
  "ID": {
    "clause": "electronic-notice-id",
    "addendum": null
  },
  "IL": {
    "clause": "electronic-notice-il",
    "addendum": null
  },
  "IN": {
    "clause": "electronic-notice-agreement-in",
    "addendum": null
  },
  "KS": {
    "clause": "electronic-notice-ma",
    "addendum": null,
    "notCovered": [
      "BALANCE"
    ]
  },
  "KY": {
    "clause": "electronic-notice-ky",
    "addendum": null
  },
  "LA": {
    "clause": "electronic-notice-ma",
    "addendum": null,
    "notCovered": [
      "BALANCE"
    ]
  },
  "MA": {
    "clause": "electronic-notice-ma",
    "addendum": null,
    "notCovered": [
      "BALANCE"
    ]
  },
  "MD": {
    "clause": "electronic-notice-election-md",
    "addendum": null,
    "tenantConsent": {
      "disclosures": [
        "You choose whether your landlord may send you these notices electronically: notices of a rent increase, notices that your landlord will enter your home, the notice before a failure-to-pay-rent case is filed, and the positive rent reporting offer.",
        "If you choose yes, they may come by e-mail, text message or the tenant portal, and the method gives your landlord proof the notice was sent.",
        "Your choice is not a condition of your application or lease: your landlord can't require electronic delivery.",
        "You may change your choice at any time by telling your landlord in writing (in the portal or on paper).",
        "A notice ending your tenancy still comes on paper."
      ],
      "cite": "Md. Code, Real Prop. §§ 8-209(b)(2), 8-208(d)(9); Com. Law § 21-102(b)(4)(ii)",
      "confirmReply": false
    }
  },
  "ME": {
    "clause": "electronic-notice-ma",
    "addendum": null,
    "notCovered": [
      "BALANCE"
    ]
  },
  "MI": {
    "clause": "agreed-notice-methods-mi",
    "addendum": null
  },
  "MN": {
    "clause": "electronic-notice-mn",
    "addendum": null
  },
  "MO": {
    "clause": "electronic-notice-agreement-mo",
    "addendum": null
  },
  "MP": {
    "clause": "electronic-notice-ma",
    "addendum": null,
    "tenantConsent": {
      "disclosures": [
        "Agreeing is your choice. You don't have to agree to rent or renew, and you can say no and get every notice on paper.",
        "Your consent covers notices of a rent increase, statements of rent and charges you owe, and other notices from your landlord about your lease that the law requires in writing. It applies to every notice of those kinds for as long as you rent this home, until you withdraw it.",
        "It never covers a notice ending your tenancy, a demand to pay or leave, or a notice of default, eviction or the right to cure, including the three-day notice for unpaid rent: those always come on paper.",
        "You may withdraw your consent at any time, at no charge and with no other consequence: use \"Send my notices on paper instead\" in the portal, or tell your landlord in writing. Notices already sent by e-mail still count.",
        "To change the e-mail address your notices go to, update it in the portal or tell your landlord in writing.",
        "You can get a paper copy of any notice sent by e-mail: use \"Ask for a paper copy\" in the portal or ask your landlord in writing. There is no charge.",
        "To open and keep these notices you need internet access, an e-mail account, and a device and software (a web browser or PDF reader) that can open, save and print PDF files.",
        "To confirm, open the test notice we send you (a PDF) and enter the code it shows. That shows you can open notices in the form they'll come in.",
        "If what you need to open or keep notices changes in a way that might stop you, you'll be told first and asked to confirm again, and you may withdraw at no charge."
      ],
      "cite": "15 U.S.C. §§ 7001(c)(1)(A)-(D), 7003(b)(2)(B)",
      "confirmReply": true
    },
    "notCovered": [
      "BALANCE"
    ]
  },
  "MS": {
    "clause": "electronic-notice-consent-ms",
    "addendum": null
  },
  "MT": {
    "clause": "electronic-notice-mt",
    "addendum": null
  },
  "NC": {
    "clause": "electronic-notice-ma",
    "addendum": null,
    "notCovered": [
      "BALANCE"
    ]
  },
  "ND": {
    "clause": "actual-notice-method-nd",
    "addendum": null,
    "notCovered": [
      "BALANCE"
    ]
  },
  "NE": {
    "clause": "electronic-notice-ne",
    "addendum": null,
    "tenantConsent": {
      "disclosures": [
        "Agreeing is your choice. Your landlord can't require it as part of your lease or as a condition of renting or renewing.",
        "Your consent covers the notices and documents your landlord gives you under your lease and Nebraska's landlord-tenant law, including rent increase notices, notices ending a month-to-month tenancy and statements of what you owe.",
        "You may withdraw your consent at any time, without any conditions or consequences: use \"Send my notices on paper instead\" in the portal, or tell your landlord in writing. Notices already delivered by e-mail still count.",
        "You have the right to have any notice or document delivered on paper by mail. To get a paper copy, use \"Ask for a paper copy\" in the portal or ask your landlord in writing.",
        "To change the e-mail address your notices go to, update it in the portal or tell your landlord in writing.",
        "A notice posted in the portal counts only when your landlord also e-mails you that it's there.",
        "To open and keep these notices you need internet access, an e-mail account, and a device and software (a web browser or PDF reader) that can open, save and print PDF files.",
        "To confirm, open the test notice we send you (a PDF) and enter the code it shows. That shows you can open notices in the form they'll come in.",
        "If two e-mails to you bounce within 30 days, notices will come by mail until you consent again.",
        "If what you need to open or keep notices changes, you'll be told first and asked to confirm again."
      ],
      "cite": "Neb. Rev. Stat. § 76-1413(4), (7)(a)-(d), (9), (11)(b), (12)",
      "confirmReply": true
    }
  },
  "NH": {
    "clause": null,
    "addendum": null
  },
  "NJ": {
    "clause": "electronic-notice-nj",
    "addendum": null
  },
  "NM": {
    "clause": "electronic-notice-nm",
    "addendum": null
  },
  "NV": {
    "clause": null,
    "addendum": null
  },
  "NY": {
    "clause": null,
    "addendum": null
  },
  "OH": {
    "clause": "tenant-portal-oh",
    "addendum": null
  },
  "OK": {
    "clause": "agreed-notice-methods-ok",
    "addendum": null
  },
  "OR": {
    "clause": null,
    "addendum": "electronic-notice-addendum-or"
  },
  "PA": {
    "clause": null,
    "addendum": "electronic-notice-addendum-pa"
  },
  "PR": {
    "clause": "electronic-notice-ma",
    "addendum": null,
    "notCovered": [
      "BALANCE"
    ]
  },
  "RI": {
    "clause": "electronic-notice-ma",
    "addendum": null,
    "notCovered": [
      "BALANCE"
    ]
  },
  "SC": {
    "clause": null,
    "addendum": null
  },
  "SD": {
    "clause": "electronic-notice-sd",
    "addendum": null
  },
  "TN": {
    "clause": "electronic-notice-tn",
    "addendum": null
  },
  "TX": {
    "clause": "electronic-notice-consent-tx",
    "addendum": null,
    "notCovered": [
      "RENT_INCREASE",
      "NONRENEWAL",
      "BALANCE"
    ]
  },
  "UT": {
    "clause": "agreed-notice-methods-ut",
    "addendum": null,
    "notCovered": [
      "RENT_INCREASE",
      "NONRENEWAL",
      "BALANCE"
    ]
  },
  "VA": {
    "clause": "electronic-notices-va",
    "addendum": null
  },
  "VI": {
    "clause": "electronic-notice-ma",
    "addendum": null,
    "notCovered": [
      "BALANCE"
    ]
  },
  "VT": {
    "clause": null,
    "addendum": null
  },
  "WA": {
    "clause": "electronic-notice-wa",
    "addendum": null
  },
  "WI": {
    "clause": null,
    "addendum": null
  },
  "WV": {
    "clause": "electronic-notice-agreement-wv",
    "addendum": null,
    "tenantConsent": {
      "disclosures": [
        "Agreeing is your choice. You don't have to agree to rent or renew, and you can say no and get every notice on paper.",
        "Your consent covers notices of a rent increase and other notices from your landlord about your lease that the law requires in writing. It applies to every notice of those kinds for as long as you rent this home, until you withdraw it.",
        "It never covers a notice ending your tenancy, a demand to pay or leave, or a notice of default, eviction or the right to cure, a notice of unpaid rent, or the return of your deposit: those always come on paper.",
        "You may withdraw your consent at any time, at no charge and with no other consequence: use \"Send my notices on paper instead\" in the portal, or tell your landlord in writing. Notices already sent by e-mail still count.",
        "To change the e-mail address your notices go to, update it in the portal or tell your landlord in writing.",
        "You can get a paper copy of any notice sent by e-mail: use \"Ask for a paper copy\" in the portal or ask your landlord in writing. There is no charge.",
        "To open and keep these notices you need internet access, an e-mail account, and a device and software (a web browser or PDF reader) that can open, save and print PDF files.",
        "To confirm, open the test notice we send you (a PDF) and enter the code it shows. That shows you can open notices in the form they'll come in.",
        "If what you need to open or keep notices changes in a way that might stop you, you'll be told first and asked to confirm again, and you may withdraw at no charge."
      ],
      "cite": "W. Va. Code §§ 39A-2-1(1)-(4), 39A-1-5(b)-(c), 39A-2-11(2)(B)",
      "confirmReply": true
    }
  },
  "WY": {
    "clause": "electronic-communications-and-portal-wy",
    "addendum": null
  }
};

// Every lease clause a Yes picks (pickerRules.js, pickedClauses.js).
const EMAIL_CLAUSE_IDS = [...new Set(Object.values(AGREEMENTS).map((a) => a.clause).filter(Boolean))];

module.exports = { AGREEMENTS, EMAIL_CLAUSE_IDS };
