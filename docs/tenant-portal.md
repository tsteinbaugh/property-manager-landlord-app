# Tenant portal: design (draft for Taylor's approval, 2026-12-08)

Scope agreed 2026-12-08 (`docs/backlog.md`, "Tenant portal"). This file is the design to approve before building. Taylor's answers of 2026-12-08 are folded in.

## Principles

1. **Optional for the tenant.** The portal is never the only way to pay, give notice, ask for a repair or get a document. Nothing in it replaces a delivery method the law names (posting on a portal is usually not delivery).
2. **Each tenant sees only what is theirs.** Every person on a lease has their own sign-in. A former tenant keeps read-only access to their own history.
3. **Never more than the tenant already has a right to.** No landlord notes, research text, other tenants' private details, screening records or the landlord's books.
4. **The tenant's word is recorded as theirs.** Anything a tenant enters is marked as entered by the tenant, with the date; nothing they enter changes a locked or signed lease.
5. **Separate efforts get placeholders only:** signing, notifications (e-mail and text), applications and actual payments. Where they will go, the portal says "coming later" or tells the tenant to ask the landlord.

## Accounts and sign-in

- **Same sign-in service (Clerk), separate kind of account.** A tenant account opens only the portal; it never sees landlord pages, and a landlord account doesn't become a tenant by signing in.
- **One way in: the property's link (Taylor, 2026-12-08).** Each property has a shareable link and QR code ("Interested in 123 Main St?"), for a yard sign, a flyer, a listing or a text. A person who follows it makes an account (the sign-in service verifies their e-mail) and enters their own contact details:
  - **If their verified e-mail matches a tenant already on that property** (one the landlord entered by hand, a current tenant), the account is connected to that Tenant record, which shows "connected to the portal". No separate personal invite is needed.
  - **Otherwise** it creates a Tenant record on that property with the application status Pending, marked "from the portal": a prospective tenant, nothing more. If it's really someone already on file (no e-mail on file, or a different one), the landlord uses "This is the same person as..." on the Tenants page to merge it into the existing record.
  - Approving or declining a prospect is the landlord's, through the application process (its own effort; the portal shows a placeholder for applying). Until then the intake asks only what's needed to reach them (name, e-mail, phone, when they'd like to move in, a message), since what a landlord may ask applicants is regulated in some places and belongs to the Applications effort.
  - A person already signed in who follows another property's link gets a new Pending record on that property, on the same account.
- **Where the landlord manages it:** a "Tenant portal" card on the property page: the link with Copy, the QR code (made by the app itself, no outside service; download as an image or a printable page), Turn off / Turn on, Replace link (a new link; the old one stops working), and how many people came in through it, linked to them in Tenants.
- **Sending:** until Notifications exists, the card offers the link and a ready-to-send message to paste into a text or e-mail; the invite e-mail itself is one of the first things Notifications sends.
- **Removing access:** the landlord can turn off a tenant's access. A tenant who has moved out keeps read-only access to their own records unless the landlord turns it off.
- **One e-mail, both kinds (decided 2026-12-08):** a person who is a landlord in the app and also rents (or wants to rent) through it uses one sign-in, with a switch between the portal and the landlord app. Taylor's own e-mail is used both ways for testing.

## Electronic consent

Asked at account creation as its own clear question, never bundled with the terms of use (Maryland, for one, wants it separately consented to and conspicuous):

> "Do you agree to receive documents and notices about your tenancy electronically, through this portal? You can still ask for paper copies, and you can withdraw this agreement at any time."

- **Yes:** documents the landlord shares in the portal count as given electronically, and later efforts (e-signing, payments) can turn on for this tenant.
- **No:** the tenant can still view everything, update their details and send requests, but nothing in the portal counts as delivered to them; on the landlord's side, "Give the tenant" and other document screens say "deliver on paper" for this tenant.
- **Withdrawing** later switches to No from that date; both dates are kept. The landlord sees each tenant's answer and its date.
- **Decided 2026-12-08 (Taylor):** the tenant may say No and keep using the portal; consent is not required for an account.

## What the tenant sees

A home page per lease (current lease first, earlier ones under "Past rentals"), with what needs them at the top (an inspection to review, a document to look at, a question answered). Then these sections:

| Section | What it shows | What the tenant can do |
|---|---|---|
| **Lease** | The lease PDF and its dates, rent, deposit, parties; after signing, the signed copy for their records; earlier versions of their leases (renewals) | Download. Signing: placeholder |
| **Addenda and documents** | Addenda, and the "Give the tenant" documents the landlord marked as given (with date), plus the official copies the app ships | Download. Ask for a paper copy |
| **Inspections** | Move-in and move-out reports with photos | Accept or dispute each item (note, photos), add what was missed, fill in their own move-in form where the law has the tenant fill it in (MI, AZ, WI); replaces the landlord-entered holdover |
| **Repairs and maintenance** | Their requests and each one's status | New request: what, where, how urgent, photos, permission to enter and best times (permission doesn't replace any entry notice the law requires) |
| **Rent and charges** | Read-only from Rent Tracker: what's due, payments the landlord recorded, late fees, repair charges | "Question this charge": a note on that charge, both sides see it and the landlord answers there. Paying: placeholder |
| **Deposit and move-out** | Deposits held (and where, where the law has the landlord say), the move-out record, the settlement statement with refund or balance | Question a settlement deduction (same as a charge); move-out details below |
| **Lease end and renewal** | End date, notice dates, a renewal offer, automatic renewal and how to cancel it | Cancel an automatic renewal (a simple way, as Massachusetts requires); record notice to move out, with the app saying where the law needs another delivery method |
| **Moving out** | | Move-out date, forwarding address and the state they're moving to (kept for the deposit and for Legal Tracker, lesson 6) |
| **Contacts** | Landlord or owner, property manager, agent for notices, where to send notices and rent, emergency and after-hours contacts, utility companies | |
| **My details** | Their own phone, e-mail, emergency contact, occupants, pets, vehicles, renter's insurance | Update them (see below) |
| **The property** | Rules, parking, trash and recycling, utilities (who pays, how to set up), smoking, mail, association rules the landlord gave; later the move-in information packet | |

Never shown: landlord notes, the clause library's research and education text, "About this clause", screening and application records, other tenants' contact details and private records (a victim protection record and its proof above all), the landlord's finances, expenses and other properties.

## The tenant's changes, on the landlord's side

- **My details, in two kinds (decided 2026-12-08, after Taylor's name-change question):**
  - **Saved right away**, marked "updated by tenant" with the date: phone, e-mail, emergency contact, vehicles, renter's insurance, forwarding address. The landlord sees what changed.
  - **Sent to the landlord to approve:** legal name, date of birth, adding or removing an occupant, adding or removing a pet. A name or birth date is who was screened and who signed, and an added occupant or pet may need the landlord's permission under the lease, so a tenant's entry must never look like permission. Until approved, the request shows on the landlord's side; approving updates the Tenant record, declining leaves it.
  - **Neither kind reaches a locked or signed lease:** its text and PDF keep the names as signed, and a later lease or renewal picks up the current record. Screening and background checks stay records of the name and details they were run on; the app records them as they were and never re-runs or changes them.
- **Inspection answers, charge questions, repair requests, renewal cancellations, notice to move out and move-out details** arrive on the landlord's existing cards (Inspections, Rent Tracker, Maintenance, Renewal, Move-out) marked as from the tenant, with the date. Nothing the tenant sends closes or decides anything by itself: the landlord's records stay the landlord's.

## Co-tenants

- **What co-tenants see of each other (decided 2026-12-08):** names only, never their contact details or private records; the lease's own documents (the lease, addenda, inspections and charges) are shared, since they're everyone's. Each answers inspections and questions as themselves.
- A guarantor gets no portal access in this effort; the design leaves room for a guarantor's own limited access later (backlog, "Guarantor workflow").

## Property access codes

- **Decided 2026-12-08:** the tenant sees their unit's entry codes (gate, keypad, garage) that the landlord marks "share with tenant", only while the lease is current.

## Build order (each part usable before the next)

1. **Accounts:** tenant account kind, the property's link and QR code on its "Tenant portal" card, connecting by verified e-mail or a new Pending record, "This is the same person as...", consent, turning access off, the portal shell (phone-first: 390 px), the home page.
2. **Read-only:** lease and documents, contacts, the property, rent and charges, deposit.
3. **My details and moving out.**
4. **Repairs and maintenance requests.**
5. **Inspections** (accept, dispute, add, the tenant's own move-in form), retiring the holdover where the landlord typed the tenant's part.
6. **Questions on charges, renewal cancellation and notice to move out** (built 2026-12-10; decisions in `docs/history.md`, 2026-12-10):
   - A question on a charge is a note both sides see; the landlord answers or corrects it on the lease page.
   - Notice to move out is intent: the landlord acknowledges one the law or the lease gives the tenant, and accepts or declines anything else. The tenant picks the day first (the lease's last day to start), sees what that day means, and is asked why only for an early or short-notice day. Not renewing a self-renewing lease is the same notice.
   - With other tenants, "Is everyone on your lease moving out?"; the others see it and answer "Are you moving out too?", except a victim protection reason, which only the tenant and landlord see.
   - The landlord's answer fills in the Move-out card, or starts the termination, departing tenant or victim protection addendum.
   - A printable written notice and an in-person receipt, everywhere; where the law requires writing, only the written notice counts.

## How it's built (technical, Claude's calls)

- A separate API area (`/api/portal`) that reads only through the tenant's own links; the landlord routes refuse tenant accounts, and the portal routes refuse landlord-only data, each with tests that a tenant can't reach another tenant's or another landlord's records.
- New records: the account's links to Tenant records (who invited, when accepted, turned off), invites, and the consent history; "entered by tenant" markers on what tenants create. File downloads stay presigned R2 links, checked against the tenant's links.
- Tested with Clerk test-mode tenant accounts on the local app only (no real e-mail or person), checked on screen at 390 px and desktop.
