// Deposit return by place (Taylor, 2026-12-04): when the statement and any
// refund are due, how they must go, what the statement must include, and what
// a late or missing one costs. Everything here warns; nothing blocks
// (Taylor, 2026-12-04). The research table is docs/deposit-return-research.md:
// each rule was read from the statute itself on 2026-12-04, except AL, AR, GA,
// IN, LA, MS, NJ, NM and TN and the three places with no statute (PR, VI, AS),
// which come from their VERIFIED library rows (AR, GA, MS, TN and VI re-read
// on Lexis 2026-11-30); re-read those statutes before turning any of them into
// more than a reminder.
//
// A deadline is one or more `due` alternatives. Each counts `days` (or
// business days, or months) from the latest of its `from` dates (or the
// earliest, with `startAt: "earlier"`); several alternatives combine with
// `pick` ("later" by default). The dates:
//   END        the tenancy ended (the Move-out card's dates)
//   POSSESSION the tenant moved out and gave possession back
//   DEMAND     the tenant asked for the deposit (Settlement card)
//   ADDRESS    the tenant's forwarding address arrived (Settlement card)
//   NOTICE     a first-step notice was sent (Settlement card; `notice` names it)

const DATE_LABELS = {
  END: "the end of the tenancy",
  POSSESSION: "the move-out date",
  DEMAND: "the date the tenant asked for the deposit",
  ADDRESS: "the date the forwarding address arrived",
  NOTICE: "the date the notice was sent",
  NEW_TENANT: "the day a new tenant moved in",
};

const MAIL = { FIRST_CLASS: "first-class mail", CERTIFIED: "certified mail", CERTIFIED_RETURN_RECEIPT: "certified mail, return receipt", OTHER: "other mail" };

const RULES = {
  AL: { due: [{ days: 60, from: ["END", "POSSESSION"] }], method: { text: "Mail it; first-class mail to the forwarding address the tenant gave in writing is enough (else the last known address or the rental)." }, statement: ["The refund, or an itemized list of deductions with the balance"], penalty: "Missing the 60 days costs double the original deposit.", cite: "Ala. Code § 35-9A-201" },
  AK: { maxRent: 2000, due: [{ days: 30, from: ["END", "POSSESSION"] }], shortIf: { days: 14, when: "NOTICE_GIVEN_NO_DAMAGE", text: "14 days when a proper written notice ended the tenancy and nothing is kept for damage" }, method: { mail: ["FIRST_CLASS", "CERTIFIED", "CERTIFIED_RETURN_RECEIPT"], text: "Alaska requires mailing it to the tenant's last known address." }, statement: ["Accrued rent and damages, itemized, with the amount due", "The pet deposit accounted for separately, used only for pet damage"], penalty: "Willfully failing costs up to twice the amount withheld.", note: "Applies only where the rent is $2,000 a month or less.", cite: "AS 34.03.070" },
  AZ: { due: [{ days: 14, unit: "business", from: ["END", "POSSESSION", "DEMAND"] }], method: { text: "First-class mail to the tenant's last known place of residence, unless the tenant arranged otherwise in writing." }, statement: ["Every deduction itemized, with the amount due the tenant"], penalty: "The money due plus twice the amount wrongfully withheld.", note: "The tenant has 60 days after mailing to dispute the list.", cite: "A.R.S. § 33-1321" },
  AR: { due: [{ days: 60, from: ["END", "POSSESSION"] }], method: { text: "First-class mail to the last known address counts; keep proof of mailing." }, statement: ["A written, itemized notice of each deduction, with the balance"], penalty: "Twice the amount wrongfully withheld, plus costs and attorney fees; only the amount and costs if the mistake happened despite reasonable procedures, or the amount was disputed in good faith.", note: "Doesn't apply to an individual owning 5 or fewer units who manages them without a paid manager.", cite: "Ark. Code § 18-16-305" },
  CA: { due: [{ days: 21, from: ["POSSESSION"] }], method: { text: "Personal delivery or first-class mail, to the address the tenant gave, else the vacated unit. If the deposit or rent was paid electronically, return it electronically." }, email: "only if you and the tenant agreed to it", statement: ["The itemized basis and amount of each deduction", "Copies of receipts, invoices or bills for each repair; your own work with the time spent and the hourly rate", "Photos after move-out, before and after the repairs", "Not needed under $125 in repairs and cleaning, unless the tenant asks within 14 days"], payee: "ALL", penalty: "Bad faith costs up to twice the deposit, plus actual damages.", note: "A repair not done in 21 days: a good-faith estimate now, and the receipts within 14 days of finishing it.", cite: "Civ. Code § 1950.5" },
  CO: { due: [{ days: 30, from: ["END", "POSSESSION"] }], leaseDays: { max: 60 }, method: { text: "To the last known address or any e-mail address you know of; a refund by mail, or by secure electronic transfer with the tenant's consent." }, email: "counts", statement: ["The exact reasons for keeping any part", "On the tenant's written request, within 14 days: the photos, inspection reports, receipts, invoices or estimates behind it"], penalty: "You lose the right to keep any of it, and owe three times the amount wrongfully withheld plus attorney fees.", note: "A refund that comes back is held at least a year and paid within 15 days of the tenant's request.", cite: "C.R.S. § 38-12-103" },
  CT: { due: [{ days: 21, from: ["END"] }, { days: 15, from: ["ADDRESS"] }], method: { text: "Delivered to the tenant's forwarding address." }, statement: ["The nature and amount of each damage, itemized"], interest: "Accrued interest is paid with the deposit.", penalty: "Twice the deposit; only the interest missing: $10 or twice the interest.", cite: "Conn. Gen. Stat. § 47a-21(d)" },
  DE: { due: [{ days: 20, from: ["END"] }], method: { text: "To the address in the lease, or the forwarding address the tenant gave in writing." }, statement: ["Each damage itemized, with the estimated cost of repairing it"], penalty: "Double the amount wrongfully withheld; no list in time means nothing is due for damage.", note: "The tenant has 10 days after receiving the payment to object in writing.", cite: "25 Del. C. § 5514" },
  DC: { due: [{ days: 45, from: ["END"] }], notice: { label: "Notice of intent to withhold sent on", then: 30, text: "Within 45 days, refund it, or send a notice of intent to withhold (personally or by certified mail); then refund the balance with the statement within 30 days of that notice." }, method: { mail: ["CERTIFIED", "CERTIFIED_RETURN_RECEIPT"], hand: true, text: "The notice goes personally or by certified mail to the last known address." }, email: "for the notice of unpaid amounts, to a forwarding e-mail the tenant gave", statement: ["Each repair or other use itemized, with its cost", "For unpaid amounts: photos or other documents, the tenant's right to dispute within 30 days, and how to reach you", "The interest rate for each 6-month period of the tenancy"], interest: "Interest is paid with the deposit.", penalty: "The tenant is presumed owed the whole deposit and interest; three times it for bad faith.", cite: "14 DCMR §§ 308-309; D.C. Code § 42-3502.17(e)" },
  FL: { due: [{ days: 15, from: ["END"] }], withDeductions: { days: 30, notice: true }, notice: { label: "Notice of intention to impose a claim sent on", then: 30, text: "Nothing kept: the deposit back within 15 days. Anything kept: the statute's notice of intention within 30 days, by certified mail; the tenant has 15 days to object; then the balance within 30 days of the notice." }, method: { mail: ["CERTIFIED", "CERTIFIED_RETURN_RECEIPT"], text: "Florida requires the notice to go by certified mail to the last known mailing address (or by e-mail only with the statute's signed e-mail addendum)." }, email: "only with the statute's signed e-mail addendum", statement: ["The statute's notice of intention, with the amount and the reason"], penalty: "A late notice forfeits any claim on the deposit.", cite: "Fla. Stat. § 83.49(3)" },
  GA: { due: [{ days: 30, from: ["POSSESSION"] }], method: { mail: ["FIRST_CLASS", "CERTIFIED", "CERTIFIED_RETURN_RECEIPT"], text: "First-class mail to the tenant's last known address counts as delivered." }, statement: ["The exact reasons for keeping any part", "The move-out damage list (inspected within 3 business days), signed by both or with the tenant's written dissent"], penalty: "You lose the right to keep any of it, and owe three times the amount wrongfully withheld plus attorney fees; only the amount if you show it was an honest mistake despite procedures meant to prevent it.", note: "A natural person owning 10 or fewer units without a paid manager is exempt from the lists and the penalty, not the 30 days.", cite: "O.C.G.A. §§ 44-7-34, 44-7-35" },
  GU: { due: [{ days: 14, from: ["END"] }], method: { text: "Mail it by the 14th day and get acceptable proof of mailing from the Post Office, or have the tenant acknowledge it." }, statement: ["The reasons for keeping any part", "Cleaning and repair costs itemized, with copies of receipts (estimates if not repaired yet)"], penalty: "Wrongful and willful: up to three times the amount kept.", cite: "21 GCA § 48201" },
  HI: { due: [{ days: 14, from: ["END"] }], method: { text: "Mailed to an address the tenant gave, with proof of mailing postmarked by the 14th day, or acknowledged by the tenant." }, statement: ["The particulars and grounds for keeping any part", "Estimates or invoices for materials and services, receipts for cleaning"], penalty: "Late or without the evidence, you may keep none of it.", cite: "HRS § 521-44" },
  ID: { due: [{ days: 21, from: ["POSSESSION"] }], leaseDays: { max: 30 }, statement: ["A signed statement itemizing each amount kept and its purpose, with a list of what was spent"], penalty: "No added penalty in the statute; whoever wins a suit over it is awarded attorney fees (§ 6-324).", cite: "Idaho Code §§ 6-321, 6-324" },
  IL: { due: [{ days: 30, from: ["END", "POSSESSION"] }], method: { text: "Personal delivery, postmarked mail to the last known address, or e-mail to a verified e-mail address the tenant gave." }, email: "to a verified e-mail address the tenant gave", statement: ["Each damage itemized with its estimated or actual cost", "Paid receipts, or copies (with estimates: the paid receipts within 30 days)", "Your own labor at a reasonable cost", "A cost set in the lease: the lease amount, with a copy of that part of the lease"], penalty: "Twice the deposit, plus costs and attorney fees.", note: "No statement in 30 days: the whole deposit back within 45 days of move-out.", cite: "765 ILCS 710/1" },
  IN: { due: [{ days: 45, from: ["POSSESSION"] }], method: { mail: ["FIRST_CLASS", "CERTIFIED", "CERTIFIED_RETURN_RECEIPT"], text: "Mail the list and a check or money order." }, statement: ["Each damage itemized, with the estimated cost of repairing it"], penalty: "No list means no damage is owed: the amount withheld plus attorney fees.", note: "Not owed until the tenant gives a mailing address in writing.", cite: "Ind. Code §§ 32-31-3-12, -14" },
  IA: { due: [{ days: 30, from: ["END", "ADDRESS"] }], method: { text: "To the tenant's mailing address or as the tenant instructed." }, statement: ["The specific reason for keeping each part"], penalty: "Late, you lose the right to keep any of it; bad faith: up to twice the monthly rent.", cite: "Iowa Code § 562A.12" },
  KS: { due: [{ days: 30, from: ["END", "POSSESSION", "DEMAND"] }], statement: ["Accrued rent and damages, itemized"], penalty: "The amount due plus one and a half times the amount wrongfully withheld.", note: "The balance is due 14 days after the amount is set. No demand in 30 days: mail what's due to the last known address.", cite: "K.S.A. § 58-2550" },
  KY: { noDeadline: "Kentucky sets no deadline. A refund due with nothing owed: send notice of the amount to the last known address; with no reply in 60 days you may keep it.", statement: ["A damage list with the estimated cost of each repair, signed by you and the tenant (or the tenant's signed dissent)"], penalty: "Without the separate account and both damage lists, you may keep none of it.", cite: "KRS § 383.580" },
  LA: { due: [{ months: 1, from: ["END"] }], statement: ["What was kept and why, itemized"], penalty: "Willful: the amount plus $300 or twice it, whichever is more; no refund 30 days after a written demand counts as willful. The court may award attorney fees to whoever wins.", note: "The statement may follow 15 days later, but the money is due in a month: send both together. The deadline doesn't apply when the tenant abandoned the place without the required notice or before the lease ended.", cite: "La. R.S. 9:3251-3253" },
  ME: { due: [{ days: 30, from: ["END", "POSSESSION"] }], atWill: { days: 21 }, leaseDays: { max: 30 }, method: { text: "Mailing it to the last known address counts." }, statement: ["The reasons for keeping any part, itemized"], penalty: "Late, you lose the right to keep any of it. Wrongfully kept: twice that amount plus attorney fees and costs, once the tenant gives 7 days' notice of a suit.", cite: "14 M.R.S. §§ 6033, 6034" },
  MD: { due: [{ days: 45, from: ["END"] }], method: { mail: ["FIRST_CLASS", "CERTIFIED", "CERTIFIED_RETURN_RECEIPT"], text: "Maryland requires the list of damages by first-class mail to the last known address." }, statement: ["Each damage claimed, with an itemized cost"], interest: "Interest is paid with the deposit.", penalty: "Late, you lose the right to keep any for damage; up to three times the amount plus attorney fees.", cite: "Md. Code, Real Prop. § 8-203" },
  MA: { due: [{ days: 30, from: ["END"] }], statement: ["Each damage and the repair it needs, in precise detail", "Sworn to under the pains and penalties of perjury", "Estimates, bills, invoices or receipts for each cost"], interest: "Interest is paid with the deposit.", penalty: "You lose the right to keep any of it; three times the amount due plus interest and attorney fees.", cite: "G.L. c. 186, § 15B" },
  MI: { due: [{ days: 30, from: ["POSSESSION"] }], method: { mail: ["FIRST_CLASS", "CERTIFIED", "CERTIFIED_RETURN_RECEIPT"], text: "Michigan requires mailing the notice of damages, with a check or money order (or an electronic transfer within 10 days)." }, statement: ["Each damage itemized, with its estimated repair cost and how it's assessed", "The required statement in 12-point bold, 4 points larger than the rest"], requiredText: "You must respond to this notice by mail within 7 days after receipt of the notice of damages, otherwise you will forfeit the amount claimed for damages.", penalty: "Not following the rules for keeping it waives every damage claimed, and you owe the tenant double the amount kept.", note: "If the tenant disputes the damages in time, you may keep the disputed part only with a court judgment: within 45 days after occupancy ends, sue for it or return the balance (unless the tenant gave no forwarding address, didn't answer the notice, agreed in writing, or the claim is only unpaid rent).", cite: "MCL §§ 554.609, 554.613" },
  MN: { due: [{ days: 21, from: ["END", "ADDRESS"] }], method: { text: "First-class mail, postage prepaid, with your return address, counts." }, statement: ["The specific reason for keeping each part"], interest: "1% simple interest a year is paid with the deposit.", penalty: "The amount plus interest; bad faith: up to $500.", cite: "Minn. Stat. § 504B.178" },
  MS: { due: [{ days: 45, from: ["END", "POSSESSION", "DEMAND"] }], statement: ["Each amount kept, itemized in a written notice"], penalty: "Bad faith: up to $200 on top of actual damages.", cite: "Miss. Code § 89-8-21" },
  MO: { due: [{ days: 30, from: ["END"] }], method: { text: "Mailing it to the last known address counts." }, statement: ["Each damage itemized", "For carpet cleaning under the lease: the receipt"], penalty: "Twice the amount wrongfully withheld.", cite: "RSMo § 535.300" },
  MT: { due: [{ days: 30, from: ["END", "POSSESSION"], startAt: "earlier" }], shortIf: { days: 10, when: "NO_DEDUCTIONS", text: "10 days when there's no damage, cleaning or unpaid rent, and the tenant shows no utilities are unpaid" }, method: { text: "To the new address the tenant gave, else the last known address." }, statement: ["Rent due and the damage and cleaning charges, listed"], penalty: "The amount wrongfully withheld; the court may award attorney fees to whoever wins.", cite: "MCA §§ 70-25-202, 70-25-204" },
  NE: { due: [{ days: 14, from: ["END"] }], method: { text: "Delivered or mailed; with no address from the tenant, first-class mail to the last known address." }, statement: ["The amount not returned, itemized"], penalty: "Willful: also one month's rent or twice the deposit, whichever is less.", cite: "Neb. Rev. Stat. § 76-1416" },
  NV: { due: [{ days: 30, from: ["END"] }], method: { text: "Handed over where rent is paid, or mailed to the present or last known address." }, statement: ["An itemized, written accounting of the deposit"], penalty: "Up to the whole deposit again.", cite: "NRS § 118A.242" },
  NH: { due: [{ days: 30, from: ["END"] }], statement: ["Each damage itemized with the nature of the repair", "Evidence each repair was or will be done: receipts, estimates, bills or invoices", "Rent or other charges itemized with the period"], interest: "Interest is paid with the deposit (held a year or more).", penalty: "Twice the deposit.", cite: "RSA 540-A:7" },
  NJ: { due: [{ days: 30, from: ["END"] }], method: { mail: ["CERTIFIED", "CERTIFIED_RETURN_RECEIPT"], hand: true, text: "New Jersey requires personal delivery, registered or certified mail." }, statement: ["The interest and each deduction itemized"], interest: "The tenant's share of the interest is paid with the deposit.", penalty: "Double the amount due, plus full costs; attorney fees at the court's discretion.", note: "Counts from the end of the lease, not move-out. Shorter times: 5 business days after a tenant is displaced by fire, flood, condemnation or evacuation, and 15 business days after a domestic violence lease termination, each held for the tenant to collect.", cite: "N.J.S.A. § 46:8-21.1" },
  NM: { due: [{ days: 30, from: ["END", "POSSESSION"] }], method: { text: "Mailing it to the last known address counts." }, statement: ["Each deduction itemized, with the balance"], penalty: "Late, you lose the right to keep any of it and pay the tenant's attorney fees; bad faith adds $250.", cite: "NMSA § 47-8-18" },
  NY: { due: [{ days: 14, from: ["POSSESSION"] }], statement: ["The basis for each amount kept, itemized"], penalty: "Late, you lose the right to keep any of it; willful: up to twice the deposit.", cite: "Gen. Oblig. Law § 7-108(1-a)" },
  NC: { due: [{ days: 30, from: ["END", "POSSESSION"] }], notice: { label: "Interim accounting sent on", extendTo: 60, text: "If the claim can't be settled in 30 days, an interim accounting by then and the final one within 60 days." }, method: { text: "Mailed or delivered." }, statement: ["Each damage itemized"], penalty: "Willfully missing it forfeits the right to keep any of it; the tenant's damages, and attorney fees for willful noncompliance.", cite: "G.S. §§ 42-52, 42-55" },
  ND: { due: [{ days: 30, from: ["END", "POSSESSION"] }], method: { text: "Delivered or mailed to the last address the tenant gave." }, statement: ["How each amount kept was applied, itemized", "The amount still owed you, or the refund due"], interest: "Interest is paid with the deposit (not if the tenant stayed under 9 months).", penalty: "Three times the amount withheld without reason.", cite: "N.D.C.C. § 47-16-07.1" },
  OH: { due: [{ days: 30, from: ["END", "POSSESSION"] }], statement: ["Each deduction itemized and identified"], interest: "5% a year on the part above $50 or a month's rent, if the tenant stayed 6 months or more.", penalty: "The amount due plus the same again, and attorney fees.", cite: "R.C. § 5321.16" },
  OK: { due: [{ days: 45, from: ["END", "POSSESSION", "DEMAND"] }], method: { mail: ["CERTIFIED_RETURN_RECEIPT"], hand: true, text: "Oklahoma requires mail, return receipt requested, or in person." }, statement: ["Rent and damages, itemized"], penalty: "The deposit and any prepaid rent.", note: "No written demand within 6 months of the end: the deposit is yours.", cite: "41 O.S. § 115" },
  OR: { due: [{ days: 31, from: ["END", "POSSESSION"] }], method: { mail: ["FIRST_CLASS", "CERTIFIED", "CERTIFIED_RETURN_RECEIPT"], hand: true, text: "Personal delivery or first-class mail. An electronic refund only if an addendum signed after move-in allows it." }, statement: ["The specific basis of each claim", "Separate accountings for the deposit and any prepaid rent"], penalty: "Twice the amount withheld.", email: "with a signed e-mail addendum made after the tenant moved in (ORS 90.155(1)(d))", cite: "ORS § 90.300" },
  PA: { due: [{ days: 30, from: ["END", "POSSESSION"], startAt: "earlier" }], statement: ["A written list of damages"], penalty: "Late, you lose the right to keep any of it; double the amount wrongfully kept.", note: "If the tenant gave no new address in writing, you aren't liable under the deposit law.", cite: "68 P.S. § 250.512" },
  RI: { due: [{ days: 20, from: ["END", "POSSESSION", "ADDRESS"] }], statement: ["Unpaid rent, cleaning, trash removal and damage, itemized"], penalty: "The amount due plus twice the amount wrongfully withheld, and attorney fees.", cite: "R.I. Gen. Laws § 34-18-19" },
  SC: { due: [{ days: 30, from: ["END", "POSSESSION", "DEMAND"] }], statement: ["Every deduction itemized"], penalty: "Three times the amount wrongfully withheld, plus attorney fees.", cite: "S.C. Code § 27-40-410" },
  SD: { due: [{ days: 21, from: ["END", "ADDRESS"] }], statement: ["The specific reason for keeping each part", "If asked: an itemized accounting within 45 days"], penalty: "Late, you lose the right to keep any of it; bad faith: up to $200.", cite: "SDCL § 43-32-24" },
  TN: { noDeadline: "Tennessee sets no deadline in its 17 Act counties (a refund due: notice of the amount to the last known address; no reply in 60 days and you may keep it), and has no deposit statute elsewhere, where your lease's return clause sets the time.", statement: ["In the Act counties: a damage list with estimated repair costs, signed or disputed"], penalty: "In the Act counties, without the separate account and the damage list you may keep none of it.", cite: "Tenn. Code § 66-28-301" },
  TX: { due: [{ days: 30, from: ["POSSESSION"] }], method: { text: "Mail postmarked by the 30th day counts." }, email: "if you and the tenant have e-mailed each other before", statement: ["A written description and itemized list of every deduction"], penalty: "Bad faith: $100 plus three times the amount withheld, plus attorney fees.", note: "Not owed until the tenant gives a written forwarding address.", cite: "Tex. Prop. Code § 92.103-.109" },
  UT: { due: [{ days: 30, from: ["POSSESSION"] }], method: { text: "Mailed or delivered to the last known address, or electronically by a means the renter gave." }, email: "by a means the renter gave you", statement: ["Each deduction itemized and explained", "The balance of the deposit and of any prepaid rent"], penalty: "After the renter's notice, the whole deposit, prepaid rent and $100.", cite: "Utah Code § 57-17-3" },
  VT: { due: [{ days: 14, from: ["POSSESSION"] }], method: { text: "Handed over or mailed to the last known address." }, statement: ["Each deduction itemized"], penalty: "Late, you lose the right to keep any of it; willful: double, plus attorney fees.", note: "60 days for a seasonal rental that isn't a primary residence.", cite: "9 V.S.A. § 4461" },
  VA: { due: [{ days: 45, from: ["END", "POSSESSION"] }], notice: { label: "Notice that a contractor is needed sent on", add: 15, text: "Damage over the deposit that needs a contractor: a written notice within the 45 days gives you 15 more days to itemize." }, statement: ["The deposit and every deduction, itemized, with any amount due"], payee: "ALL", penalty: "Willful: the deposit, damages and attorney fees.", note: "No forwarding address: hold it; after a year, it can go to the State Treasurer.", email: "if the lease provides for e-mailed notices and the tenant hasn't asked for paper; keep proof it was sent (§ 55.1-1202)", cite: "Va. Code § 55.1-1226" },
  WA: { due: [{ days: 30, from: ["END", "POSSESSION"] }], method: { mail: ["FIRST_CLASS", "CERTIFIED", "CERTIFIED_RETURN_RECEIPT"], hand: true, text: "Personal delivery, or first-class mail to the last known address within the 30 days." }, statement: ["A full and specific statement of the basis for keeping any part", "Copies of estimates received or invoices paid; your own work: the materials receipts, time spent and hourly rate"], penalty: "Late or without the documents, the whole deposit; up to twice it if refused intentionally.", note: "No charge for damage not on the move-in checklist.", cite: "RCW 59.18.280" },
  WV: { due: [{ days: 60, from: ["END"] }, { days: 45, from: ["NEW_TENANT"] }], pick: "earlier", notice: { label: "Notice that a contractor is needed sent on", add: 15, text: "Damage over the deposit that needs a contractor: a written notice within the time gives you 15 more days to itemize." }, method: { text: "Personal delivery, or mail to the last known or forwarding address." }, statement: ["Damages and other charges, itemized"], penalty: "Willful: also one and a half times the amount wrongfully withheld.", cite: "W. Va. Code §§ 37-6A-1(7), 37-6A-2" },
  WI: { due: [{ days: 21, from: ["END"] }, { days: 21, from: ["NEW_TENANT"] }], pick: "earlier", method: { text: "Delivered or mailed." }, statement: ["Each item of damage or other claim, with the amount kept for it"], penalty: "Double the amount, plus attorney fees.", note: "Left early: the 21 days run from the lease's end date, or from a new tenant's start if you re-rent sooner. Left after the end date: from the day you learned the tenant left (enter it as the move-out date).", cite: "Wis. Stat. § 704.28; ATCP 134.06" },
  WY: { due: [{ days: 30, from: ["END"] }, { days: 15, from: ["ADDRESS"] }], damageExtra: 30, method: { text: "Delivered or mailed." }, statement: ["Each deduction itemized, with the reason"], penalty: "The whole deposit and court costs.", cite: "Wyo. Stat. § 1-21-1208" },
  PR: { leaseOnly: true, statement: ["Each amount kept and the reason, itemized"], penalty: "The amount kept wrongly, with damages and interest.", cite: "the lease (no deposit statute)" },
  VI: { leaseOnly: true, statement: ["Each deduction, itemized"], penalty: "The amount kept wrongly; 9% interest after a reasonable time.", cite: "the lease (no deposit statute)" },
  AS: { leaseOnly: true, statement: ["Each amount kept and the reason, itemized"], penalty: "The amount kept wrongly.", cite: "the lease (no deposit statute)" },
  MP: { due: [{ days: 10, from: ["POSSESSION"] }], statement: [], penalty: "A fine of up to $1,000.", cite: "4 CMC § 5171" },
};

const DAY = 86400000;
const toDay = (d) => (d ? new Date(new Date(d).toISOString().slice(0, 10) + "T00:00:00Z") : null);
const addDays = (d, n) => new Date(d.getTime() + n * DAY);
const addMonths = (d, n) => {
  const x = new Date(d);
  x.setUTCMonth(x.getUTCMonth() + n);
  return x;
};

// Federal holidays (the cautious count for business days: a state holiday
// beyond these only moves the deadline later).
function nthWeekday(year, month, weekday, n) {
  const first = new Date(Date.UTC(year, month, 1));
  const offset = (weekday - first.getUTCDay() + 7) % 7;
  return new Date(Date.UTC(year, month, 1 + offset + (n - 1) * 7));
}
function lastWeekday(year, month, weekday) {
  const last = new Date(Date.UTC(year, month + 1, 0));
  return new Date(Date.UTC(year, month, last.getUTCDate() - ((last.getUTCDay() - weekday + 7) % 7)));
}
function observed(d) {
  const w = d.getUTCDay();
  return w === 6 ? addDays(d, -1) : w === 0 ? addDays(d, 1) : d;
}
function holidays(year) {
  const fixed = [
    [0, 1],
    [5, 19],
    [6, 4],
    [10, 11],
    [11, 25],
  ].map(([m, d]) => observed(new Date(Date.UTC(year, m, d))));
  return new Set(
    [...fixed, nthWeekday(year, 0, 1, 3), nthWeekday(year, 1, 1, 3), lastWeekday(year, 4, 1), nthWeekday(year, 8, 1, 1), nthWeekday(year, 9, 1, 2), nthWeekday(year, 10, 4, 4)].map((d) => d.toISOString().slice(0, 10)),
  );
}
function addBusinessDays(d, n) {
  let x = d;
  let left = n;
  while (left > 0) {
    x = addDays(x, 1);
    const w = x.getUTCDay();
    if (w !== 0 && w !== 6 && !holidays(x.getUTCFullYear()).has(x.toISOString().slice(0, 10))) left -= 1;
  }
  return x;
}

// The dates a deadline can start from.
function startDates({ lease, moveOut, settlement }) {
  const mo = moveOut || {};
  const moved = toDay(mo.movedOutOn);
  const leaseEnd = lease?.endDate && lease.leaseType !== "MONTH_TO_MONTH" && lease.status !== "MONTH_TO_MONTH" ? toDay(lease.endDate) : null;
  let end = toDay(mo.tenancyEndsOn) || (mo.reason === "TERM_ENDED" ? leaseEnd : null) || moved;
  // Stayed past the end: the tenancy ended when possession came back.
  if (end && moved && moved > end) end = moved;
  return {
    END: end,
    POSSESSION: moved,
    DEMAND: toDay(settlement?.depositDemandedOn),
    ADDRESS: toDay(settlement?.forwardingAddressReceivedOn),
    NOTICE: toDay(settlement?.noticeSentOn),
    NEW_TENANT: toDay(settlement?.newTenantMovedInOn),
  };
}

function countFrom(start, alt, days) {
  if (alt.months) return addMonths(start, alt.months);
  return alt.unit === "business" ? addBusinessDays(start, days) : addDays(start, days);
}

const listWords = (w) => (w.length < 2 ? w.join("") : `${w.slice(0, -1).join(", ")} and ${w[w.length - 1]}`);
const fmt = (d) => d.toISOString().slice(0, 10);
const describeDays = (alt, days) => (alt.months ? `${alt.months} month${alt.months > 1 ? "s" : ""}` : `${days} ${alt.unit === "business" ? "business days" : "days"}`);

// The deadline for the lease's place: { dueOn, rule text, waitingOn, second }.
// figures: computeSettlement's (whether anything is kept, and for damage).
// Tennessee's deposit statute applies only in the 17 counties its
// landlord-tenant act covers (Tenn. Code § 66-28-102(a)); elsewhere the lease's
// return clause governs. Unknown county: the combined text.
const TN_ACT_COUNTIES = ["Anderson", "Blount", "Bradley", "Davidson", "Hamilton", "Knox", "Madison", "Maury", "Montgomery", "Rutherford", "Sevier", "Shelby", "Sullivan", "Sumner", "Washington", "Williamson", "Wilson"];
const countyName = (c) => (c ? String(c).trim().toLowerCase().replace(/\s+county$/, "") : "");
function ruleFor(state, county) {
  const rule = RULES[state];
  if (state !== "TN" || !countyName(county)) return rule;
  if (TN_ACT_COUNTIES.map((c) => c.toLowerCase()).includes(countyName(county))) {
    return { ...rule, noDeadline: "Tennessee's deposit law sets no deadline. A refund due: send notice of the amount to the last known address; with no reply in 60 days you may keep it.", statement: ["A damage list with estimated repair costs, signed by you and the tenant (or the tenant's signed dissent)"], penalty: "Without the separate account and the damage list, you may keep none of it." };
  }
  return { leaseOnly: true, due: [], statement: [], penalty: null, note: `Tennessee's deposit law covers only its 17 landlord-tenant act counties, not ${String(county).trim().replace(/\s+county$/i, "")} County: your lease's return clause sets the time and terms.`, cite: "Tenn. Code § 66-28-102(a)" };
}

function depositReturnDeadline({ state, lease, moveOut, settlement, figures, county = null, leaseDays = leaseReturnDays(lease) }) {
  const rule = ruleFor(state, county);
  if (!rule) return null;
  const dates = startDates({ lease, moveOut, settlement });
  const kept = Number(figures?.totalOwed || 0) > 0 && Number(figures?.depositsHeld || 0) > 0;
  const damage = (figures?.charges || []).some((c) => Number(c.amount) > 0);
  const out = { state, cite: rule.cite, dueOn: null, waitingOn: [], explain: null, second: null, noDeadline: null };

  if (rule.noDeadline) return { ...out, noDeadline: rule.noDeadline };
  if (rule.maxRent && Number(lease?.monthlyRent) > rule.maxRent) return { ...out, noDeadline: `Alaska's deposit law doesn't apply where the rent is over $${rule.maxRent.toLocaleString()} a month (AS 34.03.070(a)): your lease's return clause governs.` };
  let alts = rule.due;
  if (rule.leaseOnly) {
    if (!(Number(leaseDays) > 0)) return { ...out, noDeadline: "No law here sets a deadline: your lease's return clause does. Its number of days isn't on this lease." };
    alts = [{ days: Number(leaseDays), from: ["END", "POSSESSION"] }];
  }

  const atWill = rule.atWill && (lease?.leaseType === "MONTH_TO_MONTH" || lease?.status === "MONTH_TO_MONTH");
  const results = alts.map((alt) => {
    let days = alt.days;
    if (atWill) days = rule.atWill.days;
    else if (rule.leaseDays && Number(leaseDays) > 0) days = Math.min(Number(leaseDays), rule.leaseDays.max);
    if (rule.withDeductions && kept) days = rule.withDeductions.days;
    if (rule.shortIf) {
      const short = rule.shortIf.when === "NO_DEDUCTIONS" ? !kept : Boolean(moveOut?.noticeGivenOn) && !damage;
      if (short) days = rule.shortIf.days;
    }
    if (rule.damageExtra && damage) days += rule.damageExtra;
    const have = alt.from.map((k) => dates[k]);
    const missing = alt.from.filter((k) => !dates[k]);
    let start = null;
    if (alt.startAt === "earlier") {
      const known = have.filter(Boolean);
      start = known.length ? new Date(Math.min(...known)) : null;
    } else start = missing.length ? null : new Date(Math.max(...have));
    return { alt, days, start, missing, dueOn: start ? countFrom(start, alt, days) : null };
  });

  const pickLater = rule.pick !== "earlier";
  const done = results.filter((r) => r.dueOn);
  if (done.length === results.length) {
    out.dueOn = new Date((pickLater ? Math.max : Math.min)(...done.map((r) => r.dueOn)));
  } else if (!pickLater && done.length) {
    out.dueOn = new Date(Math.min(...done.map((r) => r.dueOn)));
  } else {
    out.waitingOn = [...new Set(results.flatMap((r) => r.missing))].map((k) => ({ key: k, label: DATE_LABELS[k] }));
  }

  out.explain = results
    .map((r) => {
      const startWord = r.alt.startAt === "earlier" ? "the earlier of" : r.alt.from.length > 1 ? "the latest of" : "";
      return `${describeDays(r.alt, r.days)} after ${startWord ? `${startWord} ` : ""}${listWords(r.alt.from.map((k) => DATE_LABELS[k]))}`;
    })
    .join(", or ");
  if (results.length > 1) out.explain += pickLater ? ", whichever is later" : ", whichever is sooner";
  if (rule.shortIf) out.explain += ` (${rule.shortIf.text})`;
  if (rule.withDeductions) out.explain = rule.notice.text;
  if (rule.damageExtra) out.explain += `; ${rule.damageExtra} more days when there's damage`;
  if (rule.leaseOnly) out.explain = `${out.explain}, as your lease's return clause says`;
  if (rule.leaseDays && !rule.leaseOnly) out.explain += `; your lease may set a longer time, up to ${rule.leaseDays.max} days`;

  // A first-step notice and what it moves.
  if (rule.notice && (!rule.withDeductions || kept)) {
    const sent = dates.NOTICE;
    const s = { label: rule.notice.label, text: rule.notice.text, sentOn: sent ? fmt(sent) : null, dueOn: null };
    if (sent && rule.notice.then) s.dueOn = fmt(addDays(sent, rule.notice.then));
    if (sent && out.dueOn && rule.notice.add && sent <= out.dueOn) s.dueOn = fmt(addDays(out.dueOn, rule.notice.add));
    if (sent && rule.notice.extendTo && results[0].start) s.dueOn = fmt(addDays(results[0].start, rule.notice.extendTo));
    out.second = s;
  }
  out.dueOn = out.dueOn ? fmt(out.dueOn) : null;
  // The dates this place's deadline reads, so the card asks only for those.
  out.uses = [...new Set(alts.flatMap((a) => a.from))];
  out.consequence = rule.penalty || null;
  return out;
}

// The card's reminders for the place: method, statement, interest, payee,
// e-mail. Pure text; the card shows them beside the deliveries.
function depositReturnGuide(state, county = null) {
  const r = ruleFor(state, county);
  if (!r) return null;
  return {
    state,
    cite: r.cite,
    method: r.method?.text || null,
    requiredMail: r.method?.mail || null,
    handAllowed: r.method?.mail ? Boolean(r.method.hand) : true,
    email: r.email || null,
    statement: r.statement || [],
    requiredText: r.requiredText || null,
    interest: r.interest || null,
    payee: r.payee || null,
    penalty: r.penalty || null,
    note: r.note || null,
    noticeForm: state === "FL",
  };
}

// Warnings on one delivery against the place's rules (never blocks).
function deliveryWarnings(state, d) {
  const r = RULES[state];
  const out = [];
  if (!r || !d) return out;
  if (d.method === "EMAIL" && !r.email) out.push("E-mail doesn't count as delivery under this place's law: mail it or hand it over too.");
  if (d.method === "EMAIL" && r.email && r.email !== "counts") out.push(`E-mail counts here only ${r.email}.`);
  if (r.method?.mail) {
    if (d.method === "HAND" && !r.method.hand) out.push(r.method.text);
    if (d.method === "MAIL" && d.mailService && !r.method.mail.includes(d.mailService)) out.push(r.method.text);
  }
  return out;
}

// Places whose statement must come with receipts, invoices or similar evidence.
const RECEIPT_STATES = ["CA", "GU", "HI", "IL", "MA", "NH", "WA"];

// The days the lease's own return clause sets, when it has one.
const leaseReturnDays = (lease) => {
  const v = Number(lease?.facts?.depositReturnDays);
  return v > 0 ? v : null;
};

module.exports = {
  TN_ACT_COUNTIES, RULES, RECEIPT_STATES, MAIL, DATE_LABELS, depositReturnDeadline, depositReturnGuide, deliveryWarnings, leaseReturnDays, startDates, addBusinessDays };
