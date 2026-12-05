# Adding or removing a tenant mid-lease: research plan (2026-12-05)

Taylor's call: research this first and build it later. This file holds the questions to answer, what the library already covers, and the build the answers will shape. Nothing here has been read from a statute yet. It's the plan for those reads.

## The situations

1. **A roommate joins.** A new adult moves in and becomes a tenant: they're screened, approved, and sign on to the lease.
2. **A tenant leaves, and the others stay.**
   - Is the leaving tenant released from the lease (from rent and damage owed after they leave), or do they stay liable?
   - What happens to their share of the deposit?
3. **A swap:** one tenant leaves and a new one joins in a single change.
4. **Changes the law forces:**
   - A tenant dies (`tenant-death`, 76 rows).
   - A domestic-violence or stalking victim ends their own tenancy, or has the perpetrator removed (`statutory-early-termination`, `dv-lockchange`, `edu-joint-liability-dv-release-ma`).
   - A servicemember leaves under the SCRA.

   These already have rows; the app's change must follow them, not override them.

## What the library already says (VERIFIED rows; leads, not sources)

- **`sublet-assign` (29 rows):** consent rules for subletting and assignment. Some places limit refusal (CA's reasonable-consent choice, AK, DC's written-prohibition rule, LA and PR, where silence allows subletting).
- **`joint-liability` (16 rows):** most places have no statute, so the lease's joint-and-several term governs. Exceptions:
  - Puerto Rico presumes the debt is divided unless the lease says otherwise.
  - Guam presumes joint, with a special case.
  - Massachusetts' domestic-violence release overrides the joint-liability clause.
- **`permitted-occupants` (30), `guest-policy`, `unauthorized-occupant-removal` (59):** who may live there, and removing someone who isn't a tenant.
- **`tenant-death` (76):** what ends, and when, on a tenant's death.

## Questions for each place (to read from official text)

1. **Adding a tenant.** Is a written agreement required? Does adding a tenant count as a new lease or tenancy?
   - Example: rent-stabilized places, where a "new tenancy" can reset protections, or where a family member's succession rights apply.
   - Does a new screening or application-fee rule apply?
   - Does a fee cap apply? Illinois bans a "fee or fine for modification ... of a lease agreement" from 2027 (765 ILCS 705/35(c)(3)), so other places may cap or ban a lease-change fee too.
2. **Releasing a departing tenant.**
   - Does any statute release a co-tenant on leaving without the landlord's agreement? Domestic violence, death, military and others.
   - Without a statute, a release is a written agreement. Must it be signed by every remaining tenant?
3. **The deposit when a tenant leaves.**
   - Does the deposit statute's return clock start when one co-tenant leaves, or only when the whole tenancy ends?
   - Must the landlord return a departing tenant's share, or may it stay until the end, with the incoming tenant buying the leaver out between themselves?
   - Massachusetts' `dv-deposit-timing` row is one example.
4. **Notice and paperwork.** Must the change be given to the tenant in writing within a deadline? Are there "Give the tenant" documents for a new tenant: the state's disclosures, which the incoming tenant hasn't received?
5. **Subsidized tenancies.** For voucher and project-based housing, the household change goes through the housing authority (the family obligations in 24 C.F.R. part 982; the section is still to be read). The app should warn, not decide.

## The build these answers will shape (not started)

- **Two new addendum kinds, both signed by everyone:**
  - **Add a tenant:** pick an approved tenant; the effective date; whether they take on liability for what's already owed.
  - **Release a tenant:** the date; whether released from future rent and damage; what happens to their deposit share.
- **Signing it** updates the lease's tenants from the effective date: a history of who was on the lease when, never a silent edit. It also adds the new tenant's "Give the tenant" items.
- **Deposits:** keep the held deposit with the tenancy. Record any buyout between tenants as a note, and any refund of a share as a deposit return with its date.
- **Settlement:** the Settlement card's refund split (the existing Deposit Refund Agreement) and its forwarding addresses follow the tenants on the lease at the end.
- **Warnings only:** a released tenant still on a voucher, a new tenant not yet approved, and a fee where the place bans it.

## How the research runs

The usual batches, as in the abandonment reads (`~/abandonment-research/BRIEF.md`): four groups of about 13 places, each read from official text, then up to three independent check rounds, with UNREACHABLE points read in Chrome. Results go into the library as education rows under new topics: `cotenant-add`, `cotenant-release` and `cotenant-deposit-share`. The build follows.

**Done 2026-12-05:** 171 rows (56 places and federal) VERIFIED in the library after two check rounds and Chrome reads of the Lexis, nysenate.gov, palegis.us, alaleg.gov, iga.in.gov, sdlegislature.gov, capitol.hawaii.gov and ecfr.gov points; build notes by place in `docs/add-remove-tenant-build-notes.md`. Not read: New Mexico beyond chapter 47 (nmonesource.com 403), New York's 9 NYCRR (out of scope), a few sections resting on VERIFIED library rows (listed per place).
