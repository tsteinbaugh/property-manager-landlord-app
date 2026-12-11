// A tenant's notice to end a tenancy, per place (tenant portal part 6,
// 2026-12-09): the month-to-month and week-to-week periods and how the end date
// falls (align: ANY_DAY, PERIOD_END, RENT_DUE or OTHER; months: a calendar
// month; periods: rental periods), notice at the end of a fixed term
// (required: true, false, "LEASE" where only the lease can ask for it, or
// absent where the law is silent), whether it must be in writing, whether an
// electronic notice counts (ALLOWED, BY_AGREEMENT, NOT_ALLOWED, SILENT), the
// ways to deliver it and the automatic renewal rule. Each entry was drawn from
// the place's VERIFIED library rows (rowId) and, where they didn't settle a
// point, the statute on its official site; quote is the controlling text.
// Read the statute before changing an entry. Data only; tenantNotice.js reads it.
// tenantText: the same point in plain words for the tenant (the portal shows it; 2026-12-10).
// coTenant (2026-12-10): whether one tenant's notice ends a month-to-month or
// week-to-week tenancy for the others. No place's statute says (SILENT, with
// the cautious course; AR, GA, MS, TN, VI and PA read in Chrome). COULD_NOT_READ
// would show nothing.
module.exports = {
  "AK": {
    "monthly": {
      "text": "Either side may end a month-to-month tenancy by written notice given at least 30 days before the rent due date named in the notice. The tenancy ends on that rent due date. A lease cannot shorten this period; it may lengthen it.",
      "tenantText": "You or your landlord can end a month-to-month rental with written notice given at least 30 days before a rent due date. Name that rent due date in the notice; the rental ends on that day. A lease can't make this notice shorter, but it can make it longer.",
      "days": 30,
      "align": "RENT_DUE",
      "cite": "AS 34.03.290(b); AS 34.03.040(a)(1)",
      "quote": "The landlord or the tenant may terminate a month to month tenancy by a written notice given to the other at least 30 days before the rental due date specified in the notice.",
      "rowId": "edu-termination-notice-ak"
    },
    "weekly": {
      "text": "While rent is current, either side may end a week-to-week tenancy by written notice given at least 14 days before the end date named in the notice. A lease cannot shorten this period; it may lengthen it.",
      "tenantText": "If your rent is paid up, you or your landlord can end a week-to-week rental with written notice given at least 14 days before the end date you name in the notice. A lease can't make this notice shorter, but it can make it longer.",
      "days": 14,
      "align": "ANY_DAY",
      "cite": "AS 34.03.290(a); AS 34.03.040(a)(1)",
      "quote": "While rent is current, the landlord or the tenant may terminate a week to week tenancy by a written notice given to the other at least 14 days before the termination date specified in the notice.",
      "rowId": "edu-termination-notice-ak"
    },
    "fixedTermEnd": {
      "text": "A fixed-term lease ends when its term expires; the law does not require the tenant to give notice to leave then. If the tenant stays on with the landlord's consent, the tenancy becomes month-to-month (week-to-week if rent is paid weekly).",
      "tenantText": "A fixed-term lease ends on its last day. Alaska law doesn't require you to give notice to leave then. If you stay on and your landlord agrees, you become a month-to-month tenant (week-to-week if you pay rent weekly).",
      "required": false,
      "cite": "AS 34.03.290(c); AS 34.03.020(d)",
      "quote": "If the tenant remains in possession without the landlord's consent after expiration of the term of the rental agreement",
      "rowId": "edu-termination-notice-ak"
    },
    "writing": {
      "required": true,
      "text": "A tenant's notice ending a week-to-week or month-to-month tenancy must be in writing.",
      "cite": "AS 34.03.290(a)-(b)",
      "quote": "may terminate a month to month tenancy by a written notice given to the other",
      "rowId": "edu-written-notices-ak"
    },
    "electronic": {
      "status": "BY_AGREEMENT",
      "text": "An electronic notice can count as a written notice only if both sides agreed to deal electronically and the notice can be printed or saved. Either side may stop dealing electronically.",
      "cite": "AS 09.80.020(b)-(c); AS 09.80.050(a), (c)",
      "quote": "This chapter applies only to transactions between parties each of whom has agreed to conduct transactions by electronic means.",
      "rowId": "edu-electronic-records-ak"
    },
    "methods": null,
    "autoRenewal": null,
    "coTenant": {
      "rule": "SILENT",
      "text": "No law here says whether one tenant's notice ends a month-to-month or week-to-week tenancy for the other tenants on the lease. To be safe, get written notice from every tenant, or each tenant's written agreement, before you treat the tenancy as ended for everyone.",
      "tenantText": "No law here says whether your notice alone ends the rental for the other tenants on your lease. To be safe, have every tenant who is moving out sign the notice. If a tenant is staying, talk with your landlord before you give notice.",
      "cite": "AS 34.03.290(a)-(c); AS 34.03.360 (chapter 34.03 searched)",
      "quote": "",
      "notes": "Read AS 34.03.010-.380 (print view, akleg.gov) 2026-12-10. 34.03.290: 'The landlord or the tenant may terminate a month to month tenancy by a written notice given to the other'. Searched for co-tenant/cotenant, joint(ly), one or more tenants, all/each/any tenant, more than one tenant, two or more, jointly and severally, co-lessee: hits only on deposit accounting 'from each tenant', rules applying 'to all tenants', definitions. Nothing on co-tenants' notice or signature. SILENT."
    }
  },
  "AL": {
    "monthly": {
      "text": "Either side may end a month-to-month tenancy by written notice given at least 30 days before the rent due date named in the notice. The tenancy ends on that rent due date. A tenancy with no fixed term and rent paid other than weekly is month-to-month.",
      "tenantText": "You or your landlord can end a month-to-month rental with written notice given at least 30 days before a rent due date. Name that rent due date in the notice; the rental ends on that day. If your rental has no set end date and you don't pay rent weekly, it counts as month-to-month.",
      "days": 30,
      "align": "RENT_DUE",
      "cite": "Ala. Code § 35-9A-441(b); § 35-9A-161(d)",
      "quote": "at least 30 days before the periodic rental date specified in the notice",
      "rowId": "edu-periodic-tenancy-notice-al"
    },
    "weekly": {
      "text": "Either side may end a week-to-week tenancy by written notice given at least 7 days before the end date named in the notice.",
      "tenantText": "You or your landlord can end a week-to-week rental with written notice given at least 7 days before the end date you name in the notice.",
      "days": 7,
      "align": "ANY_DAY",
      "cite": "Ala. Code § 35-9A-441(a)",
      "quote": "by a written notice given to the other at least seven days before the termination date specified in the notice",
      "rowId": "edu-periodic-tenancy-notice-al"
    },
    "fixedTermEnd": {
      "text": "A fixed-term lease ends on its own terms; the law does not require the tenant to give notice to leave at the end, unless the lease renews itself or says otherwise. If the landlord agrees to the tenant staying on, the tenancy becomes week-to-week or month-to-month.",
      "tenantText": "A fixed-term lease ends as it says. Alabama law doesn't require you to give notice to leave at the end, unless your lease renews itself or says otherwise. If your landlord agrees to you staying on, you become a week-to-week or month-to-month tenant.",
      "required": false,
      "cite": "Ala. Code § 35-9A-161(a), (d); § 35-9A-441(c); § 35-9-8",
      "quote": "no notice to quit or demand of possession is necessary.",
      "rowId": "edu-no-automatic-renewal-rule-al"
    },
    "writing": {
      "required": true,
      "text": "A tenant's notice ending a week-to-week or month-to-month tenancy must be in writing.",
      "cite": "Ala. Code § 35-9A-441(a)-(b)",
      "quote": "by a written notice given to the other at least seven days before the termination date specified in the notice",
      "rowId": "edu-written-notice-required-al"
    },
    "electronic": {
      "status": "BY_AGREEMENT",
      "text": "An electronic notice can count only if both sides agreed to deal electronically. Paper notice, by hand or by mail, is the safe way to give a move-out notice.",
      "cite": "Ala. Code § 8-1A-5(b); § 8-1A-3(c)(2)b.",
      "quote": "This chapter applies only to transactions between parties each of which has agreed to conduct transactions by electronic means.",
      "rowId": "edu-actual-notice-method-al"
    },
    "methods": null,
    "autoRenewal": null,
    "coTenant": {
      "rule": "SILENT",
      "text": "No law here says whether one tenant's notice ends a month-to-month or week-to-week tenancy for the other tenants on the lease. To be safe, get written notice from every tenant, or each tenant's written agreement, before you treat the tenancy as ended for everyone.",
      "tenantText": "No law here says whether your notice alone ends the rental for the other tenants on your lease. To be safe, have every tenant who is moving out sign the notice. If a tenant is staying, talk with your landlord before you give notice.",
      "cite": "Ala. Code § 35-9A-441(a)-(b); § 35-9A-141 (chapter 35-9A searched)",
      "quote": "",
      "notes": "Read chapter 35-9A (48 sections, incl. 35-9A-441 periodic tenancy, 35-9A-141 definitions) from the official Alabama code site's own copy saved 2026-11-20 (~/overnight-2026-11-20/gaps/AL/35-9A-all.json, fetched from alison.legislature.state.al.us); the live page renders only with JavaScript, so not re-read today. 35-9A-441: 'The landlord or the tenant may terminate a month-to-month tenancy by a written notice given to the other'. Searched for co-tenant/cotenant, joint(ly), one or more tenants, all/each/any tenant, more than one tenant, two or more, jointly and severally, co-lessee: only definitions ('two or more persons having a joint or common interest', 'owner means one or more persons, jointly or severally') and rules applying 'to all tenants in the premises'. Nothing on co-tenants' notice or who signs. SILENT. Re-read in Chrome on alaleg.gov by Claude Code 2026-12-10: § 35-9A-441(a), (b) match (\"The landlord or the tenant may terminate\"); no co-tenant wording."
    }
  },
  "AR": {
    "monthly": {
      "text": "Either side may end a month-to-month tenancy by written notice given at least 30 days before the end date named in the notice. The end date does not have to fall on a rent due date. No reason is needed. A lease should not shorten this period: the law bars agreeing to give up its rights.",
      "tenantText": "You or your landlord can end a month-to-month rental with written notice given at least 30 days before the end date you name in the notice. The end date doesn't have to be a rent due date, and you don't need to give a reason. A lease shouldn't make this notice shorter, because the law doesn't let you agree to give up these rights.",
      "days": 30,
      "align": "ANY_DAY",
      "cite": "Ark. Code Ann. § 18-17-704(b); § 18-17-502(g)",
      "quote": "The landlord or the tenant may terminate a month-to-month tenancy by a written notice given to the other at least thirty (30) days before the termination date specified in the notice",
      "rowId": "edu-termination-notice-ar"
    },
    "weekly": {
      "text": "Either side may end a week-to-week tenancy by written notice given at least 7 days before the end date named in the notice. Periods under 14 days are counted without the weekends and legal holidays in between, so allow extra days.",
      "tenantText": "You or your landlord can end a week-to-week rental with written notice given at least 7 days before the end date you name in the notice. For notice periods under 14 days, weekends and legal holidays in between don't count, so allow extra days.",
      "days": 7,
      "align": "ANY_DAY",
      "cite": "Ark. Code Ann. § 18-17-704(a); § 18-17-303(d); Ark. R. Civ. P. 6(a)",
      "quote": "The landlord or the tenant may terminate a week-to-week tenancy by a written notice given to the other at least seven (7) days before the termination date specified in the notice",
      "rowId": "edu-termination-notice-ar"
    },
    "fixedTermEnd": {
      "text": "A fixed-term lease ends when the term expires without any notice, unless the lease itself requires one. If the tenant stays on with the landlord's consent, the tenancy becomes month-to-month (week-to-week for a roomer paying weekly).",
      "tenantText": "A fixed-term lease ends on its last day without any notice, unless your lease itself requires notice. If you stay on and your landlord agrees, you become a month-to-month tenant (week-to-week if you rent a room and pay weekly).",
      "required": "LEASE",
      "cite": "Ark. Code Ann. § 18-17-704(c); § 18-17-401(c)",
      "quote": "If the tenant remains in possession without the landlord's consent after expiration of the term of the rental agreement or its termination, the landlord may bring an action for possession",
      "rowId": "edu-termination-notice-ar"
    },
    "writing": {
      "required": true,
      "text": "A tenant's notice ending a week-to-week or month-to-month tenancy must be in writing.",
      "cite": "Ark. Code Ann. § 18-17-704(a)-(b)",
      "quote": "by a written notice given to the other",
      "rowId": "edu-written-notices-ar"
    },
    "electronic": {
      "status": "BY_AGREEMENT",
      "text": "If both sides agreed to deal electronically, an electronic notice the landlord can save and print meets the writing requirement. Either side may stop dealing electronically for later matters.",
      "cite": "Ark. Code Ann. § 25-32-105(b)-(c); § 25-32-107(c); § 25-32-108(a), (c)",
      "quote": "This chapter applies only to transactions between parties each of which has agreed to conduct transactions by electronic means",
      "rowId": "edu-notice-delivery-ar"
    },
    "methods": {
      "text": "A landlord receives a notice when it comes to the landlord's attention, or when it is delivered at the landlord's place of business through which the lease was made or at any place the landlord has named for notices.",
      "tenantText": "Your landlord has received your notice once the landlord actually learns of it, or once it is delivered to the landlord's place of business where the lease was made, or to any place the landlord has named for notices.",
      "cite": "Ark. Code Ann. § 18-17-303(b)(2)(B)",
      "quote": "it is delivered at the place of business of the landlord through which the rental agreement was made or at any place held out by the landlord as the place for receipt of the communication",
      "rowId": "edu-notice-delivery-ar"
    },
    "autoRenewal": {
      "text": "No law is written for a home lease that renews itself. Arkansas's automatic-renewal law covers paid subscriptions and purchasing agreements that renew automatically; whether it reaches a home lease is for the courts. The cautious course is to state the renewal term, rent and how to cancel clearly, and remind the tenant 15 to 45 days before a renewal of a term of one year or longer.",
      "cite": "Ark. Code Ann. § 4-86-112(a)(1), (a)(3), (c)(1)(B)(ii), (d)(1)",
      "quote": "\"Automatic renewal\" means a plan, an arrangement, or a provision of a contract that contains a free-to-pay conversion or in which a paid subscription or purchasing agreement is automatically renewed at the end of a definite term for a subsequent term",
      "rowId": "edu-no-lease-auto-renewal-rule-ar"
    },
    "coTenant": {
      "rule": "SILENT",
      "text": "No law here says whether one tenant's notice ends a month-to-month or week-to-week tenancy for the other tenants on the lease. To be safe, get written notice from every tenant, or each tenant's written agreement, before you treat the tenancy as ended for everyone.",
      "tenantText": "No law here says whether your notice alone ends the rental for the other tenants on your lease. To be safe, have every tenant who is moving out sign the notice. If a tenant is staying, talk with your landlord before you give notice.",
      "cite": "Ark. Code Ann. § 18-17-704(a), (b)",
      "quote": "The landlord or the tenant may terminate a month-to-month tenancy by a written notice given to the other at least thirty (30) days before the termination date specified in the notice.",
      "notes": "Read in Chrome by Claude Code 2026-12-10 on Lexis (arcode): § 18-17-704 in full; no co-tenant wording."
    }
  },
  "AS": {
    "monthly": {
      "text": "No American Samoa statute, regulation or court rule sets how much notice a tenant must give to end a month-to-month tenancy; the lease sets it. The 30-day rule in the Code applies only to government housing.",
      "tenantText": "American Samoa law doesn't set how much notice you must give to end a month-to-month rental; follow what your lease says. The 30-day rule in the law applies only to government housing.",
      "align": "OTHER",
      "cite": "A.S.C.A. § 12.0504(b) (government housing only)",
      "rowId": "edu-termination-notice-as"
    },
    "weekly": {
      "text": "No American Samoa statute, regulation or court rule sets how much notice a tenant must give to end a week-to-week tenancy; the lease sets it.",
      "tenantText": "American Samoa law doesn't set how much notice you must give to end a week-to-week rental; follow what your lease says.",
      "align": "OTHER",
      "cite": "A.S.C.A. § 12.0504(b) (government housing only)",
      "rowId": "edu-termination-notice-as"
    },
    "fixedTermEnd": {
      "text": "No American Samoa law requires notice before a fixed-term lease ends; the lease ends on its last day unless the lease says otherwise. If the lease renews itself, the tenant stops the renewal by the notice the lease sets.",
      "tenantText": "American Samoa law doesn't require notice before a fixed-term lease ends. The lease ends on its last day unless it says otherwise. If your lease renews itself, you stop the renewal by giving the notice your lease asks for.",
      "cite": "A.S.C.A. § 43.1405(2)(B)",
      "rowId": "edu-termination-notice-as"
    },
    "writing": {
      "text": "No American Samoa law says a tenant's notice ending a tenancy must be in writing; the lease controls. A tenant who enters military service, or gets qualifying orders, ends the lease by written notice with a copy of the orders under federal law.",
      "cite": "50 U.S.C. § 3955",
      "rowId": "edu-written-notice-required-as"
    },
    "electronic": {
      "status": "SILENT",
      "text": "No American Samoa law speaks to a tenant giving move-out notice electronically, so the lease's notice clause controls.",
      "cite": "15 U.S.C. §§ 7001(a)(1), 7006(12)",
      "quote": "The term \"State\" includes the District of Columbia and the territories and possessions of the United States.",
      "rowId": "edu-electronic-signatures-as"
    },
    "methods": null,
    "autoRenewal": null,
    "coTenant": {
      "rule": "SILENT",
      "text": "No American Samoa law says whether one tenant's notice to end a month-to-month or week-to-week tenancy ends it for the other tenants too. Before treating the tenancy as ended for everyone, get written notice from every tenant, or each tenant's written agreement.",
      "tenantText": "No American Samoa law says whether your notice alone ends the tenancy for the other tenants on your lease. Have every tenant who is moving out sign the notice. If a tenant is staying, talk with your landlord first.",
      "cite": "A.S.C.A. §§ 43.1401, 43.1405(2)(A)-(B)",
      "quote": "",
      "notes": "Read 2026-12-10 (American Samoa Bar Association A.S.C.A. compilation, updated August 2021; the territory's code compilation used by the library). A.S.C.A. § 43.1405(2): summary recovery when a person holds over '(A) after termination of the lease, pursuant to a power to terminate provided in the lease or implied by law; or (B) after the term'; § 43.1401(c) lease includes a verbal lease. No American Samoa statute sets a tenant's periodic notice (A.S.C.A. § 12.0504 covers government housing only). Keyword search (co-tenant, cotenant, one or more tenants, each tenant, more than one tenant, remaining tenants, all tenants, jointly) of Title 43 (and Title 37 file): none on co-tenants and notice."
    }
  },
  "AZ": {
    "monthly": {
      "text": "Either side may end a month-to-month tenancy by written notice given at least 30 days before the rent due date named in the notice. The tenancy ends on that rent due date. No reason is needed.",
      "tenantText": "You or your landlord can end a month-to-month rental with written notice given at least 30 days before a rent due date. Name that rent due date in the notice; the rental ends on that day. You don't need to give a reason.",
      "days": 30,
      "align": "RENT_DUE",
      "cite": "A.R.S. § 33-1375(B)",
      "quote": "The landlord or the tenant may terminate a month-to-month tenancy by a written notice given to the other at least thirty days prior to the periodic rental date specified in the notice.",
      "rowId": "edu-periodic-tenancy-termination-az"
    },
    "weekly": {
      "text": "Either side may end a week-to-week tenancy by written notice given at least 10 days before the end date named in the notice. A tenancy with no fixed term is week-to-week only for a roomer who pays rent weekly; otherwise it is month-to-month.",
      "tenantText": "You or your landlord can end a week-to-week rental with written notice given at least 10 days before the end date you name in the notice. A rental with no set end date is week-to-week only if you rent a room and pay weekly; otherwise it is month-to-month.",
      "days": 10,
      "align": "ANY_DAY",
      "cite": "A.R.S. § 33-1375(A); § 33-1314(D)",
      "quote": "The landlord or the tenant may terminate a week-to-week tenancy by a written notice given to the other at least ten days prior to the termination date specified in the notice.",
      "rowId": "edu-periodic-tenancy-termination-az"
    },
    "fixedTermEnd": {
      "text": "A fixed-term lease ends on its expiration date; the law does not require the tenant to give notice to leave then, unless the lease renews itself. If the landlord agrees in writing to the tenant staying on, the tenancy becomes month-to-month.",
      "tenantText": "A fixed-term lease ends on its end date. Arizona law doesn't require you to give notice to leave then, unless your lease renews itself. If your landlord agrees in writing to you staying on, you become a month-to-month tenant.",
      "required": false,
      "cite": "A.R.S. § 33-1375(C); § 33-1314(D)",
      "quote": "If the landlord consents in writing to the tenant's continued occupancy, section 33-1314, subsection D applies.",
      "rowId": "edu-periodic-tenancy-termination-az"
    },
    "writing": {
      "required": true,
      "text": "A tenant's notice ending a week-to-week or month-to-month tenancy must be in writing. A lease cannot take away this protection.",
      "cite": "A.R.S. § 33-1375(A)-(B); § 33-1315(A)(1)",
      "quote": "may terminate a month-to-month tenancy by a written notice given to the other",
      "rowId": "edu-written-notice-required-az"
    },
    "electronic": {
      "status": "BY_AGREEMENT",
      "text": "An electronic notice can meet the writing requirement only if both sides agreed to deal electronically and the notice can be printed and saved. E-mail is not a listed delivery method, so the sender must be able to show the notice reached the other side. Hand delivery or registered or certified mail is the sure way.",
      "cite": "A.R.S. § 44-7005(B)-(C); § 44-7008; § 44-7051(C); § 33-1313(B)",
      "quote": "This chapter applies only to transactions between parties each of which has agreed to conduct transactions by electronic means.",
      "rowId": "edu-electronic-transactions-az"
    },
    "methods": {
      "text": "A landlord receives a tenant's notice when it comes to the landlord's attention, or when it is handed over or sent by registered or certified mail to the landlord's place of business through which the lease was made, or delivered to the agent the landlord named for notices. Mailed notice counts as received on the day it arrives or five days after mailing, whichever is first.",
      "tenantText": "Your landlord has received your notice once the landlord actually learns of it, or once it is handed over or sent by registered or certified mail to the landlord's place of business where the lease was made, or delivered to the agent the landlord named for notices. Mailed notice counts as received on the day it arrives or five days after mailing, whichever comes first.",
      "cite": "A.R.S. § 33-1313(B)",
      "quote": "delivered in hand or mailed by registered or certified mail to the place of business of the landlord through which the rental agreement was made",
      "rowId": "edu-no-agreed-notice-method-rule-az"
    },
    "autoRenewal": {
      "text": "No law sets special rules for a lease that renews itself; it is an ordinary lease term. Once a renewal runs month to month, either side may end it by written notice at least 30 days before the rent due date named in the notice.",
      "cite": "A.R.S. § 33-1314(A); § 33-1310(18); § 33-1375(B)",
      "quote": "The landlord and tenant may include in a rental agreement terms and conditions not prohibited by this chapter or any other law, including rent, term of the agreement and other provisions governing the rights and obligations of the parties.",
      "rowId": "edu-no-automatic-renewal-rule-az"
    },
    "coTenant": {
      "rule": "SILENT",
      "text": "No law here says whether one tenant's notice ends a month-to-month or week-to-week tenancy for the other tenants on the lease. To be safe, get written notice from every tenant, or each tenant's written agreement, before you treat the tenancy as ended for everyone.",
      "tenantText": "No law here says whether your notice alone ends the rental for the other tenants on your lease. To be safe, have every tenant who is moving out sign the notice. If a tenant is staying, talk with your landlord before you give notice.",
      "cite": "A.R.S. § 33-1375(A)-(C); § 33-1310 (§§ 33-1301 to 33-1381 searched)",
      "quote": "",
      "notes": "Read A.R.S. 33-1301 to 33-1381 section pages on azleg.gov 2026-12-10 (50 sections; 1304.01, 1308.01-.03, 1309, 1314.02-.03, 1320 returned 404, i.e. not existing at those URLs). 33-1375(B): 'The landlord or the tenant may terminate a month-to-month tenancy by a written notice given to the other at least thirty days prior to the periodic rental date specified in the notice.' Searched for co-tenant/cotenant, joint(ly), one or more tenants, all/each/any tenant, more than one tenant, two or more, jointly and severally, co-lessee: hits only in 33-1314.01 (utility allocation 'to each tenant'), 33-1318 (victim release, separate topic) and 33-1364. SILENT."
    }
  },
  "CA": {
    "monthly": {
      "text": "A tenant must give written notice at least as long as the rental period: 30 days for a month-to-month tenancy, however long the tenant has lived there. The notice names the end date. A lease cannot shorten this period for a home; the general rule allowing an agreed notice as short as seven days does not apply to residential month-to-month tenancies.",
      "tenantText": "You must give written notice at least as long as your rental period: 30 days for a month-to-month rental, no matter how long you've lived there. Name your end date in the notice. For a home, a lease can't make this notice shorter: the general rule that allows an agreed notice as short as seven days doesn't apply to month-to-month home rentals.",
      "periods": 1,
      "align": "ANY_DAY",
      "cite": "Civ. Code § 1946.1(a)-(b)",
      "quote": "for a period at least as long as the term of the periodic tenancy",
      "rowId": "edu-termination-notice-periods-ca"
    },
    "weekly": {
      "text": "A tenant must give written notice at least as long as the rental period: one week for a week-to-week tenancy. The notice names the end date.",
      "tenantText": "You must give written notice at least as long as your rental period: one week for a week-to-week rental. Name your end date in the notice.",
      "periods": 1,
      "align": "ANY_DAY",
      "cite": "Civ. Code § 1946.1(a)-(b)",
      "quote": "for a period at least as long as the term of the periodic tenancy",
      "rowId": "edu-termination-notice-periods-ca"
    },
    "fixedTermEnd": {
      "text": "No law requires a tenant to give notice to leave at the end of a fixed-term lease, unless the lease renews itself. If the tenant stays on and the landlord accepts rent, the lease is presumed renewed on the same terms for the rent period, at most a month when rent is monthly.",
      "tenantText": "California law doesn't require you to give notice to leave at the end of a fixed-term lease, unless your lease renews itself. If you stay on and your landlord accepts rent, the law assumes your lease has renewed on the same terms for one rental period, at most a month if you pay rent monthly.",
      "required": false,
      "cite": "Civ. Code § 1945",
      "quote": "If a lessee of real property remains in possession thereof after the expiration of the hiring, and the lessor accepts rent from him, the parties are presumed to have renewed the hiring on the same terms and for the same time, not exceeding one month when the rent is payable monthly, nor in any case one year.",
      "rowId": "automatic-renewal-ca"
    },
    "writing": {
      "required": true,
      "text": "A notice ending a periodic tenancy, from either side, must be in writing. An oral notice is no notice.",
      "cite": "Civ. Code § 1946.1(a); § 1946",
      "quote": "unless one of the parties gives written notice to the other of the party's intention to terminate the tenancy, as provided in this section",
      "rowId": "edu-written-notice-required-ca"
    },
    "electronic": {
      "status": "NOT_ALLOWED",
      "text": "The law names how a notice ending a periodic tenancy is delivered, and e-mail, text and portal messages are not among those ways. An electronic message can be a courtesy copy, but the notice itself must go by hand delivery, one of the other listed ways, or certified or registered mail.",
      "cite": "Civ. Code § 1946.1(f); § 1633.8(b)(2); § 1633.3(c); § 1633.5(b)",
      "quote": "the record shall be sent, communicated, or transmitted by the method specified in the other law.",
      "rowId": "edu-no-agreed-notice-method-ca"
    },
    "methods": {
      "text": "The notice may be handed to the landlord; if the landlord is away from home and work, left with a person of suitable age and discretion there and mailed; or, as a last resort, posted on the property, handed to a person living there and mailed. It may also be sent by certified or registered mail. A tenant may also send it by certified or registered mail to, or hand it to, the landlord's agent to whom rent was paid for the month before the notice. Mailing adds five calendar days within California.",
      "tenantText": "You can hand the notice to your landlord. If the landlord is away from home and work, you can leave it there with a responsible person of suitable age and also mail it. As a last resort, you can post it on the property, hand it to someone living there, and mail it. You can also send it by certified or registered mail. Or you can hand it to, or send it by certified or registered mail to, the landlord's agent you paid rent to for the month before the notice. Mailing within California adds five calendar days.",
      "cite": "Civ. Code § 1946.1(f); § 1946; Code Civ. Proc. § 1162(a); § 1013(a)",
      "quote": "The notices required by this section shall be given in the manner prescribed in Section 1162 of the Code of Civil Procedure or by sending a copy by certified or registered mail.",
      "rowId": "edu-notice-delivery-methods-ca"
    },
    "autoRenewal": {
      "text": "A lease term that renews or extends the lease automatically if the tenant stays on or does not give notice can be undone by the tenant unless it is printed in at least 8-point bold type in the lease, with a bold statement that the lease contains it just above where the tenant signs. Any waiver of this rule is void.",
      "cite": "Civ. Code § 1945.5",
      "quote": "shall be voidable by the party who did not prepare the lease unless such renewal or extension provision appears in at least eight-point boldface type, if the contract is printed, in the body of the lease agreement and a recital of the fact that such provision is contained in the body of the agreement appears in at least eight-point boldface type, if the contract is printed, immediately prior to the place where the lessee executes the agreement.",
      "rowId": "edu-auto-renewal-formatting-ca"
    },
    "coTenant": {
      "rule": "SILENT",
      "text": "No law here says whether one tenant's notice ends a month-to-month or week-to-week tenancy for the other tenants on the lease. To be safe, get written notice from every tenant, or each tenant's written agreement, before you treat the tenancy as ended for everyone.",
      "tenantText": "No law here says whether your notice alone ends the rental for the other tenants on your lease. To be safe, have every tenant who is moving out sign the notice. If a tenant is staying, talk with your landlord before you give notice.",
      "cite": "Cal. Civ. Code §§ 1946, 1946.1; §§ 1940-1954.605 searched",
      "quote": "",
      "notes": "leginfo.legislature.ca.gov returned 403 (Cloudflare) to curl 2026-12-10; read instead the Legislative Counsel's official pubinfo_2025 data (downloads.leginfo.legislature.ca.gov, table dated 2026-09-26) already extracted at ~/overnight-2026-11-20/gaps/CA/x: Civ. Code 1940-1954.605 (149 sections). 1946: 'unless one of the parties gives written notice to the other of that party's intention to terminate'. 1946.1(a) same pattern. Searched for co-tenant/cotenant, joint(ly), one or more tenants, all/each/any tenant, more than one tenant, two or more, jointly and severally, co-lessee: hits only in 1946.2 (just cause: 'all of the tenants have continuously and lawfully occupied ... 12 months', which concerns the landlord's cause requirement, not a tenant's notice), 1950.5 (refund check 'payable to all adult tenants'), 1954.06 and unrelated sections. SILENT on a co-tenant's notice."
    }
  },
  "CO": {
    "monthly": {
      "text": "A tenant may end a periodic tenancy at the end of a rental period by written notice served before that end. The law scales the notice by the length of the tenancy: at least 91 days for a tenancy of one year or longer, 28 days for six months to a year, 21 days for one to six months, 3 days for one week to a month, and 1 day for less than a week. Whether a month-to-month tenancy that has lasted a year or more counts as a tenancy of one year or longer is for the courts; the cautious course, used here, counts how long the tenancy has lasted, so 91 days once it has run a year. These are minimums; a lease may set a longer notice but not a shorter one. The notice must describe the property, give the exact end date, and be signed by the tenant or the tenant's agent or attorney.",
      "tenantText": "You can end a month-to-month (or other period-to-period) rental at the end of a rental period by giving written notice before that end. How much notice depends on how long you've rented: at least 91 days for one year or longer, 28 days for six months to a year, 21 days for one to six months, 3 days for one week to a month, and 1 day for less than a week. The law isn't clear whether a month-to-month rental that has lasted a year or more counts as one year or longer. The safe course is to count how long you've actually rented, so give 91 days once you've been there a year. These are minimums: a lease can ask for more notice, but not less. Your notice must describe the property, give the exact end date, and be signed by you or your agent or lawyer.",
      "days": 21,
      "align": "PERIOD_END",
      "tiers": [
        {
          "tenancy": "one year or longer",
          "days": 91
        },
        {
          "tenancy": "six months or longer but less than a year",
          "days": 28
        },
        {
          "tenancy": "one month or longer but less than six months",
          "days": 21
        },
        {
          "tenancy": "one week or longer but less than one month, or a tenancy at will",
          "days": 3
        },
        {
          "tenancy": "less than one week",
          "days": 1
        }
      ],
      "cite": "C.R.S. § 13-40-107(1)-(3)",
      "quote": "a tenant of any property or premises may terminate a periodic tenancy at the end of the tenancy period or elect to not renew a fixed term tenancy at the end of the fixed term by serving written notice that expires at the end of the period or fixed term, based on the length of the applicable tenancy described in subsection (2) of this section.",
      "rowId": "edu-termination-notice-periods-co"
    },
    "weekly": {
      "text": "A tenant may end a week-to-week tenancy at the end of a rental week by written notice served at least 3 days before that end. The notice must describe the property, give the exact end date, and be signed.",
      "tenantText": "You can end a week-to-week rental at the end of a rental week by giving written notice at least 3 days before that end. Your notice must describe the property, give the exact end date, and be signed.",
      "days": 3,
      "align": "PERIOD_END",
      "cite": "C.R.S. § 13-40-107(2)(d), (3)",
      "quote": "A tenancy of one week or longer but less than one month, or a tenancy at will, at least three days;",
      "rowId": "edu-termination-notice-periods-co"
    },
    "fixedTermEnd": {
      "text": "A tenant with a fixed-term lease that ends on an agreed date does not have to give written notice to leave at the end of the term, unless the lease renews itself.",
      "tenantText": "If your fixed-term lease ends on an agreed date, you don't have to give written notice to leave at the end, unless your lease renews itself.",
      "required": false,
      "cite": "C.R.S. § 13-40-107(4)",
      "quote": "No written notice under subsection (1) of this section is necessary from a tenant with a fixed-term tenancy that is, by agreement, to end at a time certain.",
      "rowId": "edu-fixed-term-nonrenewal-notice-co"
    },
    "writing": {
      "required": true,
      "text": "A tenant's notice ending a periodic tenancy, or declining to renew, must be in writing. It must describe the property, give the exact date the tenancy ends, and be signed by the tenant or the tenant's agent or attorney.",
      "cite": "C.R.S. § 13-40-107(1), (3)",
      "quote": "Describe the property and the particular date when the tenancy will terminate; and",
      "rowId": "edu-written-notices-co"
    },
    "electronic": {
      "status": "SILENT",
      "text": "No law says an e-mailed or portal notice counts as the written, signed notice that ends a tenancy. A paper notice that describes the property, gives the end date and is signed is the sure way; an electronic message is best treated as a copy. The lease's notice clause says how notices are exchanged.",
      "cite": "C.R.S. § 38-12-502(11)(b); § 24-71.3-103(3)(b)(II); § 24-71.3-105(2)-(3)",
      "quote": "applies only to this part 5 and does not apply to the written notice or demand requirements in article 40 of title 13",
      "rowId": "edu-electronic-notices-co"
    },
    "methods": null,
    "autoRenewal": {
      "text": "No law is written for a lease that renews itself. A lease may not charge a tenant a fee, damages or penalty for not giving notice of non-renewal, beyond the landlord's actual losses from the missing notice. Colorado's consumer automatic-renewal law (a reminder 25 to 40 days before each renewal, an easy way to cancel, renewal terms of a year or less without express written consent) may reach a lease; that is for the courts, so the cautious course is to follow it.",
      "cite": "C.R.S. § 38-12-801(3)(a)(IV), (3)(b); § 6-1-732",
      "quote": "a provision that purports to affix any fee, damages, or penalty for a tenant's failure to provide notice of nonrenewal of a rental agreement prior to the end of the rental agreement, except for actual losses incurred by the landlord as a result of the tenant's failure to provide any such notice required pursuant to the rental agreement",
      "rowId": "automatic-renewal-co"
    },
    "coTenant": {
      "rule": "SILENT",
      "text": "No law here says whether one tenant's notice ends a month-to-month or week-to-week tenancy for the other tenants on the lease. The law does say a written notice to end a tenancy must describe the property and the end date and be signed by the person giving it, or that person's agent or attorney. To be safe, get a signed written notice from every tenant, or each tenant's written agreement, before you treat the tenancy as ended for everyone.",
      "tenantText": "No law here says whether your notice alone ends the rental for the other tenants on your lease. A written notice must describe the rental and the date it ends and be signed by the person giving it. To be safe, have every tenant who is moving out sign the notice. If a tenant is staying, talk with your landlord before you give notice.",
      "cite": "C.R.S. § 13-40-107(1)-(4); title 38 (art. 12) searched",
      "quote": "",
      "notes": "Read C.R.S. 2026 title 13 (official OLLS PDF saved 2026-11-24, ~/local-corpus-build/CO/_state/statutes/crs2026-title-13.pdf; the online crs2026-title-13 URLs 404 today) and title 38 (~/deposit-caps-2026-11-30/CO/crs2026-title-38.txt). 13-40-107(1): 'a tenant of any property or premises may terminate a periodic tenancy at the end of the tenancy period ... by serving written notice'; (3): the notice must '(a) Describe the property and the particular date when the tenancy will terminate; and (b) Be signed by the landlord or tenant, the party giving such notice, or the landlord's or tenant's agent or attorney.'; (4): 'No written notice ... is necessary from a tenant with a fixed-term tenancy that is, by agreement, to end at a time certain.' The signature rule names the party giving notice, not every co-tenant. Title 38 search for co-tenant terms: only 38-12 confidentiality ('including a co-tenant', victim provisions) and property-law cotenancy annotations. SILENT on co-tenants."
    }
  },
  "CT": {
    "monthly": {
      "text": "No law sets how much notice a tenant must give to end a month-to-month tenancy. The lease sets it.",
      "tenantText": "Connecticut law doesn't set how much notice you must give to end a month-to-month rental. Follow what your lease says.",
      "align": "OTHER",
      "cite": "Conn. Gen. Stat. ch. 830; § 47a-3b",
      "rowId": "edu-periodic-tenancy-termination-ct"
    },
    "weekly": {
      "text": "No law sets how much notice a tenant must give to end a week-to-week tenancy. The lease sets it.",
      "tenantText": "Connecticut law doesn't set how much notice you must give to end a week-to-week rental. Follow what your lease says.",
      "align": "OTHER",
      "cite": "Conn. Gen. Stat. ch. 830",
      "rowId": "edu-periodic-tenancy-termination-ct"
    },
    "fixedTermEnd": {
      "text": "No law requires a tenant to give notice to leave at the end of a fixed-term lease; the lease may. A tenant who stays after the term is a holdover, and staying on is not by itself evidence of a new lease.",
      "tenantText": "Connecticut law doesn't require you to give notice to leave at the end of a fixed-term lease, but your lease may. If you stay after the lease ends, staying on doesn't by itself show that a new lease was made.",
      "cite": "Conn. Gen. Stat. § 47a-3d",
      "rowId": "edu-automatic-renewal-ct"
    },
    "writing": {
      "text": "No law says a tenant's notice ending a periodic tenancy must be in writing. Give it in writing and keep a copy.",
      "rowId": "edu-written-notices-ct"
    },
    "electronic": {
      "status": "BY_AGREEMENT",
      "text": "If both sides agreed to deal electronically, a notice can be given electronically. The tenant should keep proof it arrived and could be opened. The lease's notice clause says how notices are exchanged.",
      "cite": "Conn. Gen. Stat. § 1-270(b)-(c); § 1-272(c); § 1-284(b); § 1-268(c)(2)",
      "quote": "apply only to transactions between parties each of which has agreed to conduct transactions by electronic means",
      "rowId": "edu-electronic-records-ct"
    },
    "methods": null,
    "autoRenewal": {
      "text": "No landlord-tenant law covers a lease that renews itself. Two consumer laws regulate automatic renewals of contracts for consumer goods or services: conspicuous disclosure, an annual reminder (from July 1, 2026) and, for contracts longer than 180 days, a written reminder 15 to 60 days before the renewal or the cancellation deadline explaining how to cancel. Whether they reach a home lease is for the courts. Separately, a rent increase needs written notice at least 45 days before it takes effect, and a tenant's silence is not agreement.",
      "cite": "Conn. Gen. Stat. § 42-158ff; § 42-126b(c)(1); § 47a-4e",
      "quote": "at least fifteen days but not more than sixty days prior to: (A) The date upon which the contract will be renewed, or (B) the expiration of the time period for cancellation by the recipie",
      "rowId": "edu-automatic-renewal-ct"
    },
    "coTenant": {
      "rule": "SILENT",
      "text": "No law here says whether one tenant's notice ends a month-to-month or week-to-week tenancy for the other tenants on the lease. To be safe, get written notice from every tenant, or each tenant's written agreement, before you treat the tenancy as ended for everyone.",
      "tenantText": "No law here says whether your notice alone ends the rental for the other tenants on your lease. To be safe, have every tenant who is moving out sign the notice. If a tenant is staying, talk with your landlord before you give notice.",
      "cite": "Conn. Gen. Stat. ch. 830 (§§ 47a-1 to 47a-20f) and ch. 832 (§ 47a-23 ff.) searched",
      "quote": "",
      "notes": "Read the official chapter 830 pages (cga.ct.gov, current and 2026 supplement, saved 2026-11-30 at ~/rent-limits-2026-11-30) and chapter 832 (saved 2026-11-20). No statute sets a tenant's notice to end a periodic tenancy (tenantNoticeRules.js: the lease sets it). Searched for co-tenant/cotenant, joint(ly), one or more tenants, all/each/any tenant, more than one tenant, two or more, jointly and severally, co-lessee: hits only in 47a-11e (victim termination, separate topic), the exclusion provision (an excluded tenant 'remains liable under the rental agreement with any other tenant'), receivership and the 47a-14h entry-fee rule; a ch. 832 annotation concerns landlords' notices to quit served on two or more tenants (case-law annotation, landlord side). SILENT."
    }
  },
  "DC": {
    "monthly": {
      "text": "A month-to-month tenant may end the tenancy by written notice of at least 30 days. The notice takes effect on the first day of the first month that begins at least 30 days after the date of the notice. Only the tenant can end a tenancy by notice. A lease may not require more than 30 days' notice unless it also requires the landlord to give written notice of any rent increase at least 30 days longer than the tenant's notice. Once given, a notice cannot be withdrawn without the other side's consent.",
      "tenantText": "If you rent month to month, you can end your rental with at least 30 days' written notice. It takes effect on the first day of the first month that starts at least 30 days after the date of your notice. Only you, the tenant, can end a rental this way. A lease can't require more than 30 days' notice from you unless it also requires your landlord to give written notice of any rent increase at least 30 days longer than your notice. Once you give notice, you can't take it back unless your landlord agrees.",
      "days": 30,
      "align": "OTHER",
      "cite": "D.C. Code § 42-3505.54(a)-(b); § 42-3202(b); § 42-3205",
      "quote": "A residential tenancy from month-to-month may be terminated by a 30-day notice in writing only from the tenant to the housing provider of the tenant's intention to quit. The notice shall expire on the first day of the first month at least 30 days after the date of the notice.",
      "rowId": "edu-termination-notice-dc"
    },
    "weekly": {
      "text": "No District law sets a separate notice for a week-to-week tenancy.",
      "tenantText": "D.C. law doesn't set a separate notice for a week-to-week rental.",
      "align": "OTHER",
      "rowId": "edu-termination-notice-dc"
    },
    "fixedTermEnd": {
      "text": "The end of a fixed term does not end the tenancy by itself: the tenancy continues month to month while rent is paid. A lease may ask the tenant for notice of moving out at the end of the term, but a requirement of more than 30 days is void unless the lease says it ends with the initial term and that the tenant may then leave on 30 days' notice while month to month.",
      "tenantText": "In D.C., your rental doesn't end just because the lease term is over: it continues month to month as long as rent is paid. A lease may ask you to give notice of moving out at the end of the term. But a requirement of more than 30 days doesn't count unless the lease says it ends with the first term and that you can then leave on 30 days' notice while month to month.",
      "required": "LEASE",
      "cite": "D.C. Code § 42-3505.53; § 42-3505.54(b); § 42-3202(b)",
      "quote": "shall be void and unenforceable, unless the lease explicitly states that the provision expires upon the expiration of the initial lease term",
      "rowId": "edu-automatic-renewal-dc"
    },
    "writing": {
      "required": true,
      "text": "A tenant's notice ending a month-to-month tenancy must be in writing.",
      "cite": "D.C. Code § 42-3505.54(a)",
      "quote": "may be terminated by a 30-day notice in writing only from the tenant to the housing provider",
      "rowId": "edu-written-notice-required-dc"
    },
    "electronic": {
      "status": "BY_AGREEMENT",
      "text": "If both sides agreed to deal electronically, a tenant's written notice can be given electronically in a form the landlord can save or print. Either side may stop dealing electronically.",
      "cite": "D.C. Code § 28-4904(b)-(c); § 28-4906(c); § 28-4907(a)",
      "quote": "This chapter applies only to transactions between parties each of which has agreed to conduct transactions by electronic means.",
      "rowId": "edu-electronic-records-dc"
    },
    "methods": null,
    "autoRenewal": {
      "text": "A lease that renews itself may not require the tenant to object more than 30 days ahead unless the landlord's rent-increase notices run at least 30 days longer, and a longer notice tied to the end of the initial term is void unless the lease states the two required points. The District's Automatic Renewal Protections Act (clear disclosure, and for a contract of 12 months or more a reminder 30 to 60 days before the cancellation deadline) may reach a lease; that is for the courts. A violation voids the renewal provision.",
      "cite": "D.C. Code § 42-3505.53; § 42-3505.54(b); § 28A-203(a), (b)(2)(A), (d)",
      "quote": "no fewer than 30 days and no more than 60 days before the cancellation deadline",
      "rowId": "edu-automatic-renewal-dc"
    },
    "coTenant": {
      "rule": "SILENT",
      "text": "No law here says whether one tenant's notice ends a month-to-month or week-to-week tenancy for the other tenants on the lease. To be safe, get written notice from every tenant, or each tenant's written agreement, before you treat the tenancy as ended for everyone.",
      "tenantText": "No law here says whether your notice alone ends the rental for the other tenants on your lease. To be safe, have every tenant who is moving out sign the notice. If a tenant is staying, talk with your landlord before you give notice.",
      "cite": "D.C. Code §§ 42-3202(b), 42-3505.53, 42-3505.54",
      "quote": "",
      "notes": "Read 42-3202, 42-3205, 42-3505.53, 42-3505.54 on code.dccouncil.gov 2026-12-10. 42-3505.54(a): 'A residential tenancy from month-to-month may be terminated by a 30-day notice in writing only from the tenant to the housing provider of the tenant's intention to quit.' No wording on co-tenants or who signs. Absence scoped to these sections; the tenant-notice sections are the ones that would speak. SILENT."
    }
  },
  "DE": {
    "monthly": {
      "text": "Either side may end a month-to-month tenancy by at least 60 days' written notice. The 60 days start on the first day of the month after the day the notice is actually received, not on the day it is given. A lease cannot shorten this period. Any agreement with no stated term is month-to-month, whatever the rent interval. In counting days, skip the first day, and a last day on a weekend or legal holiday runs to the next business day.",
      "tenantText": "You or your landlord can end a month-to-month rental with at least 60 days' written notice. The 60 days start on the first day of the month after the notice is actually received, not the day it's given. A lease can't make this shorter. Any rental with no stated end date is month-to-month, however often rent is paid. When counting days, skip the first day; if the last day falls on a weekend or legal holiday, it moves to the next business day.",
      "days": 60,
      "align": "OTHER",
      "cite": "25 Del. C. § 5106(b), (d); § 5112; § 5301(a)(1)",
      "quote": "Where the term of the rental agreement is month-to-month, the landlord or tenant may terminate the rental agreement by giving the other party a minimum of 60 days' written notice, which 60-day period shall begin on the first day of the month following the day of actual notice.",
      "rowId": "edu-termination-notice-de"
    },
    "weekly": {
      "text": "Delaware has no separate week-to-week period. An agreement with no stated term is month-to-month whatever the rent interval, so the 60-day notice applies, counted from the first day of the month after the notice is received.",
      "tenantText": "Delaware has no separate week-to-week rule. A rental with no stated end date is month-to-month however often rent is paid, so the 60-day notice applies, counted from the first day of the month after your notice is received.",
      "days": 60,
      "align": "OTHER",
      "cite": "25 Del. C. § 5106(b), (d)",
      "quote": "which 60-day period shall begin on the first day of the month following the day of actual notice.",
      "rowId": "edu-termination-notice-de"
    },
    "fixedTermEnd": {
      "text": "A tenant ends a fixed-term lease at its expiration by giving at least 60 days' written notice before the end of the term, saying the lease will end on its expiration date. For a lease of one year or more, if the landlord gives no written notice at least 60 days before the end and the tenant gives no notice at least 45 days before the end, the lease continues month-to-month on the same terms. If the landlord sends a renewal notice with changed terms, the tenant who wants to leave must give notice at least 45 days before the last day of the term.",
      "tenantText": "To end a fixed-term lease when it runs out, give at least 60 days' written notice before the end, saying the lease will end on its end date. For a lease of one year or more, if your landlord gives no written notice at least 60 days before the end and you give none at least 45 days before the end, the lease continues month-to-month on the same terms. If your landlord sends a renewal notice with changed terms and you want to leave, give notice at least 45 days before the lease's last day.",
      "days": 60,
      "required": true,
      "cite": "25 Del. C. § 5106(c); § 5108(a); § 5107(b)-(c)",
      "quote": "A tenant may terminate a rental agreement by giving a minimum of 60 days' written notice prior to the expiration of the term of the rental agreement that the agreement shall terminate upon its expiration date.",
      "rowId": "edu-termination-notice-de"
    },
    "writing": {
      "required": true,
      "text": "A tenant's notice ending a fixed term or a month-to-month tenancy must be in writing. A lease cannot replace it with a verbal notice. The 45-day notices that stop a long lease from turning month-to-month, or reject a renewal with changes, are not required by law to be written, but writing is safer.",
      "cite": "25 Del. C. § 5106(c)-(d); § 5301(a)(1)",
      "quote": "by giving the other party a minimum of 60 days' written notice",
      "rowId": "edu-written-notices-de"
    },
    "electronic": {
      "status": "NOT_ALLOWED",
      "text": "A notice the Landlord-Tenant Code requires, including a notice ending the tenancy, must be served by one of the Code's methods. A lease cannot make e-mail, text or a portal message count instead. An electronic message can be sent as an extra copy.",
      "cite": "25 Del. C. § 5113; 6 Del. C. § 12A-108(b)(2), (d)",
      "quote": "the record must be sent, communicated or transmitted by the method specified in the other law",
      "rowId": "edu-notice-delivery-methods-de"
    },
    "methods": {
      "text": "A tenant serves the landlord personally, or by leaving a copy at the landlord's address in the lease (or another address the landlord gave) with an adult living there, or with an agent or employee whose job is to accept notices. A business landlord may be served at its office or place of business listed in the lease. Whether a tenant may instead mail it (registered or certified mail, or first-class mail with a certificate of mailing) is for the courts; delivery as above is the sure way.",
      "tenantText": "Hand the notice to your landlord, or leave a copy at the landlord's address in the lease (or another address the landlord gave you) with an adult who lives there, or with an agent or employee whose job is to accept notices. If your landlord is a business, you can deliver it to its office or place of business listed in the lease. The law isn't clear whether you can mail it instead (registered or certified mail, or first-class mail with a certificate of mailing); delivering it one of the ways above is the sure way.",
      "cite": "25 Del. C. § 5113(a)-(b)",
      "quote": "and upon the landlord by leaving a copy thereof at the landlord's address as set forth in the lease or as otherwise provided by landlord with an adult person residing therein, or with an agent or other person in the employ of the landlord whose responsibility it is to accept such notice.",
      "rowId": "edu-notice-delivery-methods-de"
    },
    "autoRenewal": {
      "text": "The law renews long leases by itself: a lease of one year or more becomes month-to-month unless the landlord gives written notice at least 60 days before the end or the tenant gives notice at least 45 days before the end. A lease term renewing the lease for another fixed term conflicts with this rule and should not be relied on. Delaware's consumer automatic-renewal reminder law does not apply to these leases, but a separate rule requiring an easy way to cancel any automatically renewing contract may; that is for the courts, so let tenants give notice at least the same way they signed.",
      "cite": "25 Del. C. § 5108(a); § 5107; § 5101(a); 6 Del. C. § 2734(d); § 2732(4)",
      "quote": "Where a rental agreement, other than for farm unit, is for 1 or more years, and 60 days or upward before the end of the term either the landlord does not give notice in writing to the tenant of landlord's intention to terminate the rental agreement and the tenant does not give 45 days' notice to the landlord of tenant's intention to terminate the rental agreement, the term shall be month-to-month, and all other terms of the rental agreement shall continue in full force and effect.",
      "rowId": "edu-automatic-renewal-de"
    },
    "coTenant": {
      "rule": "SILENT",
      "text": "No law here says whether one tenant's notice ends a month-to-month or week-to-week tenancy for the other tenants on the lease. To be safe, get written notice from every tenant, or each tenant's written agreement, before you treat the tenancy as ended for everyone. When more than one tenant is on the lease, the unit counts as returned to you only once every tenant has handed back the keys the way the lease says, or, if the lease and your written instructions give no clear way, by one of the ways the law allows.",
      "tenantText": "No law here says whether your notice alone ends the rental for the other tenants on your lease. To be safe, have every tenant who is moving out sign the notice. If a tenant is staying, talk with your landlord before you give notice. When more than one tenant is on the lease, the rental counts as handed back only once every tenant has returned the keys the way the lease says, or, if there's no clear way, by one of the ways the law allows.",
      "cite": "25 Del. C. §§ 5106(c)-(d), 5108(a), 5125(c); chapters 51-59, 70 searched",
      "quote": "",
      "notes": "Read 25 Del. C. ch. 51 subch. I-II, 53, 55, 57, 59, 70 on delcode.delaware.gov 2026-12-10. 5106(d): 'the landlord or tenant may terminate the rental agreement by giving the other party a minimum of 60 days' written notice'; 5106(c) end of term: 'A tenant may terminate a rental agreement by giving a minimum of 60 days' written notice prior to the expiration of the term'. Only co-tenant rule found, § 5125 (surrender of keys): '(c) If there is more than 1 tenant on the lease, possession is considered to have been returned to the landlord only when all tenants on the lease have complied with the key surrender procedure set forth in the lease, or as provided in subsection (d) of this section.' (d) applies 'If the lease does not provide a clear procedure for the surrender of keys, and the landlord has not provided written instructions'. This governs when possession is returned, not whether one tenant's notice ends the tenancy; rule stays SILENT. 5316 (victims) separate topic."
    }
  },
  "FL": {
    "monthly": {
      "text": "Either side may end a month-to-month tenancy by written notice given at least 30 days before the end of a monthly rental period. The tenancy ends at the end of that period. Whether a tenancy is month-to-month is set by how often rent is payable. Quarter-to-quarter tenancies also need 30 days before the end of a quarter, and year-to-year tenancies 60 days before the end of a year.",
      "tenantText": "You or your landlord can end a month-to-month rental with written notice given at least 30 days before the end of a monthly rental period. The rental ends at the end of that period. Whether your rental is month-to-month depends on how often rent is due. Rent paid by the quarter also needs 30 days' notice before the end of a quarter, and rent paid by the year needs 60 days before the end of a year.",
      "days": 30,
      "align": "PERIOD_END",
      "cite": "Fla. Stat. § 83.57(1)-(3); § 83.46(2)",
      "quote": "When the tenancy is from month to month, by giving not less than 30 days' notice prior to the end of any monthly period; and",
      "rowId": "edu-periodic-tenancy-termination-fl"
    },
    "weekly": {
      "text": "Either side may end a week-to-week tenancy by written notice given at least 7 days before the end of a weekly rental period.",
      "tenantText": "You or your landlord can end a week-to-week rental with written notice given at least 7 days before the end of a weekly rental period.",
      "days": 7,
      "align": "PERIOD_END",
      "cite": "Fla. Stat. § 83.57(4)",
      "quote": "When the tenancy is from week to week, by giving not less than 7 days' notice prior to the end of any weekly period.",
      "rowId": "edu-periodic-tenancy-termination-fl"
    },
    "fixedTermEnd": {
      "text": "A fixed-term lease may require the tenant to give notice before moving out at the end of the term only if it also requires the landlord to give notice of non-renewal within the same period. Neither notice may be shorter than 30 days or longer than 60 days. The tenant owes a set charge for missing the notice only if the landlord sent a written reminder 15 days before the notice period began, listing the tenant's duties, the end date and all charges. A tenant who stays after the term with permission and then leaves without the 30-day month-to-month notice owes one extra month's rent.",
      "tenantText": "Your lease can require you to give notice before moving out at the end of the term only if it also requires your landlord to give notice of not renewing within the same period. Neither notice can be shorter than 30 days or longer than 60 days. You owe a set charge for missing the notice only if your landlord sent you a written reminder 15 days before the notice period began, listing what you need to do, the end date and all charges. If you stay after the term with permission and then leave without giving the 30-day month-to-month notice, you owe one extra month's rent.",
      "required": "LEASE",
      "cite": "Fla. Stat. § 83.575(1)-(3)",
      "quote": "the landlord provides written notice to the tenant specifying the tenant's obligations under the notification provision",
      "rowId": "end-of-term-notice-fl"
    },
    "writing": {
      "required": true,
      "text": "A tenant's notice ending a week-to-week, month-to-month, quarter-to-quarter or year-to-year tenancy must be in writing and delivered the way the law requires.",
      "cite": "Fla. Stat. § 83.57",
      "quote": "may be terminated by either party giving written notice in the manner provided in s. 83.56(4), as follows:",
      "rowId": "edu-written-notice-required-fl"
    },
    "electronic": {
      "status": "BY_AGREEMENT",
      "text": "A tenant may e-mail a notice to move out only if both sides signed Florida's e-mail notice addendum and the landlord chose to receive notices by e-mail at a named address. Text, app and portal messages do not count; use them only as an extra copy.",
      "cite": "Fla. Stat. § 83.505(1)-(6); § 83.56(4)",
      "quote": "A landlord or tenant may electronically deliver via an e-mail address any notices required under this part to the other party if the parties have signed an addendum to the rental agreement that the parties specifically agree to the electronic delivery of notices and have each provided a valid e-mail address for such purpose",
      "rowId": "edu-actual-notice-method-fl"
    },
    "methods": {
      "text": "The notice must be mailed, handed over (a true copy), or e-mailed under the signed e-mail addendum. Separately, to protect the security deposit, a tenant vacating a periodic tenancy, or leaving before the lease ends, must give at least 7 days' written notice by certified mail or personal delivery, unless a written lease says otherwise.",
      "tenantText": "Mail the notice, hand over a true copy, or e-mail it if you signed an e-mail addendum. Separately, to protect your security deposit: if you're leaving a month-to-month (or other period-to-period) rental, or leaving before your lease ends, give at least 7 days' written notice by certified mail or by hand, unless a written lease says otherwise.",
      "cite": "Fla. Stat. § 83.56(4); § 83.57; § 83.49(5)",
      "quote": "The delivery of the written notices required by subsections (1)-(3) shall be by mailing, delivering a true copy thereof, e-mailing in accordance with s. 83.505, or, if the tenant is absent from the premises, by leaving a copy thereof at the residence",
      "rowId": "edu-written-notice-required-fl"
    },
    "autoRenewal": {
      "text": "No law is written for a home lease that renews itself. A renewal-by-silence clause asks the tenant for end-of-term notice, so it must also require the landlord's non-renewal notice in the same period, with both between 30 and 60 days. Florida's consumer automatic-renewal law for service contracts may reach a lease; that is for the courts. If it applies, a renewal must be disclosed clearly and conspicuously, the tenant must be able to cancel the same way they accepted, and a violation makes the renewal provision void.",
      "cite": "Fla. Stat. § 83.575(1); § 501.165",
      "quote": "the landlord provides written notice to the tenant specifying the tenant's obligations under the notification provision",
      "rowId": "edu-automatic-renewal-fl"
    },
    "coTenant": {
      "rule": "SILENT",
      "text": "No law here says whether one tenant's notice ends a month-to-month or week-to-week tenancy for the other tenants on the lease. To be safe, get written notice from every tenant, or each tenant's written agreement, before you treat the tenancy as ended for everyone.",
      "tenantText": "No law here says whether your notice alone ends the rental for the other tenants on your lease. To be safe, have every tenant who is moving out sign the notice. If a tenant is staying, talk with your landlord before you give notice.",
      "cite": "Fla. Stat. §§ 83.57, 83.575, 83.49(5); ch. 83 part II searched",
      "quote": "",
      "notes": "Read Fla. Stat. ch. 83 (whole chapter, leg.state.fl.us) 2026-12-10. 83.57: 'A tenancy without a specific duration ... may be terminated by either party giving written notice'. 83.575: lease may require 30-60 days' notice at the end of a specific term. 83.49(5): 'any tenant who vacates or abandons ... must give at least 7 days' written notice' to the landlord (for the deposit). Searched for co-tenant/cotenant, joint(ly), one or more tenants, all/each/any tenant, more than one tenant, two or more, jointly and severally, co-lessee: nothing on co-tenants' notice or who signs. SILENT."
    }
  },
  "GA": {
    "monthly": {
      "text": "Where no end date is set, Georgia treats the tenancy as a tenancy at will. A tenant ends it with 30 days' notice; a landlord needs 60 days. The law does not say the end date must fall at the end of a rental period.",
      "tenantText": "If your rental has no set end date, Georgia treats it as one either side can end by notice. You end it with 30 days' notice; your landlord needs 60 days. The law doesn't say the end date must fall at the end of a rental period.",
      "days": 30,
      "align": "ANY_DAY",
      "cite": "O.C.G.A. § 44-7-6; § 44-7-7",
      "quote": "Sixty days' notice from the landlord or 30 days' notice from the tenant",
      "rowId": "edu-tenancy-at-will-ga"
    },
    "weekly": {
      "text": "Georgia has no separate week-to-week period. A tenancy with no set end is a tenancy at will whatever the rent period, so the tenant gives 30 days' notice.",
      "tenantText": "Georgia has no separate week-to-week rule. A rental with no set end date can be ended by notice whatever the rent period, so you give 30 days' notice.",
      "days": 30,
      "align": "ANY_DAY",
      "cite": "O.C.G.A. § 44-7-6; § 44-7-7",
      "quote": "Sixty days' notice from the landlord or 30 days' notice from the tenant",
      "rowId": "edu-tenancy-at-will-ga"
    },
    "fixedTermEnd": {
      "text": "No law requires a tenant to give notice to leave at the end of a fixed-term lease; the lease may require it. A tenant who stays after the term without agreement is holding over.",
      "tenantText": "Georgia law doesn't require you to give notice to leave at the end of a fixed-term lease, but your lease may. If you stay after it ends without an agreement, you are staying on without a lease.",
      "cite": "O.C.G.A. § 44-7-50(a)",
      "rowId": "edu-tenancy-at-will-ga"
    },
    "writing": {
      "text": "The law does not say a tenant's notice ending a tenancy at will must be in writing. Give it in writing anyway and keep a copy.",
      "cite": "O.C.G.A. § 44-7-7",
      "quote": "Sixty days' notice from the landlord or 30 days' notice from the tenant",
      "rowId": "edu-written-notices-ga"
    },
    "electronic": {
      "status": "SILENT",
      "text": "No law says how a tenant's notice to move out is delivered or whether it can be electronic. The lease's notice clause controls.",
      "rowId": "edu-actual-notice-method-ga"
    },
    "methods": null,
    "autoRenewal": {
      "text": "Georgia's automatic-renewal law covers consumer service contracts, not home leases, so a lease that renews itself is a matter of contract. The cautious course is to state the renewal clearly and conspicuously and remind the tenant 30 to 60 days before the deadline for notice not to renew. Whether a lease that includes services could count as a service contract is for the courts.",
      "cite": "O.C.G.A. § 13-12-1(4); § 13-12-2; § 13-12-3(a)",
      "quote": "\"Service contract\" means a written contract for the performance of services for a specified period of time.",
      "rowId": "edu-automatic-renewal-ga"
    },
    "coTenant": {
      "rule": "SILENT",
      "text": "No law here says whether one tenant's notice ends a month-to-month or week-to-week tenancy for the other tenants on the lease. To be safe, get written notice from every tenant, or each tenant's written agreement, before you treat the tenancy as ended for everyone.",
      "tenantText": "No law here says whether your notice alone ends the rental for the other tenants on your lease. To be safe, have every tenant who is moving out sign the notice. If a tenant is staying, talk with your landlord before you give notice.",
      "cite": "O.C.G.A. § 44-7-7",
      "quote": "Sixty days’ notice from the landlord or 30 days’ notice from the tenant is necessary to terminate a tenancy at will.",
      "notes": "Read in Chrome by Claude Code 2026-12-10 on Lexis (gacode): § 44-7-7 and its annotations searched for co-tenant, joint and spouse wording; none."
    }
  },
  "GU": {
    "monthly": {
      "text": "A month-to-month tenancy renews at the end of each rental month unless one side gives notice at least one month before the end of a rental month; the tenancy then ends at the end of that month. Give it in writing. A tenancy at will needs at least 30 days' written notice. An oral lease of a primary residence has its own rules (90 days' notice after its first year).",
      "tenantText": "A month-to-month rental renews at the end of each rental month unless you or your landlord gives notice at least one month before the end of a rental month; the rental then ends at the end of that month. Give it in writing. A rental with no set term that either side can end at any time needs at least 30 days' written notice. A spoken (not written) lease of your main home has its own rules (90 days' notice after its first year).",
      "months": 1,
      "align": "PERIOD_END",
      "cite": "18 GCA §§ 51104, 51106; 21 GCA § 5101; 18 GCA § 51111",
      "quote": "unless one of the parties gives notice to the other of his intention to terminate the same, at least as long before the expiration thereof as the term of the hiring itself, not exceeding one month",
      "rowId": "edu-termination-notice-gu"
    },
    "weekly": {
      "text": "A week-to-week tenancy renews at the end of each rental week unless one side gives notice at least one week before the end of a rental week; the tenancy then ends at the end of that week. Give it in writing.",
      "tenantText": "A week-to-week rental renews at the end of each rental week unless you or your landlord gives notice at least one week before the end of a rental week; the rental then ends at the end of that week. Give it in writing.",
      "periods": 1,
      "align": "PERIOD_END",
      "cite": "18 GCA §§ 51104, 51106",
      "quote": "at least as long before the expiration thereof as the term of the hiring itself, not exceeding one month",
      "rowId": "edu-termination-notice-gu"
    },
    "fixedTermEnd": {
      "text": "A fixed-term lease ends at the end of the agreed term without notice. But if the tenant stays and the landlord accepts rent, the lease is presumed renewed on the same terms for the rental period (no more than a month where rent is monthly), and then needs the periodic notice to end.",
      "tenantText": "A fixed-term lease ends at the end of the agreed term without notice. But if you stay and your landlord accepts rent, the law assumes the lease has renewed on the same terms for one rental period (no more than a month if rent is monthly), and you then need to give the regular notice for that period to end it.",
      "required": false,
      "cite": "18 GCA §§ 50109, 51105",
      "quote": "The hiring of a thing terminates: 1. At the end of the term agreed upon;",
      "rowId": "edu-termination-notice-gu"
    },
    "writing": {
      "text": "Guam's statute does not say a periodic tenant's notice to quit must be in writing. Give it in writing and keep proof of delivery. Other tenant notices under the Rental Act must be written, such as a Safe Housing Act termination.",
      "cite": "18 GCA § 51106; 21 GCA § 48501(a)",
      "rowId": "edu-written-notice-required-gu"
    },
    "electronic": {
      "status": "BY_AGREEMENT",
      "text": "A tenant's e-mail or portal notice can count only if both sides agreed to deal electronically, and the landlord is shown to have received it. The safe course is a written notice delivered to the landlord's place of business or the place where the lease was signed, with an e-mail copy as a courtesy.",
      "cite": "18 GCA §§ 91105(b)-(c), 91108(b)-(c); 21 GCA § 48103(a)-(b)",
      "quote": "This Chapter applies only to transactions between parties each of which has agreed to conduct transactions by electronic means.",
      "rowId": "edu-actual-notice-method-gu"
    },
    "methods": {
      "text": "Under Guam's Rental Act a notice to the landlord is received when it is delivered at the landlord's place of business or at the place where the lease was signed. A landlord who actually knows a fact has notice of it.",
      "tenantText": "Under Guam's Rental Act, your landlord has received your notice when it is delivered at the landlord's place of business or at the place where the lease was signed. If your landlord actually knows something, the landlord has notice of it.",
      "cite": "21 GCA § 48103(a)-(b)",
      "quote": "in the case of the landlord, notification is delivered at the place of business of the landlord or the place where the rental agreement was executed",
      "rowId": "edu-notices-gu"
    },
    "autoRenewal": {
      "text": "No Guam statute regulates automatic renewal clauses in leases, so a lease may renew itself if it says so clearly. Without one, a tenant who stays after the term with the landlord accepting rent is presumed to have renewed on the same terms for the rental period (no more than a month where rent is monthly).",
      "cite": "18 GCA § 51105",
      "quote": "the parties are presumed to have renewed the hiring on the same terms and for the same time, not exceeding one month when the rent is payable monthly, not in any case one year",
      "rowId": "edu-automatic-renewal-gu"
    },
    "coTenant": {
      "rule": "SILENT",
      "text": "No Guam law says whether one tenant's notice to end a month-to-month or week-to-week tenancy ends it for the other tenants too. Before treating the tenancy as ended for everyone, get written notice from every tenant, or each tenant's written agreement.",
      "tenantText": "No Guam law says whether your notice alone ends the tenancy for the other tenants on your lease. Have every tenant who is moving out sign the notice. If a tenant is staying, talk with your landlord first.",
      "cite": "18 GCA §§ 51104, 51105, 51106; 21 GCA Chapter 48",
      "quote": "",
      "notes": "Read 2026-12-10 (Compiler of Laws PDFs). 18 GCA § 51106: a hiring for an unspecified term 'is deemed to be renewed ... unless one of the parties gives notice to the other of his intention to terminate the same, at least as long before the expiration thereof as the term of the hiring itself, not exceeding one month'; § 51104 monthly presumption. Keyword search (co-tenant, cotenant, one or more tenants, each tenant, more than one tenant, remaining tenants, all tenants, jointly) of 18 GCA ch. 51 and 21 GCA ch. 48 (Residential Landlord and Tenant Act): only rules 'apply to all tenants' and a weatherhead repair deduction by 'each tenant'. No co-tenant notice rule."
    }
  },
  "HI": {
    "monthly": {
      "text": "A tenant may end a month-to-month tenancy by written notice at least 28 days before the move-out date named in the notice. The tenant owes rent through the 28th day after the notice, or through a later date the notice names. The end date does not have to fall at the end of a rental period. A lease cannot change this right. If the landlord has given notice to end the tenancy, the tenant may move out earlier, within the last 45 days before the landlord's date, by telling the landlord the move-out date, and owes prorated rent only to that date.",
      "tenantText": "You can end a month-to-month rental with written notice at least 28 days before the move-out date you name. You owe rent through the 28th day after your notice, or through a later date your notice names. The end date doesn't have to be the end of a rental period. A lease can't change this right. If your landlord has given you notice to end the rental, you can move out earlier, within the last 45 days before the landlord's date, by telling the landlord your move-out date; you then owe rent, prorated by the day, only up to that date.",
      "days": 28,
      "align": "ANY_DAY",
      "cite": "HRS § 521-71(a)-(b); § 521-31(a)",
      "quote": "When the tenancy is month-to-month the tenant may terminate the rental agreement by notifying the landlord, in writing, at least twenty-eight days in advance of the anticipated termination. When the tenant provides notice of termination, the tenant shall be responsible for the payment of rent through the twenty-eighth day.",
      "rowId": "edu-termination-notice-periods-hi"
    },
    "weekly": {
      "text": "Either side may end a tenancy shorter than month to month (such as week to week, the default for boarders) by notice at least 10 days before the end date. The landlord-tenant code does not say this notice must be written, but giving it in writing is safer.",
      "tenantText": "You or your landlord can end a rental shorter than month to month (such as week to week, the usual arrangement for boarders) with notice at least 10 days before the end date. The law doesn't say this notice must be written, but giving it in writing is safer.",
      "days": 10,
      "align": "ANY_DAY",
      "cite": "HRS § 521-71(d); § 521-22",
      "quote": "When the tenancy is less than month-to-month, the landlord or the tenant may terminate the rental agreement by notifying the other at least ten days before the anticipated termination.",
      "rowId": "edu-termination-notice-periods-hi"
    },
    "fixedTermEnd": {
      "text": "A fixed-term lease ends on its end date without notice, unless the lease renews itself. A tenant who stays after the end date without the landlord's consent may be charged up to twice the monthly rent, prorated daily.",
      "tenantText": "A fixed-term lease ends on its end date without notice, unless your lease renews itself. If you stay after the end date without your landlord's agreement, you can be charged up to twice the monthly rent, prorated by the day.",
      "required": false,
      "cite": "HRS § 521-71(e); § 521-22",
      "quote": "The landlord and tenant may agree in writing to any period as the term of the rental agreement. In the absence of such agreement, the tenancy shall be month to month",
      "rowId": "edu-termination-notice-periods-hi"
    },
    "writing": {
      "required": true,
      "text": "A tenant's notice ending a month-to-month tenancy must be in writing. For a tenancy shorter than month to month, the code does not require writing, but the summary possession chapter calls for written notice for periodic tenancies, so give it in writing.",
      "cite": "HRS § 521-71(b), (d); § 666-2; § 521-3(b)",
      "quote": "by notifying the landlord, in writing, at least twenty-eight days in advance",
      "rowId": "edu-written-notices-hi"
    },
    "electronic": {
      "status": "BY_AGREEMENT",
      "text": "A tenant's e-mailed notice can count as written notice only if both sides agreed to deal electronically, by a separate optional agreement if the lease is on paper.",
      "cite": "HRS § 489E-5(b)-(c); § 489E-7(c); § 489E-8(a), (c); § 489E-3(b)(3)",
      "quote": "This chapter shall apply only to transactions between parties each of which has agreed to conduct transactions by electronic means.",
      "rowId": "electronic-notice-hi"
    },
    "methods": {
      "text": "No law sets a method for a tenant's move-out notice. A notice is received when it comes to the landlord's attention, or is delivered at the place of business through which the lease was made or any place held out for receiving notices. Hand delivery or mail with proof is safest.",
      "tenantText": "Hawaii law doesn't set a way you must deliver your move-out notice. Your landlord has received it once the landlord learns of it, or once it is delivered at the place of business where the lease was made or any place the landlord uses for receiving notices. Handing it over or mailing it with proof is safest.",
      "cite": "HRS § 521-9(c)",
      "quote": "It is delivered at the place of business through which the rental agreement was made or at any place held out as the place for receipt of such communications.",
      "rowId": "edu-no-actual-notice-rule-hi"
    },
    "autoRenewal": {
      "text": "Hawaii's consumer automatic-renewal law may reach a lease that renews itself for terms of more than a month; treat it as applying. Disclose the renewal and how to cancel clearly and conspicuously, give the tenant an acknowledgment to keep, offer an easy way to cancel such as e-mail or a postal address, and for a term of twelve months or more send a written reminder 30 to 60 days before the cancellation deadline (by e-mail only if the tenant agreed to electronic notices). Do not charge a card or account for a renewal without the tenant's affirmative consent.",
      "cite": "HRS § 481-9.5(a)-(k); § 480-1",
      "quote": "sent to the consumer no less than thirty days and no more than sixty days before the date upon which the consumer shall respond",
      "rowId": "edu-automatic-renewal-hi"
    },
    "coTenant": {
      "rule": "SILENT",
      "text": "No law here says whether one tenant's notice ends a month-to-month or week-to-week tenancy for the other tenants on the lease. To be safe, get written notice from every tenant, or each tenant's written agreement, before you treat the tenancy as ended for everyone.",
      "tenantText": "No law here says whether your notice alone ends the rental for the other tenants on your lease. To be safe, have every tenant who is moving out sign the notice. If a tenant is staying, talk with your landlord before you give notice.",
      "cite": "HRS § 521-71(a)-(e); chapter 521 searched",
      "quote": "",
      "notes": "Read HRS chapter 521 from the official capitol.hawaii.gov pages in the saved corpus ~/hawaii-corpus-saved/corpus-HI-20261017.zip (crawled 2026-10-17; the site refused shell requests in November). 521-71(b): 'When the tenancy is month-to-month the tenant may terminate the rental agreement by notifying the landlord, in writing, at least twenty-eight days in advance'. Searched for co-tenant/cotenant, joint(ly), one or more tenants, all/each/any tenant, more than one tenant, two or more, jointly and severally, co-lessee: nothing on co-tenants' notice or who signs. SILENT."
    }
  },
  "IA": {
    "monthly": {
      "text": "A tenant ends a month-to-month tenancy by written notice given at least 30 days before the rent due date named in the notice as the end date. The tenancy ends on that rent due date. A lease cannot waive the tenant's rights under Iowa's landlord-tenant act.",
      "tenantText": "You end a month-to-month rental with written notice given at least 30 days before a rent due date. Name that rent due date as the end date; the rental ends on that day. A lease can't take away your rights under Iowa's landlord-tenant law.",
      "days": 30,
      "align": "RENT_DUE",
      "cite": "Iowa Code § 562A.34(2); Iowa Code § 562A.11(1)(a)",
      "quote": "The landlord or the tenant may terminate a month-to-month tenancy by a written notice given to the other at least thirty days prior to the periodic rental date specified in the notice.",
      "rowId": "periodic-tenancy-notice-ia"
    },
    "weekly": {
      "text": "A tenant ends a week-to-week tenancy by written notice given at least 10 days before the end date named in the notice.",
      "tenantText": "You end a week-to-week rental with written notice given at least 10 days before the end date you name in the notice.",
      "days": 10,
      "align": "ANY_DAY",
      "cite": "Iowa Code § 562A.34(1)",
      "quote": "The landlord or the tenant may terminate a week-to-week tenancy by a written notice given to the other at least ten days prior to the termination date specified in the notice.",
      "rowId": "periodic-tenancy-notice-ia"
    },
    "fixedTermEnd": {
      "text": "Two Iowa laws differ here. One says a written lease that fixes its end date ends on that date without notice. The other lets either side end a tenancy longer than month-to-month by written notice at least 30 days before the end of the term. The safe course is written notice at least 30 days before the last day of the term.",
      "tenantText": "Two Iowa laws say different things here. One says a written lease with a set end date ends on that date without notice. The other lets you or your landlord end a rental longer than month-to-month with written notice at least 30 days before the end of the term. The safe course is to give written notice at least 30 days before your lease's last day.",
      "days": 30,
      "cite": "Iowa Code § 562A.34(3); Iowa Code § 562.6",
      "quote": "The landlord or the tenant may terminate a tenancy having a term longer than month-to-month by a written notice given to the other at least thirty days prior to the end of the first or subsequent term of the tenancy specified in the notice.",
      "rowId": "edu-end-of-term-ia"
    },
    "writing": {
      "required": true,
      "text": "A tenant's notice ending a week-to-week, month-to-month or longer tenancy must be in writing.",
      "cite": "Iowa Code § 562A.34(1)-(3)",
      "quote": "by a written notice given to the other",
      "rowId": "edu-written-notices-ia"
    },
    "electronic": {
      "status": "BY_AGREEMENT",
      "text": "A tenant may serve the landlord by any method that results in the landlord actually receiving the notice. A move-out notice must be in writing, and an e-mail or portal message serves as a writing only when both sides have agreed to deal electronically. Keep proof that the landlord received it.",
      "cite": "Iowa Code § 562A.8(1)(b)(6); Iowa Code § 554D.106(2)-(3)",
      "quote": "A method of providing notice that results in the notice actually being received by the landlord.",
      "rowId": "edu-actual-notice-method-ia"
    },
    "methods": {
      "text": "A tenant may serve the landlord by: hand delivery to the landlord or the landlord's designated agent; delivery with an acknowledgment signed and dated by the landlord or agent; personal service; delivery to an employee or agent at the landlord's business office; regular and certified mail to the landlord's business office or mailing address the landlord designates (complete four days after mailing); or any method that results in the landlord actually receiving it.",
      "tenantText": "You can deliver your notice by: handing it to your landlord or the landlord's chosen agent; delivering it and getting a receipt signed and dated by the landlord or agent; having it formally served on the landlord; leaving it with an employee or agent at the landlord's business office; sending it by both regular and certified mail to the landlord's business office or the mailing address the landlord chose (it counts four days after mailing); or any way that gets it actually into the landlord's hands.",
      "cite": "Iowa Code § 562A.8(1)(b), (2)",
      "quote": "A tenant shall serve notice on a landlord by one or more of the following methods: (1) Hand delivery to the landlord or the landlord's agent designated under section 562A.13.",
      "rowId": "edu-notice-service-ia"
    },
    "autoRenewal": {
      "text": "Iowa has no law on automatic renewal clauses in leases. Either side may end a tenancy longer than month-to-month, including a renewal term, by written notice at least 30 days before the end of the term. Whether a lease may require the tenant to give more than 30 days is for the courts.",
      "cite": "Iowa Code § 562A.34(3); Iowa Code § 562A.11(1)(a)",
      "quote": "at least thirty days prior to the end of the first or subsequent term of the tenancy specified in the notice",
      "rowId": "edu-automatic-renewal-ia"
    },
    "coTenant": {
      "rule": "SILENT",
      "text": "No law here says whether one tenant's notice ends a month-to-month or week-to-week tenancy for the other tenants on the lease. To be safe, get written notice from every tenant, or each tenant's written agreement, before you treat the tenancy as ended for everyone.",
      "tenantText": "No law here says whether your notice alone ends the rental for the other tenants on your lease. To be safe, have every tenant who is moving out sign the notice. If a tenant is staying, talk with your landlord before you give notice.",
      "cite": "Iowa Code § 562A.34(1)-(3); ch. 562A and ch. 562 searched",
      "quote": "",
      "notes": "Read Iowa Code ch. 562A (2026) and 562 PDFs on legis.iowa.gov 2026-12-10. 562A.34(2): 'The landlord or the tenant may terminate a month-to-month tenancy by a written notice given to the other at least thirty days prior to the periodic rental date'; (3) same for a longer term, 30 days before its end. Only co-tenant wording: 562A.8 and 562A.29A, a landlord's notice delivered with a signed acknowledgment by a resident 18 or older 'shall be deemed to provide notice to all tenants of the dwelling unit' (landlord-to-tenant delivery only, not a tenant's notice). SILENT."
    }
  },
  "ID": {
    "monthly": {
      "text": "A tenant may end a month-to-month or other tenancy at will by written notice naming the move-out date, which must be at least one month after the date of the notice. The end date does not have to fall at the end of a rental period. Rent is payable through the date the tenancy ends.",
      "tenantText": "You can end a month-to-month rental, or any rental with no set end date, with written notice naming your move-out date, at least one month after the date of the notice. The end date doesn't have to be the end of a rental period. You owe rent through the date the rental ends.",
      "months": 1,
      "align": "ANY_DAY",
      "cite": "Idaho Code § 55-208(2)",
      "quote": "By the tenant giving notice in writing to the landlord that the tenant will be vacating the premises, on a date as specified in the notice, but not less than one (1) month from the date of notice.",
      "rowId": "periodic-tenancy-notice-id"
    },
    "weekly": {
      "text": "Idaho has no separate week-to-week period. A week-to-week tenancy is a tenancy at will, so the tenant gives written notice naming a move-out date at least one month after the notice.",
      "tenantText": "Idaho has no separate week-to-week rule. A week-to-week rental is treated like any rental with no set end date, so give written notice naming a move-out date at least one month after the notice.",
      "months": 1,
      "align": "ANY_DAY",
      "cite": "Idaho Code § 55-208(2)",
      "quote": "A tenancy or other estate at will, however created, may be terminated:",
      "rowId": "periodic-tenancy-notice-id"
    },
    "fixedTermEnd": {
      "text": "No law requires a tenant to give notice to leave at the end of a fixed-term lease. The landlord must give written notice at least 30 days before declining to renew a residential lease.",
      "tenantText": "Idaho law doesn't require you to give notice to leave at the end of a fixed-term lease. Your landlord must give written notice at least 30 days before declining to renew a home lease.",
      "cite": "Idaho Code § 55-304(2)(a)",
      "rowId": "edu-nonrenewal-notice-id"
    },
    "writing": {
      "required": true,
      "text": "A tenant's notice ending a month-to-month or other tenancy at will must be in writing. An oral notice does not count.",
      "cite": "Idaho Code § 55-208(2)",
      "quote": "By the tenant giving notice in writing to the landlord",
      "rowId": "edu-written-notice-required-id"
    },
    "electronic": {
      "status": "BY_AGREEMENT",
      "text": "The tenant's notice only has to be in writing. If both sides agreed to deal electronically, an e-mailed notice the landlord can print or save can meet that requirement. Deliver it in a way you can prove.",
      "cite": "Idaho Code § 28-50-105(b)-(c); § 28-50-107(c); § 28-50-108(a)",
      "quote": "If a law requires a record to be in writing, an electronic record satisfies the law",
      "rowId": "edu-actual-notice-method-id"
    },
    "methods": null,
    "autoRenewal": {
      "text": "No landlord-tenant law covers a lease that renews itself. Idaho's consumer law on automatic subscription renewals covers agreements made over the internet and may reach a lease signed online; whether it does is unsettled. If it applies: disclose the renewal terms and how to cancel clearly and conspicuously, offer an easy online way to cancel at no extra fee, and for a renewal term of 12 months or more remind the tenant 30 to 60 days before the renewal. Once a lease rolls into month-to-month, either side ends it on at least one month's written notice.",
      "cite": "Idaho Code § 48-603G; § 55-208; § 55-304(2)",
      "quote": "at least thirty (30) days and no more than sixty (60) days in advance",
      "rowId": "edu-automatic-renewal-id"
    },
    "coTenant": {
      "rule": "SILENT",
      "text": "No law here says whether one tenant's notice ends a month-to-month or week-to-week tenancy for the other tenants on the lease. To be safe, get written notice from every tenant, or each tenant's written agreement, before you treat the tenancy as ended for everyone.",
      "tenantText": "No law here says whether your notice alone ends the rental for the other tenants on your lease. To be safe, have every tenant who is moving out sign the notice. If a tenant is staying, talk with your landlord before you give notice.",
      "cite": "Idaho Code § 55-208(2)",
      "quote": "",
      "notes": "Read 55-208 on legislature.idaho.gov 2026-12-10: a tenancy at will may be terminated '(2) By the tenant giving notice in writing to the landlord that the tenant will be vacating the premises'. No co-tenant wording. Absence scoped to 55-208 (the tenant-notice section) and the leads in the library. SILENT."
    }
  },
  "IL": {
    "monthly": {
      "text": "No Illinois law sets how much notice a tenant must give to end a month-to-month tenancy. The lease sets it.",
      "tenantText": "Illinois law doesn't set how much notice you must give to end a month-to-month rental. Follow what your lease says.",
      "align": "OTHER",
      "cite": "735 ILCS 5/9-207(b)",
      "rowId": "periodic-tenancy-notice-il"
    },
    "weekly": {
      "text": "No Illinois law sets how much notice a tenant must give to end a week-to-week tenancy. The lease sets it.",
      "tenantText": "Illinois law doesn't set how much notice you must give to end a week-to-week rental. Follow what your lease says.",
      "align": "OTHER",
      "cite": "735 ILCS 5/9-207(a)",
      "rowId": "edu-notices-to-quit-il"
    },
    "fixedTermEnd": {
      "text": "At the end of a fixed-term lease no notice is needed; the tenancy ends when the term ends, unless the lease renews itself. A year-to-year tenancy is different: 60 days' written notice ending at the end of the year.",
      "tenantText": "No notice is needed at the end of a fixed-term lease; your rental ends when the lease term ends, unless your lease renews itself. A year-to-year rental is different: it needs 60 days' written notice, ending at the end of the year.",
      "required": false,
      "cite": "735 ILCS 5/9-205; 5/9-213",
      "rowId": "edu-notices-to-quit-il"
    },
    "writing": {
      "text": "No law says a tenant's notice ending a month-to-month or week-to-week tenancy must be in writing; the lease decides. A notice ending a year-to-year tenancy must be in writing.",
      "cite": "735 ILCS 5/9-205",
      "rowId": "edu-written-notice-required-il"
    },
    "electronic": {
      "status": "BY_AGREEMENT",
      "text": "If both sides agreed to deal electronically, a tenant can give a written notice electronically in a form the landlord can keep. The lease's notice clause says how notices are exchanged.",
      "cite": "815 ILCS 333/5(b)-(c); 333/8(a)",
      "quote": "This Act applies only to transactions between parties each of which has agreed to conduct transactions by electronic means.",
      "rowId": "edu-actual-notice-method-il"
    },
    "methods": null,
    "autoRenewal": {
      "text": "No law written for home leases governs a lease that renews itself. Illinois' Automatic Contract Renewal Act may reach a lease; that is for the courts. If it applies: state the renewal terms clearly and conspicuously near the signature; for an original term of 12 months or more that renews for more than a month, send a written reminder 30 to 60 days before the cancellation deadline saying how to cancel and by when; and a tenant who accepted the renewal online must be able to cancel online.",
      "cite": "815 ILCS 601/5; 601/10(a), (b), (b-5); 601/15",
      "quote": "Written notice shall be provided to the consumer no less than 30 days and no more than 60 days before the cancellation deadline pursuant to the automatic renewal offer terms.",
      "rowId": "edu-automatic-renewal-il"
    },
    "coTenant": {
      "rule": "SILENT",
      "text": "No law here says whether one tenant's notice ends a month-to-month or week-to-week tenancy for the other tenants on the lease. To be safe, get written notice from every tenant, or each tenant's written agreement, before you treat the tenancy as ended for everyone.",
      "tenantText": "No law here says whether your notice alone ends the rental for the other tenants on your lease. To be safe, have every tenant who is moving out sign the notice. If a tenant is staying, talk with your landlord before you give notice.",
      "cite": "735 ILCS 5/9-205, 5/9-207, 5/9-209 (art. IX saved copy searched)",
      "quote": "",
      "notes": "Read 9-205, 9-207, 9-209 on the General Assembly's file repository ftp.ilga.gov 2026-12-10 (cert chain completed with Sectigo's published intermediate, per repo notes). 9-207 sets only the landlord's notice ('the landlord may terminate the tenancy by 30 days' notice'); no statute sets the tenant's notice. Searched for co-tenant/cotenant, joint(ly), one or more tenants, all/each/any tenant, more than one tenant, two or more, jointly and severally, co-lessee: nothing on co-tenants. SILENT."
    }
  },
  "IN": {
    "monthly": {
      "text": "Indiana law sets the notice a landlord gives to end a month-to-month tenancy (one rental period), but no statute sets the notice a tenant must give. The lease sets it. The standard clause has either side give written notice at least one month before the end of a monthly rental period, and the tenancy ends at the end of that period. A year-to-year tenancy ends on notice at least three months before the end of the year. A tenancy at will ends on one month's written notice.",
      "tenantText": "Indiana law sets the notice a landlord must give to end a month-to-month rental (one rental period), but not the notice you must give. Follow what your lease says. A standard lease term has either side give written notice at least one month before the end of a monthly rental period, with the rental ending at the end of that period. A year-to-year rental ends with notice at least three months before the end of the year. A rental with no set term that either side can end at any time ends with one month's written notice.",
      "align": "OTHER",
      "cite": "Ind. Code § 32-31-1-4; Ind. Code § 32-31-1-3; Ind. Code § 32-31-1-1",
      "quote": "Notice to the tenant equal to the interval between the periods is sufficient to determine a tenancy described in subsection (a).",
      "rowId": "periodic-tenancy-notice-in"
    },
    "weekly": {
      "text": "Indiana law sets the notice a landlord gives to end a week-to-week tenancy (one week), but no statute sets the notice a tenant must give. The lease sets it; giving at least one full week's notice ending at the end of a rental week matches the landlord's rule.",
      "tenantText": "Indiana law sets the notice a landlord must give to end a week-to-week rental (one week), but not the notice you must give. Follow what your lease says. Giving at least one full week's notice, ending at the end of a rental week, matches the landlord's rule.",
      "align": "OTHER",
      "cite": "Ind. Code § 32-31-1-4",
      "quote": "Notice to the tenant equal to the interval between the periods is sufficient to determine a tenancy described in subsection (a).",
      "rowId": "edu-notice-to-quit-in"
    },
    "fixedTermEnd": {
      "text": "A fixed-term lease ends at the end of its term without notice, unless the lease itself requires one (for example an automatic renewal clause).",
      "tenantText": "A fixed-term lease ends at the end of its term without notice, unless your lease itself requires notice (for example, if it renews itself automatically).",
      "required": false,
      "cite": "Ind. Code § 32-31-1-8",
      "quote": "Notice is not required to terminate a lease in the following situations: (1) The landlord agrees to rent the premises to the tenant for a specified period of time. (2) The time for the determination of the tenancy is specified in the contract.",
      "rowId": "edu-no-automatic-renewal-rule-in"
    },
    "writing": {
      "text": "Indiana law does not say a tenant's notice ending a month-to-month or year-to-year tenancy must be in writing; the lease may require it, and a written notice is the safe course. A protected tenant (a victim of domestic violence, sexual offenses or stalking) ending the lease must give written notice at least 30 days ahead.",
      "cite": "Ind. Code § 32-31-1-4(b); Ind. Code § 32-31-1-3; Ind. Code § 32-31-9-12(b)",
      "quote": "A protected individual must give written notice of termination under this section to the landlord at least thirty (30) days before the termination date stated in the notice.",
      "rowId": "edu-written-notice-required-in"
    },
    "electronic": {
      "status": "BY_AGREEMENT",
      "text": "No landlord-tenant statute speaks to e-mail or portal notices, so the lease's notice clause controls. Indiana's electronic transactions law lets an electronic record meet a writing requirement only when both sides have agreed to deal electronically and the record can be kept or printed when it arrives.",
      "cite": "Ind. Code § 26-2-8-104(b), (c); Ind. Code § 26-2-8-107(a)",
      "quote": "This chapter only applies to transactions between parties each of which has agreed to conduct transactions electronically.",
      "rowId": "edu-actual-notice-method-in"
    },
    "methods": null,
    "autoRenewal": null,
    "coTenant": {
      "rule": "SILENT",
      "text": "No law here says whether one tenant's notice ends a month-to-month or week-to-week tenancy for the other tenants on the lease. To be safe, get written notice from every tenant, or each tenant's written agreement, before you treat the tenancy as ended for everyone.",
      "tenantText": "No law here says whether your notice alone ends the rental for the other tenants on your lease. To be safe, have every tenant who is moving out sign the notice. If a tenant is staying, talk with your landlord before you give notice.",
      "cite": "Ind. Code §§ 32-31-1-1, 32-31-1-4; art. 32-31 searched",
      "quote": "",
      "notes": "Read IC title 32 article 31 (2026) from iga.in.gov 2026-12-10 by an in-page fetch in Chrome (the site is a JavaScript app; plain requests return only the shell). 32-31-1-4(b): 'Notice to the tenant equal to the interval between the periods is sufficient to determine a tenancy'; no statute sets a tenant's notice. Searched art. 31 for co-tenant/cotenant, joint(ly), one or more tenants, all/each/any tenant, more than one tenant, two or more, jointly and severally, co-lessee: hits only 32-31-8.5 (services 'to all tenants on an equal basis') and 32-31-9-13 (victim release: deposit accounting 'after the tenancy of all tenants has terminated', separate topic). SILENT."
    }
  },
  "KS": {
    "monthly": {
      "text": "A tenant ends a month-to-month tenancy by written notice saying the tenancy ends on a rent due date at least 30 days after the landlord receives the notice. A tenant in the U.S. military whose orders require the move needs to give no more than 15 days' written notice. A lease for a definite term of more than 30 days is not month-to-month just because rent is paid monthly.",
      "tenantText": "You end a month-to-month rental with written notice saying it ends on a rent due date at least 30 days after your landlord receives the notice. If you're in the U.S. military and your orders require the move, you need to give no more than 15 days' written notice. A lease for a set term longer than 30 days isn't month-to-month just because rent is paid monthly.",
      "days": 30,
      "align": "RENT_DUE",
      "cite": "K.S.A. 58-2570(b)",
      "quote": "by a written notice given to the other party stating that the tenancy shall terminate upon a periodic rent-paying date not less than 30 days after the receipt of the notice, except that not more than 15 days' written notice by a tenant shall be necessary ... where the tenant is in the military service of the United States and termination of the tenancy is necessitated by military orders.",
      "rowId": "edu-military-termination-notice-ks"
    },
    "weekly": {
      "text": "A tenant ends a week-to-week tenancy by written notice given at least 7 days before the end date named in the notice.",
      "tenantText": "You end a week-to-week rental with written notice given at least 7 days before the end date you name in the notice.",
      "days": 7,
      "align": "ANY_DAY",
      "cite": "K.S.A. 58-2570(a)",
      "quote": "The landlord or the tenant may terminate a week-to-week tenancy by a written notice given to the other at least seven days prior to the termination date specified in the notice.",
      "rowId": "edu-military-termination-notice-ks"
    },
    "fixedTermEnd": {
      "text": "No Kansas statute says a tenant must give notice to leave at the end of a fixed-term lease; the lease controls. If the tenant stays on with the landlord's consent, the tenancy becomes month-to-month; after a lease of a year or more, an older law instead makes it year-to-year, and which rule applies is for the courts.",
      "tenantText": "Kansas law doesn't say you must give notice to leave at the end of a fixed-term lease; follow what your lease says. If you stay on and your landlord agrees, you become a month-to-month tenant. After a lease of a year or more, an older law would instead make it year-to-year, and the law isn't clear which rule applies.",
      "cite": "K.S.A. 58-2570(c); K.S.A. 58-2545(d); K.S.A. 58-2502",
      "quote": "Any rental agreement for a definite term of more than 30 days shall not be construed as a month-to-month tenancy, even though the rent is reserved payable at intervals of 30 days.",
      "rowId": "edu-automatic-renewal-ks"
    },
    "writing": {
      "required": true,
      "text": "A tenant's notice ending a week-to-week or month-to-month tenancy must be in writing, and a lease cannot make it oral.",
      "cite": "K.S.A. 58-2570(a), (b); K.S.A. 58-2547(a)",
      "quote": "by a written notice given to the other",
      "rowId": "edu-written-notices-ks"
    },
    "electronic": {
      "status": "BY_AGREEMENT",
      "text": "Kansas landlord-tenant law says nothing about e-mail or portal notices, so the lease's notice clause controls. An electronic notice can satisfy the writing rule only where landlord and tenant have agreed to deal electronically and the notice can be kept and printed.",
      "cite": "K.S.A. 16-1605(b), (c); K.S.A. 16-1608(a)",
      "quote": "This act applies only to transactions between parties each of which has agreed to conduct transactions by electronic means.",
      "rowId": "edu-notice-delivery-methods-ks"
    },
    "methods": null,
    "autoRenewal": {
      "text": "Kansas has no automatic renewal law for leases. One related rule: if the landlord gives the tenant a document that, once signed, would be the tenant's written notice of intent to move out, and it contains terms not in the lease, it must carry a set warning in at least 10-point bold type; without it, signing does not bind the tenant to the added terms.",
      "cite": "K.S.A. 58-2570(e)",
      "quote": "a tenant's signature on such document shall not bind the tenant to any additional terms that are not contained in the rental agreement.",
      "rowId": "edu-automatic-renewal-ks"
    },
    "coTenant": {
      "rule": "SILENT",
      "text": "No law here says whether one tenant's notice ends a month-to-month or week-to-week tenancy for the other tenants on the lease. To be safe, get written notice from every tenant, or each tenant's written agreement, before you treat the tenancy as ended for everyone.",
      "tenantText": "No law here says whether your notice alone ends the rental for the other tenants on your lease. To be safe, have every tenant who is moving out sign the notice. If a tenant is staying, talk with your landlord before you give notice.",
      "cite": "K.S.A. 58-2570(a)-(b), (e); 58-2540 to 58-2573 searched",
      "quote": "",
      "notes": "Read K.S.A. 58-2540 to 58-2573 on ksrevisor.gov 2026-12-10. 58-2570(b): 'The landlord or the tenant may terminate a month-to-month tenancy by a written notice given to the other party'. 58-2570(e) concerns a landlord-provided form that 'if signed by the landlord or tenant or both, would constitute the tenant's written notice' and contains extra terms (must carry the bold warning); not a co-tenant rule. Searched for co-tenant/cotenant, joint(ly), one or more tenants, all/each/any tenant, more than one tenant, two or more, jointly and severally, co-lessee: only rules for 'all tenants' and a case annotation in 58-2555 on cotenant damage liability (case law, not on notice). SILENT."
    }
  },
  "KY": {
    "monthly": {
      "text": "Where the city or county has adopted Kentucky's Uniform Residential Landlord and Tenant Act, a tenant ends a month-to-month tenancy by written notice given at least 30 days before the rent due date named in the notice as the end date. A tenancy that began when a written lease ended may be ended by either side on 10 days' written notice before the end date named. Where the Act has not been adopted, no statute sets the notice a tenant must give; the lease controls, and one month's written notice is the safe course.",
      "tenantText": "If your city or county has adopted Kentucky's Uniform Residential Landlord and Tenant Act, you end a month-to-month rental with written notice given at least 30 days before a rent due date you name as the end date. If your rental began when a written lease ended, you or your landlord can end it with 10 days' written notice before the end date you name. Where the Act hasn't been adopted, the law doesn't set your notice; follow what your lease says, and one month's written notice is the safe course.",
      "days": 30,
      "align": "RENT_DUE",
      "cite": "KRS 383.695(2), (3); KRS 383.195",
      "quote": "The landlord or the tenant may terminate a month-to-month tenancy by a written notice given to the other at least thirty (30) days before the periodic rental date specified in the notice",
      "rowId": "edu-termination-notice-periods-ky"
    },
    "weekly": {
      "text": "Where the Uniform Residential Landlord and Tenant Act has been adopted locally, a tenant ends a week-to-week tenancy by written notice given at least 7 days before the end date named in the notice. Elsewhere no statute sets the tenant's notice; the lease controls.",
      "tenantText": "If your area has adopted the Uniform Residential Landlord and Tenant Act, you end a week-to-week rental with written notice given at least 7 days before the end date you name. Elsewhere the law doesn't set your notice; follow what your lease says.",
      "days": 7,
      "align": "ANY_DAY",
      "cite": "KRS 383.695(1)",
      "quote": "The landlord or the tenant may terminate a week-to-week tenancy by a written notice given to the other at least seven (7) days before the termination date specified in the notice",
      "rowId": "edu-termination-notice-periods-ky"
    },
    "fixedTermEnd": {
      "text": "No Kentucky statute requires a tenant to give notice to leave at the end of a fixed-term lease; the tenant must leave on the last day unless an agreement lets them stay. The lease may require notice, for example in an automatic renewal clause.",
      "tenantText": "Kentucky law doesn't require you to give notice to leave at the end of a fixed-term lease, but you must leave on the last day unless an agreement lets you stay. Your lease may require notice, for example if it renews itself automatically.",
      "required": false,
      "cite": "KRS 383.160(1)",
      "quote": "shall abandon the premises on that day, unless by express contract he secures the right to remain longer",
      "rowId": "edu-termination-notice-periods-ky"
    },
    "writing": {
      "required": true,
      "text": "Where the Uniform Residential Landlord and Tenant Act has been adopted locally, a tenant's notice ending a week-to-week or month-to-month tenancy must be in writing, and a lease cannot waive that. Elsewhere no statute says so; give it in writing anyway.",
      "cite": "KRS 383.695(1)-(3); KRS 383.570(1)(a)",
      "quote": "by a written notice given to the other",
      "rowId": "edu-written-notice-required-ky"
    },
    "electronic": {
      "status": "BY_AGREEMENT",
      "text": "Notices may be sent electronically only if both sides have agreed to deal electronically and the notice can be kept and printed. Where the Uniform Residential Landlord and Tenant Act applies, a notice the landlord actually sees counts as received. Elsewhere the lease's notice clause controls.",
      "cite": "KRS 369.105(2)-(3); KRS 369.108(1); KRS 383.560(3)(a)",
      "quote": "It comes to his attention",
      "rowId": "edu-notice-delivery-ky"
    },
    "methods": {
      "text": "Where the Uniform Residential Landlord and Tenant Act applies, the landlord receives a notice when it comes to the landlord's attention, when it is delivered in writing at the landlord's place of business where the lease was made or the place the landlord named for notices, or when it is sent there by certified mail. Notices may also go to the person the landlord named for receiving notices.",
      "tenantText": "Where the Uniform Residential Landlord and Tenant Act applies, your landlord has received your notice once the landlord learns of it, once it is delivered in writing at the landlord's place of business where the lease was made or the place the landlord named for notices, or once it is sent there by certified mail. You may also send notices to the person the landlord named for receiving them.",
      "cite": "KRS 383.560(3)(a), (b); KRS 383.585(1)(b)",
      "quote": "In the case of the landlord, it is delivered in writing at the place of business of the landlord through which the rental agreement was made or at any place held out by him as the place for receipt of the communications, or mailed by certified mail to him at his place of business or at any place held out by him as the place for receipt of any communication",
      "rowId": "edu-actual-notice-method-ky"
    },
    "autoRenewal": {
      "text": "No Kentucky law is aimed at automatic renewal in leases. Kentucky's general automatic renewal law covers paid subscriptions, memberships and purchase agreements; whether it reaches a lease is untested. If it does, the renewal terms must be clear and conspicuous before signing, the tenant must agree to them, get a copy they can keep showing how to cancel, have an easy way to cancel (online if they signed online), and be told of any material change.",
      "cite": "KRS 365.400; KRS 365.402; KRS 365.404",
      "quote": "a paid subscription, membership, or purchase agreement",
      "rowId": "edu-automatic-renewal-ky"
    },
    "coTenant": {
      "rule": "SILENT",
      "text": "No law here says whether one tenant's notice ends a month-to-month or week-to-week tenancy for the other tenants on the lease. To be safe, get written notice from every tenant, or each tenant's written agreement, before you treat the tenancy as ended for everyone.",
      "tenantText": "No law here says whether your notice alone ends the rental for the other tenants on your lease. To be safe, have every tenant who is moving out sign the notice. If a tenant is staying, talk with your landlord before you give notice.",
      "cite": "KRS 383.695(1)-(3); KRS ch. 383 searched",
      "quote": "",
      "notes": "Read KRS chapter 383 from the durable corpus ~/kentucky-corpus-build/corpus-KY-20261119 (official apps.legislature.ky.gov pages, built 2026-11-19). 383.695(2): 'The landlord or the tenant may terminate a month-to-month tenancy by a written notice given to the other'. Searched for co-tenant/cotenant, joint(ly), one or more tenants, all/each/any tenant, more than one tenant, two or more, jointly and severally, co-lessee: nothing on co-tenants' notice or who signs. SILENT."
    }
  },
  "LA": {
    "monthly": {
      "text": "Either side ends a month-to-month lease by written notice given at least 10 calendar days before the end of a month; the lease ends at the end of that month. A notice that names no date ends the lease at the end of the first month for which it is on time. A tenant who moves out and hands back possession by the time notice is due has given notice. For rental periods longer than a month the notice is 30 calendar days before the end of the period. If a lease reserves a right to end it early, the notice is the longer of the lease's notice and these periods, and that right cannot be given up in advance.",
      "tenantText": "You or your landlord can end a month-to-month lease with written notice given at least 10 calendar days before the end of a month; the lease ends at the end of that month. If your notice names no date, the lease ends at the end of the first month for which the notice was on time. If you move out and hand back the home by the time notice is due, that counts as notice. For rental periods longer than a month, the notice is 30 calendar days before the end of the period. If your lease gives a right to end it early, the notice is the longer of the lease's notice and these periods, and that right can't be given up in advance.",
      "days": 10,
      "align": "PERIOD_END",
      "cite": "La. Civ. Code arts. 2727, 2728, 2729, 2718",
      "quote": "In a month-to-month lease, ten calendar days before the end of that month",
      "rowId": "edu-termination-notice-la"
    },
    "weekly": {
      "text": "For a lease measured in periods of a week or longer but shorter than a month, notice is due at least 5 calendar days before the end of a period; the lease ends at the end of that period. For periods shorter than a week, notice may be given any time before the period ends.",
      "tenantText": "For a lease with rental periods of a week or longer but shorter than a month, notice is due at least 5 calendar days before the end of a period; the lease ends at the end of that period. For periods shorter than a week, notice can be given any time before the period ends.",
      "days": 5,
      "align": "PERIOD_END",
      "cite": "La. Civ. Code art. 2728",
      "quote": "In a lease whose term is measured by a period equal to or longer than a week but shorter than a month, five calendar days before the end of that period",
      "rowId": "edu-termination-notice-la"
    },
    "fixedTermEnd": {
      "text": "A fixed-term lease ends on its end date without notice. But if the tenant stays one week past the end of a term longer than a week and neither side has given notice to vacate or terminate or otherwise objected, the lease renews month to month on the same terms. A tenant who means to leave should give written notice or move out on time.",
      "tenantText": "A fixed-term lease ends on its end date without notice. But if the term is longer than a week and you stay one week past the end, and neither you nor your landlord has given notice to leave or end the lease or otherwise objected, the lease renews month to month on the same terms. If you plan to leave, give written notice or move out on time.",
      "required": false,
      "cite": "La. Civ. Code arts. 2720, 2721, 2723, 2724",
      "quote": "A lease with a fixed term terminates upon the expiration of that term, without need of notice, unless the lease is reconducted or extended as provided in the following Articles.",
      "rowId": "edu-automatic-renewal-la"
    },
    "writing": {
      "required": true,
      "text": "A notice ending a lease of a home must be in writing. A tenant who moves out and hands back possession by the date notice is due has given notice by doing so.",
      "cite": "La. Civ. Code art. 2729",
      "quote": "If the leased thing is an immovable or is a movable used as residence, the notice of termination shall be in writing",
      "rowId": "edu-written-notices-la"
    },
    "electronic": {
      "status": "BY_AGREEMENT",
      "text": "When landlord and tenant have agreed to deal electronically, an electronic notice the landlord can keep satisfies the writing rule, so a tenant's e-mailed notice to end the lease can count. Without that agreement, the lease's notice clause and paper notice control.",
      "cite": "La. R.S. 9:2605(B)(1), (C)(2); La. R.S. 9:2607(C); La. R.S. 9:2608(C)",
      "quote": "If a law requires a record to be in writing, an electronic record satisfies the law.",
      "rowId": "edu-no-actual-notice-rule-la"
    },
    "methods": {
      "text": "No statute sets how a tenant delivers a written notice to end the lease. A tenant's surrender of possession at the time notice is due counts as notice.",
      "tenantText": "Louisiana law doesn't set how you deliver a written notice ending the lease. Moving out and handing back the home by the time notice is due counts as notice.",
      "cite": "La. Civ. Code art. 2729",
      "quote": "surrender of possession to the lessor at the time at which notice of termination shall be given under Article 2728 shall constitute notice of termination by the lessee",
      "rowId": "edu-termination-notice-la"
    },
    "autoRenewal": {
      "text": "If a contract with a consumer renews automatically unless the consumer cancels, the automatic renewal must be disclosed clearly and conspicuously in the contract with clear instructions on how to cancel; otherwise the renewal becomes a 30-day renewal on the same terms. This does not apply when the tenant can cancel by written notice within 30 days or one month after the first term ends. From January 1, 2027, landlords with 50 or more employees and $5 million or more in yearly revenue (counting affiliates) must also get the tenant's consent, give a copy they can keep, offer an easy way to cancel online, by e-mail or by phone, and send a notice at least 3 days before a renewal of 12 months or more or at a higher price. Whether either law reaches home leases is not settled.",
      "cite": "La. R.S. 9:2716; 2026 La. Acts No. 830 (enacting R.S. 51:3301-3305, eff. Jan. 1, 2027)",
      "quote": "Any contract automatically renewed in violation of this Section shall revert to a thirty day renewal contract in accordance with the same terms.",
      "rowId": "edu-automatic-renewal-la"
    },
    "coTenant": {
      "rule": "SILENT",
      "text": "No law here says whether one tenant's notice ends a month-to-month or week-to-week tenancy for the other tenants on the lease. To be safe, get written notice from every tenant, or each tenant's written agreement, before you treat the tenancy as ended for everyone.",
      "tenantText": "No law here says whether your notice alone ends the rental for the other tenants on your lease. To be safe, have every tenant who is moving out sign the notice. If a tenant is staying, talk with your landlord before you give notice.",
      "cite": "La. Civ. Code arts. 2720, 2721, 2727, 2728, 2729",
      "quote": "",
      "notes": "Read La. Civ. Code arts. 2712-2729 on legis.la.gov 2026-12-10. Art. 2727: a lease with an indeterminate term 'terminates by notice to that effect given to the other party by the party desiring to terminate the lease'; art. 2729: written notice for an immovable, and 'surrender of possession to the lessor at the time at which notice of termination shall be given under Article 2728 shall constitute notice of termination by the lessee.' Searched for co-tenant/cotenant, joint(ly), one or more tenants, all/each/any tenant, more than one tenant, two or more, jointly and severally, co-lessee: nothing on several lessees. SILENT."
    }
  },
  "MA": {
    "monthly": {
      "text": "A month-to-month tenancy is a tenancy at will. Either side ends it by written notice at least as long as the time between rent days or 30 days, whichever is longer. The safe course is to have the tenancy end on the last day of a rental period, so a notice given today ends the tenancy at the end of the first full rental period that is at least 30 days away. Where rent is paid every three months or less often, the notice is three months. A lease cannot waive this notice.",
      "tenantText": "In Massachusetts, either side can end a month-to-month rental with written notice. The notice must be at least as long as the time between rent days, or 30 days, whichever is longer. The safe course is to end on the last day of a rental period, so a notice given today ends the rental at the end of the first full rental period that is at least 30 days away. If rent is paid every three months or less often, the notice is three months. A lease can't take away this notice.",
      "days": 30,
      "periods": 1,
      "align": "PERIOD_END",
      "cite": "Mass. Gen. Laws ch. 186, §§ 12, 15A",
      "quote": "Estates at will may be determined by either party by three months' notice in writing for that purpose given to the other party; and, if the rent reserved is payable at periods of less than three months, the time of such notice shall be sufficient if it is equal to the interval between the days of payment or thirty days, whichever is longer.",
      "rowId": "edu-termination-notice-periods-ma"
    },
    "weekly": {
      "text": "A week-to-week tenancy is a tenancy at will, so it needs at least 30 days' written notice from either side, because 30 days is longer than a week. The safe course is to have it end on the last day of a rental week. A rooming-house occupancy has its own rules.",
      "tenantText": "A week-to-week rental needs at least 30 days' written notice from either side, because 30 days is longer than a week. The safe course is to have it end on the last day of a rental week. Rooming houses have their own rules.",
      "days": 30,
      "align": "PERIOD_END",
      "cite": "Mass. Gen. Laws ch. 186, § 12",
      "quote": "the time of such notice shall be sufficient if it is equal to the interval between the days of payment or thirty days, whichever is longer",
      "rowId": "edu-termination-notice-periods-ma"
    },
    "fixedTermEnd": {
      "text": "A fixed-term lease ends on its end date without any notice required by law. The lease may require notice, for example in an automatic renewal clause.",
      "tenantText": "A fixed-term lease ends on its end date; the law doesn't require any notice. Your lease may require notice, for example if it renews itself automatically.",
      "required": false,
      "cite": "Mass. Gen. Laws ch. 239, § 1",
      "quote": "determination of a lease by its own limitation",
      "rowId": "edu-termination-notice-periods-ma"
    },
    "writing": {
      "required": true,
      "text": "A tenant's notice ending a tenancy at will (including month-to-month and week-to-week) must be in writing, and a lease cannot waive that notice.",
      "cite": "Mass. Gen. Laws ch. 186, §§ 12, 15A",
      "quote": "three months' notice in writing for that purpose given to the other party",
      "rowId": "edu-written-notices-not-waivable-ma"
    },
    "electronic": {
      "status": "BY_AGREEMENT",
      "text": "No Massachusetts landlord-tenant statute speaks to e-mail or portal notices, so the lease's notice clause controls. An electronic record can satisfy the writing rule only where both sides agreed to deal electronically. The electronic transactions law does not cover notices of default, eviction or the right to cure on a primary residence.",
      "cite": "Mass. Gen. Laws ch. 110G, §§ 3(b), 5(b)-(c), 7",
      "quote": "applies only to transactions between parties each of which has agreed to conduct transactions by electronic means",
      "rowId": "edu-no-actual-notice-rule-ma"
    },
    "methods": {
      "text": "No statute says how a tenant must deliver a notice. A landlord may not refuse a tenant's notice sent to the address where rent is usually sent, given to the person who usually accepts it for the landlord, or sent to the person the lease names to receive notices. Use a method you can prove.",
      "tenantText": "Massachusetts law doesn't say how you must deliver a notice. Your landlord can't refuse your notice if it's sent to the address where you usually send rent, given to the person who usually accepts it for the landlord, or sent to the person your lease names to receive notices. Use a method you can prove.",
      "cite": "940 Mass. Code Regs. 3.17(2)(b)",
      "quote": "Fail or refuse to accept any notice sent to any address to which rent is customarily sent",
      "rowId": "edu-notice-delivery-ma"
    },
    "autoRenewal": {
      "text": "The Attorney General's fee rule, in force since September 2, 2025, covers automatic renewals of homes for rent. Before signing, the renewal and how to cancel must be disclosed clearly, conspicuously and in writing; there must be a simple way to cancel; for a renewal longer than 31 days the tenant must get written notice 5 to 30 days before the cancellation deadline; for a renewal of 31 days or less (such as month to month), that notice or a notice each time rent is charged showing the amount and how to cancel. Whether this reaches every lease renewal is untested.",
      "cite": "940 Mass. Code Regs. 38.03, 38.05(2)-(4), (6), 38.09",
      "quote": "Product shall include memberships, subscriptions, and dwelling units available for rent or lease",
      "rowId": "edu-automatic-renewal-rules-ma"
    },
    "coTenant": {
      "rule": "SILENT",
      "text": "No law here says whether one tenant's notice ends a month-to-month or week-to-week tenancy for the other tenants on the lease. To be safe, get written notice from every tenant, or each tenant's written agreement, before you treat the tenancy as ended for everyone.",
      "tenantText": "No law here says whether your notice alone ends the rental for the other tenants on your lease. To be safe, have every tenant who is moving out sign the notice. If a tenant is staying, talk with your landlord before you give notice.",
      "cite": "M.G.L. c. 186, § 12; c. 186 searched",
      "quote": "",
      "notes": "Read c. 186 § 12 on malegislature.gov 2026-12-10 (it answered): 'Estates at will may be determined by either party by three months' notice in writing ... or ... equal to the interval between the days of payment or thirty days, whichever is longer.' Searched c. 186 (copy saved 2026-11-20 from malegislature.gov) for co-tenant/cotenant, joint(ly), one or more tenants, all/each/any tenant, more than one tenant, two or more, jointly and severally, co-lessee: co-tenant rules only in §§ 23-29 (victims of domestic violence, rape, sexual assault, stalking; § 24(d): 'No other tenant or co-tenant who is a party to the rental agreement shall be released'), a separate topic. SILENT for an ordinary notice."
    }
  },
  "MD": {
    "monthly": {
      "text": "No Maryland statute sets the notice a tenant must give to end a month-to-month tenancy; the lease sets it. A written lease cannot require a longer notice from the tenant than the landlord must give, which is 60 days before the tenancy ends for a month-to-month tenancy. Outside Baltimore City, if a tenant tells the landlord, even orally, at least 30 days before the tenancy ends that they will move out, and the landlord can prove it, the landlord need not send a written notice to quit.",
      "tenantText": "Maryland law doesn't set the notice you must give to end a month-to-month rental; follow what your lease says. A written lease can't require more notice from you than your landlord must give, which is 60 days before the rental ends for month-to-month. Outside Baltimore City, if you tell your landlord, even just by saying so, at least 30 days before the rental ends that you'll move out, and the landlord can prove it, the landlord doesn't need to send you a written notice to leave.",
      "align": "OTHER",
      "cite": "Md. Code Ann., Real Prop. § 8-501; § 8-402(c)(2)(i), (c)(3)",
      "quote": "No written agreement between a landlord and tenant shall provide for a longer notice period to be furnished by the tenant to the landlord in order to terminate the tenancy than that required of the landlord to the tenant in order to terminate the tenancy.",
      "rowId": "automatic-renewal-md"
    },
    "weekly": {
      "text": "No Maryland statute sets the notice a tenant must give to end a week-to-week tenancy; the lease sets it. A written lease cannot require more notice from the tenant than the landlord must give: 7 days with a written lease, 21 days without one.",
      "tenantText": "Maryland law doesn't set the notice you must give to end a week-to-week rental; follow what your lease says. A written lease can't require more notice from you than your landlord must give: 7 days with a written lease, 21 days without one.",
      "align": "OTHER",
      "cite": "Md. Code Ann., Real Prop. § 8-501; § 8-402(c)(2)(iv)",
      "quote": "No written agreement between a landlord and tenant shall provide for a longer notice period to be furnished by the tenant to the landlord in order to terminate the tenancy than that required of the landlord to the tenant in order to terminate the tenancy.",
      "rowId": "edu-termination-notice-periods-md"
    },
    "fixedTermEnd": {
      "text": "No Maryland statute requires a tenant to give notice at the end of a fixed-term lease; the lease controls, and it cannot require more notice from the tenant than the landlord must give (60 days for a written lease of more than a week). The landlord must give written notice at least 60 days before the term ends to end the tenancy. If the landlord lets the tenant stay on, the tenancy becomes month-to-month unless the written lease, initialed by the tenant, says otherwise.",
      "tenantText": "Maryland law doesn't require you to give notice at the end of a fixed-term lease; follow what your lease says. Your lease can't require more notice from you than your landlord must give (60 days for a written lease of more than a week). Your landlord must give written notice at least 60 days before the term ends to end the rental. If your landlord lets you stay on, you become a month-to-month tenant unless your written lease, initialed by you, says otherwise.",
      "cite": "Md. Code Ann., Real Prop. § 8-402(c)(1)-(2), (d); § 8-501",
      "quote": "This subsection applies to all cases of tenancies at the expiration of a stated term, tenancies from year to year, tenancies from month to month, and tenancies from week to week.",
      "rowId": "edu-termination-notice-periods-md"
    },
    "writing": {
      "text": "Maryland law does not say a tenant's notice to move out must be in writing; outside Baltimore City the law expressly recognizes a tenant's oral notice the landlord can prove. The lease may require writing, and a written notice is the safe course. A domestic abuse victim's notice ending the lease must be written.",
      "cite": "Md. Code Ann., Real Prop. § 8-402(c)(3); § 8-5A-02(b)",
      "quote": "When the tenant shall give notice by parol to the landlord or to the landlord's agent or representatives, at least 30 days before the expiration of the lease or tenancy",
      "rowId": "edu-written-notice-required-md"
    },
    "electronic": {
      "status": "BY_AGREEMENT",
      "text": "No Maryland statute speaks to a tenant's move-out notice by e-mail, text or portal, so the lease's notice clause controls. Maryland's electronic transactions law applies only between parties who agreed to deal electronically, and in a form lease that agreement must be set out conspicuously and agreed to separately.",
      "cite": "Md. Code Ann., Com. Law § 21-104(b)(1), (b)(3), (c)(2)",
      "quote": "unless that provision is conspicuously displayed and separately consented to",
      "rowId": "edu-ueta-eviction-notice-exclusion-md"
    },
    "methods": null,
    "autoRenewal": {
      "text": "A lease that renews automatically for periods longer than one month must set the renewal provision apart from the other provisions and give a space for the tenant's written agreement; without the tenant's initials, signature or witnessed mark there, the landlord cannot enforce it. The tenant's notice of non-renewal cannot be longer than the landlord's.",
      "cite": "Md. Code Ann., Real Prop. § 8-208(e); § 8-501",
      "quote": "shall have the provision distinctly set apart from any other provision of the lease and provide a space for the written acknowledgment of the tenant's agreement",
      "rowId": "automatic-renewal-md"
    },
    "coTenant": {
      "rule": "SILENT",
      "text": "No law here says whether one tenant's notice ends a month-to-month or week-to-week tenancy for the other tenants on the lease. To be safe, get written notice from every tenant, or each tenant's written agreement, before you treat the tenancy as ended for everyone.",
      "tenantText": "No law here says whether your notice alone ends the rental for the other tenants on your lease. To be safe, have every tenant who is moving out sign the notice. If a tenant is staying, talk with your landlord before you give notice.",
      "cite": "Md. Code Ann., Real Prop. § 8-402(c)-(d)",
      "quote": "",
      "notes": "Read Real Prop. 8-402 on mgaleg.maryland.gov 2026-12-10. 8-402(c)(3)(i): 'When the tenant shall give notice by parol to the landlord ... at least 30 days before the expiration of the lease or tenancy ... of the intention of the tenant to remove', the landlord need not give written notice (not in Baltimore City). Speaks of 'the tenant' only; no co-tenant or signature wording. SILENT."
    }
  },
  "ME": {
    "monthly": {
      "text": "A month-to-month tenancy is a tenancy at will. Either side ends it by written notice of at least 30 days; the tenancy ends when the time in the notice runs out, on any day. If the tenant has paid rent through a date later than when the 30 days would run out, the notice must end on or after that paid-through date. The 30 days cannot be given up in advance; either side may waive it in writing only when the notice is given.",
      "tenantText": "In Maine, you or your landlord can end a month-to-month rental with at least 30 days' written notice; the rental ends when the time in the notice runs out, on any day. If you've paid rent through a date later than when the 30 days would run out, the notice must end on or after that paid-through date. The 30 days can't be given up in advance; either side can give them up in writing only at the time the notice is given.",
      "days": 30,
      "align": "ANY_DAY",
      "cite": "Me. Rev. Stat. tit. 14, § 6002",
      "quote": "Tenancies at will must be terminated by either party by a minimum of 30 days' notice, except as provided in subsections 2 and 4, in writing for that purpose given to the other party",
      "rowId": "edu-termination-notice-periods-me"
    },
    "weekly": {
      "text": "Maine has no separate week-to-week period. A week-to-week tenancy is a tenancy at will and ends on at least 30 days' written notice from either side, extended to the paid-through date if rent was paid past it.",
      "tenantText": "Maine has no separate week-to-week rule. A week-to-week rental ends with at least 30 days' written notice from either side, extended to the paid-through date if rent was paid past it.",
      "days": 30,
      "align": "ANY_DAY",
      "cite": "Me. Rev. Stat. tit. 14, § 6002",
      "quote": "Tenancies at will must be terminated by either party by a minimum of 30 days' notice",
      "rowId": "edu-termination-notice-periods-me"
    },
    "fixedTermEnd": {
      "text": "A fixed-term lease ends at the end of its term without notice. The lease may require notice, for example in an automatic renewal clause. If the tenant stays on with the landlord's agreement, treat it as a tenancy at will that needs 30 days' written notice to end.",
      "tenantText": "A fixed-term lease ends at the end of its term without notice. Your lease may require notice, for example if it renews itself automatically. If you stay on with your landlord's agreement, treat it as a rental that needs 30 days' written notice to end.",
      "required": false,
      "cite": "Me. Rev. Stat. tit. 14, § 6001(1)",
      "quote": "at the expiration or forfeiture of the term, without notice, if commenced within 7 days from the expiration or forfeiture of the term",
      "rowId": "edu-termination-notice-periods-me"
    },
    "writing": {
      "required": true,
      "text": "A tenant's notice ending a tenancy at will (including month-to-month and week-to-week) must be in writing, and a lease cannot make it oral.",
      "cite": "Me. Rev. Stat. tit. 14, § 6002; § 6030(1)",
      "quote": "in writing for that purpose given to the other party",
      "rowId": "edu-written-notices-me"
    },
    "electronic": {
      "status": "BY_AGREEMENT",
      "text": "Maine has no landlord-tenant rule on e-mail notices, so the lease's notice clause controls. An electronic notice can satisfy the writing rule only between parties who have agreed to deal electronically, and only if it can be printed or stored.",
      "cite": "Me. Rev. Stat. tit. 10, §§ 9405(2)-(3), 9407, 9408",
      "quote": "This chapter applies only to transactions between parties, each of which has agreed to conduct transactions by electronic means.",
      "rowId": "edu-electronic-records-me"
    },
    "methods": null,
    "autoRenewal": null,
    "coTenant": {
      "rule": "SILENT",
      "text": "No law here says whether one tenant's notice ends a month-to-month or week-to-week tenancy for the other tenants on the lease. To be safe, get written notice from every tenant, or each tenant's written agreement, before you treat the tenancy as ended for everyone.",
      "tenantText": "No law here says whether your notice alone ends the rental for the other tenants on your lease. To be safe, have every tenant who is moving out sign the notice. If a tenant is staying, talk with your landlord before you give notice.",
      "cite": "14 M.R.S. § 6002(1); § 6001",
      "quote": "",
      "notes": "Read 14 M.R.S. 6001 and 6002 on legislature.maine.gov 2026-12-10. 6002: 'Tenancies at will must be terminated by either party by a minimum of 30 days' notice ... in writing'. No co-tenant wording. Absence scoped to these sections. SILENT."
    }
  },
  "MI": {
    "monthly": {
      "text": "Either side ends a month-to-month tenancy by giving one month's notice. The tenancy ends one rental period after the notice is given; the end date need not fall at the start or end of a rental period. Where rent is paid at intervals shorter than three months, notice equal to the time between rent payments is enough. A year-to-year tenancy ends only by a notice to quit, which takes effect one year after it is served.",
      "tenantText": "You or your landlord can end a month-to-month rental by giving one month's notice. The rental ends one rental period after the notice is given; the end date doesn't have to be the start or end of a rental period. If rent is paid at intervals shorter than three months, notice equal to the time between rent payments is enough. A year-to-year rental ends only by a notice to leave, which takes effect one year after it is given.",
      "periods": 1,
      "align": "ANY_DAY",
      "cite": "Mich. Comp. Laws § 554.134(1), (3)",
      "quote": "an estate at will or by sufferance may be terminated by either party by giving 1 month's notice to the other party. If the rent reserved in a lease is payable at periods of less than 3 months, the time of notice is sufficient if it is equal to the interval between the times of payment. Notice is not void because it states a day for the termination of the tenancy that does not correspond to the conclusion or commencement of a rental period. The notice terminates the tenancy at the end of a period equal in length to the interval between times of payment.",
      "rowId": "edu-termination-notice-mi"
    },
    "weekly": {
      "text": "Where rent is paid weekly, notice equal to the time between rent payments (one week) is enough, and the tenancy ends one week after the notice is given.",
      "tenantText": "If rent is paid weekly, notice equal to the time between rent payments (one week) is enough, and the rental ends one week after the notice is given.",
      "periods": 1,
      "align": "ANY_DAY",
      "cite": "Mich. Comp. Laws § 554.134(1)",
      "quote": "If the rent reserved in a lease is payable at periods of less than 3 months, the time of notice is sufficient if it is equal to the interval between the times of payment.",
      "rowId": "edu-termination-notice-mi"
    },
    "fixedTermEnd": {
      "text": "A fixed-term lease ends at the end of its term without notice, unless the lease requires one (for example an automatic renewal clause).",
      "tenantText": "A fixed-term lease ends at the end of its term without notice, unless your lease requires notice (for example, if it renews itself automatically).",
      "required": false,
      "cite": "Mich. Comp. Laws § 600.5714(1)(c)(ii)",
      "quote": "A fixed-term lease ends at the end of its term without notice unless the lease requires one.",
      "rowId": "edu-termination-notice-mi"
    },
    "writing": {
      "text": "Michigan law does not expressly require a tenant's notice ending a month-to-month tenancy to be in writing; the lease may require it, and a written notice is the safe course. Some tenant notices must be written: the 60-day notice ending a lease for senior housing or inability to live independently, and the notice seeking a domestic violence release (by certified mail).",
      "cite": "Mich. Comp. Laws § 554.134(1); § 554.601a(1); § 554.601b(1)",
      "quote": "giving 1 month's notice to the other party",
      "rowId": "edu-written-notices-mi"
    },
    "electronic": {
      "status": "BY_AGREEMENT",
      "text": "No statute names a delivery method for a tenant's move-out notice, so the lease's notice clause controls. Michigan's electronic transactions law lets an electronic record meet a writing requirement between parties who agreed to deal electronically, if it can be kept and printed.",
      "cite": "Mich. Comp. Laws § 450.835(2)-(3); § 450.838(1)",
      "quote": "This act applies only to transactions between parties each of which has agreed to conduct transactions by electronic means.",
      "rowId": "edu-actual-notice-method-mi"
    },
    "methods": null,
    "autoRenewal": {
      "text": "No Michigan statute regulates automatic renewal of a lease. A lease may not let the landlord change its terms after the tenancy starts without the tenant's written consent, except adjustments the lease itself allows on at least 30 days' written notice, so a renewal should be on the same terms or terms fixed at signing.",
      "cite": "Mich. Comp. Laws § 554.633(1)(l), (3)",
      "quote": "Provides that a lessor may alter a provision of the rental agreement after its commencement without the written consent of the tenant",
      "rowId": "edu-no-automatic-renewal-rule-mi"
    },
    "coTenant": {
      "rule": "SILENT",
      "text": "No law here says whether one tenant's notice ends a month-to-month or week-to-week tenancy for the other tenants on the lease. To be safe, get written notice from every tenant, or each tenant's written agreement, before you treat the tenancy as ended for everyone.",
      "tenantText": "No law here says whether your notice alone ends the rental for the other tenants on your lease. To be safe, have every tenant who is moving out sign the notice. If a tenant is staying, talk with your landlord before you give notice.",
      "cite": "MCL 554.134(1), (3)",
      "quote": "",
      "notes": "Read MCL 554.134 on legislature.mi.gov 2026-12-10: 'an estate at will or by sufferance may be terminated by either party by giving 1 month's notice to the other party.' No co-tenant wording. Absence scoped to 554.134. SILENT."
    }
  },
  "MN": {
    "monthly": {
      "text": "A tenancy with no fixed end date ends by written notice from either side. The notice must be at least as long as the time between rent due dates, or three months, whichever is less; for monthly rent that is one month. The safe course is for the notice to run a full rental period and end at the end of one. If the lease sets notice periods, the tenant may use either the period the lease sets for the tenant or the period it sets for the landlord's notice to quit or rent increase, whichever the tenant prefers; that right cannot be waived.",
      "tenantText": "A rental with no fixed end date ends by written notice from you or your landlord. The notice must be at least as long as the time between rent due dates, or three months, whichever is less; for monthly rent that's one month. The safe course is for your notice to run a full rental period and end at the end of one. If your lease sets notice periods, you can use either the period it sets for you or the period it sets for the landlord's notice to leave or of a rent increase, whichever you prefer; that right can't be taken away.",
      "periods": 1,
      "align": "PERIOD_END",
      "cite": "Minn. Stat. § 504B.135; § 504B.147, subds. 2, 4",
      "quote": "A tenancy at will may be terminated by either party by giving notice in writing. The time of the notice must be at least as long as the interval between the time rent is due or three months, whichever is less.",
      "rowId": "termination-notice-mn"
    },
    "weekly": {
      "text": "For weekly rent, the written notice must be at least one week (the time between rent due dates). The safe course is for it to run a full rental week and end at the end of one.",
      "tenantText": "For weekly rent, your written notice must be at least one week (the time between rent due dates). The safe course is for it to run a full rental week and end at the end of one.",
      "periods": 1,
      "align": "PERIOD_END",
      "cite": "Minn. Stat. § 504B.135",
      "quote": "The time of the notice must be at least as long as the interval between the time rent is due or three months, whichever is less.",
      "rowId": "termination-notice-mn"
    },
    "fixedTermEnd": {
      "text": "No Minnesota statute requires a tenant to give notice to leave at the end of a fixed-term lease; the lease controls. Under an automatic renewal clause the tenant gives the notice the lease sets, but the landlord can enforce the renewal only after a separate reminder (see automatic renewal).",
      "tenantText": "Minnesota law doesn't require you to give notice to leave at the end of a fixed-term lease; follow what your lease says. If your lease renews itself automatically, you give the notice your lease sets, but your landlord can hold you to the renewal only after sending you a separate reminder (see automatic renewal).",
      "cite": "Minn. Stat. § 504B.145; § 504B.141",
      "quote": "Notwithstanding the provisions of any residential lease, in order to enforce any automatic renewal clause of a lease of an original term of two months or more ... the landlord must give notice to the tenant as provided in this section.",
      "rowId": "edu-automatic-renewal-mn"
    },
    "writing": {
      "required": true,
      "text": "A tenant's notice ending a tenancy with no fixed end date must be in writing, and a lease cannot make it verbal.",
      "cite": "Minn. Stat. § 504B.135",
      "quote": "A tenancy at will may be terminated by either party by giving notice in writing.",
      "rowId": "edu-written-notice-required-mn"
    },
    "electronic": {
      "status": "BY_AGREEMENT",
      "text": "No statute names a delivery method for a tenant's ordinary move-out notice, so the lease's notice clause controls. Minnesota's electronic transactions law lets an electronic record count as a writing only between parties who have agreed to deal electronically, and only if it can be kept and printed. A tenant ending the lease out of fear of violence may deliver the notice by mail, in person, or by a form of written communication the tenant regularly uses with the landlord, which can include e-mail or text.",
      "cite": "Minn. Stat. §§ 325L.05(b)-(c), 325L.08(a), (c); § 504B.206, subd. 1(c)",
      "quote": "by mail, in person, or by a form of written communication the plaintiff regularly uses to communicate with the landlord",
      "rowId": "edu-notice-delivery-methods-mn"
    },
    "methods": null,
    "autoRenewal": {
      "text": "If a lease of two months or more renews for two months or more unless the tenant gives notice, the landlord can enforce the renewal only by first giving the tenant a separate written notice pointing to the renewal clause, served in person or by certified mail at least 15 and not more than 30 days before the tenant's notice is due. Without it, the lease ends when its term ends. On a lease longer than ten months, the landlord may not require the tenant to renew sooner than six months before the lease ends. A landlord's non-renewal notice can never be shorter than the notice the lease asks of the tenant.",
      "cite": "Minn. Stat. §§ 504B.145, 504B.144, 504B.147",
      "quote": "The notice must be served personally or mailed by certified mail at least 15 days, but not more than 30 days prior to the time that the tenant is required to furnish notice of an intention to quit.",
      "rowId": "edu-automatic-renewal-mn"
    },
    "coTenant": {
      "rule": "SILENT",
      "text": "No law here says whether one tenant's notice ends a month-to-month or week-to-week tenancy for the other tenants on the lease. To be safe, get written notice from every tenant, or each tenant's written agreement, before you treat the tenancy as ended for everyone.",
      "tenantText": "No law here says whether your notice alone ends the rental for the other tenants on your lease. To be safe, have every tenant who is moving out sign the notice. If a tenant is staying, talk with your landlord before you give notice.",
      "cite": "Minn. Stat. §§ 504B.135, 504B.145, 504B.147; ch. 504B searched",
      "quote": "",
      "notes": "Read Minn. Stat. ch. 504B (full chapter, revisor.mn.gov) 2026-12-10. 504B.135: 'A tenancy at will may be terminated by either party by giving notice in writing.' Searched for co-tenant/cotenant, joint(ly), one or more tenants, all/each/any tenant, more than one tenant, two or more, jointly and severally, co-lessee: co-tenant rules only for special grounds: 504B.206 (victim: lease ends for all remaining tenants, separate topic), 504B.265 (death: 'if there is more than one tenant, upon the death of all tenants'), 504B.266 (infirmity: 'if there is more than one tenant, one of the tenants has'). None governs an ordinary notice to end a periodic tenancy. SILENT."
    }
  },
  "MO": {
    "monthly": {
      "text": "Either side ends a month-to-month tenancy by written notice saying the tenancy ends on a rent due date at least one month after the other side receives the notice. A year-to-year tenancy needs written notice at least 60 days before the end of the year. The parties may agree in a special agreement to do without a notice to quit.",
      "tenantText": "You or your landlord can end a month-to-month rental with written notice saying it ends on a rent due date at least one month after the other side receives the notice. A year-to-year rental needs written notice at least 60 days before the end of the year. You and your landlord can agree in a special agreement to skip the notice to leave.",
      "periods": 1,
      "align": "RENT_DUE",
      "cite": "Mo. Rev. Stat. § 441.060(4)(1); § 441.050; § 441.070",
      "quote": "the landlord or the tenant may terminate a month-to-month tenancy by a written notice given to the other party stating that the tenancy shall terminate upon a periodic rent-paying date not less than one month after the receipt of the notice",
      "rowId": "periodic-tenancy-notice-mo"
    },
    "weekly": {
      "text": "No Missouri statute sets the notice a tenant must give to end a week-to-week tenancy; the lease controls. (The landlord ends a tenancy of less than a year with one month's written notice.)",
      "tenantText": "Missouri law doesn't set the notice you must give to end a week-to-week rental; follow what your lease says. (Your landlord ends a rental of less than a year with one month's written notice.)",
      "align": "OTHER",
      "cite": "Mo. Rev. Stat. § 441.060(1)",
      "quote": "A tenancy at will or by sufferance, or for less than one year, may be terminated by the person entitled to the possession by giving one month's notice, in writing, to the person in possession, requiring the person in possession to vacate the premises.",
      "rowId": "edu-notice-to-quit-mo"
    },
    "fixedTermEnd": {
      "text": "A fixed-term lease ends on its end date with no notice to quit. The lease may require notice, for example in an automatic renewal clause. A tenant who gives written notice of moving out on a date and then stays past it owes double rent for the time they stay.",
      "tenantText": "A fixed-term lease ends on its end date; no notice to leave is needed. Your lease may require notice, for example if it renews itself automatically. If you give written notice that you'll move out on a date and then stay past it, you owe double rent for the time you stay.",
      "required": false,
      "cite": "Mo. Rev. Stat. § 441.070; § 441.100",
      "quote": "No notice to quit shall be necessary from or to a tenant whose term is to end at a certain time",
      "rowId": "edu-notice-to-quit-mo"
    },
    "writing": {
      "required": true,
      "text": "A tenant's notice ending a month-to-month or year-to-year tenancy must be in writing. Only a later dated writing can change it; spoken testimony cannot.",
      "cite": "Mo. Rev. Stat. § 441.060(4)(1); § 441.050; § 441.120(2)",
      "quote": "by a written notice given to the other party",
      "rowId": "edu-written-notices-mo"
    },
    "electronic": {
      "status": "BY_AGREEMENT",
      "text": "No Missouri statute speaks to a tenant's move-out notice by e-mail or portal, so the lease's notice clause controls. Missouri's electronic transactions law lets an electronic record meet a writing requirement only between parties who agreed to deal electronically. Whether e-mail meets Missouri's general rule for serving a notice is unsettled, so hand delivery is the safe course for a notice ending the tenancy.",
      "cite": "Mo. Rev. Stat. § 432.220(2)-(3); § 432.230(3); § 432.235(1)",
      "quote": "If a law requires a record to be in writing, an electronic record satisfies the law.",
      "rowId": "edu-actual-notice-method-mo"
    },
    "methods": {
      "text": "Where a statute does not say how a notice is served, delivering a copy to the person, or leaving a copy at the person's home with a family member over 15, is valid service. That covers a tenant's notice ending a month-to-month tenancy.",
      "tenantText": "Where the law doesn't say how a notice is delivered, handing a copy to the person, or leaving a copy at their home with a family member over 15, is valid. That covers your notice ending a month-to-month rental.",
      "cite": "Mo. Rev. Stat. § 1.190",
      "quote": "unless the statutes expressly direct a different method of service, the delivery of a true copy of the notice to the person intended to be notified, or the leaving of a copy at his usual place of abode with some member of his family over the age of fifteen years, constitutes a valid and sufficient service of the notice",
      "rowId": "edu-notice-service-mo"
    },
    "autoRenewal": null,
    "coTenant": {
      "rule": "SILENT",
      "text": "No law here says whether one tenant's notice ends a month-to-month or week-to-week tenancy for the other tenants on the lease. To be safe, get written notice from every tenant, or each tenant's written agreement, before you treat the tenancy as ended for everyone.",
      "tenantText": "No law here says whether your notice alone ends the rental for the other tenants on your lease. To be safe, have every tenant who is moving out sign the notice. If a tenant is staying, talk with your landlord before you give notice.",
      "cite": "Mo. Rev. Stat. §§ 441.050, 441.060(3)-(4), 441.070",
      "quote": "",
      "notes": "Read 441.005, 441.040, 441.050, 441.060, 441.070 on revisor.mo.gov 2026-12-10. 441.060(4)(1): 'the landlord or the tenant may terminate a month-to-month tenancy by a written notice given to the other party'; (3) unwritten tenancies 'may be terminated by either party thereto, or the party's agent'. No co-tenant wording. SILENT."
    }
  },
  "MP": {
    "monthly": {
      "text": "Unless the lease says otherwise, a tenant ends a month-to-month tenancy by written notice given at least 15 days before the end of a rental month; the tenancy ends at the end of that month. Quarter-to-quarter tenancies need 30 days and year-to-year tenancies 60 days before the end of the period. A tenancy with no stated length follows the rent period (monthly rent makes it month to month).",
      "tenantText": "Unless your lease says otherwise, you end a month-to-month rental with written notice given at least 15 days before the end of a rental month; the rental ends at the end of that month. Rent paid by the quarter needs 30 days, and by the year 60 days, before the end of the period. A rental with no stated length follows the rent period (monthly rent makes it month to month).",
      "days": 15,
      "align": "PERIOD_END",
      "cite": "2 CMC §§ 40202(b), 40203(a)-(c)",
      "quote": "When the tenancy is from month to month, by giving not less than 15 days' notice prior to the end of any monthly period",
      "rowId": "edu-termination-notice-mp"
    },
    "weekly": {
      "text": "Unless the lease says otherwise, a tenant ends a week-to-week tenancy by written notice given at least seven days before the end of a rental week; the tenancy ends at the end of that week.",
      "tenantText": "Unless your lease says otherwise, you end a week-to-week rental with written notice given at least seven days before the end of a rental week; the rental ends at the end of that week.",
      "days": 7,
      "align": "PERIOD_END",
      "cite": "2 CMC § 40203(d)",
      "quote": "prior to the end of any weekly period",
      "rowId": "edu-termination-notice-mp"
    },
    "fixedTermEnd": {
      "text": "No notice is needed to end a fixed-term lease; it ends on its date, unless the lease says otherwise. A tenant who stays on is a tenant at sufferance; accepting rent does not renew the term, and only the landlord's written consent makes the stay a periodic tenancy.",
      "tenantText": "No notice is needed to end a fixed-term lease; it ends on its end date, unless your lease says otherwise. If you stay on, you're there without a lease. Your landlord accepting rent doesn't renew it; only your landlord's written consent turns your stay into a rental that runs period to period (such as month to month).",
      "required": false,
      "cite": "2 CMC §§ 40202(c), 40204(a)",
      "quote": "The mere payment of or acceptance of rent shall not be construed to be a renewal of the term, but if the holding over be continued with the written consent of the lessor then the tenancy shall become a tenancy at will as described in subsection (b) of this section.",
      "rowId": "edu-termination-notice-mp"
    },
    "writing": {
      "required": true,
      "text": "A tenant's notice ending a periodic tenancy must be in writing. The law sets no particular delivery method; the lease's notice terms apply.",
      "cite": "2 CMC § 40203",
      "quote": "a tenancy may be terminated by either party giving written notice",
      "rowId": "edu-written-notice-required-mp"
    },
    "electronic": {
      "status": "BY_AGREEMENT",
      "text": "A tenant's written notice may be given by e-mail or through the portal if the landlord agreed to receive notices that way, for example in the lease. Otherwise give a paper notice and keep a dated copy.",
      "cite": "15 U.S.C. §§ 7001(a)(1), 7001(b)(2), 7006(12)",
      "quote": "require any person to agree to use or accept electronic records or electronic signatures",
      "rowId": "edu-actual-notice-method-mp"
    },
    "methods": null,
    "autoRenewal": {
      "text": "No Commonwealth statute regulates automatic renewal clauses in leases. A lease, renewals included, for more than one year must be a signed written instrument. Renewal rights that could carry the total term past 55 years run into the Constitution's land-alienation limit for a tenant who isn't of Northern Marianas descent, and no rent increase at renewal can take effect while a Governor's price freeze is in effect.",
      "cite": "2 CMC § 4912; N.M.I. Const. art. XII, § 3; 4 CMC § 5142(c)",
      "quote": "leasehold interests of more than fifty-five years including renewal rights",
      "rowId": "edu-automatic-renewal-mp"
    },
    "coTenant": {
      "rule": "SILENT",
      "text": "No Northern Mariana Islands law says whether one tenant's notice to end a month-to-month or week-to-week tenancy ends it for the other tenants too. Before treating the tenancy as ended for everyone, get written notice from every tenant, or each tenant's written agreement.",
      "tenantText": "No Northern Mariana Islands law says whether your notice alone ends the tenancy for the other tenants on your lease. Have every tenant who is moving out sign the notice. If a tenant is staying, talk with your landlord first.",
      "cite": "2 CMC §§ 40202, 40203, 40204",
      "quote": "",
      "notes": "Read 2026-12-10 (cnmilaw.gov section PDFs 40202-40204). 2 CMC § 40203: 'Unless otherwise agreed, a tenancy may be terminated by either party giving written notice as follows: ... (c) When the tenancy is from month to month, by giving not less than 15 days' notice prior to the end of any monthly period; and (d) When the tenancy is from week to week, by giving not less than seven days' notice prior to the end of any weekly period.' 'Either party'; no co-tenant wording. Keyword search (co-tenant, cotenant, one or more tenants, each tenant, more than one tenant, remaining tenants, all tenants, jointly) of the three sections: none."
    }
  },
  "MS": {
    "monthly": {
      "text": "Either side ends a month-to-month tenancy by written notice given at least 30 days before the end date named in the notice. No reason is needed. The lease cannot shorten this period. When counting, leave out the day the notice is delivered; if the last day is a Saturday, Sunday or legal holiday, the period runs to the next business day.",
      "tenantText": "You or your landlord can end a month-to-month rental with written notice given at least 30 days before the end date you name in the notice. You don't need a reason. Your lease can't make this shorter. When counting, leave out the day the notice is delivered; if the last day is a Saturday, Sunday or legal holiday, the period runs to the next business day.",
      "days": 30,
      "align": "ANY_DAY",
      "cite": "Miss. Code Ann. § 89-8-19(3); § 89-8-5; § 1-3-67",
      "quote": "The landlord or the tenant may terminate a month-to-month tenancy by a written notice given to the other at least thirty (30) days prior to the termination date",
      "rowId": "edu-termination-notice-ms"
    },
    "weekly": {
      "text": "Either side ends a week-to-week tenancy by written notice given at least 7 days before the end date named in the notice. The lease cannot shorten this period.",
      "tenantText": "You or your landlord can end a week-to-week rental with written notice given at least 7 days before the end date you name in the notice. Your lease can't make this shorter.",
      "days": 7,
      "align": "ANY_DAY",
      "cite": "Miss. Code Ann. § 89-8-19(2); § 89-8-5",
      "quote": "The landlord or the tenant may terminate a week-to-week tenancy by written notice given to the other at least seven (7) days prior to the termination date",
      "rowId": "edu-termination-notice-ms"
    },
    "fixedTermEnd": {
      "text": "A fixed-term lease ends on the date it states without any notice. The lease may require notice, for example in an automatic renewal clause.",
      "tenantText": "A fixed-term lease ends on the date it states without any notice. Your lease may require notice, for example if it renews itself automatically.",
      "required": false,
      "cite": "Miss. Code Ann. § 89-8-17(1)",
      "quote": "A rental agreement that fixes a definite term expires on the date stated in the rental agreement",
      "rowId": "edu-termination-notice-ms"
    },
    "writing": {
      "required": true,
      "text": "A tenant's notice ending a week-to-week or month-to-month tenancy must be in writing.",
      "cite": "Miss. Code Ann. § 89-8-19(2)-(3)",
      "quote": "by a written notice given to the other at least thirty (30) days prior to the termination date",
      "rowId": "edu-written-notices-ms"
    },
    "electronic": {
      "status": "BY_AGREEMENT",
      "text": "Mississippi's landlord-tenant law allows e-mail or text only for certain breach and holdover notices, not for a notice ending a month-to-month or week-to-week tenancy. Give that notice on paper. If landlord and tenant have agreed to deal electronically, an e-mail may also count as a writing, but send a paper copy too.",
      "cite": "Miss. Code Ann. § 89-8-19(2)-(3); § 75-12-9(b); § 75-12-13(c); § 75-12-15(c)",
      "quote": "If a law requires a record to be in writing, an electronic record satisfies the law",
      "rowId": "edu-electronic-signatures-ms"
    },
    "methods": null,
    "autoRenewal": null,
    "coTenant": {
      "rule": "SILENT",
      "text": "No law here says whether one tenant's notice ends a month-to-month or week-to-week tenancy for the other tenants on the lease. To be safe, get written notice from every tenant, or each tenant's written agreement, before you treat the tenancy as ended for everyone.",
      "tenantText": "No law here says whether your notice alone ends the rental for the other tenants on your lease. To be safe, have every tenant who is moving out sign the notice. If a tenant is staying, talk with your landlord before you give notice.",
      "cite": "Miss. Code Ann. § 89-8-19(2), (3)",
      "quote": "The landlord or the tenant may terminate a month-to-month tenancy by a written notice given to the other at least thirty (30) days prior to the termination date.",
      "notes": "Read in Chrome by Claude Code 2026-12-10 on Lexis (mscode): § 89-8-19 in full; no co-tenant wording."
    }
  },
  "MT": {
    "monthly": {
      "text": "Either side ends a month-to-month tenancy by written notice given at any time at least 30 days before the end date named in the notice. The tenancy ends on that date even if it is not the end of a rental period; unless agreed otherwise, rent is split by the day.",
      "tenantText": "You or your landlord can end a month-to-month rental with written notice given at any time, at least 30 days before the end date you name. The rental ends on that date even if it isn't the end of a rental period; unless you agreed otherwise, rent is split by the day.",
      "days": 30,
      "align": "ANY_DAY",
      "cite": "Mont. Code Ann. § 70-24-441(2)-(3)",
      "quote": "The landlord or the tenant may terminate a month-to-month tenancy by giving to the other at any time during the tenancy at least 30 days' notice in writing prior to the date designated in the notice for the termination of the tenancy.",
      "rowId": "periodic-tenancy-notice-mt"
    },
    "weekly": {
      "text": "Either side ends a week-to-week tenancy by written notice given at least 7 days before the end date named in the notice. The tenancy ends on that date whatever the rent period.",
      "tenantText": "You or your landlord can end a week-to-week rental with written notice given at least 7 days before the end date you name. The rental ends on that date whatever the rent period.",
      "days": 7,
      "align": "ANY_DAY",
      "cite": "Mont. Code Ann. § 70-24-441(1), (3)",
      "quote": "The landlord or the tenant may terminate a week-to-week tenancy by a written notice given to the other at least 7 days before the termination date specified in the notice.",
      "rowId": "periodic-tenancy-notice-mt"
    },
    "fixedTermEnd": {
      "text": "A written Montana lease does not simply end on its last day. Unless the lease sets its own extension period, the tenancy continues month to month after the end date if neither side gives the other 30 days' written notice before that date. To move out at the end of the term, give written notice at least 30 days before the end date.",
      "tenantText": "A written Montana lease doesn't simply end on its last day. Unless your lease sets its own extension period, the rental continues month to month after the end date if neither you nor your landlord gives the other 30 days' written notice before that date. To move out at the end of the term, give written notice at least 30 days before the end date.",
      "days": 30,
      "required": true,
      "cite": "Mont. Code Ann. § 70-24-205",
      "quote": "If the landlord and tenant fail to establish a default extension period for the lease in the rental agreement and neither party gives a 30-day written notice to the other to terminate the tenancy before the rental agreement's original termination date, the tenancy continues on a month-to-month basis.",
      "rowId": "edu-end-of-term-mt"
    },
    "writing": {
      "required": true,
      "text": "A tenant's notice ending a week-to-week or month-to-month tenancy, or keeping a fixed-term lease from continuing month to month, must be in writing. A spoken notice does not count.",
      "cite": "Mont. Code Ann. § 70-24-441(1)-(2); § 70-24-205",
      "quote": "at least 30 days' notice in writing",
      "rowId": "edu-written-notice-required-mt"
    },
    "electronic": {
      "status": "BY_AGREEMENT",
      "text": "E-mail is the one electronic method Montana's landlord-tenant law names, and only to an address given in the lease's e-mail notice clause; the notice is complete when a read receipt or a real reply comes back. A text or portal message counts only if the landlord actually learns of it, and the tenant must be able to prove that.",
      "cite": "Mont. Code Ann. § 70-24-108(1)(a), (c); § 70-24-202(4)",
      "quote": "in the case of a tenant or a landlord, it is transmitted to an electronic mail address provided by the tenant or the landlord in the rental agreement. Notice by electronic mail is complete on receipt of a read receipt generated by an electronic mail system or an electronic mail reply other than an automatically generated electronic mail reply.",
      "rowId": "edu-actual-notice-method-mt"
    },
    "methods": {
      "text": "The landlord has notice when the landlord actually knows of it; when it is delivered at the landlord's place of business through which the lease was made; when it is e-mailed to the landlord's address in the lease (complete on a read receipt or a non-automatic reply); or when it is handed to the landlord, or mailed with a certificate of mailing or by certified mail to the address the landlord named for notices (or last known address), counted as served 3 days after mailing. Notice to a company counts once it reaches the person handling the tenancy.",
      "tenantText": "Your landlord has notice when the landlord actually knows of it; when it's delivered at the landlord's place of business where the lease was made; when it's e-mailed to the landlord's address in the lease (complete once you get a read receipt or a reply that isn't automatic); or when it's handed to the landlord, or mailed with a certificate of mailing or by certified mail to the address the landlord named for notices (or the last known address), counting as delivered 3 days after mailing. Notice to a company counts once it reaches the person handling your rental.",
      "cite": "Mont. Code Ann. § 70-24-108(1)-(2)",
      "quote": "in the case of a landlord, it is delivered at the place of business of the landlord through which the rental agreement was made",
      "rowId": "edu-notice-service-mt"
    },
    "autoRenewal": {
      "text": "Unless the lease sets a different extension period, a fixed-term lease continues month to month if neither side gives 30 days' written notice before the original end date. The lease may set its own extension period. No Montana law requires a reminder before the lease continues.",
      "cite": "Mont. Code Ann. § 70-24-205",
      "quote": "If the landlord and tenant fail to establish a default extension period for the lease in the rental agreement and neither party gives a 30-day written notice to the other to terminate the tenancy before the rental agreement's original termination date, the tenancy continues on a month-to-month basis.",
      "rowId": "lease-end-continuation-mt"
    },
    "coTenant": {
      "rule": "SILENT",
      "text": "No law here says whether one tenant's notice ends a month-to-month or week-to-week tenancy for the other tenants on the lease. To be safe, get written notice from every tenant, or each tenant's written agreement, before you treat the tenancy as ended for everyone.",
      "tenantText": "No law here says whether your notice alone ends the rental for the other tenants on your lease. To be safe, have every tenant who is moving out sign the notice. If a tenant is staying, talk with your landlord before you give notice.",
      "cite": "Mont. Code Ann. § 70-24-441(1)-(3)",
      "quote": "",
      "notes": "Read 70-24-441 (MCA 2025) on mca.legmt.gov 2026-12-10: 'The landlord or the tenant may terminate a month-to-month tenancy by giving to the other ... at least 30 days' notice in writing'. No co-tenant wording. Absence scoped to 70-24-441. SILENT."
    }
  },
  "NC": {
    "monthly": {
      "text": "Either side may end a month-to-month tenancy by notice given at least 7 days before the end of a monthly rental period; the tenancy ends at the end of that period. The lease may set a longer notice period by agreement. A year-to-year tenancy needs notice one month or more before the end of the year.",
      "tenantText": "You or your landlord can end a month-to-month rental with notice given at least 7 days before the end of a monthly rental period; the rental ends at the end of that period. Your lease can set a longer notice period by agreement. A year-to-year rental needs notice one month or more before the end of the year.",
      "days": 7,
      "align": "PERIOD_END",
      "cite": "N.C. Gen. Stat. § 42-14",
      "quote": "A tenancy from year to year may be terminated by a notice to quit given one month or more before the end of the current year of the tenancy; a tenancy from month to month by a like notice of seven days; a tenancy from week to week, of two days.",
      "rowId": "edu-periodic-tenancy-notice-nc"
    },
    "weekly": {
      "text": "Either side may end a week-to-week tenancy by notice given at least 2 days before the end of a weekly rental period; the tenancy ends at the end of that period. The lease may set a longer period by agreement.",
      "tenantText": "You or your landlord can end a week-to-week rental with notice given at least 2 days before the end of a weekly rental period; the rental ends at the end of that period. Your lease can set a longer period by agreement.",
      "days": 2,
      "align": "PERIOD_END",
      "cite": "N.C. Gen. Stat. § 42-14",
      "quote": "a tenancy from week to week, of two days",
      "rowId": "edu-periodic-tenancy-notice-nc"
    },
    "fixedTermEnd": {
      "text": "A fixed-term lease simply ends at the end of its term; no law requires notice to end it, unless the lease renews itself. No statute renews it or turns a stay past the end into a new term.",
      "tenantText": "A fixed-term lease simply ends at the end of its term; North Carolina law doesn't require notice to end it, unless your lease renews itself. No law renews it or turns staying past the end into a new term.",
      "required": false,
      "cite": "N.C. Gen. Stat. § 42-26(a)(1)",
      "rowId": "edu-automatic-renewal-nc"
    },
    "writing": {
      "text": "No North Carolina statute says a tenant's notice ending a periodic tenancy must be in writing; the lease's notice clause controls. A written notice is the only practical proof, so give it on paper or in a form you can keep.",
      "cite": "N.C. Gen. Stat. § 42-14",
      "quote": "a tenancy from month to month by a like notice of seven days",
      "rowId": "edu-written-notice-required-nc"
    },
    "electronic": {
      "status": "SILENT",
      "text": "No North Carolina statute speaks to a tenant's move-out notice by e-mail, text or portal, and none lets or forbids the parties agreeing on one, so the lease's notice clause controls.",
      "cite": "N.C. Gen. Stat. § 42-14; § 66-313(e)(2)",
      "rowId": "edu-actual-notice-method-nc"
    },
    "methods": null,
    "autoRenewal": {
      "text": "If North Carolina's automatic renewal law reaches a lease, the landlord must show the renewal clause and how to cancel clearly and conspicuously in the lease. For a renewal longer than 60 days, the landlord must also send written notice by personal delivery, e-mail or first-class mail at least 15 and no more than 45 days before the renewal date, saying the lease will renew unless the tenant cancels; changed terms go on that notice in at least 12-point bold type. A clause that doesn't follow these rules is void. The tenant may cancel up to the renewal date.",
      "cite": "N.C. Gen. Stat. § 75-41(a), (e)",
      "quote": "For any automatic renewal exceeding 60 days, provide written notice to the consumer by personal delivery, email, or first-class mail, at least 15 days but no earlier than 45 days before the date the contract is to be automatically renewed",
      "rowId": "edu-automatic-renewal-nc"
    },
    "coTenant": {
      "rule": "SILENT",
      "text": "No North Carolina law says whether one tenant's notice to end a month-to-month or week-to-week tenancy ends it for the other tenants too. Before treating the tenancy as ended for everyone, get written notice from every tenant, or each tenant's written agreement.",
      "tenantText": "No North Carolina law says whether your notice alone ends the tenancy for the other tenants on your lease. Have every tenant who is moving out sign the notice. If a tenant is staying, talk with your landlord first.",
      "cite": "N.C. Gen. Stat. § 42-14; § 42-45(a3); § 42-45.1(c)",
      "quote": "",
      "notes": "Read 2026-12-10, Chapter 42 whole (ncleg.gov). § 42-14: 'a tenancy from month to month by a like notice of seven days; a tenancy from week to week, of two days' (no party named, no co-tenant wording). Keyword search (co-tenant, cotenant, one or more tenants, each tenant, more than one tenant, remaining tenants, all tenants, jointly) of chapter 42: only special rules: § 42-45(a3) (death of a military member on active duty: termination 'shall also terminate the lease obligations of any cotenants who are immediate family members. If the member was a cotenant with a person who is not an immediate family member, then the termination shall relate only to the obligation of the member'); § 42-45.1(c) (DV release: 'if there are any remaining tenants residing in the dwelling unit, the tenancy shall continue for those tenants'). Neither governs an ordinary periodic notice. No statute on who signs a tenant's notice or on co-tenants at the end of a fixed term."
    }
  },
  "ND": {
    "monthly": {
      "text": "Either side may end a month-to-month tenancy by written notice of at least one calendar month, given at any time; rent is due up to and including the end date. A lease may set a longer period or a different notice time by written agreement, but a tenant notice longer than one month from the end of a month binds the tenant only if the lease states it and the tenant initialed it at signing; otherwise the tenant may leave on the last day of a month with at least one calendar month's notice. A fixed-term lease that turned month to month after it ended (or after a renewal notice was missed) ends on the last day of a month, with at least one calendar month's notice. If the landlord changes the terms of a month-to-month lease, the tenant may leave at the end of the month on at least 25 days' notice.",
      "tenantText": "You or your landlord can end a month-to-month rental with written notice of at least one calendar month, given at any time; rent is due up to and including the end date. A lease can set a longer period or a different notice time by written agreement. But a lease asking you for notice longer than one month counted from the end of a month binds you only if the lease says so and you initialed it at signing; otherwise you can leave on the last day of a month with at least one calendar month's notice. If your fixed-term lease turned month to month after it ended (or after a renewal notice was missed), it ends on the last day of a month, with at least one calendar month's notice. If your landlord changes the terms of a month-to-month lease, you can leave at the end of the month with at least 25 days' notice.",
      "periods": 1,
      "align": "ANY_DAY",
      "cite": "N.D.C.C. § 47-16-15(2)-(5)",
      "quote": "In tenancies from month to month, and unless the parties have otherwise agreed in writing to a longer notice period or a different notice time, either party may terminate the tenancy by giving at least one calendar month's written notice at any time. The rent is due and payable to and including the date of termination.",
      "rowId": "edu-termination-notice-periods-nd"
    },
    "weekly": {
      "text": "Where the parties set no term, the tenancy runs for the period the rent is set by (renting at a weekly rate means one week). Either side ends it by notice given at least as long before the end of that period as the period itself, so one week's notice before the end of a weekly period.",
      "tenantText": "If no term was set, the rental runs for the period rent is set by (a weekly rate means one week). You or your landlord end it with notice at least as long as that period before it ends, so one week's notice before the end of a weekly period.",
      "periods": 1,
      "align": "PERIOD_END",
      "cite": "N.D.C.C. § 47-16-15(1); § 47-16-19",
      "quote": "unless one of the parties gives notice to the other of an intention to terminate the lease, at least as long before the expiration of the lease as the term of the hiring itself, not exceeding one calendar month",
      "rowId": "edu-tenancy-type-notice-nd"
    },
    "fixedTermEnd": {
      "text": "A lease with a set term ends at the end of that term; no law requires the tenant to give notice to leave then, unless the lease renews itself. If the tenant stays on and the landlord accepts rent, the lease is presumed renewed as a month-to-month tenancy (unless it has an automatic renewal clause).",
      "tenantText": "A lease with a set term ends at the end of that term; North Dakota law doesn't require you to give notice to leave then, unless your lease renews itself. If you stay on and your landlord accepts rent, the law assumes the lease has renewed as month-to-month (unless it has an automatic renewal clause).",
      "required": false,
      "cite": "N.D.C.C. § 47-16-06",
      "quote": "Except in the case of a lease with an automatic renewal clause, if a lessee of real property for residential purposes remains in possession of the property after the expiration of the lease and the lessor accepts rent from the lessee, the parties are presumed to have renewed the lease as a month-to-month tenancy.",
      "rowId": "edu-automatic-renewal-notice-nd"
    },
    "writing": {
      "required": true,
      "text": "A notice ending a month-to-month tenancy must be in writing. Some other ending notices the law describes are not said to be written (ending a lease with no set term, a lease that turned month to month after it ended, or leaving after the landlord changed the terms), but written notice is the safe course for every one.",
      "cite": "N.D.C.C. § 47-16-15(2)",
      "quote": "either party may terminate the tenancy by giving at least one calendar month's written notice at any time",
      "rowId": "edu-written-notice-required-nd"
    },
    "electronic": {
      "status": "BY_AGREEMENT",
      "text": "No North Dakota landlord-tenant statute speaks to e-mail or portal notices, so the lease's notice clause controls. A move-out notice sent electronically can count as written only if both sides agreed to deal electronically.",
      "cite": "N.D.C.C. § 9-16-04(2); § 9-16-07",
      "quote": "This chapter applies only to transactions between parties each of which has agreed to conduct transactions by electronic means.",
      "rowId": "edu-no-electronic-notice-regime-nd"
    },
    "methods": null,
    "autoRenewal": {
      "text": "In a home lease with a set term of two months or more, the landlord can enforce an automatic renewal clause only after notifying the tenant in writing of the renewal provision, delivered in person or by first-class mail, at least 30 days before the lease ends. Without that notice, the lease expires and becomes month to month on the same terms.",
      "cite": "N.D.C.C. § 47-16-06.1",
      "quote": "the lessor may not enforce an automatic renewal clause of a lease unless the lessor has notified the lessee in writing, delivered personally or by first-class mail, of the automatic renewal provision, not less than thirty days prior to the expiration date of the current lease. If such notice has not been given, the lease expires, and the terms of the latest lease convert to a month-to-month tenancy.",
      "rowId": "edu-automatic-renewal-notice-nd"
    },
    "coTenant": {
      "rule": "SILENT",
      "text": "No North Dakota law says whether one tenant's notice to end a month-to-month or week-to-week tenancy ends it for the other tenants too. Before treating the tenancy as ended for everyone, get written notice from every tenant, or each tenant's written agreement.",
      "tenantText": "No North Dakota law says whether your notice alone ends the tenancy for the other tenants on your lease. Have every tenant who is moving out sign the notice. If a tenant is staying, talk with your landlord first.",
      "cite": "N.D.C.C. § 47-16-15; § 47-16-17.1(8)-(9)",
      "quote": "",
      "notes": "Read 2026-12-10, chapter 47-16 whole (ndlegis.gov PDF). § 47-16-15(2): 'In tenancies from month to month, and unless the parties have otherwise agreed in writing to a longer notice period or a different notice time, either party may terminate the tenancy by giving at least one calendar month's written notice at any time'; (5) converted month-to-month: either party, last day of a month, one calendar month's notice. 'Either party', no co-tenant wording. Keyword search (co-tenant, cotenant, one or more tenants, each tenant, more than one tenant, remaining tenants, all tenants, jointly) of the chapter: only § 47-16-17.1 (DV release; (9) 'Notwithstanding the release of a tenant from a lease agreement under this section, the tenancy continues for any remaining tenants'), limited to that section. No statute on who signs a tenant's notice or on co-tenants at the end of a fixed term."
    }
  },
  "NE": {
    "monthly": {
      "text": "Either side ends a month-to-month tenancy by written notice given at least 30 days before the rent due date named in the notice as the end date. The tenancy ends on that rent due date; a notice naming some other calendar date may not work. A lease cannot make a tenant give up rights under Nebraska's landlord-tenant act.",
      "tenantText": "You or your landlord can end a month-to-month rental with written notice given at least 30 days before a rent due date you name as the end date. The rental ends on that rent due date; a notice naming some other date may not work. A lease can't make you give up your rights under Nebraska's landlord-tenant law.",
      "days": 30,
      "align": "RENT_DUE",
      "cite": "Neb. Rev. Stat. § 76-1437(2); § 76-1415(1)(a)",
      "quote": "The landlord or the tenant may terminate a month-to-month tenancy by a written notice given to the other at least thirty days prior to the periodic rental date specified in the notice.",
      "rowId": "edu-periodic-termination-notice-ne"
    },
    "weekly": {
      "text": "Either side ends a week-to-week tenancy by written notice given at least 7 days before the end date named in the notice.",
      "tenantText": "You or your landlord can end a week-to-week rental with written notice given at least 7 days before the end date you name in the notice.",
      "days": 7,
      "align": "ANY_DAY",
      "cite": "Neb. Rev. Stat. § 76-1437(1)",
      "quote": "The landlord or the tenant may terminate a week-to-week tenancy by a written notice given to the other at least seven days prior to the termination date specified in the notice.",
      "rowId": "edu-periodic-termination-notice-ne"
    },
    "fixedTermEnd": {
      "text": "No Nebraska statute requires a tenant to give notice to leave at the end of a fixed-term lease; the lease controls. If the landlord lets the tenant stay on after the term, the tenancy becomes month-to-month (week-to-week for a roomer paying weekly), not another full term.",
      "tenantText": "Nebraska law doesn't require you to give notice to leave at the end of a fixed-term lease; follow what your lease says. If your landlord lets you stay on after the term, you become a month-to-month tenant (week-to-week if you rent a room and pay weekly), not tied to another full term.",
      "cite": "Neb. Rev. Stat. § 76-1437(3); § 76-1414(4)",
      "quote": "Unless the rental agreement fixes a definite term, the tenancy shall be week to week in case of a roomer who pays weekly rent, and in all other cases month to month.",
      "rowId": "edu-no-automatic-renewal-rule-ne"
    },
    "writing": {
      "required": true,
      "text": "A tenant's notice ending a week-to-week or month-to-month tenancy must be in writing. Since September 3, 2025, a writing includes a notice delivered electronically under Nebraska's electronic notice rules.",
      "cite": "Neb. Rev. Stat. § 76-1437(1)-(2); § 76-1410(18)",
      "quote": "Writing or written, when used in reference to a notice or document to be provided by or to a landlord or tenant, includes a notice or document provided by electronic means in accordance with section 76-1413.",
      "rowId": "edu-written-notice-required-ne"
    },
    "electronic": {
      "status": "BY_AGREEMENT",
      "text": "A tenant's written notice may be delivered electronically if the landlord has consented to receive notices that way: by e-mail to the landlord's consented address, or by posting in a portal or app with a separate e-mail (or other consented) alert of the posting. A notice the landlord actually sees also counts.",
      "cite": "Neb. Rev. Stat. § 76-1413(2)(a), (2)(b)(ii), (4), (5); § 76-1410(18)",
      "quote": "Posting on an electronic network or site accessible via the Internet, mobile application, computer, mobile device, tablet, or any other electronic device, together with separate notice of the posting, which shall be provided by electronic mail to the address at which the tenant or landlord has consented to receive notices or documents or by any other delivery method that has been consented to by the tenant or landlord.",
      "rowId": "edu-actual-notice-method-ne"
    },
    "methods": {
      "text": "The landlord receives a notice when it comes to the landlord's attention; when it is delivered at the landlord's place of business through which the lease was made, or at any place the landlord named for notices; or when it is delivered by electronic means the landlord consented to.",
      "tenantText": "Your landlord has received your notice once the landlord learns of it; once it's delivered at the landlord's place of business where the lease was made, or at any place the landlord named for notices; or once it's delivered electronically in a way the landlord agreed to.",
      "cite": "Neb. Rev. Stat. § 76-1413(2)",
      "quote": "In the case of the landlord, it is: (i) Delivered at the place of business of the landlord through which the rental agreement was made or at any place held out by the landlord as the place for receipt of the communication; or (ii) Delivered by electronic means",
      "rowId": "edu-actual-notice-method-ne"
    },
    "autoRenewal": null,
    "coTenant": {
      "rule": "SILENT",
      "text": "No law here says whether one tenant's notice ends a month-to-month or week-to-week tenancy for the other tenants on the lease. To be safe, get written notice from every tenant, or each tenant's written agreement, before you treat the tenancy as ended for everyone.",
      "tenantText": "No law here says whether your notice alone ends the rental for the other tenants on your lease. To be safe, have every tenant who is moving out sign the notice. If a tenant is staying, talk with your landlord before you give notice.",
      "cite": "Neb. Rev. Stat. § 76-1437(1)-(2); §§ 76-1401 to 76-1449 searched",
      "quote": "",
      "notes": "Read Neb. Rev. Stat. 76-1401 to 76-1449 on nebraskalegislature.gov 2026-12-10. 76-1437(2): 'The landlord or the tenant may terminate a month-to-month tenancy by a written notice given to the other'. Searched for co-tenant/cotenant, joint(ly), one or more tenants, all/each/any tenant, more than one tenant, two or more, jointly and severally, co-lessee: co-tenant only in 76-1431.02 (domestic violence: removing a perpetrator cotenant from the rental agreement, separate topic) and 76-1431.03. SILENT for an ordinary notice."
    }
  },
  "NH": {
    "monthly": {
      "text": "A tenant may end a month-to-month tenancy by written notice given at least 30 days before the move-out date. The date can be any day. But if it is not a rent due date, the tenant owes rent for the whole month in which the notice runs out, up to the next rent due date, unless the lease says otherwise.",
      "tenantText": "You can end a month-to-month rental with written notice given at least 30 days before your move-out date. The date can be any day. But if it isn't a rent due date, you owe rent for the whole month in which the notice runs out, up to the next rent due date, unless your lease says otherwise.",
      "days": 30,
      "align": "ANY_DAY",
      "cite": "N.H. Rev. Stat. Ann. § 540:11, I-II",
      "quote": "A tenancy at will, from month to month, may be terminated by the lessee upon 30 days notice; provided that if the date of termination given in the notice does not coincide with the rent due date, the lessee is responsible for the rent for the entire month in which the notice expires, up to the next rent due date, unless the terms of the lease provide otherwise.",
      "rowId": "tenant-notice-to-end-nh"
    },
    "weekly": {
      "text": "No New Hampshire statute sets a separate notice period for a tenant ending a week-to-week tenancy; the lease controls. The tenant's notice must be in writing and given the same way a landlord's notice is. For a landlord ending any residential tenancy, 30 days' notice is enough in every case.",
      "tenantText": "New Hampshire law doesn't set a separate notice period for ending a week-to-week rental; follow what your lease says. Your notice must be in writing and delivered the same way a landlord's notice is. For a landlord ending any home rental, 30 days' notice is always enough.",
      "align": "OTHER",
      "cite": "N.H. Rev. Stat. Ann. § 540:11, I; § 540:3, II",
      "quote": "A lessee may terminate his or her lease by notice in writing, in the same manner as the lessor, and the notice shall have the same effect for all purposes as a notice by the lessor to the lessee.",
      "rowId": "edu-written-notices-nh"
    },
    "fixedTermEnd": {
      "text": "No New Hampshire statute says whether a tenant must give notice to leave at the end of a fixed-term lease; the lease controls. If the lease renews itself, the tenant stops the renewal by the notice the lease sets.",
      "tenantText": "New Hampshire law doesn't say whether you must give notice to leave at the end of a fixed-term lease; follow what your lease says. If your lease renews itself, you stop the renewal by giving the notice your lease asks for.",
      "cite": "N.H. Rev. Stat. Ann. § 540:1",
      "quote": "Every tenancy or occupancy shall be deemed to be at will, and the rent payable upon demand, unless a different contract is shown.",
      "rowId": "holdover-nh"
    },
    "writing": {
      "required": true,
      "text": "A tenant's notice ending the tenancy must be in writing. It has the same effect as a landlord's notice to the tenant.",
      "cite": "N.H. Rev. Stat. Ann. § 540:11, I",
      "quote": "A lessee may terminate his or her lease by notice in writing, in the same manner as the lessor",
      "rowId": "edu-written-notices-nh"
    },
    "electronic": {
      "status": "BY_AGREEMENT",
      "text": "An e-mail or portal notice can stand in for a written one only if both sides agreed to deal electronically. A tenant's notice is given 'in the same manner as' a landlord's, which is by hand or left at the home, so paper delivered that way is the safe course.",
      "cite": "N.H. Rev. Stat. Ann. § 294-E:5, II-III; § 294-E:8, I, II(b); § 540:11, I",
      "quote": "This chapter applies only to transactions between parties each of which has agreed to conduct transactions by electronic means",
      "rowId": "edu-no-actual-notice-rule-nh"
    },
    "methods": {
      "text": "A tenant gives notice 'in the same manner as' a landlord. A landlord's eviction notice may be served by anyone, by handing it to the person or leaving it at the person's last and usual place of abode.",
      "tenantText": "You give notice the same way a landlord does. A landlord's eviction notice can be delivered by anyone, by handing it to the person or leaving it at the person's usual home.",
      "cite": "N.H. Rev. Stat. Ann. § 540:11, I; § 540:5, I",
      "quote": "may be served upon the tenant personally or left at his or her last and usual place of abode",
      "rowId": "edu-notice-delivery-methods-nh"
    },
    "autoRenewal": null,
    "coTenant": {
      "rule": "SILENT",
      "text": "No New Hampshire law says whether one tenant's notice to end a month-to-month or week-to-week tenancy ends it for the other tenants too. Before treating the tenancy as ended for everyone, get written notice from every tenant, or each tenant's written agreement.",
      "tenantText": "No New Hampshire law says whether your notice alone ends the tenancy for the other tenants on your lease. Have every tenant who is moving out sign the notice. If a tenant is staying, talk with your landlord first.",
      "cite": "N.H. Rev. Stat. Ann. § 540:11, I-II; § 540:11-b",
      "quote": "",
      "notes": "Read 2026-12-10, RSA ch. 540 and 540-A (merged chapter pages, gc.nh.gov). § 540:11, I: 'A lessee may terminate his or her lease by notice in writing, in the same manner as the lessor'; II: month-to-month 'may be terminated by the lessee upon 30 days notice' (rent through the next rent due date if the dates don't coincide, unless the lease provides otherwise). Singular 'lessee'; nothing on co-lessees. Keyword search (co-tenant, cotenant, one or more tenants, each tenant, more than one tenant, remaining tenants, all tenants, jointly) of both chapters: only § 540:11-b (DV termination; the deposit 'shall remain applied to the rental of the premises until all tenants have vacated', which presupposes others stay but is limited to that section) and 540-A:3 abandonment ('all tenants have physically vacated'; written abandonment notice to 'all tenants'). No statute on who signs a tenant's notice or on co-tenants at the end of a fixed term."
    }
  },
  "NJ": {
    "monthly": {
      "text": "No New Jersey statute sets the notice a tenant must give to end a month-to-month tenancy; the lease controls. (The one-month notice to quit in the statutes is the landlord's, and only for rentals the Anti-Eviction Act does not cover.) A tenant who gives notice to leave on a stated date and does not leave then owes double rent from that date for as long as they stay.",
      "tenantText": "New Jersey law doesn't set the notice you must give to end a month-to-month rental; follow what your lease says. (The one-month notice in the law is the landlord's, and only for rentals not covered by the state's Anti-Eviction Act.) If you give notice that you'll leave on a stated date and don't leave then, you owe double rent from that date for as long as you stay.",
      "align": "OTHER",
      "cite": "N.J.S.A. 2A:18-56; N.J.S.A. 2A:42-5",
      "quote": "if a tenancy from month to month, ... 1 month's notice to quit",
      "rowId": "edu-termination-notice-nj"
    },
    "weekly": {
      "text": "No New Jersey statute sets the notice a tenant must give to end a week-to-week tenancy; the lease controls. (The landlord's one-term notice to quit applies only to rentals the Anti-Eviction Act does not cover.)",
      "tenantText": "New Jersey law doesn't set the notice you must give to end a week-to-week rental; follow what your lease says. (The landlord's notice of one rental period applies only to rentals not covered by the Anti-Eviction Act.)",
      "align": "OTHER",
      "cite": "N.J.S.A. 2A:18-56",
      "quote": "if for a term other than at will, from year to year, or from month to month, ... one term's notice to quit",
      "rowId": "edu-termination-notice-nj"
    },
    "fixedTermEnd": {
      "text": "No New Jersey statute says whether a tenant must give notice to leave at the end of a fixed-term lease; the lease controls. If the tenant stays on and the landlord accepts rent, the tenancy continues month to month unless the parties agreed otherwise. A tenant who gives notice to leave on a stated date and stays owes double rent from that date.",
      "tenantText": "New Jersey law doesn't say whether you must give notice to leave at the end of a fixed-term lease; follow what your lease says. If you stay on and your landlord accepts rent, your rental continues month to month unless you and your landlord agreed otherwise. If you give notice that you'll leave on a stated date and then stay, you owe double rent from that date.",
      "cite": "N.J.S.A. 46:8-10; N.J.S.A. 2A:42-5",
      "quote": "shall, from such time, pay to his landlord or lessor ... double the rent",
      "rowId": "holdover-nj"
    },
    "writing": {
      "text": "No New Jersey statute says a tenant's move-out notice must be in writing; the lease's notice clause controls. Written notice, with proof of delivery, is the safe way to give it. Some special early-ending rights do need written notice (for example after a death or a disabling illness, on a lease of one year or more).",
      "cite": "N.J.S.A. 2A:42-5; N.J.S.A. 46:8-9.1",
      "quote": "fortieth day following the receipt by the lessor of written notice",
      "rowId": "edu-written-notice-required-nj"
    },
    "electronic": {
      "status": "BY_AGREEMENT",
      "text": "No New Jersey statute speaks to a tenant's move-out notice by e-mail or portal, so the lease's notice clause controls. An electronic notice can stand in for a written one only if both sides agreed to deal electronically.",
      "cite": "N.J.S.A. 12A:12-5(b)-(c); N.J.S.A. 12A:12-8(a), (c)",
      "rowId": "edu-electronic-notices-nj"
    },
    "methods": null,
    "autoRenewal": null,
    "coTenant": {
      "rule": "SILENT",
      "text": "No New Jersey law says whether one tenant's notice to end a month-to-month or week-to-week tenancy ends it for the other tenants too. Before treating the tenancy as ended for everyone, get written notice from every tenant, or each tenant's written agreement.",
      "tenantText": "No New Jersey law says whether your notice alone ends the tenancy for the other tenants on your lease. Have every tenant who is moving out sign the notice. If a tenant is staying, talk with your landlord first.",
      "cite": "N.J.S.A. 2A:18-56; N.J.S.A. 2A:42-5; N.J.S.A. 46:8-9 to 46:8-9.7",
      "quote": "",
      "notes": "Read 2026-12-10 from the Legislature's statutes text file (STATUTES-TEXT.zip, last-modified 2026-12-10, SHA-256 a47530154f87d25d602915187d251417ace51bf626e4891b88fd889027b143d9). No statute sets a residential tenant's periodic notice: 2A:18-56(b) is the landlord's one month's notice to quit as a prerequisite to judgment; 2A:42-5 (a tenant who gives 'notice of his intention to quit' and does not deliver possession owes double rent) uses the singular tenant. Keyword search (co-tenant, cotenant, one or more tenants, each tenant, more than one tenant, remaining tenants, all tenants, jointly) of 2A:18-53 to 2A:18-84 and 2A:42 and 46:8: the only co-tenant rules are special: 46:8-9.7(c) (a domestic violence victim's termination: 'those co-tenants' lease also terminates', notwithstanding the Anti-Eviction Act; co-tenants may get a new lease at the landlord's option or hold over if permitted) and 46:8-9.1 (death termination by 'the surviving spouse in the event that such lease was executed jointly by husband and wife'). Neither governs an ordinary periodic notice. No statute on who signs a tenant's notice or on co-tenants at a fixed term's end."
    }
  },
  "NM": {
    "monthly": {
      "text": "Either side may end a month-to-month tenancy by written notice given at least 30 days before the rent due date named in the notice as the end date. The tenancy ends on that rent due date. A tenancy with no fixed term is month to month unless rent is paid weekly.",
      "tenantText": "You or your landlord can end a month-to-month rental with written notice given at least 30 days before a rent due date you name as the end date. The rental ends on that rent due date. A rental with no fixed term is month to month unless rent is paid weekly.",
      "days": 30,
      "align": "RENT_DUE",
      "cite": "NMSA 1978, § 47-8-37(B); § 47-8-15(C)",
      "quote": "by a written notice given to the other at least thirty days prior to the periodic rental date specified in the notice",
      "rowId": "periodic-tenancy-notice-nm"
    },
    "weekly": {
      "text": "Either side may end a week-to-week tenancy by written notice given at least 7 days before the end date named in the notice.",
      "tenantText": "You or your landlord can end a week-to-week rental with written notice given at least 7 days before the end date you name in the notice.",
      "days": 7,
      "align": "ANY_DAY",
      "cite": "NMSA 1978, § 47-8-37(A)",
      "quote": "at least seven days prior to the termination date specified in the notice",
      "rowId": "periodic-tenancy-notice-nm"
    },
    "fixedTermEnd": {
      "text": "A fixed-term lease ends at the end of its term; no law requires notice to end it, unless the lease renews itself. If the tenant stays on with the landlord's consent, the tenancy becomes month to month (week to week if rent is paid weekly), which then needs written notice to end.",
      "tenantText": "A fixed-term lease ends at the end of its term; New Mexico law doesn't require notice to end it, unless your lease renews itself. If you stay on with your landlord's agreement, you become a month-to-month tenant (week-to-week if rent is paid weekly), and written notice is then needed to end it.",
      "required": false,
      "cite": "NMSA 1978, § 47-8-37(C); § 47-8-15(C)",
      "quote": "If the resident remains in possession without the owner's consent after expiration of the term of the rental agreement or its termination, the owner may bring an action for possession",
      "rowId": "edu-end-of-term-nm"
    },
    "writing": {
      "required": true,
      "text": "A tenant's notice ending a week-to-week or month-to-month tenancy must be in writing. A lease can't replace a written notice the law requires with a call or a conversation.",
      "cite": "NMSA 1978, § 47-8-37(A)-(B); § 47-8-16",
      "quote": "by a written notice given to the other",
      "rowId": "edu-written-notice-required-nm"
    },
    "electronic": {
      "status": "BY_AGREEMENT",
      "text": "An e-mail or portal notice can count as written notice only if both sides agreed to deal electronically, for example in a lease clause naming the landlord's e-mail address for notices. Otherwise, deliver or mail a paper notice.",
      "cite": "NMSA 1978, § 14-16-5(b)-(c); § 14-16-7(c); § 47-8-13(C)(2)",
      "quote": "applies only to transactions between parties each of which has agreed to conduct transactions by electronic means",
      "rowId": "electronic-notice-nm"
    },
    "methods": {
      "text": "A written notice to the landlord is received when it is mailed or delivered at the landlord's place of business through which the lease was made, or at any place the landlord holds out for receiving notices. If the landlord never gave the required written disclosure of the manager and of an owner or agent for notices, the tenant is relieved of the duty to give the landlord notice under the act.",
      "tenantText": "Your written notice counts as received when it's mailed or delivered to the landlord's place of business where the lease was made, or to any place the landlord uses for receiving notices. If your landlord never gave you the required written statement naming the manager and an owner or agent for notices, you don't have to give the landlord notice under the landlord-tenant law.",
      "cite": "NMSA 1978, § 47-8-13(C)(2); § 47-8-19(D)",
      "quote": "when it is mailed or otherwise delivered at the place of business of the owner through which the rental agreement was made or at any place held out by him as the place for receipt of the communication",
      "rowId": "edu-notice-service-nm"
    },
    "autoRenewal": null,
    "coTenant": {
      "rule": "SILENT",
      "text": "No New Mexico law says whether one tenant's notice to end a month-to-month or week-to-week tenancy ends it for the other tenants too. Before treating the tenancy as ended for everyone, get written notice from every tenant, or each tenant's written agreement.",
      "tenantText": "No New Mexico law says whether your notice alone ends the tenancy for the other tenants on your lease. Have every tenant who is moving out sign the notice. If a tenant is staying, talk with your landlord first.",
      "cite": "NMSA 1978, § 47-8-37(A)-(B); § 47-8-3(R)",
      "quote": "",
      "notes": "nmonesource.com refuses the shell (403), so read from the official 2026 NMSA chapter 47 PDF already saved from nmonesource on 2026-11-30 (the copy an earlier brief designated as the official compilation). § 47-8-37(A)-(B): 'The owner or the resident may terminate a month-to-month residency by a written notice given to the other at least thirty days prior to the periodic rental date specified in the notice' (week-to-week, seven days). § 47-8-3(R): 'resident' means a person entitled pursuant to a rental agreement to occupy a dwelling unit. Annotations to 47-8-37 (Baker v. Storie; T.W.I.W., Inc. v. Rhudy; Bruce v. Attaway) do not address co-tenants. Keyword search (co-tenant, cotenant, one or more tenants, each tenant, more than one tenant, remaining tenants, all tenants, jointly) (cotenant, resident variants) of chapter 47 whole: no co-tenant or multiple-resident notice rule in article 8 (hits are co-ownership, condominium and A.L.R. references, incl. 'Lease to two or more as creating a tenancy in common or a joint tenancy, 113 A.L.R. 573', secondary). Not re-read live today; if the caller wants a live read, it is nmonesource in Chrome."
    }
  },
  "NV": {
    "monthly": {
      "text": "No Nevada statute sets the notice a tenant must give to end a month-to-month tenancy; the lease controls. The landlord must give at least 30 days' notice to end one, and a lease may not require the tenant to give a different notice of termination than the landlord must give. So a lease that asks the tenant for 30 days' notice matches the landlord's. A tenancy with no fixed term is month to month unless rent is paid weekly.",
      "tenantText": "Nevada law doesn't set the notice you must give to end a month-to-month rental; follow what your lease says. Your landlord must give at least 30 days' notice to end one, and a lease can't require you to give different notice than the landlord must give. So a lease asking you for 30 days' notice matches the landlord's. A rental with no fixed term is month to month unless rent is paid weekly.",
      "align": "OTHER",
      "cite": "NRS 118A.220(1)(e); NRS 40.251(1)(b)(1)(II); NRS 118A.210(2)",
      "quote": "Agrees to give the landlord a different notice of termination than that required to be given by the landlord to the tenant.",
      "rowId": "edu-no-automatic-renewal-rule-nv"
    },
    "weekly": {
      "text": "No Nevada statute sets the notice a tenant must give to end a week-to-week tenancy; the lease controls. The landlord must give at least 7 days' notice, and a lease may not require the tenant to give a different notice of termination than the landlord must give.",
      "tenantText": "Nevada law doesn't set the notice you must give to end a week-to-week rental; follow what your lease says. Your landlord must give at least 7 days' notice, and a lease can't require you to give different notice than the landlord must give.",
      "align": "OTHER",
      "cite": "NRS 118A.220(1)(e); NRS 40.251(1)(b)(1)(I)",
      "quote": "Agrees to give the landlord a different notice of termination than that required to be given by the landlord to the tenant.",
      "rowId": "edu-termination-notice-nv"
    },
    "fixedTermEnd": {
      "text": "A fixed-term lease ends on its end date without notice, unless the lease says otherwise (for example an automatic renewal clause). If the tenant stays on with the landlord's consent, the tenancy becomes month to month (week to week if rent is paid weekly) on the same terms.",
      "tenantText": "A fixed-term lease ends on its end date without notice, unless your lease says otherwise (for example, if it renews itself automatically). If you stay on with your landlord's agreement, you become a month-to-month tenant (week-to-week if rent is paid weekly) on the same terms.",
      "required": false,
      "cite": "NRS 40.251(1)(b)(1); NRS 118A.470",
      "quote": "If the landlord consents to the tenant's continued occupancy, the tenancy is from week to week in the case of a tenant who pays weekly rent, and in all other cases the tenancy is from month to month.",
      "rowId": "edu-termination-notice-nv"
    },
    "writing": {
      "text": "No Nevada statute says a tenant's move-out notice must be in writing; the lease's notice clause controls. Written notice is the safe way to give it, so there is proof of the date.",
      "cite": "NRS 118A.190(3)",
      "quote": "Written notices to the landlord prescribed by this chapter may be delivered or mailed to the place of business of the landlord designated in the rental agreement or to any place held out by the landlord as the place for the receipt of rental payments from the tenant and are effective from the date of delivery or mailing.",
      "rowId": "edu-actual-notice-method-nv"
    },
    "electronic": {
      "status": "BY_AGREEMENT",
      "text": "No Nevada statute speaks to a tenant's move-out notice by e-mail or portal, so the lease's notice clause controls. An electronic notice can stand in for a written one only if both sides agreed to deal electronically.",
      "cite": "NRS 719.220(2)-(3); NRS 719.240(3)",
      "quote": "The provisions of this chapter apply only to transactions between parties each of whom has agreed to conduct transactions by electronic means.",
      "rowId": "edu-electronic-records-nv"
    },
    "methods": {
      "text": "Written notices to the landlord that the landlord-tenant law calls for may be delivered or mailed to the landlord's place of business named in the lease, or to any place the landlord holds out for receiving rent. They take effect on the date of delivery or mailing.",
      "tenantText": "Written notices to your landlord that Nevada's landlord-tenant law calls for can be delivered or mailed to the landlord's place of business named in the lease, or to any place the landlord uses for receiving rent. They take effect on the day they're delivered or mailed.",
      "cite": "NRS 118A.190(3)",
      "quote": "may be delivered or mailed to the place of business of the landlord designated in the rental agreement or to any place held out by the landlord as the place for the receipt of rental payments from the tenant and are effective from the date of delivery or mailing",
      "rowId": "edu-actual-notice-method-nv"
    },
    "autoRenewal": null,
    "coTenant": {
      "rule": "SILENT",
      "text": "No Nevada law says whether one tenant's notice to end a month-to-month or week-to-week tenancy ends it for the other tenants too. Before treating the tenancy as ended for everyone, get written notice from every tenant, or each tenant's written agreement.",
      "tenantText": "No Nevada law says whether your notice alone ends the tenancy for the other tenants on your lease. Have every tenant who is moving out sign the notice. If a tenant is staying, talk with your landlord first.",
      "cite": "NRS 40.251(1)(a)-(b); NRS 118A.170; NRS 118A.340; NRS 118A.345",
      "quote": "",
      "notes": "Read 2026-12-10 from leg.state.nv.us: NRS 40.251 (periodic notice: 7 days week-to-week, 30 days other periodic; framed as the tenant's unlawful detainer after notice, no co-tenant wording); NRS 118A.170 ('Tenant' means a person entitled under a rental agreement to occupy a dwelling unit to the exclusion of others). Keyword search (co-tenant, cotenant, one or more tenants, each tenant, more than one tenant, remaining tenants, all tenants, jointly) of NRS ch. 118A and ch. 40 whole: the only cotenant provisions are special early-termination rights: NRS 118A.340 (a tenant needing relocation for a physical or mental condition 'may terminate the lease' on 30 days' written notice within 60 days after relocating, and a cotenant may also terminate if the cotenant became a tenant before the relocating tenant signed and is 60 or older or disabled, or became a tenant on or after that date; 118A.340(4): no landlord right to terminate solely because one tenant dies) and NRS 118A.345 (DV etc.: 'the tenant or any cotenant may terminate the rental agreement'; (5) the terminating tenant liable only through termination, 'if solely or jointly liable'). Neither says whether the agreement ends for the other tenants (for the courts); neither addresses an ordinary periodic notice. No statute on who signs a tenant's notice or on co-tenants at the end of a fixed term."
    }
  },
  "NY": {
    "monthly": {
      "text": "Outside New York City, a tenant may end a month-to-month tenancy by notifying the landlord at least one month before the end of a monthly rental period; the tenancy ends at the end of that period. In New York City, no statute sets the notice a tenant must give to end a month-to-month tenancy; the lease controls.",
      "tenantText": "Outside New York City, you can end a month-to-month rental by telling your landlord at least one month before the end of a monthly rental period; the rental ends at the end of that period. In New York City, the law doesn't set the notice you must give; follow what your lease says.",
      "periods": 1,
      "align": "PERIOD_END",
      "cite": "N.Y. Real Prop. Law § 232-b",
      "quote": "A monthly tenancy or tenancy from month to month of any lands or buildings located outside of the city of New York may be terminated by the tenant or for a tenancy other than a residential tenancy the landlord, upon the tenant's or non-residential landlord's notifying the landlord or non-residential tenant at least one month before the expiration of the term of the tenant's election to terminate",
      "rowId": "edu-termination-notice-ny"
    },
    "weekly": {
      "text": "No New York statute sets the notice a tenant must give to end a week-to-week tenancy; the lease controls.",
      "tenantText": "New York law doesn't set the notice you must give to end a week-to-week rental; follow what your lease says.",
      "align": "OTHER",
      "cite": "N.Y. Real Prop. Law § 232-b",
      "rowId": "edu-termination-notice-ny"
    },
    "fixedTermEnd": {
      "text": "A fixed-term lease ends on its end date without notice from either side, unless the lease renews itself. A tenant who gives notice of moving out on a date and then stays owes double rent for as long as they remain. If the landlord accepts rent for a period after a term longer than one month ends, the tenancy becomes month to month unless agreed otherwise.",
      "tenantText": "A fixed-term lease ends on its end date without notice from either side, unless your lease renews itself. If you give notice that you'll move out on a date and then stay, you owe double rent for as long as you remain. If your landlord accepts rent for a period after a lease longer than one month ends, your rental becomes month to month unless you agreed otherwise.",
      "required": false,
      "cite": "N.Y. Real Prop. Law § 232-b; § 229; § 232-c",
      "quote": "no notification shall be necessary to terminate a tenancy for a definite term",
      "rowId": "edu-termination-notice-ny"
    },
    "writing": {
      "text": "No New York statute says a tenant's notice ending a month-to-month tenancy must be in writing; the law speaks of the tenant 'notifying' the landlord. The lease's notice clause controls. Written notice, with proof of delivery, is the safe way to give it.",
      "cite": "N.Y. Real Prop. Law § 232-b",
      "quote": "upon the tenant's or non-residential landlord's notifying the landlord",
      "rowId": "edu-termination-notice-ny"
    },
    "electronic": {
      "status": "BY_AGREEMENT",
      "text": "No New York statute speaks to a tenant's move-out notice by e-mail or portal, so the lease's notice clause controls. An electronic notice counts where both sides agreed to use one.",
      "cite": "N.Y. State Tech. Law §§ 305(3), 309",
      "rowId": "electronic-notice-ny"
    },
    "methods": null,
    "autoRenewal": {
      "text": "A lease clause that renews the lease unless the tenant gives notice of moving out works only if the landlord first reminds the tenant. The reminder must be written, served in person or by registered or certified mail, and given at least 15 and no more than 30 days before the tenant's deadline. Without it, the renewal clause does not operate and the lease simply ends.",
      "cite": "N.Y. Gen. Oblig. Law § 5-905",
      "quote": "No provision of a lease of any real property or premises which states that the term thereof shall be deemed renewed for a specified additional period of time unless the tenant gives notice to the lessor of his intention to quit the premises at the expiration of such term shall be operative unless the lessor, at least fifteen days and not more than thirty days previous to the time specified for the furnishing of such notice to him, shall give to the tenant written notice, served personally or by registered or certified mail, calling the attention of the tenant to the existence of such provision in the lease.",
      "rowId": "auto-renewal-ny"
    },
    "coTenant": {
      "rule": "SILENT",
      "text": "No New York law says whether one tenant's notice to end a month-to-month or week-to-week tenancy ends it for the other tenants too. Before treating the tenancy as ended for everyone, get written notice from every tenant, or each tenant's written agreement.",
      "tenantText": "No New York law says whether your notice alone ends the tenancy for the other tenants on your lease. Have every tenant who is moving out sign the notice. If a tenant is staying, talk with your landlord first.",
      "cite": "N.Y. Real Prop. Law § 232-b; § 232-a; § 236-a; § 235-f",
      "quote": "",
      "notes": "nysenate.gov served the text to a plain request 2026-12-10 (no workaround). § 232-b (outside New York City): a monthly tenancy 'may be terminated by the tenant or for a tenancy other than a residential tenancy the landlord, upon the tenant's or non-residential landlord's notifying the landlord or non-residential tenant at least one month before the expiration of the term of the tenant's election to terminate; provided, however, that no notification shall be necessary to terminate a tenancy for a definite term.' Singular 'the tenant'; nothing on co-tenants. § 232-a (New York City) addresses only the landlord's notice; no statute read sets a NYC tenant's notice. § 236-a (estate of a deceased tenant may terminate): 'Such termination option shall be accompanied by the written consent thereto of any co-tenant or guarantor of such lease' (death only; § 236 the same for an estate's request to assign or sublet). § 235-f (roommate law) covers occupancy, not notice. RPL § 227-c (DV) keeps co-tenants unless they consent (library rows, read in Chrome 2026-12-05). Not searched: the whole RPL and GOL by keyword (no bulk text reachable by plain request). No statute found on who signs an ordinary tenant's notice or on co-tenants at the end of a fixed term."
    }
  },
  "OH": {
    "monthly": {
      "text": "Either side may end a month-to-month tenancy by notice given at least 30 days before the rent due date; the tenancy ends on that rent due date. This does not apply to ending a lease for a breach.",
      "tenantText": "You or your landlord can end a month-to-month rental with notice given at least 30 days before a rent due date; the rental ends on that rent due date. This rule doesn't cover ending a lease because someone broke it.",
      "days": 30,
      "align": "RENT_DUE",
      "cite": "Ohio Rev. Code § 5321.17(B), (D)",
      "quote": "the landlord or the tenant may terminate or fail to renew a month-to-month tenancy by notice given the other at least thirty days prior to the periodic rental date",
      "rowId": "edu-termination-notice-periods-oh"
    },
    "weekly": {
      "text": "Either side may end a week-to-week tenancy by notice given at least 7 days before the end date named in the notice.",
      "tenantText": "You or your landlord can end a week-to-week rental with notice given at least 7 days before the end date you name in the notice.",
      "days": 7,
      "align": "ANY_DAY",
      "cite": "Ohio Rev. Code § 5321.17(A)",
      "quote": "the landlord or the tenant may terminate or fail to renew a week-to-week tenancy by notice given the other at least seven days prior to the termination date specified in the notice",
      "rowId": "edu-termination-notice-periods-oh"
    },
    "fixedTermEnd": {
      "text": "No Ohio statute says whether a tenant must give notice to leave at the end of a fixed-term lease; the lease controls.",
      "tenantText": "Ohio law doesn't say whether you must give notice to leave at the end of a fixed-term lease; follow what your lease says.",
      "cite": "Ohio Rev. Code § 5321.17",
      "rowId": "edu-no-automatic-renewal-rule-oh"
    },
    "writing": {
      "text": "Ohio law does not say a notice ending a week-to-week or month-to-month tenancy must be in writing; it speaks only of 'notice given the other'. A lease may add ways to give notice but should not make one way the only way. Give written notice anyway and keep proof of delivery.",
      "cite": "Ohio Rev. Code § 5321.17(A)-(B); § 5321.13(A)",
      "quote": "by notice given the other",
      "rowId": "edu-written-notice-required-oh"
    },
    "electronic": {
      "status": "BY_AGREEMENT",
      "text": "No Ohio landlord-tenant statute speaks to a move-out notice by e-mail or portal. Because the law sets no method for this notice, the lease may add e-mail or the portal as a way to give it, and an electronic notice counts where both sides agreed to deal electronically.",
      "cite": "Ohio Rev. Code § 1306.04(B)-(C); § 5321.17",
      "rowId": "edu-electronic-notice-regime-oh"
    },
    "methods": null,
    "autoRenewal": null,
    "coTenant": {
      "rule": "SILENT",
      "text": "No Ohio law says whether one tenant's notice to end a month-to-month or week-to-week tenancy ends it for the other tenants too. Before treating the tenancy as ended for everyone, get written notice from every tenant, or each tenant's written agreement.",
      "tenantText": "No Ohio law says whether your notice alone ends the tenancy for the other tenants on your lease. Have every tenant who is moving out sign the notice. If a tenant is staying, talk with your landlord first.",
      "cite": "Ohio Rev. Code § 5321.17(A)-(B)",
      "quote": "",
      "notes": "Read 2026-12-10, chapter 5321 whole (codes.ohio.gov). § 5321.17(B): 'the landlord or the tenant may terminate or fail to renew a month-to-month tenancy by notice given the other at least thirty days prior to the periodic rental date'; (A) week-to-week seven days. Keyword search (co-tenant, cotenant, one or more tenants, each tenant, more than one tenant, remaining tenants, all tenants, jointly) of chapter 5321: none. No statute on co-tenants and notice, who signs, or a fixed term's end."
    }
  },
  "OK": {
    "monthly": {
      "text": "Either side may end a month-to-month (or at-will) tenancy by written notice given at least 30 days before the date the tenancy is to end. The 30 days run from the day the notice is served, and the end date can be any day. A tenancy with no written fixed term is month to month, except a weekly-paying roomer or boarder, who is week to week.",
      "tenantText": "You or your landlord can end a month-to-month rental (or one with no set end) with written notice given at least 30 days before the date it is to end. The 30 days count from the day the notice is delivered, and the end date can be any day. A rental with no written fixed term is month to month, except for a roomer or boarder who pays weekly, who is week to week.",
      "days": 30,
      "align": "ANY_DAY",
      "cite": "Okla. Stat. tit. 41, § 111(A), (E); § 110",
      "quote": "a written notice to the other at least thirty (30) days before the date upon which the termination is to become effective",
      "rowId": "periodic-tenancy-notice-ok"
    },
    "weekly": {
      "text": "Either side may end a tenancy shorter than month to month, such as week to week, by written notice served at least 7 days before the date the tenancy is to end.",
      "tenantText": "You or your landlord can end a rental shorter than month to month, such as week to week, with written notice delivered at least 7 days before the date it is to end.",
      "days": 7,
      "align": "ANY_DAY",
      "cite": "Okla. Stat. tit. 41, § 111(B)",
      "quote": "a written notice served as provided in subsection E of this section at least seven (7) days before the date upon which the termination is to become effective",
      "rowId": "periodic-tenancy-notice-ok"
    },
    "fixedTermEnd": {
      "text": "Unless the lease says otherwise, a fixed-term lease ends on its last day without notice. If the landlord lets the tenant stay on after that, a month-to-month tenancy is created unless the parties agree otherwise. A tenant who gives notice of leaving and then fails to leave can owe double rent.",
      "tenantText": "Unless your lease says otherwise, a fixed-term lease ends on its last day without notice. If your landlord lets you stay on after that, you become a month-to-month tenant unless you agree otherwise. If you give notice that you're leaving and then don't leave, you can owe double rent.",
      "required": false,
      "cite": "Okla. Stat. tit. 41, § 111(C)-(D); Okla. Stat. tit. 23, § 69",
      "quote": "Unless earlier terminated under the provisions of the Oklahoma Residential Landlord and Tenant Act or unless otherwise agreed upon, a tenancy for a definite term expires on the ending date thereof without notice.",
      "rowId": "edu-no-automatic-renewal-rule-ok"
    },
    "writing": {
      "required": true,
      "text": "A tenant's notice ending a month-to-month, at-will or week-to-week tenancy must be in writing, the same as the landlord's. A lease cannot turn it into a spoken notice.",
      "cite": "Okla. Stat. tit. 41, § 111(A)-(B)",
      "quote": "a written notice to the other at least thirty (30) days before the date upon which the termination is to become effective",
      "rowId": "edu-written-notice-required-ok"
    },
    "electronic": {
      "status": "NOT_ALLOWED",
      "text": "A notice ending the tenancy must be served in the way Oklahoma law sets: handed to the landlord, or, if the landlord can't be served in person, sent by certified mail to the person the lease names to accept notices. An e-mail, text or portal message does not replace that, even if the lease allows e-mail for other notices. It can be sent as an extra copy.",
      "cite": "Okla. Stat. tit. 41, § 111(E); Okla. Stat. tit. 12A, § 15-105(b); § 15-108(b)(2)",
      "quote": "the record must be sent, communicated, or transmitted by the method specified in the other law",
      "rowId": "edu-electronic-records-ok"
    },
    "methods": {
      "text": "A written notice ending a tenancy is served on the landlord in person. If the landlord can't be served in person, the tenant sends it by certified mail to the person the lease names to accept notices and legal papers. Days are counted leaving out the first day and including the last; a last day that is a legal holiday is skipped.",
      "tenantText": "Deliver your written notice ending the rental to your landlord in person. If you can't, send it by certified mail to the person your lease names to accept notices and legal papers. When counting days, leave out the first day and include the last; if the last day is a legal holiday, skip it.",
      "cite": "Okla. Stat. tit. 41, § 111(E); § 116",
      "quote": "The written notice, required by the Oklahoma Residential Landlord and Tenant Act, to terminate any tenancy shall be served on the tenant or landlord personally unless otherwise specified by law.",
      "rowId": "edu-notice-service-ok"
    },
    "autoRenewal": null,
    "coTenant": {
      "rule": "SILENT",
      "text": "No Oklahoma law says whether one tenant's notice to end a month-to-month or week-to-week tenancy ends it for the other tenants too. Before treating the tenancy as ended for everyone, get written notice from every tenant, or each tenant's written agreement.",
      "tenantText": "No Oklahoma law says whether your notice alone ends the tenancy for the other tenants on your lease. Have every tenant who is moving out sign the notice. If a tenant is staying, talk with your landlord first.",
      "cite": "Okla. Stat. tit. 41, § 111(A)-(C), (E); § 102",
      "quote": "",
      "notes": "OSCN (oscn.net DeliverDocument) returned a Cloudflare Turnstile human check 2026-12-10, so not used. Read instead from the Legislature's own complete Title 41 file (oklegislature.gov, os41.rtf, fetched 2026-12-10). § 111(A): 'when the tenancy is month-to-month or tenancy at will, the landlord or tenant may terminate the tenancy provided the landlord or tenant gives a written notice to the other at least thirty (30) days before the date upon which the termination is to become effective'; (B) less than month-to-month, seven days; (C) 'a tenancy for a definite term expires on the ending date thereof without notice'; (E) service 'on the tenant or landlord personally unless otherwise specified by law'. Keyword search (co-tenant, cotenant, one or more tenants, each tenant, more than one tenant, remaining tenants, all tenants, jointly) of Title 41 whole: hits only §§ 20-21 (co-owners' contribution and rents) and § 102 'Owner' (jointly or severally). No co-tenant notice rule."
    }
  },
  "OR": {
    "monthly": {
      "text": "At any time, a tenant may end a month-to-month tenancy by written notice given at least 30 days before the end date named in the notice. The date can be any day. A notice sent by first-class mail alone adds 3 days to the notice period.",
      "tenantText": "You can end a month-to-month rental at any time with written notice given at least 30 days before the end date you name. The date can be any day. If you send it by first-class mail alone, add 3 days to the notice period.",
      "days": 30,
      "align": "ANY_DAY",
      "cite": "ORS 90.427(3)(a); ORS 90.155(2); ORS 90.160(1)",
      "quote": "At any time during the tenancy, the tenant may terminate the tenancy by giving the landlord notice in writing not less than 30 days prior to the date designated in the notice for the termination of the tenancy.",
      "rowId": "edu-termination-notice-or"
    },
    "weekly": {
      "text": "Either side may end a week-to-week tenancy by written notice given at least 10 days before the end date named in the notice. A notice sent by first-class mail alone adds 3 days.",
      "tenantText": "You or your landlord can end a week-to-week rental with written notice given at least 10 days before the end date you name. If it's sent by first-class mail alone, add 3 days.",
      "days": 10,
      "align": "ANY_DAY",
      "cite": "ORS 90.427(2); ORS 90.155(2)",
      "quote": "If a tenancy is a week-to-week tenancy, the landlord or the tenant may terminate the tenancy by a written notice given to the other at least 10 days before the termination date specified in the notice.",
      "rowId": "edu-termination-notice-or"
    },
    "fixedTermEnd": {
      "text": "If a fixed term ends after the first year of occupancy, it turns into a month-to-month tenancy unless the tenant gives written notice at least 30 days before the end date (or the date named in the notice, if later), the parties agree to a new fixed term, or the landlord has a reason the law allows. So a tenant who wants to leave at the end of the term must give that 30 days' written notice. If the term ends within the first year, no statute requires the tenant's notice, but a tenant who stays on with the landlord's consent becomes month to month.",
      "tenantText": "If your fixed term ends after your first year of living there, it turns into a month-to-month rental unless you give written notice at least 30 days before the end date (or the date named in your notice, if later), you and your landlord agree to a new fixed term, or your landlord has a reason the law allows. So if you want to leave at the end of the term, give that 30 days' written notice. If the term ends within your first year, the law doesn't require your notice, but if you stay on with your landlord's agreement you become month to month.",
      "days": 30,
      "required": true,
      "cite": "ORS 90.427(4)(b)-(c)",
      "quote": "The tenant gives notice in writing not less than 30 days prior to the specified ending date for the fixed term or the date designated in the notice for the termination of the tenancy, whichever is later",
      "rowId": "edu-automatic-renewal-or"
    },
    "writing": {
      "required": true,
      "text": "A tenant's notice ending a week-to-week or month-to-month tenancy, or a fixed term after the first year, must be in writing. A lease can't make a spoken notice, a text or a portal message do instead.",
      "cite": "ORS 90.427(2)-(4); ORS 90.245(1)(a)",
      "quote": "the tenant may terminate the tenancy by giving the landlord notice in writing not less than 30 days prior to the date designated in the notice",
      "rowId": "edu-written-notice-required-or"
    },
    "electronic": {
      "status": "BY_AGREEMENT",
      "text": "A move-out notice by e-mail alone, text or portal message does not count. E-mail can be used only if both sides signed an e-mail addendum after move-in, and even then the move-out notice must also go by first-class mail. A portal message can be an extra copy alongside personal delivery or mail.",
      "cite": "ORS 90.155(1)(d), (3), (5)",
      "quote": "A party to a rental agreement may use electronic mail to give a written notice terminating the tenancy only if allowed under subsection (1)(d) of this section and the termination notice is sent by both first class mail and electronic mail.",
      "rowId": "edu-notice-delivery-or"
    },
    "methods": {
      "text": "A written notice must be given by personal delivery or by first-class mail (mail alone adds 3 days to the notice period). If the written lease provides for it both ways, the tenant may instead mail it first class and attach a second copy to the landlord's designated location named in the lease. E-mail only under a signed post-move-in addendum, and for a move-out notice only together with first-class mail. Other methods count only in addition to one of these.",
      "tenantText": "Give your written notice by hand or by first-class mail (mail alone adds 3 days to the notice period). If your written lease allows it both ways, you can instead mail it first class and attach a second copy at the landlord's location named in the lease. E-mail works only under a signed addendum made after you moved in, and for a move-out notice only together with first-class mail. Other methods count only in addition to one of these.",
      "cite": "ORS 90.155(1)-(3), (5)",
      "quote": "where this chapter requires written notice, service or delivery of that written notice shall be executed by one or more of the following methods",
      "rowId": "edu-notice-delivery-or"
    },
    "autoRenewal": {
      "text": "Oregon law itself turns a fixed term ending after the first year into a month-to-month tenancy unless the tenant gives 30 days' written notice before the end date (or a new fixed term is agreed, or the landlord has a lawful reason). A clause signed at the start that rolls the lease into another fixed term, or asks the tenant for more than 30 days' notice to leave at the end, risks being an unenforceable waiver of the tenant's rights. No reminder notice is required.",
      "cite": "ORS 90.427(4)(c); ORS 90.245(1)(a)",
      "quote": "the fixed term tenancy becomes a month-to-month tenancy upon the expiration of the fixed term, unless",
      "rowId": "edu-automatic-renewal-or"
    },
    "coTenant": {
      "rule": "SILENT",
      "text": "No Oregon law says whether one tenant's notice to end a month-to-month or week-to-week tenancy ends it for the other tenants too. Before treating the tenancy as ended for everyone, get written notice from every tenant, or each tenant's written agreement.",
      "tenantText": "No Oregon law says whether your notice alone ends the tenancy for the other tenants on your lease. Have every tenant who is moving out sign the notice. If a tenant is staying, talk with your landlord first.",
      "cite": "ORS 90.427(1)(a), (2), (3)(a); ORS 90.456",
      "quote": "",
      "notes": "Read 2026-12-10, ORS chapter 90 whole (oregonlegislature.gov). ORS 90.427(3)(a): 'At any time during the tenancy, the tenant may terminate the tenancy by giving the landlord notice in writing not less than 30 days prior to the date designated in the notice'; (2) week-to-week 10 days' written notice. 90.427(1)(a) defines first year of occupancy by 'any of the tenants' (landlord-side timing only). Keyword search (co-tenant, cotenant, one or more tenants, each tenant, more than one tenant, remaining tenants, all tenants, jointly) plus 'remaining tenants' of chapter 90: only DV rules: 90.445 (perpetrator removed; protection for remaining tenants) and 90.456 ('if there are any remaining tenants of the dwelling unit, the tenancy shall continue for those tenants' after a victim's release under 90.453 or a perpetrator's exclusion). Neither governs an ordinary periodic notice. No statute on who signs a tenant's notice or co-tenants at a fixed term's end."
    }
  },
  "PA": {
    "monthly": {
      "text": "No Pennsylvania statute sets the notice a tenant must give to end a month-to-month tenancy; the lease controls. Pennsylvania law sets only the landlord's notice to quit (15 days for a tenancy of one year or less or with no fixed end), which the lease may shorten or waive.",
      "tenantText": "Pennsylvania law doesn't set the notice you must give to end a month-to-month rental; follow what your lease says. The law sets only the landlord's notice to leave (15 days for a rental of one year or less or with no fixed end), which the lease can shorten or waive.",
      "align": "OTHER",
      "cite": "68 P.S. § 250.501(b), (e) (Landlord and Tenant Act of 1951 § 501)",
      "rowId": "periodic-tenancy-notice-pa"
    },
    "weekly": {
      "text": "No Pennsylvania statute sets the notice a tenant must give to end a week-to-week tenancy; the lease controls.",
      "tenantText": "Pennsylvania law doesn't set the notice you must give to end a week-to-week rental; follow what your lease says.",
      "align": "OTHER",
      "cite": "68 P.S. § 250.501(b) (Landlord and Tenant Act of 1951 § 501)",
      "rowId": "periodic-tenancy-notice-pa"
    },
    "fixedTermEnd": {
      "text": "No Pennsylvania statute says whether a tenant must give notice to leave at the end of a fixed-term lease; the lease controls. If the lease renews itself unless either side gives notice, the tenant stops the renewal by the notice the lease sets.",
      "tenantText": "Pennsylvania law doesn't say whether you must give notice to leave at the end of a fixed-term lease; follow what your lease says. If your lease renews itself unless either side gives notice, you stop the renewal by giving the notice your lease asks for.",
      "cite": "68 P.S. § 250.501 (Landlord and Tenant Act of 1951 § 501)",
      "rowId": "edu-no-automatic-renewal-rule-pa"
    },
    "writing": {
      "text": "No Pennsylvania statute says a tenant's move-out notice must be in writing; the lease's notice clause controls. Written notice, with proof of delivery, is the safe way to give it.",
      "cite": "68 P.S. § 250.501(a) (Landlord and Tenant Act of 1951 § 501(a))",
      "rowId": "edu-written-notice-required-pa"
    },
    "electronic": {
      "status": "BY_AGREEMENT",
      "text": "No Pennsylvania statute speaks to a tenant's move-out notice by e-mail or portal, so the lease's notice clause controls. An electronic notice counts where both sides agreed to deal electronically (on a paper lease, by a separate signed acknowledgment).",
      "cite": "73 P.S. § 2260.301(c), § 2260.901 (Electronic Transactions Act §§ 301(c), 901)",
      "quote": "In the case of a nonelectronic consumer contract or agreement, the contract or agreement may not contain a provision authorizing the conducting of the transaction or any part thereof by electronic means unless the consumer agrees to such a provision by a separate and express acknowledgment.",
      "rowId": "edu-electronic-transactions-pa"
    },
    "methods": null,
    "autoRenewal": null,
    "coTenant": {
      "rule": "SILENT",
      "text": "No law here says whether one tenant's notice ends a month-to-month or week-to-week tenancy for the other tenants on the lease. To be safe, get written notice from every tenant, or each tenant's written agreement, before you treat the tenancy as ended for everyone.",
      "tenantText": "No law here says whether your notice alone ends the rental for the other tenants on your lease. To be safe, have every tenant who is moving out sign the notice. If a tenant is staying, talk with your landlord before you give notice.",
      "cite": "68 P.S. § 250.501 (Landlord and Tenant Act of 1951 § 501)",
      "quote": "A landlord desirous of repossessing real property from a tenant ... may notify, in writing, the tenant to remove from the same at the expiration of the time specified in the notice",
      "notes": "Read in Chrome by Claude Code 2026-12-10 on palegis.us (1951 Act 20, whole act searched for co-tenant, joint, all tenants, each tenant, more than one, two or more, tenants): § 501 sets only the landlord's notice to quit; no co-tenant wording anywhere in the act."
    }
  },
  "PR": {
    "monthly": {
      "text": "Puerto Rico has no month-to-month tenancy rule and no notice period set by law. When the term ends, the lease continues on the same terms until the landlord or the tenant gives the other notice ending it; the lease sets how much notice. A lease that names no term is treated as a one-year lease. Leases already running on November 28, 2020 follow the older Civil Code, where a monthly lease renewed by staying on ends at the end of a month.",
      "tenantText": "Puerto Rico has no month-to-month rule and no notice period set by law. When your lease term ends, the lease continues on the same terms until you or your landlord gives the other notice ending it; your lease sets how much notice. A lease with no stated term is treated as a one-year lease. Leases already in effect on November 28, 2020 follow the older Civil Code, under which a monthly lease that continued because the tenant stayed on ends at the end of a month.",
      "align": "OTHER",
      "cite": "P.R. Civ. Code arts. 1333, 1335, 1813 (31 L.P.R.A. §§ 10103, 10105, 11718); 1930 P.R. Civ. Code arts. 1456, 1471",
      "quote": "Llegado el plazo convenido en el arrendamiento, este continúa en los mismos términos contratados hasta que cualquiera de las partes notifique a la otra su voluntad de resolver el contrato.",
      "rowId": "edu-lease-continuation-pr"
    },
    "weekly": {
      "text": "No Puerto Rico law sets a notice period for a weekly rental. A lease that continues after its term ends on either side's notice; the lease sets how much notice.",
      "tenantText": "Puerto Rico law doesn't set a notice period for a weekly rental. A lease that continues after its term ends when either side gives notice; your lease sets how much notice.",
      "align": "OTHER",
      "cite": "P.R. Civ. Code art. 1335 (31 L.P.R.A. § 10105)",
      "quote": "Llegado el plazo convenido en el arrendamiento, este continúa en los mismos términos contratados hasta que cualquiera de las partes notifique a la otra su voluntad de resolver el contrato.",
      "rowId": "edu-lease-continuation-pr"
    },
    "fixedTermEnd": {
      "text": "A Puerto Rico lease does not end by itself when its term runs out: it continues on the same terms until either side gives notice ending it. So a tenant who wants to leave at the end of the term must give notice. The law sets no period or form; the lease does. A lease that was already running on November 28, 2020 follows the older Civil Code, where a fixed term ends on its last day without notice.",
      "tenantText": "In Puerto Rico, a lease doesn't end by itself when its term runs out: it continues on the same terms until you or your landlord gives notice ending it. So if you want to leave at the end of the term, you must give notice. The law sets no time period or form; your lease does. A lease already in effect on November 28, 2020 follows the older Civil Code, under which a fixed term ends on its last day without notice.",
      "required": true,
      "cite": "P.R. Civ. Code arts. 1335, 1813 (31 L.P.R.A. §§ 10105, 11718); 1930 P.R. Civ. Code art. 1455 (31 L.P.R.A. § 4062)",
      "quote": "Llegado el plazo convenido en el arrendamiento, este continúa en los mismos términos contratados hasta que cualquiera de las partes notifique a la otra su voluntad de resolver el contrato.",
      "rowId": "end-of-term-pr"
    },
    "writing": {
      "text": "Puerto Rico's Civil Code requires notice to end a continued lease but does not say it must be in writing; the lease sets the form. Written notice with proof of delivery (a signed receipt, or certified mail with return receipt) is the safe course.",
      "cite": "P.R. Civ. Code art. 1335 (31 L.P.R.A. § 10105)",
      "quote": "hasta que cualquiera de las partes notifique a la otra su voluntad de resolver el contrato",
      "rowId": "edu-written-notices-pr"
    },
    "electronic": {
      "status": "BY_AGREEMENT",
      "text": "A tenant may give notice ending the lease by e-mail or through the portal if both sides agreed to deal electronically. If the landlord rents as a business and the lease was signed online, the tenant may end it online the same way.",
      "cite": "Ley 148-2006, arts. 3(b)(5), 5(b)-(c), 8(a) (10 L.P.R.A. §§ 4082, 4084, 4087); Ley 132-2015, art. 2 (31 L.P.R.A. § 3453a)",
      "quote": "Esta Ley aplicará solamente a Transacciones entre dos o más partes, cada una de las cuales haya acordado realizar Transacciones por medios electrónicos",
      "rowId": "edu-notice-delivery-methods-pr"
    },
    "methods": {
      "text": "No Puerto Rico law lists how a tenant's notice ending a lease is delivered; the lease sets the methods. Where the landlord rents as a business, the tenant may end the lease the same way it was signed, and the lease cannot require a harder channel.",
      "tenantText": "Puerto Rico law doesn't list how you deliver a notice ending your lease; your lease sets the methods. If your landlord rents as a business, you can end the lease the same way it was signed, and the lease can't require a harder way.",
      "cite": "Ley 132-2015, art. 2 (31 L.P.R.A. § 3453a)",
      "quote": "todo contrato de adhesión, con validez en la jurisdicción del Estado Libre Asociado de Puerto Rico, puede terminarse o disolverse de la misma forma, modo o manera en que se inició la relación contractual",
      "rowId": "edu-agreed-notice-methods-pr"
    },
    "autoRenewal": {
      "text": "In a form lease the tenant could not negotiate, a clause that renews or extends a fixed term because the tenant stayed silent is especially open to annulment. The law's own rule applies instead: the lease continues on the same terms until either side gives notice. A new fixed term needs the tenant's signed renewal or a new lease.",
      "cite": "P.R. Civ. Code art. 1249(f) (31 L.P.R.A. § 9803); art. 1335",
      "quote": "(f) la que, ante el silencio del adherente, prorroga o renueva un contrato de duración determinada",
      "rowId": "edu-automatic-renewal-pr"
    },
    "coTenant": {
      "rule": "SILENT",
      "text": "No Puerto Rico law says whether one tenant's notice to end a month-to-month or week-to-week tenancy ends it for the other tenants too. Before treating the tenancy as ended for everyone, get written notice from every tenant, or each tenant's written agreement.",
      "tenantText": "No Puerto Rico law says whether your notice alone ends the tenancy for the other tenants on your lease. Have every tenant who is moving out sign the notice. If a tenant is staying, talk with your landlord first.",
      "cite": "P.R. Civ. Code arts. 1333, 1335, 1337 (31 L.P.R.A. §§ 10103, 10105, 10107)",
      "quote": "",
      "notes": "Read 2026-12-10 from the signed text of Ley 55-2020 (Código Civil de Puerto Rico 2020) on the Legislature's SUTRA system; OGP's consolidation (bvirtualogp.pr.gov) not used (unreachable in earlier passes), so later amendments are not reflected. Art. 1335: 'Llegado el plazo convenido en el arrendamiento, este continúa en los mismos términos contratados hasta que cualquiera de las partes notifique a la otra su voluntad de resolver el contrato' ['When the agreed term arrives, the lease continues on the same terms until either of the parties notifies the other of its will to end the contract']. 'Parte' is a side of the contract; the article doesn't say whether one of several co-tenants is a 'party' who can end it for the others (for the courts). Art. 1337 ('Concurrencia de arrendatarios') is about a property leased separately to competing lessees, not co-tenants. Searched the lease chapter (arts. 1331-1350) and the whole text for coarrendatario, varios arrendatarios, más de un arrendatario, todos los arrendatarios, cada arrendatario: none. Art. 1093 presumes a joint debt divided unless solidarity is express (liability, not notice)."
    }
  },
  "RI": {
    "monthly": {
      "text": "Either side may end a month-to-month tenancy (or any periodic tenancy longer than a month and shorter than a year) by written notice delivered at least 30 days before the date named in the notice. The notice follows a statutory form whose end date is the first day after the end of the current rental period, with rent due until then. So name the day after a rental period ends, at least 30 days after delivery. A year-to-year tenancy needs three months' notice before the end of the occupation year.",
      "tenantText": "You or your landlord can end a month-to-month rental (or any rental with periods longer than a month and shorter than a year) with written notice delivered at least 30 days before the date named in the notice. The notice follows a form set by law, whose end date is the first day after the current rental period ends, with rent due until then. So name the day after a rental period ends, at least 30 days after delivery. A year-to-year rental needs three months' notice before the end of the rental year.",
      "days": 30,
      "align": "PERIOD_END",
      "cite": "R.I. Gen. Laws § 34-18-37(b)-(c); § 34-18-56(c)",
      "quote": "The landlord or the tenant may terminate a month-to-month tenancy or any periodic tenancy for more than a month or less than a year by a written notice, in a form substantially similar to that provided in § 34-18-56(c), delivered to the other at least thirty (30) days before the date specified in the notice.",
      "rowId": "edu-termination-notice-ri"
    },
    "weekly": {
      "text": "Either side may end a week-to-week tenancy by written notice delivered at least 10 days before the date named in the notice, using the same statutory form (end date the first day after the end of a rental period).",
      "tenantText": "You or your landlord can end a week-to-week rental with written notice delivered at least 10 days before the date named in the notice, using the same form set by law (the end date is the first day after a rental period ends).",
      "days": 10,
      "align": "PERIOD_END",
      "cite": "R.I. Gen. Laws § 34-18-37(a); § 34-18-56(c)",
      "quote": "The landlord or the tenant may terminate a week-to-week tenancy by a written notice, in a form substantially similar to that provided in § 34-18-56(c), delivered to the other at least ten (10) days before the termination date specified in the notice.",
      "rowId": "edu-termination-notice-ri"
    },
    "fixedTermEnd": {
      "text": "A fixed-term lease ends on its last day; no law requires a notice to end it, unless the lease renews itself. If the tenant stays on with the landlord's consent and no new term is agreed, the tenancy becomes week to week (weekly rent) or month to month.",
      "tenantText": "A fixed-term lease ends on its last day; Rhode Island law doesn't require notice to end it, unless your lease renews itself. If you stay on with your landlord's agreement and no new term is agreed, you become a week-to-week (weekly rent) or month-to-month tenant.",
      "required": false,
      "cite": "R.I. Gen. Laws § 34-18-38(a), (c)",
      "quote": "If no term is specified, the term shall be week-to-week if the tenant pays on a week-to-week basis, and in all other cases, month-to-month",
      "rowId": "edu-no-automatic-renewal-rule-ri"
    },
    "writing": {
      "required": true,
      "text": "A tenant's notice ending a periodic tenancy must be in writing, in a form substantially like the statute's Notice of Termination of Tenancy.",
      "cite": "R.I. Gen. Laws § 34-18-37(a)-(c)",
      "quote": "by a written notice, in a form substantially similar to that provided in § 34-18-56(c), delivered to the other",
      "rowId": "edu-written-notices-ri"
    },
    "electronic": {
      "status": "BY_AGREEMENT",
      "text": "An e-mail or portal notice can count as written only if both sides agreed to deal electronically. The statutory termination form ends with a first-class mailing certificate, so the safe course for a move-out notice is to hand it over or mail it first class, with any electronic copy as an extra.",
      "cite": "R.I. Gen. Laws § 42-127.1-5(b)-(c); § 42-127.1-7(c); § 42-127.1-8(b), (d)",
      "quote": "applies only to transactions between parties each of which has agreed to conduct transactions by electronic means",
      "rowId": "edu-electronic-records-ri"
    },
    "methods": {
      "text": "A notice is received when it comes to the person's attention, or when it is handed over or sent by first-class mail to the place the person holds out for receiving notices (or, if none, their last known residence). The statutory termination form ends with a certificate of first-class mailing.",
      "tenantText": "A notice is received once it comes to the person's attention, or once it's handed over or sent by first-class mail to the place the person uses for receiving notices (or, if none, their last known home). The termination form set by law ends with a certificate of first-class mailing.",
      "cite": "R.I. Gen. Laws § 34-18-14(b); § 34-18-56(c)",
      "quote": "It is delivered in hand or sent by first class mail to him or her at a place held out by him or her as the place for receipt of the communication, or in the absence of such designation, to his or her last known place of residence",
      "rowId": "edu-notice-delivery-methods-ri"
    },
    "autoRenewal": null,
    "coTenant": {
      "rule": "SILENT",
      "text": "No Rhode Island law says whether one tenant's notice to end a month-to-month or week-to-week tenancy ends it for the other tenants too. Before treating the tenancy as ended for everyone, get written notice from every tenant, or each tenant's written agreement.",
      "tenantText": "No Rhode Island law says whether your notice alone ends the tenancy for the other tenants on your lease. Have every tenant who is moving out sign the notice. If a tenant is staying, talk with your landlord first.",
      "cite": "R.I. Gen. Laws § 34-18-37(a)-(c)",
      "quote": "",
      "notes": "Read 2026-12-10 (webserver.rilegislature.gov). § 34-18-37(b): 'The landlord or the tenant may terminate a month-to-month tenancy or any periodic tenancy for more than a month or less than a year by a written notice, in a form substantially similar to that provided in § 34-18-56(c), delivered to the other at least thirty (30) days before the date specified in the notice'; (a) week-to-week ten days; (c) year-to-year three months. No co-tenant wording. Scope: the section itself and the chapter index (headings) read; the chapter's 60-odd section pages were not keyword-searched one by one; library rows (VERIFIED) record no co-tenant notice rule."
    }
  },
  "SC": {
    "monthly": {
      "text": "Either side may end a month-to-month tenancy by written notice given at least 30 days before the end date named in the notice. The date can be any day. A tenancy with no definite term is month to month (week to week for a roomer paying weekly). A lease cannot shorten the tenant's statutory notice.",
      "tenantText": "You or your landlord can end a month-to-month rental with written notice given at least 30 days before the end date you name. The date can be any day. A rental with no set term is month to month (week to week if you rent a room and pay weekly). A lease can't shorten the notice the law sets for you.",
      "days": 30,
      "align": "ANY_DAY",
      "cite": "S.C. Code Ann. § 27-40-770(b); § 27-40-310(d); § 27-40-330(a)(1)",
      "quote": "The landlord or the tenant may terminate a month-to-month tenancy by a written notice given to the other at least thirty days before the termination date specified in the notice.",
      "rowId": "edu-periodic-tenancy-notice-sc"
    },
    "weekly": {
      "text": "Either side may end a week-to-week tenancy by written notice given at least 7 days before the end date named in the notice.",
      "tenantText": "You or your landlord can end a week-to-week rental with written notice given at least 7 days before the end date you name in the notice.",
      "days": 7,
      "align": "ANY_DAY",
      "cite": "S.C. Code Ann. § 27-40-770(a)",
      "quote": "The landlord or the tenant may terminate a week-to-week tenancy by a written notice given to the other at least seven days before the termination date specified in the notice.",
      "rowId": "edu-periodic-tenancy-notice-sc"
    },
    "fixedTermEnd": {
      "text": "A lease for an agreed term ends on its last day without notice, unless the lease renews itself. If the tenant stays on with the landlord's consent, the tenancy becomes month to month (week to week for a roomer paying weekly) unless the lease fixes a term. A tenant who gives written notice to quit and then does not leave may owe double rent.",
      "tenantText": "A lease for an agreed term ends on its last day without notice, unless your lease renews itself. If you stay on with your landlord's agreement, you become a month-to-month tenant (week-to-week if you rent a room and pay weekly) unless the lease sets a term. If you give written notice that you're leaving and then don't leave, you may owe double rent.",
      "required": false,
      "cite": "S.C. Code Ann. § 27-35-110; § 27-40-770(c); § 27-35-180",
      "quote": "When there is an express agreement, either oral or written, as to the term of the tenancy of a tenant for term or for years such tenancy shall end without notice upon the last day of the agreed term.",
      "rowId": "edu-periodic-tenancy-notice-sc"
    },
    "writing": {
      "required": true,
      "text": "A tenant's notice ending a week-to-week or month-to-month tenancy must be in writing. A lease can't downgrade it to a spoken notice.",
      "cite": "S.C. Code Ann. § 27-40-770(a)-(b); § 27-40-330(a)(1)",
      "quote": "by a written notice given to the other",
      "rowId": "edu-written-notice-required-sc"
    },
    "electronic": {
      "status": "SILENT",
      "text": "No South Carolina statute speaks to a tenant's move-out notice by e-mail or portal, so the lease's notice clause controls. A landlord receives a notice when it comes to the landlord's attention, so an e-mail or portal notice the landlord actually reads is received; the tenant carries the proof. Delivering paper at the landlord's office or the place the landlord named for notices is the sure way.",
      "cite": "S.C. Code Ann. § 27-40-240(B)(1)-(2)",
      "quote": "A person \"receives\" a notice or notification when: (1) it comes to his attention; or (2) in the case of the landlord, it is delivered at the place of business of the landlord through which the rental agreement was made or at any place held out by the landlord as the place for receipt of the communication",
      "rowId": "edu-no-agreed-notice-method-rule-sc"
    },
    "methods": {
      "text": "The landlord receives a notice when it comes to the landlord's attention, or when it is delivered at the landlord's place of business through which the lease was made or at any place the landlord holds out for receiving notices.",
      "tenantText": "Your landlord has received your notice once the landlord learns of it, or once it's delivered at the landlord's place of business where the lease was made or at any place the landlord uses for receiving notices.",
      "cite": "S.C. Code Ann. § 27-40-240(B)(1)-(2)",
      "quote": "in the case of the landlord, it is delivered at the place of business of the landlord through which the rental agreement was made or at any place held out by the landlord as the place for receipt of the communication",
      "rowId": "edu-written-notice-required-sc"
    },
    "autoRenewal": null,
    "coTenant": {
      "rule": "SILENT",
      "text": "No South Carolina law says whether one tenant's notice to end a month-to-month or week-to-week tenancy ends it for the other tenants too. Before treating the tenancy as ended for everyone, get written notice from every tenant, or each tenant's written agreement.",
      "tenantText": "No South Carolina law says whether your notice alone ends the tenancy for the other tenants on your lease. Have every tenant who is moving out sign the notice. If a tenant is staying, talk with your landlord first.",
      "cite": "S.C. Code Ann. § 27-40-770(a)-(b); § 27-40-350(C)",
      "quote": "",
      "notes": "Read 2026-12-10, chapter 27-40 whole (scstatehouse.gov). § 27-40-770(b): 'The landlord or the tenant may terminate a month-to-month tenancy by a written notice given to the other at least thirty days before the termination date specified in the notice'; (a) week-to-week seven days. Keyword search (co-tenant, cotenant, one or more tenants, each tenant, more than one tenant, remaining tenants, all tenants, jointly) of the chapter: only § 27-40-350(C) (DV protected tenant: 'Any cotenants on the lease with the protected tenant shall remain responsible for the full rent for the balance of the term'), limited to that section. No statute on who signs a tenant's notice or co-tenants at a fixed term's end."
    }
  },
  "SD": {
    "monthly": {
      "text": "Where the parties set no term and rent is set by the month, the tenancy runs month to month and renews itself at the end of each month unless either side gives notice at least one month before the end of that monthly period. The tenancy then ends at the end of the period. No unspecified-term tenancy needs more than one month's notice. If the landlord gives written notice changing the terms of a month-to-month tenancy, the tenant has a separate right to end it by answering within 15 days.",
      "tenantText": "If no term was set and rent is set by the month, your rental runs month to month and renews itself at the end of each month unless you or your landlord gives notice at least one month before the end of that month. The rental then ends at the end of that month. A rental with no set term never needs more than one month's notice. If your landlord gives written notice changing the terms of a month-to-month rental, you have a separate right to end it by answering within 15 days.",
      "periods": 1,
      "align": "PERIOD_END",
      "cite": "SDCL 43-32-15; SDCL 43-32-4; SDCL 43-32-13",
      "quote": "A hiring of real property for a term not specified by the parties is deemed to be renewed as stated in § 43-32-14 at the end of the term implied by law unless one of the parties gives notice to the other of his intention to terminate the same at least as long before the expiration thereof as the term of the hiring itself, not exceeding one month.",
      "rowId": "edu-termination-notice-scaling-sd"
    },
    "weekly": {
      "text": "Renting at a weekly rate is presumed to be a one-week term. Either side ends it by notice given at least one week before the end of the weekly period; otherwise it renews for another week.",
      "tenantText": "Renting at a weekly rate is treated as a one-week term. You or your landlord end it with notice at least one week before the end of the weekly period; otherwise it renews for another week.",
      "periods": 1,
      "align": "PERIOD_END",
      "cite": "SDCL 43-32-15; SDCL 43-32-4",
      "quote": "Thus a hiring at a weekly rate of rent is presumed to be for one week.",
      "rowId": "edu-termination-notice-scaling-sd"
    },
    "fixedTermEnd": {
      "text": "No law requires notice to end a lease with a set term on its last day, unless the lease renews itself. But if the tenant stays on and the landlord accepts rent, the lease is presumed renewed on the same terms and for the same length of time, up to one year, so a tenant who wants to leave at the end should move out on time.",
      "tenantText": "South Dakota law doesn't require notice to end a lease with a set term on its last day, unless your lease renews itself. But if you stay on and your landlord accepts rent, the law assumes the lease has renewed on the same terms and for the same length of time, up to one year. So if you want to leave at the end, move out on time.",
      "required": false,
      "cite": "SDCL 43-32-14",
      "quote": "If a lessee of real property remains in possession thereof after the expiration of the hiring and the lessor accepts rent from him, the parties are presumed to have renewed the hiring on the same terms and for the same time, not exceeding one year.",
      "rowId": "edu-no-automatic-renewal-rule-sd"
    },
    "writing": {
      "text": "South Dakota law does not say a tenant's notice ending a month-to-month or week-to-week tenancy must be in writing; the lease's notice clause controls. Written notice, with proof of delivery, is the safe course.",
      "cite": "SDCL 43-32-15",
      "quote": "unless one of the parties gives notice to the other of his intention to terminate the same",
      "rowId": "edu-written-notice-required-sd"
    },
    "electronic": {
      "status": "BY_AGREEMENT",
      "text": "No South Dakota landlord-tenant statute speaks to e-mail or portal notices, so the lease's notice clause controls. An electronic move-out notice counts where both sides agreed to deal electronically.",
      "cite": "SDCL 53-12-8; SDCL 53-12-9; SDCL 53-12-17 to 53-12-20",
      "quote": "This chapter applies only to transactions between parties each of which has agreed to conduct transactions by electronic means.",
      "rowId": "edu-electronic-notices-sd"
    },
    "methods": null,
    "autoRenewal": null,
    "coTenant": {
      "rule": "SILENT",
      "text": "No South Dakota law says whether one tenant's notice to end a month-to-month or week-to-week tenancy ends it for the other tenants too. Before treating the tenancy as ended for everyone, get written notice from every tenant, or each tenant's written agreement.",
      "tenantText": "No South Dakota law says whether your notice alone ends the tenancy for the other tenants on your lease. Have every tenant who is moving out sign the notice. If a tenant is staying, talk with your landlord first.",
      "cite": "SDCL 43-32-4; SDCL 43-32-13; SDCL 43-32-15",
      "quote": "",
      "notes": "Read 2026-12-10 (sdlegislature.gov section pages 43-32-4, -13, -14, -15, -19.2 and the chapter 43-32 heading index). § 43-32-15: a hiring for an unspecified term 'is deemed to be renewed ... unless one of the parties gives notice to the other of his intention to terminate the same at least as long before the expiration thereof as the term of the hiring itself, not exceeding one month'; § 43-32-13: tenant may terminate on a landlord's modification notice. 'One of the parties': no co-tenant wording. Heading index of 43-32 shows no co-tenant section (43-32-19.1 DV, 43-32-23 termination at pleasure on death or incapacity of a party). The chapter's sections were not all opened one by one; library rows record no co-tenant notice rule."
    }
  },
  "TN": {
    "monthly": {
      "text": "In the 17 counties covered by Tennessee's landlord-tenant act (Anderson, Blount, Bradley, Davidson, Hamilton, Knox, Madison, Maury, Montgomery, Rutherford, Sevier, Shelby, Sullivan, Sumner, Washington, Williamson and Wilson), a tenant ends a month-to-month tenancy by written notice given at least 30 days before the rent date named in the notice as the end date. The tenancy ends on that rent date. In other counties no statute sets the notice; the lease sets it, and 30 days before a rent date is a safe floor everywhere.",
      "tenantText": "In the 17 counties covered by Tennessee's landlord-tenant law (Anderson, Blount, Bradley, Davidson, Hamilton, Knox, Madison, Maury, Montgomery, Rutherford, Sevier, Shelby, Sullivan, Sumner, Washington, Williamson and Wilson), you end a month-to-month rental with written notice given at least 30 days before a rent date you name as the end date. The rental ends on that rent date. In other counties the law doesn't set the notice; follow what your lease says. Giving notice 30 days before a rent date is safe everywhere.",
      "days": 30,
      "align": "RENT_DUE",
      "cite": "Tenn. Code Ann. § 66-28-512(b); § 66-28-102(a); § 66-7-109",
      "quote": "a written notice given to the other at least thirty (30) days prior to the periodic rental date specified in the notice",
      "rowId": "edu-termination-notice-periods-tn"
    },
    "weekly": {
      "text": "In the 17 counties covered by Tennessee's landlord-tenant act, a tenant ends a week-to-week tenancy by written notice given at least 10 days before the end date. In other counties no statute sets the notice; the lease sets it.",
      "tenantText": "In the 17 counties covered by Tennessee's landlord-tenant law, you end a week-to-week rental with written notice given at least 10 days before the end date. In other counties the law doesn't set the notice; follow what your lease says.",
      "days": 10,
      "align": "ANY_DAY",
      "cite": "Tenn. Code Ann. § 66-28-512(a); § 66-28-102(a)",
      "rowId": "edu-termination-notice-periods-tn"
    },
    "fixedTermEnd": {
      "text": "No Tennessee statute says whether a tenant must give notice to leave at the end of a fixed-term lease; the lease controls. If the lease renews itself, the tenant stops the renewal by the notice the lease sets.",
      "tenantText": "Tennessee law doesn't say whether you must give notice to leave at the end of a fixed-term lease; follow what your lease says. If your lease renews itself, you stop the renewal by giving the notice your lease asks for.",
      "cite": "Tenn. Code Ann. § 66-28-512(c)",
      "rowId": "edu-holdover-remedies-tn"
    },
    "writing": {
      "required": true,
      "text": "In the 17 counties covered by Tennessee's landlord-tenant act, a tenant's notice must be in writing, sent to the landlord's last known address or the address named in the lease. In other counties no statute says so; the lease controls, and written notice is the safe course.",
      "cite": "Tenn. Code Ann. § 66-28-106(b); § 66-28-512",
      "quote": "All parties must give written notice to the last known or designated address contained in the lease agreement.",
      "rowId": "edu-written-notice-tn"
    },
    "electronic": {
      "status": "BY_AGREEMENT",
      "text": "An e-mail or portal notice can count as a written notice only if the landlord and tenant agreed to deal electronically, for example in the lease's notice clause. Otherwise the tenant should give written notice to the landlord's address in the lease.",
      "cite": "Tenn. Code Ann. §§ 47-10-105(b), 47-10-107(c); § 66-28-108; § 66-28-106(b)",
      "quote": "the landlord shall not require the tenant to provide an electronic mail address as a condition of entering into a rental agreement",
      "rowId": "edu-electronic-notices-tn"
    },
    "methods": {
      "text": "In the 17 counties covered by the landlord-tenant act, written notice goes to the last known address or the address named in the lease. A party also has notice of a fact it actually knows.",
      "tenantText": "In the 17 counties covered by the landlord-tenant law, send written notice to the landlord's last known address or the address named in the lease. A person also has notice of anything they actually know.",
      "cite": "Tenn. Code Ann. § 66-28-106(a)-(b)",
      "quote": "All parties must give written notice to the last known or designated address contained in the lease agreement.",
      "rowId": "edu-written-notice-tn"
    },
    "autoRenewal": {
      "text": "Tennessee's automatic renewal law covers a business's automatic renewal offers to consumers: clear terms before the agreement, the consumer's consent, a copy the consumer can keep, an easy way to cancel, and notice of a material change. It does not mention leases, and whether it reaches a lease that renews itself is for the courts. No landlord-tenant statute limits automatic renewal.",
      "cite": "Tenn. Code Ann. § 47-18-133(a), (b), (d), (f)(2)",
      "quote": "A business that makes an automatic renewal offer or continuous service offer to a consumer in this state shall",
      "rowId": "edu-automatic-renewal-tn"
    },
    "coTenant": {
      "rule": "SILENT",
      "text": "No law here says whether one tenant's notice ends a month-to-month or week-to-week tenancy for the other tenants on the lease. To be safe, get written notice from every tenant, or each tenant's written agreement, before you treat the tenancy as ended for everyone.",
      "tenantText": "No law here says whether your notice alone ends the rental for the other tenants on your lease. To be safe, have every tenant who is moving out sign the notice. If a tenant is staying, talk with your landlord before you give notice.",
      "cite": "Tenn. Code Ann. § 66-28-512(a), (b); § 66-7-109",
      "quote": "The landlord or the tenant may terminate a month-to-month tenancy by a written notice given to the other at least thirty (30) days prior to the periodic rental date specified in the notice.",
      "notes": "Read in Chrome by Claude Code 2026-12-10 on Lexis (tncode): § 66-28-512 and § 66-7-109 (the landlord's notices) in full; no co-tenant wording."
    }
  },
  "TX": {
    "monthly": {
      "text": "Either side may end a month-to-month tenancy by giving notice. Where rent is paid monthly or less often, the tenancy ends on the later of the date named in the notice or one month after the notice is given. The end date can be any day; if it falls mid-period, rent is owed only up to that date. A different notice period, or no notice at all, applies if landlord and tenant both signed a document agreeing to it.",
      "tenantText": "You or your landlord can end a month-to-month rental by giving notice. If rent is paid monthly or less often, the rental ends on the later of the date named in the notice or one month after the notice is given. The end date can be any day; if it falls mid-period, you owe rent only up to that date. A different notice period, or no notice at all, applies if you and your landlord both signed a document agreeing to it.",
      "months": 1,
      "align": "ANY_DAY",
      "cite": "Tex. Prop. Code § 91.001(a), (b), (d), (e)(1)",
      "quote": "If a notice of termination is given under Subsection (a) and if the rent-paying period is at least one month, the tenancy terminates on whichever of the following days is the later: (1) the day given in the notice for termination; or (2) one month after the day on which the notice is given.",
      "rowId": "edu-termination-notice-tx"
    },
    "weekly": {
      "text": "Where rent is paid for a period shorter than a month, such as weekly, the tenancy ends on the later of the date named in the notice or the day after a span as long as one rent period, counted from the day the notice is given. If it ends mid-period, rent is owed only up to that date. A different notice period, or no notice at all, applies if landlord and tenant both signed a document agreeing to it.",
      "tenantText": "If rent is paid for a period shorter than a month, such as weekly, the rental ends on the later of the date named in the notice or the day after one full rent period has passed, counted from the day the notice is given. If it ends mid-period, you owe rent only up to that date. A different notice period, or no notice at all, applies if you and your landlord both signed a document agreeing to it.",
      "periods": 1,
      "align": "ANY_DAY",
      "cite": "Tex. Prop. Code § 91.001(c), (d), (e)(1)",
      "quote": "the day following the expiration of the period beginning on the day on which notice is given and extending for a number of days equal to the number of days in the rent-paying period",
      "rowId": "edu-termination-notice-tx"
    },
    "fixedTermEnd": {
      "text": "No Texas statute requires a tenant to give notice to leave at the end of a fixed-term lease; the lease ends on its end date unless the lease says otherwise. A lease term making advance notice of move-out a condition of getting the deposit back counts only if it is underlined or in conspicuous bold print in the lease.",
      "tenantText": "Texas law doesn't require you to give notice to leave at the end of a fixed-term lease; the lease ends on its end date unless it says otherwise. A lease term that makes advance notice of moving out a condition of getting your deposit back counts only if it is underlined or in bold print that stands out in the lease.",
      "required": "LEASE",
      "cite": "Tex. Prop. Code § 92.103(b)",
      "quote": "A requirement that a tenant give advance notice of surrender as a condition for refunding the security deposit is effective only if the requirement is underlined or is printed in conspicuous bold print in the lease.",
      "rowId": "edu-written-notice-required-tx"
    },
    "writing": {
      "text": "Texas law does not say a tenant's notice ending a month-to-month tenancy must be in writing; it says only that either side may give notice. The lease may require written notice. A tenant ending a lease early for family violence or military service must give written notice.",
      "cite": "Tex. Prop. Code § 91.001(a); §§ 92.016(c)(3), 92.017(c)(1)",
      "quote": "may be terminated by the tenant or the landlord giving notice of termination to the other",
      "rowId": "edu-written-notice-required-tx"
    },
    "electronic": {
      "status": "SILENT",
      "text": "No Texas statute speaks to a tenant giving move-out notice electronically. Because the law asks only for notice, the lease's notice clause controls how it must be given. Where the lease calls for written notice, an e-mail or portal notice counts as written only if both sides agreed to deal electronically.",
      "cite": "Tex. Prop. Code § 91.001(a); Tex. Bus. & Com. Code §§ 322.005(b)-(c), 322.008(a)",
      "quote": "The right granted by this subsection may not be waived by agreement",
      "rowId": "edu-electronic-notices-tx"
    },
    "methods": null,
    "autoRenewal": null,
    "coTenant": {
      "rule": "SILENT",
      "text": "No Texas law says whether one tenant's notice to end a month-to-month or week-to-week tenancy ends it for the other tenants too. Before treating the tenancy as ended for everyone, get written notice from every tenant, or each tenant's written agreement.",
      "tenantText": "No Texas law says whether your notice alone ends the tenancy for the other tenants on your lease. Have every tenant who is moving out sign the notice. If a tenant is staying, talk with your landlord first.",
      "cite": "Tex. Prop. Code § 91.001(a)-(e); § 92.012(d)",
      "quote": "",
      "notes": "statutes.capitol.texas.gov served only its app shell to a plain request; the same official Texas Legislature statute files are served from tcss.legis.texas.gov (linked by the site), read 2026-12-10, chapters 91 and 92 whole. § 91.001(a): 'A monthly tenancy or a tenancy from month to month may be terminated by the tenant or the landlord giving notice of termination to the other'; (b) later of the day in the notice or one month after it's given; (e) not if the parties agreed in a signed instrument on a different period or no notice. Keyword search (co-tenant, cotenant, one or more tenants, each tenant, more than one tenant, remaining tenants, all tenants, jointly) of chapters 91-92: § 92.001(1) dwelling rented 'under a single lease to one or more tenants'; § 92.012(d) ('If there is more than one tenant on a lease, the landlord is not required under this section to send notices to the primary residence of more than one tenant', the landlord's notices only); § 92.016(c-1) DV by a cotenant; § 92.024 lease copies when more than one tenant. None says whether one tenant's notice ends the tenancy for the others."
    }
  },
  "UT": {
    "monthly": {
      "text": "No Utah statute sets how much notice a tenant must give to end a month-to-month tenancy; the lease sets it. The landlord's notice must be served at least 15 calendar days before the end of a rental period, and the tenancy then ends at the end of that period. A tenancy at will ends after at least 5 calendar days' notice.",
      "tenantText": "Utah law doesn't set how much notice you must give to end a month-to-month rental; follow what your lease says. Your landlord's notice must be delivered at least 15 calendar days before the end of a rental period, and the rental then ends at the end of that period. A rental with no set term that either side can end at any time ends after at least 5 calendar days' notice.",
      "align": "OTHER",
      "cite": "Utah Code Ann. § 78B-6-802(1)(b)(i)-(ii)",
      "quote": "15 calendar days or more before the end of that month or period, has served notice requiring the tenant to quit the premises at the expiration of that month or period",
      "rowId": "periodic-tenancy-notice-ut"
    },
    "weekly": {
      "text": "No Utah statute sets how much notice a tenant must give to end a week-to-week or other periodic tenancy; the lease sets it. The landlord's notice must be served at least 15 calendar days before the end of a rental period.",
      "tenantText": "Utah law doesn't set how much notice you must give to end a week-to-week or other period-to-period rental; follow what your lease says. Your landlord's notice must be delivered at least 15 calendar days before the end of a rental period.",
      "align": "OTHER",
      "cite": "Utah Code Ann. § 78B-6-802(1)(b)(i)",
      "quote": "after the end of any month or period, in cases where the owner",
      "rowId": "periodic-tenancy-notice-ut"
    },
    "fixedTermEnd": {
      "text": "A fixed-term lease ends at the end of its term without notice from either side, unless the lease says otherwise (for example, a lease that renews itself unless someone gives notice).",
      "tenantText": "A fixed-term lease ends at the end of its term without notice from either side, unless your lease says otherwise (for example, a lease that renews itself unless someone gives notice).",
      "required": false,
      "cite": "Utah Code Ann. § 78B-6-802(1)(a)",
      "quote": "shall be terminated without notice at the expiration of the specified term or period",
      "rowId": "edu-notices-to-quit-ut"
    },
    "writing": {
      "text": "No Utah statute says a tenant's notice ending a month-to-month tenancy must be in writing; the lease controls. Some other tenant notices must be written, such as a domestic violence victim's notice of termination and a notice of a deficient condition.",
      "cite": "Utah Code Ann. §§ 57-22-5.1(4)(c), 57-22-6(2)(a); § 78B-6-802(1)(b)(i)",
      "rowId": "edu-written-notices-ut"
    },
    "electronic": {
      "status": "SILENT",
      "text": "No Utah statute speaks to a tenant giving move-out notice electronically, so the lease's notice clause controls. Where the lease calls for written notice, an e-mail or portal notice counts only if both sides agreed to deal electronically.",
      "cite": "Utah Code Ann. §§ 46-4-105, 46-4-202(2)",
      "rowId": "edu-actual-notice-method-ut"
    },
    "methods": null,
    "autoRenewal": {
      "text": "No Utah statute regulates an automatic renewal clause in a residential lease. Utah's Automatic Renewal Contracts Act does not apply to a rental agreement, and its Service Contracts Act does not cover a lease.",
      "cite": "Utah Code Ann. §§ 13-70-201(3)(f), 13-70-101(4); § 15-10-102(5)(b)(ii)",
      "quote": "'Rental agreement' means any agreement, written or oral, which establishes or modifies the terms, conditions, rules, or any other provisions regarding the use or occupancy of real property for residential or commercial purposes.",
      "rowId": "edu-no-automatic-renewal-rule-ut"
    },
    "coTenant": {
      "rule": "SILENT",
      "text": "No Utah law says whether one tenant's notice to end a month-to-month or week-to-week tenancy ends it for the other tenants too. Before treating the tenancy as ended for everyone, get written notice from every tenant, or each tenant's written agreement.",
      "tenantText": "No Utah law says whether your notice alone ends the tenancy for the other tenants on your lease. Have every tenant who is moving out sign the notice. If a tenant is staying, talk with your landlord first.",
      "cite": "Utah Code Ann. § 78B-6-802(1)(a)-(b); Title 57, Chapter 22",
      "quote": "",
      "notes": "Read 2026-12-10 (le.utah.gov): § 78B-6-802 (effective 5/6/2026) is the landlord's side: a periodic tenant is in unlawful detainer after the owner serves notice 15 calendar days or more before the end of a period; (1)(a) a specified term ends 'without notice'. No Utah statute sets a tenant's periodic notice. Keyword search (co-tenant, cotenant, one or more tenants, each tenant, more than one tenant, remaining tenants, all tenants, jointly) of the Utah Fit Premises Act (ch. 57-22 PDF) and chapter 78B-6 PDF: no co-tenant rule on notice (78B-6 hits are partition and co-owners)."
    }
  },
  "VA": {
    "monthly": {
      "text": "Either side may end a month-to-month tenancy by written notice served at least 30 days before the next rent due date; the tenancy then ends at that rent due date. The lease may set a different notice period. Landlord and tenant may also agree in writing to end a lease early.",
      "tenantText": "You or your landlord can end a month-to-month rental with written notice delivered at least 30 days before the next rent due date; the rental then ends on that rent due date. Your lease can set a different notice period. You and your landlord can also agree in writing to end a lease early.",
      "days": 30,
      "align": "RENT_DUE",
      "cite": "Va. Code Ann. § 55.1-1253(A)",
      "quote": "The landlord or the tenant may terminate a month-to-month tenancy by serving a written notice on the other at least 30 days prior to the next rent due date, unless the rental agreement provides for a different notice period.",
      "rowId": "periodic-tenancy-notice-va"
    },
    "weekly": {
      "text": "Either side may end a week-to-week tenancy by written notice served at least seven days before the next rent due date; the tenancy then ends at that rent due date.",
      "tenantText": "You or your landlord can end a week-to-week rental with written notice delivered at least seven days before the next rent due date; the rental then ends on that rent due date.",
      "days": 7,
      "align": "RENT_DUE",
      "cite": "Va. Code Ann. § 55.1-1253(A)",
      "quote": "The landlord or the tenant may terminate a week-to-week tenancy by serving a written notice on the other at least seven days prior to the next rent due date.",
      "rowId": "periodic-tenancy-notice-va"
    },
    "fixedTermEnd": {
      "text": "No Virginia statute requires a tenant to give notice to leave at the end of a fixed-term lease, but the lease may require notice of intent to vacate, and an automatic renewal clause is allowed. A tenant who stays on with the landlord's consent and no new lease becomes month-to-month on the old terms.",
      "tenantText": "Virginia law doesn't require you to give notice to leave at the end of a fixed-term lease, but your lease may require notice that you plan to move out, and a lease may renew itself automatically. If you stay on with your landlord's agreement and no new lease, you become a month-to-month tenant on the old terms.",
      "required": "LEASE",
      "cite": "Va. Code Ann. § 55.1-1204(A); § 55.1-1253(D)",
      "quote": "automatic renewal of the rental agreement, requirements for notice of intent to vacate or terminate the rental agreement",
      "rowId": "edu-automatic-renewal-va"
    },
    "writing": {
      "required": true,
      "text": "A tenant's notice ending a week-to-week or month-to-month tenancy must be a written notice. Under Virginia's landlord-tenant act a written notice may be on paper or, if the lease provides for it, electronic.",
      "cite": "Va. Code Ann. §§ 55.1-1253(A), 55.1-1200",
      "quote": "serving a written notice on the other",
      "rowId": "edu-written-notice-required-va"
    },
    "electronic": {
      "status": "BY_AGREEMENT",
      "text": "A tenant may give notice electronically, by e-mail, portal or another electronic channel, only if the lease provides for electronic notices. The tenant should keep proof it was delivered. Without such a lease term, the notice goes by regular mail or hand delivery.",
      "cite": "Va. Code Ann. § 55.1-1202(A); § 55.1-1200",
      "quote": "If the rental agreement so provides, the landlord and tenant may send notices in electronic form; however, any tenant who so requests may elect to send and receive notices in paper form.",
      "rowId": "electronic-notices-va"
    },
    "methods": {
      "text": "A notice under Virginia's landlord-tenant act is written and given by regular mail or hand delivery, with the sender keeping a certificate of service as proof, or electronically if the lease provides for it. The landlord's place for receiving notices is the place of business where the lease was made or any place held out for receiving notices.",
      "tenantText": "Under Virginia's landlord-tenant law, a notice must be in writing and sent by regular mail or hand delivery, with you keeping a certificate of service as proof, or sent electronically if your lease allows it. The landlord's place for receiving notices is the place of business where the lease was made or any place the landlord uses for receiving notices.",
      "cite": "Va. Code Ann. §§ 55.1-1200, 55.1-1202(A)-(C)",
      "quote": "\"Notice\" means notice given in writing by either regular mail or hand delivery, with the sender retaining sufficient proof of having given such notice in the form of a certificate of service confirming such mailing prepared by the sender.",
      "rowId": "edu-actual-notice-method-va"
    },
    "autoRenewal": {
      "text": "A lease may provide that it renews automatically. A landlord who owns more than four rental units in Virginia (or more than a 10 percent interest in more than four) must give a tenant whose lease renews automatically written notice of any rent increase for the next term at least 60 days before the lease ends (90 days from July 1, 2027, with a deadline at least 30 days after delivery for the tenant to say whether it will renew). Virginia's separate automatic renewal law for paid subscriptions is not written for leases; whether it reaches a lease is for the courts.",
      "cite": "Va. Code Ann. § 55.1-1204(A), (K); § 59.1-207.46(E)",
      "quote": "Such notices shall be provided to the tenant no less than 60 days prior to the end of the rental agreement term.",
      "rowId": "edu-automatic-renewal-va"
    },
    "coTenant": {
      "rule": "SILENT",
      "text": "No Virginia law says whether one tenant's notice to end a month-to-month or week-to-week tenancy ends it for the other tenants too. Before treating the tenancy as ended for everyone, get written notice from every tenant, or each tenant's written agreement.",
      "tenantText": "No Virginia law says whether your notice alone ends the tenancy for the other tenants on your lease. Have every tenant who is moving out sign the notice. If a tenant is staying, talk with your landlord first.",
      "cite": "Va. Code Ann. § 55.1-1253(A); § 55.1-1236(E); § 55.1-1226(B)",
      "quote": "",
      "notes": "Read 2026-12-10, VRLTA chapter 12 whole (law.lis.virginia.gov). § 55.1-1253(A): 'The landlord or the tenant may terminate a month-to-month tenancy by serving a written notice on the other at least 30 days prior to the next rent due date, unless the rental agreement provides for a different notice period'; week-to-week seven days before the next rent due date. Keyword search (co-tenant, cotenant, one or more tenants, each tenant, more than one tenant, remaining tenants, all tenants, jointly) of the chapter: § 55.1-1226(B) (more than one tenant: one deposit check payable to all, unless each agrees otherwise in writing); § 55.1-1236(E) (DV early termination: 'Any co-tenants on the lease with the victim shall remain responsible for the rent for the balance of the term'); lock-change sections. None governs an ordinary periodic notice by one co-tenant."
    }
  },
  "VI": {
    "monthly": {
      "text": "A tenant may end a month-to-month tenancy by written notice at least as long as the time between rent payments, so one full rental month. The safe course is to name the last day of a rental period as the move-out date. Where rent is paid every three months or less often, the notice is three months. A tenant leaving as a domestic violence victim needs only 14 days' written notice, with a police report.",
      "tenantText": "You can end a month-to-month rental with written notice at least as long as the time between rent payments, so one full rental month. The safe course is to name the last day of a rental period as your move-out date. If rent is paid every three months or less often, the notice is three months. If you're leaving as a domestic violence victim, you need only 14 days' written notice, with a police report.",
      "periods": 1,
      "align": "PERIOD_END",
      "cite": "28 V.I.C. §§ 752, 753(a)(2)",
      "quote": "When the rent received in a lease at will is payable at periods of less than three months the time of such notice shall be sufficient if it is equal to the interval between the times of payment.",
      "rowId": "periodic-tenancy-notice-vi"
    },
    "weekly": {
      "text": "A tenant may end a week-to-week tenancy by written notice at least as long as the time between rent payments, so one full rental week. The safe course is to name the last day of a rental week as the move-out date.",
      "tenantText": "You can end a week-to-week rental with written notice at least as long as the time between rent payments, so one full rental week. The safe course is to name the last day of a rental week as your move-out date.",
      "periods": 1,
      "align": "PERIOD_END",
      "cite": "28 V.I.C. § 752",
      "quote": "When the rent received in a lease at will is payable at periods of less than three months the time of such notice shall be sufficient if it is equal to the interval between the times of payment.",
      "rowId": "periodic-tenancy-notice-vi"
    },
    "fixedTermEnd": {
      "text": "No Virgin Islands statute sets a tenant's notice at the end of a fixed-term lease; the lease ends on its last day unless the lease says otherwise. If the lease renews itself, the tenant stops the renewal by the notice the lease sets.",
      "tenantText": "Virgin Islands law doesn't set the notice you must give at the end of a fixed-term lease; the lease ends on its last day unless it says otherwise. If your lease renews itself, you stop the renewal by giving the notice your lease asks for.",
      "cite": "28 V.I.C. §§ 752, 789(a)(2)",
      "rowId": "edu-termination-notice-vi"
    },
    "writing": {
      "required": true,
      "text": "A tenant's notice ending a month-to-month or other periodic tenancy must be in writing.",
      "cite": "28 V.I.C. § 752",
      "quote": "by three months’ notice in writing given by the other party",
      "rowId": "edu-written-notice-required-vi"
    },
    "electronic": {
      "status": "BY_AGREEMENT",
      "text": "An e-mail or portal notice can satisfy the writing rule only if both sides agreed to deal electronically and the landlord can print or save it. Otherwise give a written notice on paper and keep a copy.",
      "cite": "11 V.I.C. §§ 105(b)-(c), 107(c), 108(a)-(c)",
      "quote": "If a law requires a record to be in writing, an electronic record satisfies the law.",
      "rowId": "edu-written-notice-required-vi"
    },
    "methods": null,
    "autoRenewal": {
      "text": "No Virgin Islands statute regulates automatic renewal clauses in leases. A residential lease must be written in clear, readable language, and a renewal that commits the tenant unless the tenant opts out belongs on the lease's front-page list of terms to read. A renewed term longer than one year must be in a signed writing.",
      "cite": "12A V.I.C. §§ 252, 258(b), 259(c); 28 V.I.C. § 242",
      "quote": "Real estate transactions, including title insurance policies, are excluded from this chapter, except that real estate leases for residential purposes are included.",
      "rowId": "edu-no-automatic-renewal-rule-vi"
    },
    "coTenant": {
      "rule": "SILENT",
      "text": "No law here says whether one tenant's notice ends a month-to-month or week-to-week tenancy for the other tenants on the lease. To be safe, get written notice from every tenant, or each tenant's written agreement, before you treat the tenancy as ended for everyone.",
      "tenantText": "No law here says whether your notice alone ends the rental for the other tenants on your lease. To be safe, have every tenant who is moving out sign the notice. If a tenant is staying, talk with your landlord before you give notice.",
      "cite": "28 V.I.C. § 752",
      "quote": "All estates at will or by sufferance may be terminated by either party, by three months' notice in writing given by the other party.",
      "notes": "Read in Chrome by Claude Code 2026-12-10 on Lexis (vicode, current through Act 9046, Oct. 25, 2025): § 752; no co-tenant wording."
    }
  },
  "VT": {
    "monthly": {
      "text": "A tenant may end a month-to-month tenancy by actual notice (a written notice handed to the landlord or mailed) given at least one rental period before the move-out date named in the notice. A written lease may set a different period. A victim of abuse, sexual assault or stalking may end the tenancy on 30 days' notice whatever the lease says.",
      "tenantText": "You can end a month-to-month rental with actual notice (a written notice handed to your landlord or mailed) given at least one rental period before the move-out date named in the notice. A written lease can set a different period. A victim of abuse, sexual assault or stalking can end the rental on 30 days' notice, whatever the lease says.",
      "periods": 1,
      "align": "ANY_DAY",
      "cite": "9 V.S.A. § 4456(d); § 4451(1); § 4472(a)",
      "quote": "Unless inconsistent with a written rental agreement or otherwise provided by law, a tenant may terminate a tenancy by actual notice given to the landlord at least one rental payment period prior to the termination date specified in the notice.",
      "rowId": "tenant-notice-period-vt"
    },
    "weekly": {
      "text": "A tenant may end a week-to-week tenancy by actual notice (a written notice handed to the landlord or mailed) given at least one rental period before the move-out date named in the notice. A written lease may set a different period.",
      "tenantText": "You can end a week-to-week rental with actual notice (a written notice handed to your landlord or mailed) given at least one rental period before the move-out date named in the notice. A written lease can set a different period.",
      "periods": 1,
      "align": "ANY_DAY",
      "cite": "9 V.S.A. § 4456(d); § 4451(1)",
      "quote": "Unless inconsistent with a written rental agreement or otherwise provided by law, a tenant may terminate a tenancy by actual notice given to the landlord at least one rental payment period prior to the termination date specified in the notice.",
      "rowId": "edu-no-early-termination-statute-vt"
    },
    "fixedTermEnd": {
      "text": "No Vermont statute says whether a tenant must give notice to leave at the end of a fixed-term lease, or what happens if neither side gives notice; the lease controls. Giving notice at least one rental period before the end date, as for a month-to-month tenancy, is the safe course.",
      "tenantText": "Vermont law doesn't say whether you must give notice to leave at the end of a fixed-term lease, or what happens if neither side gives notice; follow what your lease says. The safe course is to give notice at least one rental period before the end date, as you would for month-to-month.",
      "cite": "9 V.S.A. § 4456(d); § 4467(e)",
      "rowId": "edu-holdover-vt"
    },
    "writing": {
      "required": true,
      "text": "A tenant's notice ending a tenancy must be actual notice: a written notice handed to the landlord or mailed to the landlord's last known address. If it was sent by first-class or certified mail, it is presumed received three days after mailing.",
      "cite": "9 V.S.A. §§ 4451(1), 4456(d)",
      "quote": "\"Actual notice\" means receipt of written notice hand-delivered or mailed to the last known address.",
      "rowId": "edu-written-notices-vt"
    },
    "electronic": {
      "status": "BY_AGREEMENT",
      "text": "The law's method for a tenant's notice is a written notice handed over or mailed. An e-mail or portal notice may count only if the written lease says notices may be given that way and both sides agreed to deal electronically. Paper, handed over or mailed, is the safe course.",
      "cite": "9 V.S.A. §§ 274(b)-(c), 277(b)(2), 277(d); §§ 4451(1), 4456(d)",
      "quote": "This chapter applies only to transactions between parties, each of which has agreed to conduct transactions by electronic means.",
      "rowId": "edu-notice-delivery-vt"
    },
    "methods": {
      "text": "A written notice handed to the landlord, or mailed to the landlord's last known address. Proof of first-class or certified mailing creates a presumption, which can be rebutted, that it was received three days after mailing.",
      "tenantText": "Hand your written notice to your landlord, or mail it to the landlord's last known address. If you can prove you mailed it first-class or certified, it is assumed to have arrived three days after mailing, unless the landlord shows otherwise.",
      "cite": "9 V.S.A. § 4451(1)",
      "quote": "A rebuttable presumption that the notice was received three days after mailing is created if the sending party proves that the notice was sent by first-class or certified U.S. mail.",
      "rowId": "edu-notice-delivery-vt"
    },
    "autoRenewal": {
      "text": "A contract with a lessor with an initial term of a year or more that renews for more than a month may renew automatically only if the renewal terms are in plain language in bold type, the tenant takes a separate step to opt in beyond signing, and the landlord sends written or electronic notice 30 to 60 days before the earliest of the renewal date, the end date or the cancel-by date. The landlord must give an easy way to cancel, such as an e-mail or postal address, and online cancellation if the tenant signed online. Rolling into month-to-month is a renewal of a month or less and falls outside this rule.",
      "cite": "9 V.S.A. § 2454a(a)-(c); § 2451a(2)",
      "quote": "A contract between a consumer and a seller or a lessor with an initial term of one year or longer that renews for a subsequent term that is longer than one month shall not renew automatically unless:",
      "rowId": "edu-automatic-renewal-vt"
    },
    "coTenant": {
      "rule": "SILENT",
      "text": "No Vermont law says whether one tenant's notice to end a month-to-month or week-to-week tenancy ends it for the other tenants too. Before treating the tenancy as ended for everyone, get written notice from every tenant, or each tenant's written agreement.",
      "tenantText": "No Vermont law says whether your notice alone ends the tenancy for the other tenants on your lease. Have every tenant who is moving out sign the notice. If a tenant is staying, talk with your landlord first.",
      "cite": "9 V.S.A. § 4456(d); § 4451(1); § 4467(e)",
      "quote": "",
      "notes": "Read 2026-12-10, 9 V.S.A. chapter 137 whole. § 4456(d): 'Unless inconsistent with a written rental agreement or otherwise provided by law, a tenant may terminate a tenancy by actual notice given to the landlord at least one rental payment period prior to the termination date specified in the notice'; § 4451(1) 'actual notice' = receipt of written notice hand-delivered or mailed. § 4467 is the landlord's notices. Keyword search (co-tenant, cotenant, one or more tenants, each tenant, more than one tenant, remaining tenants, all tenants, jointly) of the chapter: only § 4473 (DV lock change: a key to the new locks to each tenant except the perpetrator). No co-tenant notice rule."
    }
  },
  "WA": {
    "monthly": {
      "text": "A tenant ends a month-to-month tenancy by written notice given at least 20 days before the end of a rental period; the tenancy ends at the end of that period. A servicemember (or spouse or dependent) whose permanent change of station or deployment orders don't allow 20 days' notice may give less.",
      "tenantText": "You end a month-to-month rental with written notice given at least 20 days before the end of a rental period; the rental ends at the end of that period. If you're a servicemember (or a spouse or dependent) and your permanent change of station or deployment orders don't allow 20 days' notice, you can give less.",
      "days": 20,
      "align": "PERIOD_END",
      "cite": "RCW 59.18.200(1)(a)-(b)",
      "quote": "shall end by written notice of 20 days or more, preceding the end of any of the months or periods of tenancy, given by the tenant to the landlord",
      "rowId": "edu-termination-notice-wa"
    },
    "weekly": {
      "text": "The same rule applies to a week-to-week or other periodic tenancy: written notice given at least 20 days before the end of a rental period, with the tenancy ending at the end of that period.",
      "tenantText": "The same rule applies to a week-to-week or other period-to-period rental: written notice given at least 20 days before the end of a rental period, with the rental ending at the end of that period.",
      "days": 20,
      "align": "PERIOD_END",
      "cite": "RCW 59.18.200(1)(a)",
      "quote": "such tenancy shall be construed to be a tenancy from month to month, or from period to period on which rent is payable, and shall end by written notice of 20 days or more, preceding the end of any of the months or periods of tenancy, given by the tenant to the landlord",
      "rowId": "edu-termination-notice-wa"
    },
    "fixedTermEnd": {
      "text": "A tenant ends a fixed-term tenancy at the end of the term by written notice given at least 20 days before the end date. Without it, the tenancy becomes month to month when the term ends (unless the landlord lawfully ended it), and the tenant then needs the month-to-month notice.",
      "tenantText": "To end a fixed-term rental at the end of the term, give written notice at least 20 days before the end date. Without it, your rental becomes month to month when the term ends (unless your landlord lawfully ended it), and you then need to give the month-to-month notice.",
      "days": 20,
      "required": true,
      "cite": "RCW 59.18.650(1)(d), (1)(f)",
      "quote": "A tenant may end a tenancy for a specified time by providing notice in writing not less than 20 days prior to the ending date of the specified time.",
      "rowId": "fixed-term-end-without-cause-wa"
    },
    "writing": {
      "required": true,
      "text": "A tenant's notice ending a month-to-month tenancy, or a fixed-term tenancy at the end of its term, must be in writing.",
      "cite": "RCW 59.18.200(1)(a); RCW 59.18.650(1)(f)",
      "quote": "shall end by written notice of 20 days or more",
      "rowId": "edu-written-notice-required-wa"
    },
    "electronic": {
      "status": "BY_AGREEMENT",
      "text": "A tenant's written notice may be given by e-mail or through the portal only if the landlord and tenant agreed to deal electronically and the landlord can print and save it. Otherwise give a paper notice.",
      "cite": "RCW 1.80.040(2)-(3); RCW 1.80.070(2)-(3)",
      "quote": "This chapter applies only to transactions between parties each of which has agreed to conduct transactions by electronic means",
      "rowId": "edu-notice-delivery-wa"
    },
    "methods": null,
    "autoRenewal": {
      "text": "Washington has no automatic renewal statute for leases, but a fixed-term tenancy becomes month to month at its end unless the landlord gave a qualifying 60-day notice or the tenant gave 20 days' written notice. A lease may say the tenancy continues month to month after an initial term of six to 12 months.",
      "cite": "RCW 59.18.650(1)(b)-(d), (1)(f)",
      "quote": "Upon the end date of the tenancy of a specified period, the tenancy becomes a month-to-month tenancy",
      "rowId": "lease-end-continuation-wa"
    },
    "coTenant": {
      "rule": "SILENT",
      "text": "No Washington law says whether one tenant's notice to end a month-to-month or week-to-week tenancy ends it for the other tenants too. Before treating the tenancy as ended for everyone, get written notice from every tenant, or each tenant's written agreement.",
      "tenantText": "No Washington law says whether your notice alone ends the tenancy for the other tenants on your lease. Have every tenant who is moving out sign the notice. If a tenant is staying, talk with your landlord first.",
      "cite": "RCW 59.18.200(1)(a)-(b); RCW 59.18.585(1)",
      "quote": "",
      "notes": "Read 2026-12-10, chapter 59.18 whole (app.leg.wa.gov). RCW 59.18.200(1)(a): a periodic tenancy 'shall end by written notice of 20 days or more, preceding the end of any of the months or periods of tenancy, given by the tenant to the landlord' (the page shows the version effective January 1, 2028 with the same tenant sentence); (1)(b) armed forces shorter notice. Keyword search (co-tenant, cotenant, one or more tenants, each tenant, more than one tenant, remaining tenants, all tenants, jointly) of the chapter: RCW 59.18.065 (executed copy to 'each tenant who signs'), 59.18.130 ('Each tenant shall pay the rental amount'), 59.18.585(1) (lock change on a court order excluding 'one or more cotenants'; 'This section does not release a cotenant, other than a household member who is the victim ... from liability'). None says whether one tenant's notice ends the tenancy for the others."
    }
  },
  "WI": {
    "monthly": {
      "text": "A tenant ends a month-to-month tenancy by written notice given at least 28 days before the end of a rental period; the tenancy can end only at the end of a rental period. The notice must say the tenant intends to end the tenancy and give the end date. A notice with a wrong date is generally effective on the first date that would have been proper. The tenancy also ends without this notice if the parties expressly agreed on another way to end it (proved by clear and convincing evidence), or if the tenant surrenders the unit and the landlord accepts.",
      "tenantText": "You end a month-to-month rental with written notice given at least 28 days before the end of a rental period; the rental can end only at the end of a rental period. Your notice must say you intend to end the rental and give the end date. A notice with a wrong date generally takes effect on the first date that would have been correct. The rental also ends without this notice if you and your landlord expressly agreed on another way to end it (proved by clear and convincing evidence), or if you give up the unit and your landlord accepts it.",
      "days": 28,
      "align": "PERIOD_END",
      "cite": "Wis. Stat. § 704.19(2)(a)-(b), (3), (4), (5)",
      "quote": "A periodic tenancy can be terminated by notice under this section only at the end of a rental period.",
      "rowId": "edu-termination-notice-wi"
    },
    "weekly": {
      "text": "Where rent is paid more often than monthly, such as weekly, written notice of at least one full rental period is enough, and the tenancy ends at the end of a rental period.",
      "tenantText": "If rent is paid more often than monthly, such as weekly, written notice of at least one full rental period is enough, and the rental ends at the end of a rental period.",
      "periods": 1,
      "align": "PERIOD_END",
      "cite": "Wis. Stat. § 704.19(2)(b)1., (3)",
      "quote": "If rent is payable on a basis less than monthly, notice at least equal to the rent-paying period is sufficient",
      "rowId": "periodic-tenancy-notice-wi"
    },
    "fixedTermEnd": {
      "text": "No Wisconsin statute requires a tenant to give notice to leave at the end of a fixed-term lease. If the lease renews itself unless the tenant gives notice, that clause can't be enforced against the tenant unless the landlord first sends the tenant a separate written reminder of it in the time the law sets.",
      "tenantText": "Wisconsin law doesn't require you to give notice to leave at the end of a fixed-term lease. If your lease renews itself unless you give notice, your landlord can't hold you to that unless the landlord first sends you a separate written reminder of it within the time the law sets.",
      "required": "LEASE",
      "cite": "Wis. Stat. § 704.15",
      "rowId": "edu-auto-renewal-wi"
    },
    "writing": {
      "required": true,
      "text": "A tenant's notice ending a month-to-month or other periodic tenancy must be in writing, formal or informal, and must say the tenant intends to end the tenancy and the end date.",
      "cite": "Wis. Stat. § 704.19(2)(a), (4)",
      "quote": "Notice must be in writing, formal or informal, and substantially inform the other party to the landlord-tenant relation of the intent to terminate the tenancy and the date of termination.",
      "rowId": "edu-written-notice-required-wi"
    },
    "electronic": {
      "status": "BY_AGREEMENT",
      "text": "An e-mail or portal notice is not one of the ways Wisconsin law lists for a tenant's notice. It counts only if the lease expressly allows ending the tenancy that way, or if the landlord actually received it and the tenant can prove that clearly. A written notice handed to the landlord or the landlord's agent, or sent by registered or certified mail, is the safe course.",
      "cite": "Wis. Stat. §§ 704.19(2)(a)1., 704.21(2), (5); § 704.10; §§ 137.13(2), 137.12(2r)(b)",
      "quote": "If notice is not properly given by one of the methods specified in this section, but is actually received by the other party, the notice is deemed to be properly given; but the burden is upon the party alleging actual receipt to prove the fact by clear and convincing evidence.",
      "rowId": "edu-actual-notice-method-wi"
    },
    "methods": {
      "text": "A tenant's notice must be given by one of these: handing a copy to the landlord, or to anyone who has been receiving rent or managing the property as the landlord's agent; leaving a copy at the landlord's home with a competent family member at least 14 who is told what it says; handing a copy to a competent person apparently in charge of the landlord's regular place of business or where rent is paid; registered or certified mail to the landlord's (or the agent's) last-known address; or serving the landlord like a summons. A notice not given one of these ways still counts if the landlord actually received it and that can be proved clearly and convincingly.",
      "tenantText": "Give your notice one of these ways: hand a copy to your landlord, or to anyone who has been collecting rent or managing the property for the landlord; leave a copy at the landlord's home with a capable family member aged at least 14 and tell them what it says; hand a copy to a capable person who appears to be in charge at the landlord's usual place of business or where rent is paid; send it by registered or certified mail to the landlord's (or the agent's) last known address; or have it formally served on the landlord like a court summons. A notice not given one of these ways still counts if your landlord actually received it and that can be proved clearly and convincingly.",
      "cite": "Wis. Stat. § 704.21(2)(a)-(d), (5)",
      "quote": "Notice by the tenant or a person in the tenant's behalf must be given under this chapter by one of the following methods:",
      "rowId": "edu-actual-notice-method-wi"
    },
    "autoRenewal": {
      "text": "A lease clause that renews or extends the lease unless the tenant gives notice can't be enforced against the tenant unless the landlord gives the tenant a separate written notice calling attention to it, served by a method the law allows, at least 15 but not more than 30 days before the tenant's deadline to give notice. A state consumer rule counts the same 15-to-30-day window back from the renewal's effective date; sending a reminder within both windows meets both.",
      "cite": "Wis. Stat. § 704.15; Wis. Admin. Code ATCP § 134.09(3)",
      "quote": "is not enforceable against the tenant unless the lessor, at least 15 days but not more than 30 days prior to the time specified for the giving of such notice to the lessor, gives to the tenant written notice in the same manner as specified in s. 704.21 calling the attention of the tenant to the existence of the provision",
      "rowId": "auto-renewal-wi"
    },
    "coTenant": {
      "rule": "SILENT",
      "text": "No Wisconsin law says whether one tenant's notice to end a month-to-month or week-to-week tenancy ends it for the other tenants too. Before treating the tenancy as ended for everyone, get written notice from every tenant, or each tenant's written agreement. A notice you give to one tenant counts as given to all of them, but the law doesn't say the same about a notice one tenant gives you.",
      "tenantText": "No Wisconsin law says whether your notice alone ends the tenancy for the other tenants on your lease. Have every tenant who is moving out sign the notice. If a tenant is staying, talk with your landlord first. A notice your landlord gives to one tenant counts as given to all of you.",
      "cite": "Wis. Stat. § 704.19(2); § 704.21(2), (4)",
      "quote": "",
      "notes": "Read 2026-12-10, chapter 704 whole (docs.legis.wisconsin.gov PDF). § 704.19(2)(a): a periodic tenancy 'can be terminated by either the landlord or the tenant only by giving to the other party written notice complying with this section' unless another method was expressly agreed and proved, surrender, or sub. (6). § 704.21(4) 'NOTICE TO ONE OF SEVERAL PARTIES. If there are 2 or more landlords or 2 or more cotenants of the same premises, notice given to one is deemed to be given to the others also.' That rule settles RECEIPT (a notice given to one cotenant, or by a tenant to one of several landlords, counts as given to all); it does not say whether a notice given BY one cotenant binds or ends the tenancy of the others, so the giving question stays SILENT (for the courts). Keyword search (co-tenant, cotenant, one or more tenants, each tenant, more than one tenant, remaining tenants, all tenants, jointly) of the chapter: also § 704.16 (DV: 'his or her tenancy' ends; co-tenants not addressed)."
    }
  },
  "WV": {
    "monthly": {
      "text": "A month-to-month tenancy may be ended by notice given at least one full rental month before the end of a rental month; the tenancy ends at the end of that month. Give it in writing. The lease may fix a different notice period, or say no notice is needed. A year-to-year tenancy needs written notice at least three months before the end of a year.",
      "tenantText": "A month-to-month rental can be ended by notice given at least one full rental month before the end of a rental month; the rental ends at the end of that month. Give it in writing. Your lease can set a different notice period, or say no notice is needed. A year-to-year rental needs written notice at least three months before the end of a year.",
      "periods": 1,
      "align": "PERIOD_END",
      "cite": "W. Va. Code § 37-6-5",
      "quote": "A periodic tenancy, in which the period is less than one year, may be terminated by like notice, or by notice for one full period before the end of any period.",
      "rowId": "edu-termination-notice-wv"
    },
    "weekly": {
      "text": "A week-to-week tenancy may be ended by notice given at least one full rental week before the end of a rental week; the tenancy ends at the end of that week. Give it in writing. The lease may fix a different notice period, or say no notice is needed.",
      "tenantText": "A week-to-week rental can be ended by notice given at least one full rental week before the end of a rental week; the rental ends at the end of that week. Give it in writing. Your lease can set a different notice period, or say no notice is needed.",
      "periods": 1,
      "align": "PERIOD_END",
      "cite": "W. Va. Code § 37-6-5",
      "quote": "This section shall not apply where, by special agreement, some other period of notice is fixed, or no notice is to be given",
      "rowId": "edu-termination-notice-wv"
    },
    "fixedTermEnd": {
      "text": "No notice is needed from either side to end a lease whose term ends on a set date, unless the lease says otherwise.",
      "tenantText": "No notice is needed from either side to end a lease that ends on a set date, unless your lease says otherwise.",
      "required": false,
      "cite": "W. Va. Code § 37-6-5",
      "quote": "nor shall notice be necessary from or to a tenant whose term is to end at a certain time",
      "rowId": "edu-holdover-wv"
    },
    "writing": {
      "text": "Notice ending a year-to-year tenancy must be in writing. For a month-to-month or week-to-week tenancy the law calls for 'like notice' or notice of one full period without saying 'in writing'; give it in writing to be safe. A lease cannot replace a written notice with a spoken one.",
      "cite": "W. Va. Code § 37-6-5",
      "quote": "A tenancy from year to year may be terminated by either party giving notice in writing to the other",
      "rowId": "edu-written-notice-required-wv"
    },
    "electronic": {
      "status": "BY_AGREEMENT",
      "text": "A tenant's notice may be given by e-mail or through the portal only if the landlord and tenant agreed to deal electronically and the landlord can print or save it. Otherwise give it on paper to the owner or the owner's agent.",
      "cite": "W. Va. Code §§ 39A-1-5(b)-(c), 39A-1-8(a), (c); § 39A-2-11(2)(B)",
      "quote": "This article applies only to transactions between parties, each of which has agreed to conduct transactions by electronic means.",
      "rowId": "edu-actual-notice-method-wv"
    },
    "methods": {
      "text": "A tenant's notice may be served on anyone who owns the property in whole or in part at the time, or on the owner's agent, or as the common law allows.",
      "tenantText": "You can deliver your notice to anyone who owns all or part of the property at the time, or to the owner's agent, or in other ways the courts have long accepted.",
      "cite": "W. Va. Code § 37-6-5",
      "quote": "When it is by the tenant, it may be served upon anyone who at the time owns the premises in whole or in part, or the agent of such owner, or according to the common law.",
      "rowId": "edu-notice-delivery-wv"
    },
    "autoRenewal": null,
    "coTenant": {
      "rule": "SILENT",
      "text": "No West Virginia law says whether one tenant's notice to end a month-to-month or week-to-week tenancy ends it for the other tenants too. Before treating the tenancy as ended for everyone, get written notice from every tenant, or each tenant's written agreement.",
      "tenantText": "No West Virginia law says whether your notice alone ends the tenancy for the other tenants on your lease. Have every tenant who is moving out sign the notice. If a tenant is staying, talk with your landlord first.",
      "cite": "W. Va. Code § 37-6-5",
      "quote": "",
      "notes": "Read from the durable official corpus built from code.wvlegislature.gov 2026-11-20 (chapters 37 and 55). § 37-6-5: 'A periodic tenancy, in which the period is less than one year, may be terminated by like notice [in writing], or by notice for one full period before the end of any period ... When it is by the tenant, it may be served upon anyone who at the time owns the premises in whole or in part, or the agent of such owner'; not applicable where a special agreement fixes another period or no notice, 'nor shall notice be necessary from or to a tenant whose term is to end at a certain time.' Keyword search (co-tenant, cotenant, one or more tenants, each tenant, more than one tenant, remaining tenants, all tenants, jointly) of chapters 37 and 55: co-owner (tenant in common, joint tenant) rules only. No co-tenant notice rule."
    }
  },
  "WY": {
    "monthly": {
      "text": "No Wyoming statute sets how much notice a tenant must give to end a month-to-month tenancy; the lease sets it. Without a lease term, the usual practice is one full rental period's notice, ending at the end of a rental period.",
      "tenantText": "Wyoming law doesn't set how much notice you must give to end a month-to-month rental; follow what your lease says. If your lease doesn't say, the usual practice is one full rental period's notice, ending at the end of a rental period.",
      "align": "OTHER",
      "cite": "Wyo. Stat. Ann. Titles 1 and 34 (no provision)",
      "rowId": "edu-no-statutory-termination-notice-wy"
    },
    "weekly": {
      "text": "No Wyoming statute sets how much notice a tenant must give to end a week-to-week tenancy; the lease sets it. Without a lease term, the usual practice is one full rental week's notice, ending at the end of a rental week.",
      "tenantText": "Wyoming law doesn't set how much notice you must give to end a week-to-week rental; follow what your lease says. If your lease doesn't say, the usual practice is one full rental week's notice, ending at the end of a rental week.",
      "align": "OTHER",
      "cite": "Wyo. Stat. Ann. Titles 1 and 34 (no provision)",
      "rowId": "edu-no-statutory-termination-notice-wy"
    },
    "fixedTermEnd": {
      "text": "No Wyoming statute requires a tenant to give notice to leave at the end of a fixed-term lease; the lease controls. A lease that has expired is renewed only by a written contract signed by both sides, and a tenant who stays on, even if the landlord accepts rent, is only a tenant by sufferance.",
      "tenantText": "Wyoming law doesn't require you to give notice to leave at the end of a fixed-term lease; follow what your lease says. After the lease ends, it is renewed only by a new written agreement signed by you and your landlord. If you stay on without one, even if your landlord takes your rent, you have no lease and no right to stay.",
      "cite": "Wyo. Stat. Ann. §§ 34-2-128, 34-2-129",
      "quote": "Upon the expiration of a term created by lease, either verbal or written, there shall be no implied renewal of the same, for any period of time whatever, either by the tenant holding over or by the landlord accepting compensation or rent for or during any period of such holding over.",
      "rowId": "edu-automatic-renewal-wy"
    },
    "writing": {
      "text": "No Wyoming statute says a tenant's notice ending a tenancy must be in writing; the lease controls. A tenant leaving under the Safe Homes Act must give seven days' written notice stating the reason.",
      "cite": "Wyo. Stat. Ann. § 1-21-1303(a)(ii), (b)(ii)",
      "rowId": "edu-written-notice-required-wy"
    },
    "electronic": {
      "status": "SILENT",
      "text": "No Wyoming statute speaks to how a tenant gives notice to move out, so the lease's notice clause controls. Where the lease calls for written notice, an e-mail or portal notice counts as written only if both sides agreed to deal electronically.",
      "cite": "Wyo. Stat. Ann. §§ 40-21-103, 40-21-105(b)-(c)",
      "rowId": "edu-electronic-notices-wy"
    },
    "methods": null,
    "autoRenewal": {
      "text": "No Wyoming statute regulates automatic renewal clauses in leases. But an expired lease is not renewed by the tenant staying or the landlord accepting rent; it is renewed only by an express written contract signed by both sides. Whether a renewal clause in the original signed lease meets that rule is for the courts, so a short signed renewal addendum before the term ends is the safe course.",
      "cite": "Wyo. Stat. Ann. §§ 34-2-128, 34-2-129",
      "quote": "No lease which shall have expired by its own limitation shall be again renewed except by express contract in writing, signed by the parties thereto",
      "rowId": "edu-automatic-renewal-wy"
    },
    "coTenant": {
      "rule": "SILENT",
      "text": "No Wyoming law says whether one tenant's notice to end a month-to-month or week-to-week tenancy ends it for the other tenants too. Before treating the tenancy as ended for everyone, get written notice from every tenant, or each tenant's written agreement.",
      "tenantText": "No Wyoming law says whether your notice alone ends the tenancy for the other tenants on your lease. Have every tenant who is moving out sign the notice. If a tenant is staying, talk with your landlord first.",
      "cite": "Wyo. Stat. Ann. §§ 1-21-1001 to 1-21-1003, 1-21-1201 to 1-21-1211; Title 34",
      "quote": "",
      "notes": "Read 2026-12-10 (wyoleg.gov Title 1 and Title 34 PDFs). Wyoming has no statute setting a periodic tenancy notice for either side (searches 'month to month', 'periodic tenanc', 'tenancy at will' in both titles: no hits); 1-21-1003 is the 3-day notice to quit before forcible entry and detainer; 1-21-1201(a)(iii) 'Renter' means any person entitled under a rental agreement to occupy a residential rental unit; (a)(v) termination includes 'voluntary termination by mutual agreement of the parties'. Keyword search (co-tenant, cotenant, one or more tenants, each tenant, more than one tenant, remaining tenants, all tenants, jointly) of both titles: co-owner partition rules only. No co-tenant notice rule."
    }
  }
};
