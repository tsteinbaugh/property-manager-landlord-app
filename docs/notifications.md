# Notifications: design (approved by Taylor 2026-12-11)

Scope from `docs/backlog.md` ("Notifications") and Taylor's answers of 2026-12-10, folded in. This file is the design to approve before building.

## Principles

1. **Three kinds, handled differently.**
   - **Updates** ("something happened") are sent automatically.
   - **Reminders** ("a deadline is coming") are worked out once a day and sent automatically.
   - **Formal notices** (legal documents the landlord gives a tenant) are drafted by the app and sent only when the landlord clicks Send. A formal notice is never sent automatically.
2. **The app never claims a delivery the law doesn't count.** E-mail and text count as delivering a formal notice only where the law allows it for that notice and the tenant has agreed to electronic delivery (the portal's e-consent answer). Everywhere else the app says "deliver on paper" and gives the printable copy. Being sent in the portal or by e-mail is never presented as legal delivery where it isn't.
3. **Everything sent is kept as proof.** What went out, to whom, how and when; it is never edited or deleted (see "The delivery log").
4. **Nothing reaches a real tenant during development.** Until Taylor says it's ready, every e-mail and text goes to a development outbox, Taylor's own e-mail address and Taylor's own phone only.
5. **One structure and one name on both sides.** "Needs attention" is the same component for the landlord and the tenant, with the same sections; only what's in them differs (Taylor, 2026-12-11; it replaces the names "Open items" and "What needs you").

## Where notifications show

- **The bell.** An icon beside the user's avatar, on the landlord app and the tenant portal, with a count of unread notifications and a dropdown listing them (newest first, each linking to its page, "Mark all read"). Each notification is one row stored for that person, read or unread.
- **Needs attention** (landlord and tenant). A banner at the top of a page, same structure on both sides. It keeps only what someone must act on, so it never fills up with low-priority news (Taylor, 2026-12-11):
  - **To do:** everything waiting on this person, whatever its kind, stays until it's handled: an update to act on (a notice of intent to answer, a repair request to look at, a change request to approve, a question on a charge; for the tenant, an inspection to review or a form to fill in); a reminder, until it's done or no longer applies (a rent reminder goes once the rent is paid); and for the tenant, a formal notice received, until they open it (the opening is recorded).
  - **New:** news that needs nothing from the person (a payment recorded, a document given, a repair marked done, an answer that came back, a clause that changed) shows on their next visit and leaves the banner once seen there or read in the bell; after that it's only in the bell.
  - If routine reminders (maintenance coming due) pile up, they can be grouped into one line ("5 maintenance items due"); not built until it's needed.
  - Landlord: on the Dashboard (everything), and on each property, lease and tenant page (what's about that one). Tenant: at the top of each rental page (built 2026-12-10, to be rebuilt on the shared structure).
- **E-mail.** Immediate, or in the daily summary (below).
- **Text messages.** For now only to Taylor's own phone (Taylor, 2026-12-10), through a texting company's trial account (Taylor creates the account). Sending to tenants needs, later and outside the code: carrier registration of the business and what it sends (needs a real business name and website, so near deploy), and each tenant's written consent to texts. A tenant who replies STOP is off texts, whatever the landlord's setting (federal law and carrier rules); no texts between 9 p.m. and 8 a.m. in the recipient's time zone except emergencies.

## Immediate or in the daily summary (Taylor, 2026-12-10)

Each kind of notification has a default timing; the landlord can change it in settings.

- **Immediate:** a notice to move out, an emergency repair request, documents sent or signed, anything with a deadline in the next few days, and formal notices.
- **The daily summary** (one e-mail a day, only if there's something in it): routine maintenance coming up, rent overdue, late fees, notices about clauses, payments recorded, debts incurred (from property managers, vendors and others), complaints, tenant portal changes, upcoming deadlines, and everything else.

## Who gets what

### The landlord

- **Updates from the portal** (today's landing places, gathered into Needs attention): notices of intent to move out, questions on charges, repair requests, detail change requests, inspection answers, the move-in basics form, paper copy requests, a prospect connecting through the portal link.
- **Reminders (worked out daily):**
  - Leases: leases ending; the automatic renewal reminder window (`renewal.js` `REMINDERS`); the last safe day for a rent increase notice where the scheduled rent clause promises one (ME, VT, MD, OR, CA, DC); renewal and nonrenewal notice dates.
  - Money: rent overdue; late fees now chargeable; the deposit return deadline after a move-out.
  - Inspections: the tenant's response window closing.
  - Records: renter's insurance expiring (60 days out); tenant ID documents expiring; the LLC annual report (60 days out, `Entity.annualReportDueDate`); property insurance, property tax and association dues where the app has the date.
  - Maintenance: schedules coming due or overdue; spare flooring at zero (Taylor's lesson 5).
- **Law changes (Taylor, 2026-12-10):** when a clause or education row changes in one of the landlord's states, a notification says what changed and lists the landlord's leases that use the clause (drafts are already held for review; signed leases never change, the landlord just knows).
- **Delivery problems:** an e-mail that bounces, or a text that fails, with "deliver on paper" and the printable copy.

### The tenant

- **Updates:** the landlord's answer to their notice of intent; another tenant on the lease giving notice, with "Are you moving out too?" (never for a victim protection notice); an answer to a question on a charge; a paper copy marked sent; a repair request's status changing; an inspection given to them for review; a document given; an upcoming visit (see "Entry").
- **Rent reminders (Taylor, 2026-12-10):** before the due day, on by default; the landlord can turn them off for a lease or a tenant. The tenant can ask to stop them, and that request reaches the landlord, who decides (texts excepted: STOP always wins). A reminder says when the late fee starts and how much it is (from the lease's late fee answer), and includes what's owed, itemized (below).
- **The portal invite** e-mail (today the landlord copies the link and a ready-made message).
- **Move-in and move-out reminders:** move-in: transfer the utilities, the move-in inspection or basics form window; move-out: a checklist two weeks before the move-out day; the deposit statement sent; renter's insurance expiring.

### What's owed, itemized (Taylor, 2026-12-10)

Every notice that mentions money owed shows the breakdown, never only a total:

| What | Incurred | Due | Amount |
|---|---|---|---|
| Rent | Dec 1 | Dec 1 | $1,500 |
| Late fee | Dec 6 | Dec 6 | $75 |
| Repair charge (broken blind) | Nov 20 | Dec 1 | $40 |

Then the payments received and what each paid, the total due, and when the next late fee starts and how much it is. It comes from Rent Tracker (and unpaid repair charges, as "Owed at renewal" gathers them); a late fee is always its own line, never counted as rent (standing rule).

## Formal notices

The legal documents the landlord gives a tenant: the deposit statement, the answer to a notice of intent, rent increase, nonrenewal, entry and late rent notices, and the lease-violation notices from Incidents (later).

- The app drafts it from the lease and the place's rules; the landlord reviews it and clicks Send.
- It goes by the methods the place allows for that notice and the tenant's e-consent: e-mail, text, the portal, and always a printable copy. Where e-mail doesn't count, the screen says so before sending ("E-mail is a courtesy copy here; deliver this on paper") and records the paper delivery when the landlord marks it done (how and when).
- The PDF is attached to the e-mail and kept in the delivery log.

## E-mail notice agreement (Taylor, 2026-12-11; built 2026-12-11/12)

In most places a formal notice by e-mail counts as delivered only if the landlord and tenant agreed to it, and what that agreement must be differs by place (`noticeDeliveryRules.js`, `email.agreement`). The app asks, like its other lease questions, and then knows per lease whether an e-mailed notice is delivered or only a courtesy copy.

- **The question, on the lease page** (Notices card): "Will you and the tenants send notices to each other by e-mail?" (Yes/No, starting blank). A Yes picks the place's e-mail notice clause, the way the Smoking and Pets answers pick theirs (`ANSWER_PICKS`); a No leaves it off and every e-mailed notice is a courtesy copy. Shown only where e-mail can count for some notice (not in CA, DE, GU, NH, NV, NY, SC, VT, WI, where the screen says e-mail is a copy and paper is the notice).
- **Where the law wants a separate signed agreement** (`SEPARATE_SIGNED`: FL's statutory addendum, OR's addendum signed after move-in with its required statement, and the separate consent AZ, PA, HI and MN ask for), a Yes starts an **E-mail notices addendum** on the Addenda card instead of a clause: drafted from the statute's form or required text, printed and signed like the other addenda, with a link to it from the question. E-mail counts once it's signed.
- **Where the tenant's own consent is needed** (`TENANT_CONSENT`: MD's election, MI's written consent with a confirm-and-reply, NE's and WV's consent after disclosures, CT, DC, MP), each tenant answers in the portal ("Do you agree to receive notices by e-mail?"), with the place's disclosures shown first where the law has them; a tenant without the portal answers on paper the landlord attaches. The landlord is notified of each answer. E-mail counts only for the tenants who said yes; withdrawing is one click, and the landlord is notified.
- **Where both sides must agree** (`LEASE_TERM` places where the tenant may later refuse or ask for paper: VA, GA, CO and others with `paperOnRequest`), the lease clause is the agreement, and the portal also offers the tenant "Send my notices on paper instead"; the landlord is notified and e-mail becomes a courtesy copy for that tenant.
- **When sending a notice**, the screen shows, per tenant, whether e-mail delivers it here ("E-mail delivers this notice: Florida e-mail addendum signed March 3") or is a courtesy copy, and what paper method the place allows. The portal's e-consent (E-SIGN, part 1) stays its own question: it covers documents in the portal, not formal notices.
- **Built:** the lease page's Notices by e-mail card (`EmailNoticesCard.jsx`; `Lease.emailNotices`, saved at any stage), the clause picked or hidden by the answer (`pickerRules.js`, `pickedClauses.js`), the E-mail notices addendum (`addenda.js` `EMAIL_NOTICES`, also offered on a locked or signed lease with the clause's text; Oregon's held until the lease starts), each tenant's answer (`EmailNoticeAnswer`; portal card and To do, paper answers with the signed copy), the test notice with a code where the law wants the tenant to show they can open notices (CT, MP, NE, WV), and `emailDelivery(lease, tenant, kind)` for the Send step. 43 places ask; 13 rows drafted 2026-12-11 (clauses CO, ID, NJ, WA, IL, KY, SD, MN, NE; addenda OR, AZ, PA, HI) and AL, NC added to `electronic-notice-ma`. Left: `docs/backlog.md`, "E-mail notice agreement, what's left".

## Entry and visits

Most places require advance notice before a landlord enters for anything that isn't an emergency (often 24 hours, sometimes in writing, sometimes only at reasonable times). A message saying "a plumber is coming Thursday at 10" is that notice.

- **Schedule a visit** on a repair request, on an inspection, and on the lease page (a showing or anything else). Every visit lists on the lease page; the tenant sees upcoming visits in the portal and gets the notice.
- The app works out the notice the place requires and sends it in time by an allowed method.
- **A visit that doesn't meet the place's statute is warned, not blocked (Taylor, 2026-12-10):** too little notice, outside the hours the law allows, or a method the law doesn't accept. The warning says what the law asks and offers the two lawful ways forward, where the place allows them:
  - **Emergency:** the landlord records what the emergency is; the visit goes ahead and the record is kept.
  - **Ask the tenant's permission:** a "Ask for permission" button sends the tenant the proposed day and time; the tenant answers Agree or Decline in the portal (or on paper the landlord attaches), and the answer, with its date and time, is logged with the visit. A Decline leaves the warning in place.
- Research needed: each place's entry rules in a form the app can calculate from (notice period, writing, hours, exceptions, whether and how a tenant can agree to a shorter time), read from its statute, the way the tenant's notice rules were built. The clause library has them as text today.

## Receipts (to settle; Taylor, 2026-12-10)

- **Never automatic:** the landlord confirms a payment before any receipt goes out.
- **Cash:** a paper receipt, signed and handed over, then scanned and attached to the payment in Rent Tracker; the app offers a printable receipt to fill in and sign. An electronic receipt comes with the Payments feature.
- **Paid electronically outside the app** (Zelle, Venmo, a bank transfer): a "Send receipt" button on the payment, pressed by the landlord.
- **Checks and money orders:** a check is usually its own record, but some places require a receipt for some payments, or on the tenant's request. Research needed: each place's receipt rules (which payments, when, what it must say); where a receipt is required the app reminds the landlord.
- **Paid in the app:** waits for the Payments feature.

## The delivery log (Taylor, 2026-12-10)

Every formal notice and every message about money owed is logged with the exact text and PDF sent, who it went to, the address or number used, how it went (e-mail, text, portal, paper), when, and whether it was delivered or bounced. Entries are never edited or deleted.

- **On the lease page:** a "Notices sent" section listing everything sent to that lease's tenants.
- **In the tenant's portal:** "Notices from your landlord", their own copies.
- (No separate sidebar page; Taylor, 2026-12-10.)

## Settings

- **Landlord:** for each kind of notification, e-mail immediate, in the daily summary, or off; texts on or off; rent reminders on or off for each lease or tenant. Formal notices can't be turned off (they're sent only when the landlord clicks Send).
- **Tenant:** e-mail and text on or off for updates and reminders (texts need their consent first); "ask my landlord to stop rent reminders". A tenant can't turn off formal notices.

## Research needed (place by place, read from the statute)

1. Which formal notices may be delivered by e-mail or text, and with what consent (deposit statement and tenant notices are done). **Rent increase, nonrenewal and balance notices done 2026-12-11:** `docs/notice-delivery-research.md`, data in `backend/src/lib/noticeDeliveryRules.js` (all 56 places: delivery methods, e-mail status and the agreement it needs, each notice's COUNTS / COURTESY / NOT_APPLICABLE, late fee notice rules). Entry notices go with item 2.
2. Entry rules in a form the app can calculate from (see "Entry and visits").
3. Late fees: whether a notice is required before a late fee can be charged, and anything that limits what a balance notice may say.
4. Receipts: which payments need one, when, and what it must say.
5. Guarantors: where a guarantor must be told about a default or a notice.
6. Texting: the consent and quiet-hours rules before texts reach tenants (federal and state).

## Build order (each part usable before the next)

1. **The backbone:** the notifications store, the bell for landlord and tenant, Needs attention on one structure for both (the tenant's "What needs you", built 2026-12-10, is rebuilt on it and renamed), e-mail (immediate and the daily summary) to the development outbox and Taylor only, settings. **Built 2026-12-11:** `Notification`, `NotificationSetting`, `Delivery` and `DailyJobRun`; `lib/notificationKinds.js` (each kind's audience, default timing, and whether it's an action shown under To do), `lib/notifications.js`, `lib/mailer.js`, `lib/needsAttention.js`, `routes/notifications.routes.js`; the bell (`NotificationBell.jsx`), the banner (`NeedsAttention.jsx`) on the Dashboard, property, lease and tenant pages and the tenant's rental page; settings on Your account and the portal home; the outbox page (`/dev/outbox`, development only, with a test notification and "Send the daily summary now"). Brought forward from part 2 so the landlord's bell and settings have something in them: the landlord is told what tenants do in the portal (notice, repair request, question, change or paper copy request, inspection answer or returned form, basics form, a new prospect, details updated), and the tenant is told of a notice answered, a question answered and a document given (the three items "What needs you" listed as recent). A copy of each e-mail goes to the development address only when `RESEND_API_KEY` and `NOTIFY_DEV_EMAIL` are in `backend/.env`.
2. **Updates:** the rest of what the landlord does that the tenant should hear about; the portal invite e-mail; alerts to Taylor's phone; bounce reports. **Built 2026-12-11:** the tenant hears a repair request's status change (only the tenant who asked), the landlord's answer to a request (a details change approved or declined, a paper copy sent), an inspection given for review, the tenant's move-in form answered, the landlord's reply on their answers, the move-in basics form given (never the landlord entering the tenant's part from paper), and another tenant's notice ("Are you moving out too?" when it says everyone is; never a victim protection notice). "E-mail them the portal link" on the tenant's Tenant portal card, with each invite listed. Phone alerts for whatever the landlord has set to "Right away", on unless turned off on Your account: kept in the outbox (`Delivery.channel` PHONE) and, in development, pushed to Taylor's phone through ntfy (`lib/phone.js`, `NTFY_TOPIC`), because the free Twilio trial sends only its own templates (Taylor, 2026-12-11); real texts wait for a paid texting service and, for tenants, their consent. Bounces: every 15 minutes the backend asks Resend what happened to the last three days' e-mails (`lib/deliveryStatus.js`; a local app can't receive Resend's callbacks), keeps the last event on the Delivery, and tells the landlord when one to a tenant bounced or was marked as spam ("give it to them on paper"). The upcoming visit moved to part 5 (visits are scheduled there).
3. **Reminders:** the daily check and the reminder list above. **The landlord's half built 2026-12-11** (`lib/reminders.js`): each reminder is worked out from the records like the rest of To do, stays in Needs attention until it's handled, and the daily job tells it once (before the daily summary, so today's are in it). Built: a lease ending, from 60 days before the end or 14 days before the earliest notice deadline (Taylor, 2026-12-11), until a renewal is started, the lease goes month to month or a move-out is recorded, with its next and passed notice dates; each notice deadline e-mailed a week before; rent overdue (rent and late fees as separate figures) and a late fee starting; a deposit statement due within a week or late; a scheduled rent increase's notice where the lease promises one (ME, VT, MD, OR, CA, DC, each period from its clause), from 30 days before the last day to give it; the tenants' time to answer an inspection running out; renter's insurance ending within 60 days (tenants on a current lease); an owner's annual report due within 60 days; scheduled maintenance due within a week or overdue; spare flooring at zero. "Mark done" (`ReminderDone`) where no record settles it (the rent increase notice, the annual report). Dates added for the rest (Taylor, 2026-12-11: "add fields for these"): an ID's expiration date on the tenant's Documents card (`TenantDocument.expiresOn`; reminded within 60 days for tenants on a current lease, settled by a newer ID), and on the property `insuranceRenewalDate` (Legal and financial card, 60 days), `propertyTaxDueDate` (30 days, enter the next one once paid) and `hoaDuesDueDate` with `hoaDuesFrequency` (Association card; a week before each due day, counted forward by the frequency, a missed one showing for 14 days). The insurance date is the one exception to keeping insurance in `insuranceNotes` until the Insurance module (Taylor asked for it). The shared lookup for leases ending (`lib/leaseEnding.js`) now also lists leases with no lease type, which the Dashboard's "Leases ending" had been skipping. **The tenant's half built 2026-12-11** (`lib/tenantReminders.js`), on the rental page's To do and told once by the same daily job: rent from 3 days before the due day (Taylor, 2026-12-11) until it's paid, with what's owed itemized (each rent period, each late fee as its own line, unpaid repair charges, the payments received, the total, and when the next late fee starts and how much); before move-in (from a week out), the utilities the tenant pays the company for directly, with the providers on the property; an inspection review or the move-in basics form due within 2 days (told once; it's under To do already); the move-out checklist from two weeks before the Move-out card's day or the tenant's own planned date (forwarding address, final utility readings, belongings and cleaning, keys, the move-out inspection, photos; no legal claims); their renter's insurance ending within 30 days; and an update when the landlord records the deposit statement as sent. Rent reminders are on by default: the landlord turns them off for a lease (the lease page's Rent reminders card, which works on a signed lease) or a tenant (the Tenant portal card); the tenant asks to stop them in My details (`RENT_REMINDERS_STOP`, a request the landlord approves or declines) and can start them again without asking. Texts aren't sent to tenants yet, so STOP doesn't apply.
4. **Formal notices and the delivery log:** drafted, reviewed and sent, with what's owed itemized; starts with the deposit statement, the answer to a notice of intent and late rent; then rent increase and nonrenewal, as their research is done. **Started 2026-12-12:** `lib/formalNotices.js`, `lib/noticePdf.js`, `routes/formalNotices.routes.js`, `SentNotice` and `NoticeDelivery`; the lease page's "Notices sent" section (`FormalNoticesCard.jsx`: New notice, Preview with its warnings and how each tenant gets it, Send, the log with each tenant's e-mail status, "Record paper delivery" once, and when it was opened) and the portal's "Notices from your landlord" (To do until opened). Built kinds: a statement of what's owed (itemized from Rent Tracker, never a demand), a rent increase (warns on a fixed term the rent schedule doesn't call for, and on the lease's promised notice period where `INCREASE_NOTICE` has it) and a nonrenewal of a fixed-term lease (warns past the place's deadline from renewal.js, and where nonrenewal is limited). The PDF goes to every tenant by e-mail, as the notice where `emailDelivery` says it delivers, as a courtesy copy otherwise. **Finished 2026-12-12:** the deposit statement and the written answer to a tenant's notice go through the same `sendNotice`; the notice ending a month-to-month tenancy (`landlordPeriodicRules.js`, all 56 read from official text; `periodicEnd.js`; always on paper with an e-mail copy; Connecticut's and Rhode Island's statutory forms and Nevada's and Maine's statements printed; a signature line); "Send the notice" on the rent increase and lease-ending reminders opens the card filled in; a notice e-mail that bounces or fails needs paper. Left: `docs/backlog.md`, "Formal notices, what's left" (Taylor's on-screen send).
5. **Entry and visits,** once the entry rules are researched, with the tenant told of an upcoming visit (moved from part 2).
6. **Receipts,** once settled.

## Later, separate efforts that build on this

- **Incidents (and complaints):** a dated record against a tenant or a property, from the tenant's complaint, a neighbor, the HOA, the police or the landlord's own observation, with evidence files, any notice sent, and an HOA fine passed on as a charge where the lease allows it; builds a case history for a lease-violation notice or the Legal Tracker. The record is the landlord's only; the tenant sees the formal notice. Research needed first: protections for tenants who call the police or emergency services (a victim's call must never count against them) and local nuisance rules. Taylor, 2026-12-10: bundled with tenant complaints.
- **Announcements:** on the Complexes item (Taylor, 2026-12-10).
- **Payments:** receipts in the app, payment reminders tied to real payments.
- **Signing:** "documents signed" notifications grow with it.

## How it's built (technical, Claude's calls)

- A `Notification` table (recipient user, kind, title, link, read, created) for the bell and Needs attention (whether an item stays until handled or leaves once seen); a `Delivery` table for every e-mail or text (address, channel, status, provider id), and a `SentNotice` record (frozen text, PDF key, recipients, deliveries) for formal notices.
- E-mail through Resend (already used for legal watch alerts), sent "[Landlord's name] via Steinoak" with reply-to the landlord's e-mail; bounce reports come back by webhook once deployed.
- The daily work (reminders, the summary e-mail) runs as one daily job; locally a timer in the backend, at deploy a scheduled job. This is the app's first scheduler: Rent Tracker and the rest stay compute-on-read, and the job only reads them.
- Development outbox: a page listing every message that would have gone out, with its text, so nothing needs a real address to test.
