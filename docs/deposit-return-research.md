# Deposit return: what each place requires (research table, 2026-12-04)

Research for the deposit return feature (design in `docs/backlog.md`, move-out follow-ups (1) and (2)). Each row was read from the statute itself on 2026-12-04, except where the last column says "row": there the official site was blocked or on Lexis, and the row comes from the place's VERIFIED library rows (AR, GA, MS, TN and VI were re-read on Lexis 2026-11-30). Every rule the app enforces gets its statute read again when it's built (CLAUDE.md). The working notes, with quotes and sources, are in `~/deposit-return-research/findings.md`.

## Statute reads, 2026-12-04 (after the build)

Read against the official text: AL 35-9A-201; AR 18-16-305, -306; GA 44-7-34, -35; IN 32-31-3-12, -14, -16; LA 9:3251-3253; MS 89-8-21; NJ 46:8-21.1; TN 66-28-301; ID 6-321, 6-324; ME 14 §§ 6033, 6034; MT 70-25-202, -204; NC 42-52, 42-55; MI 554.609, 554.613 (2026-12-04, Chrome); OR 90.155, 90.300; VA 55.1-1202, -1226; CT 47a-21. Changes made in `depositReturn.js`: Arkansas counts from the end and possession; Georgia's first-class mail is a safe harbor; penalties added or completed (AR, GA, ID, LA, ME, MT, NC, NJ); Louisiana's abandonment exception and New Jersey's displacement and domestic violence deadlines noted; Oregon and Virginia e-mail conditions. New Mexico 47-8-18 read 2026-12-05 from the official 2026 compilation saved 2026-11-30 (`~/deposit-caps-2026-11-30/NM/`; the site refuses with 403, Chrome too): the deadline and penalties in `depositReturn.js` match (C)-(E), and (A)(1)'s interest is explained in `depositInterest.js`; Michigan 554.613 was read later on 2026-12-04 in Chrome (penalty and the 45-day court rule added). Connecticut's interest rate is the yearly deposit index under § 36a-26.

## What it means for the build

1. **The due date has different triggers in different places.** It may start from the end of the tenancy, from move-out, from the tenant's demand, from receiving a forwarding address, or from the later (or, in PA, MT and WV, the earlier) of several of those. Arizona counts business days. Colorado, Maine and Idaho let the lease set the time within a range. The Settlement card needs two new dates, **forwarding address received** and **tenant asked for the deposit**. With those, the app can work out the due date everywhere, and say which date it's still waiting on.
2. **Some places require a delivery method,** so the method choice warns when it doesn't fit:
   - certified mail: the Florida notice and the D.C. notice of intent;
   - registered or certified mail, or personal delivery: New Jersey;
   - return receipt: Oklahoma;
   - first-class mail: the Maryland list, Georgia and Alaska;
   - Post Office proof of mailing: Guam, and Hawaii's safe harbor.

   The certified-letter receipt upload is offered everywhere, as agreed.
3. **Some places work in two steps.** The card has to show a second deadline:
   - Florida: a notice of intent within 30 days, then the refund 30 days after the notice.
   - D.C.: a notice of intent within 45 days, then the refund within 30 days of it.
   - Illinois: an estimate, then paid receipts within 30 days.
   - California: an estimate, then documents within 14 days of the repair.
   - Virginia and West Virginia: a contractor notice, then 15 more days.
   - North Carolina: an interim accounting at 30 days, then a final one by 60.
   - Wyoming: 30 more days when there's damage.
4. **What goes with the statement varies.** These become the itemized statement's PDF and a checklist on the card:
   - copies of receipts or invoices: CA, GU, HI, IL, MA, NH and WA;
   - photos: CA and D.C.;
   - an estimate of each repair: DE, IN, KY and MI;
   - Massachusetts: sworn under the pains and penalties of perjury;
   - Idaho: signed;
   - Michigan: required wording in 12-point bold;
   - Florida: the statute's notice form;
   - Kentucky and Georgia: a damage list both sides sign (or the tenant dissents in writing), like the hand-delivery receipt.
5. **Interest goes with the refund** in CT, MA, MD, MN, ND, NH, NJ, OH and D.C. New York has a rule for 6 or more units, Illinois for 25 or more units, and Pennsylvania after 2 years. Rates and conditions differ. The settlement already has an interest field, so the card asks for the amount and says where it's owed. Calculating it is a later step.
6. **Several tenants:**
   - California and Virginia: one check payable to all the tenants, unless they all agreed otherwise in writing. Payment by check names every tenant on the lease.
   - Everywhere else: the landlord's choice.
7. **E-mail counts for delivery** in some places:
   - CO: any e-mail the landlord knows of;
   - IL: a verified address the tenant gave;
   - TX: if the two have e-mailed before;
   - UT: by a means the tenant gave;
   - D.C.: the forwarding e-mail, for the unpaid-amount notice;
   - FL: only with the statute's e-mail addendum;
   - CA: only by agreement;
   - OR: to confirm.

   The method choice includes e-mail and warns where it doesn't count.
8. **An electronic refund** is allowed:
   - with the tenant's consent: CO;
   - by agreement: MT;
   - in Michigan, within 10 days of the mailed notice;
   - in Oregon, only with an addendum signed after move-in.

   In California, a deposit paid electronically **must** be returned electronically.
9. **Returned or unclaimed money has its own hold rules** (AR, CO, GA, IA, NE, ND, NH, VA, WV and others). The card notes them when the refund is marked "came back".
10. **No deadline in the statute:** PR, VI and AS have no deposit statute. Tennessee has none outside its 17 Act counties, and Kentucky and Tennessee set no refund deadline at all. Northern Mariana Islands sets 10 days but nothing else. In these places, the lease's own return clause sets the date, and the card shows it from the lease.
11. **No hard stops.** Everything above is a warning or a reminder, as agreed. The penalty column gives the warnings their weight: what a late or incomplete statement costs.

## The table

"End" means the end of the tenancy. "Later of" and "earlier of" are spelled out where the statute uses them.

| Place | Deadline and when it starts | Delivery and address | The statement must include | Interest, several tenants, other | Penalty (short) | Read |
|---|---|---|---|---|---|---|
| AL | 60 days after the end and possession delivered | Mail; to the written forwarding address, else the last known or the rental | Refund, or itemized deductions with the balance | Unclaimed 90 days: forfeited | Late: double the original deposit | read 2026-12-04 (alaleg.gov) |
| AK | 14 days after the end and possession (proper notice given); 30 days if deducting for damage or no notice | **Mail** to the last known address | Itemized rent and damages; pet deposit accounted separately | Only rent of $2,000/month or less | Willful: up to 2x the amount withheld | statute |
| AZ | 14 **business** days after the end, possession and the tenant's demand | First-class mail to the last known residence unless arranged in writing | Itemized deductions with the amount due | Tenant has 60 days to dispute | Amount due + 2x wrongfully withheld | statute |
| AR | 60 days after the end | First-class mail to the last known address counts; keep proof | Itemized notice of each deduction with the balance | Small owners (5 or fewer units, self-managed) exempt; returned: the landlord's after 180 days | 2x wrongfully withheld + fees | read 2026-12-04 (Lexis); start is the end **and** possession |
| CA | 21 days after move-out | Personal delivery or first-class mail; e-mail by agreement; **electronic refund if the deposit was paid electronically** | Itemized basis and amount, **with copies of receipts or invoices and before-and-after photos** (unless $125 or less); own work: time and rate | **One check to all adult tenants** unless all agreed in writing; estimate, then documents within 14 days of repair | Bad faith: up to 2x the deposit | statute |
| CO | 30 days after the end or surrender, whichever is later (the lease may say up to 60) | Mail to the last known address **or any e-mail known**; electronic refund with consent | The exact reasons for each amount kept; documents within 14 days of the tenant's request | Returned refund: hold 1 year | Forfeits the right to withhold; 3x + fees | statute |
| CT | 21 days after the end, or 15 days after the written forwarding address, whichever is later | To the forwarding address | Itemized nature and amount of the damages | **Interest paid with it** | 2x the deposit | statute |
| DE | 20 days after the end | To the lease address or a written forwarding address | Itemized damages with the estimated repair cost of each | Pet deposit used first for pet damage | 2x wrongfully withheld | statute |
| DC | 45 days after the end: refund, or a **notice of intent (personal or certified mail)**; then within 30 days of it, the refund and the statement | Personal delivery or **certified mail**; ask for a forwarding address and e-mail at the end | Itemized repairs and costs; for unpaid amounts, photos or documents and the right to dispute | **Interest** with the rate for each 6-month period | Full deposit and interest; 3x for bad faith | statute |
| FL | 15 days after the end if there's no claim; with a claim, a **notice in the statute's form within 30 days by certified mail** (or e-mail with the addendum), then the balance 30 days after the notice | **Certified mail** to the last known address | The statute's notice: amount and reason | Tenant has 15 days to object | Late notice: forfeits the claim on the deposit | statute |
| GA | 30 days after possession is obtained | **First-class mail** to the last known address | The exact reasons, with the move-out damage list (both sign or the tenant dissents); inspection within 3 business days | Small owners (10 or fewer units, self-managed) exempt from the lists and penalty | Forfeits withholding; 3x + fees | read 2026-12-04 (Lexis); first-class mail is a safe harbor, not required |
| GU | 14 days after the end | Mail with **Post Office proof of mailing** by day 14, or the tenant's acknowledgment | Written reasons; costs itemized **with copies of receipts**, estimates if not yet repaired | | Willful: up to 3x | statute |
| HI | 14 days after the end | Mailed to an address the tenant gave, with proof of mailing | The particulars and grounds, **with invoices, estimates and receipts** | | Late: no right to keep any of it | statute |
| ID | 21 days after surrender (the lease may set up to 30) | Not set | A **signed** statement itemizing each amount and its purpose, with a list of expenditures | | (to read) | statute |
| IL | 30 days after move-out or the end of possession, whichever is later; no statement: the full deposit in 45 days | Personal delivery, postmarked mail, or e-mail to a verified address the tenant gave | Itemized damage with the cost of each, **with paid receipts**; estimates, then receipts within 30 days | Interest for 25+ units; local ordinances (Chicago) add more | 2x the deposit + fees | statute |
| IN | 45 days after occupancy ends (not until the tenant gives a written address) | **Mail** the list and a check or money order | Itemized damages with the estimated cost of each | | No list: deemed no damages; amount + fees | read 2026-12-04 (iga.in.gov) |
| IA | 30 days after the end and the tenant's address or instructions | To the address or per the instructions | The specific reason for each amount kept | No address in a year: the landlord's | Forfeits withholding; bad faith: up to 2x the monthly rent | statute |
| KS | 14 days after the amount is set, at most 30 after the end, possession and demand | Delivered; no demand in 30 days: mail to the last known address | Itemized rent and damages | | Amount + 1.5x | statute |
| KY | **No deadline**; notice of a refund to the last known address, kept if no reply in 60 days | To the last known address | A damage list with the estimated cost of each, **signed by both** (or the tenant's signed dissent) | Only where URLTA was adopted locally | No account or lists: may keep none | statute |
| LA | One month after the lease ends (the statement may follow 15 days later; cautious: both in a month) | To the forwarding address | Itemized: what was kept and why | Not if abandoned without notice | Willful: amount + greater of $300 or 2x | read 2026-12-04 (legis.la.gov); 9:3251(C): not when the tenant abandons |
| ME | Lease: as stated, at most 30 days; at will: 21 days after the end or surrender, whichever is later | Mail to the last known address counts | Itemized reasons, with full payment | | Late: forfeits withholding; (2x: to read) | statute |
| MD | 45 days after the end | **First-class mail** to the last known address for the list | A list of damages with the cost of each | **Interest** (greater of the Treasury rate or 1.5%) | Forfeits; up to 3x + fees | statute |
| MA | 30 days after the end | Not set | Itemized damage in precise detail, **sworn under the pains and penalties of perjury**, with estimates, bills or receipts | **Interest** | Forfeits; **3x** + 5% + fees | statute |
| MI | 30 days after occupancy ends: **mail** the notice | Mail to the forwarding address; electronic refund within 10 days of the notice | Itemized damages with the estimated cost of each; **required wording in 12-point bold** | | (to read) | statute |
| MN | 3 weeks after the end and the tenant's address or instructions | First-class mail with a return address counts | The specific reason for each amount kept | **Interest 1%** | Amount + interest; bad faith: up to $500 | statute |
| MS | 45 days after the end, possession **and** the tenant's demand | Not set | Itemized written notice of each amount kept | | Bad faith: up to $200 | read 2026-12-04 (Lexis) |
| MO | 30 days after the end | Mail to the last known address counts | Itemized damages; carpet-cleaning receipt | Notice of the move-out inspection | 2x wrongfully withheld | statute |
| MT | 30 days after the end or surrender, whichever is earlier; **10 days** if nothing is deducted | To the new address the tenant gave, else the last known; electronic, cash or check | Rent due and damage and cleaning charges | | (to read) | statute |
| NE | 14 days after the end | Delivered or mailed; first-class mail to the last known address | Written itemization of the amount kept | Returned or unclaimed a year: State Treasurer | Willful: + the lesser of 1 month's rent or 2x the deposit | statute |
| NV | 30 days after the end | By hand where rent is paid, or mail to the present or last known address | Itemized written accounting | | Up to 2x the deposit | statute |
| NH | 30 days after the end | Not set | Itemized damages **with evidence each repair was or will be done** (receipts, estimates, invoices) | **Interest** (held a year or more) | 2x the deposit | statute |
| NJ | 30 days after the **lease** ends; 5 business days after a fire or flood displacement | **Personal delivery, registered or certified mail** | Itemized interest and deductions | **Interest**; owner-occupied 2 units or fewer exempt | 2x the net amount + fees | read 2026-12-04 (lis.njleg) |
| NM | 30 days after the lease ends or move-out, whichever is later | Mail to the last known address | Itemized deductions with the balance | | Forfeits; fees; bad faith: $250 | row |
| NY | 14 days after move-out | Not set | Itemized basis for the amount kept | Offer a pre-move-out inspection; interest for 6+ units | Late: forfeits; willful: up to 2x | statute |
| NC | 30 days after the end and possession; an interim accounting then and a final one by 60 if needed | Mail or deliver | Itemized damage | Address unknown: hold 6 months | (to read) | statute |
| ND | 30 days after the end and possession | Delivered or mailed to the last address given | Itemized application with the amount due either way | **Interest** if 9+ months | 3x | statute |
| OH | 30 days after the end and possession | Delivered; the tenant gives an address in writing | Each deduction itemized | **Interest 5%** on the excess (6+ months) | Amount + 1x + fees | statute |
| OK | 45 days after the end, possession **and** written demand | **Mail, return receipt requested**, or in person | Itemized rent and damages | No demand in 6 months: the landlord's | Deposit and prepaid rent | statute |
| OR | 31 days after the end and possession | Personal delivery or first-class mail (e-mail: to confirm); electronic refund only with an addendum signed after move-in | Specific basis of each claim; **separate accountings for the deposit and prepaid rent** | | 2x | statute |
| PA | 30 days after the end or surrender, whichever is earlier | Tenant must give a new address in writing | A written list of damages | Interest after 2 years | Forfeits; 2x | statute |
| RI | 20 days after the end, possession or forwarding address, whichever is later | Delivered | Itemized rent, cleaning, trash and damage | | Amount + 2x + fees | statute |
| SC | 30 days after the end, possession and demand, whichever is later | Last known address counts without a new one | Every deduction itemized | | 3x + fees | statute |
| SD | 21 days after the end and the tenant's address | Not set | Specific reasons; an itemized accounting within 45 days if asked | | Forfeits; bad faith: up to $200 | statute |
| TN | **No deadline** (Act counties only); notice of a refund to the last known address, kept after 60 days | To the last known address | A damage list with estimated costs, signed or disputed | Outside the 17 counties: the lease only | No account and no list: may keep none | read 2026-12-04 (Lexis) |
| TX | 30 days after surrender (not until a written forwarding address) | Mail postmarked by day 30; e-mail if they've e-mailed before | Written description and itemized list of deductions | | Bad faith: $100 + 3x + fees | statute |
| UT | 30 days after move-out | Mail or deliver to the last known address, or electronically as the renter gave | Itemized deductions; deposit and prepaid rent balances | | Deposit + prepaid rent + $100 after notice | statute |
| VT | 14 days after move-out (60 for seasonal) | By hand or mail to the last known address | Itemized deductions | Local ordinances may add | Forfeits; willful: 2x + fees | statute |
| VA | 45 days after the end or move-out, whichever is later; +15 for a contractor (with notice) | Written notice (e-mail: to confirm) | Itemized deductions | **One check to all tenants** unless agreed; offer the move-out inspection | Deposit + damages + fees | statute |
| WA | 30 days after the end and move-out | Personal delivery or first-class mail by day 30 | A full and specific basis, **with copies of estimates or invoices**; own work: time and rate | No deduction for what isn't on the move-in checklist | Full deposit; up to 2x | statute |
| WV | 60 days after the end or 45 after a new tenant moves in, whichever is shorter; +15 for a contractor | Personal delivery or mail to the last known or forwarding address | Written itemization | Returned: hold 6 months | Willful: + 1.5x | statute |
| WI | 21 days after the end (rules for leaving early or late) | Delivered or mailed | Each item and the amount kept | Nonstandard deductions need a signed addendum | 2x + fees (to confirm) | statute |
| WY | 30 days after the end, or 15 after a new address, whichever is later; +30 for damage | Delivered or mailed | Itemized deductions with reasons | Utilities deposit: 10 days | Full deposit + costs | statute |
| PR | **No statute**: the lease sets it | | Itemized list (good practice) | Interest once in default | Damages | row |
| VI | **No statute**: the lease sets it | | Itemized list (the library's clause) | 9% after a reasonable time | General law | row |
| AS | **No statute**: the lease sets it | | Itemized list (the library's clause) | | General law | row |
| MP | 10 days after the property is returned | Not set | Not set | | Fine up to $1,000 | statute |

Still to read before those warnings are built: the penalty sections for ID, MI, MT and NC, Maine's double-damages section (6034), and the e-mail rules for OR and VA. None of them changes the design.
