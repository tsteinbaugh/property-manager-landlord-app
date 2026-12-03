# Independent check, round 1: Adams County Court, Small Claims Division, 17th JD, Adams County Sheriff

Staging file: `legal-tracker/research/staging/court-adams.csv` (14 rows). Checked 2026-12-03, from disk only (no fetches). The CSV was not edited.

**Counts: 14 checked. OK 4, MINOR 9, SERIOUS 1.**

SERIOUS: `crt-co-adams-sheriff-notice-periods`.

MINOR: `crt-co-adams-courthouse`, `crt-co-adams-fed-no-local-notice`, `crt-co-adams-fed-returns-webex`, `crt-co-adams-sheriff-service-request`, `crt-co-adams-sheriff-service-fees`, `crt-co-adams-sheriff-writ-fee`, `crt-co-adams-sheriff-summons-service-sheet`, `crt-co-17jd-transcripts-no-audio`, `crt-co-17jd-collect-judgment-clinic`.

What I did for every row:
- **Quotes.** I split each quote on `[...]`, collapsed whitespace, folded curly quotes and dashes, applied NFKC (the sheriff PDFs' ff/ffi ligatures), and searched each piece in `~/court-corpus-build/CO/courts/adams/txt/`. **Every piece of every quote was found verbatim** (55 pieces, 0 missing).
- **Related ids.** Every `crt-`/`co-`/`edu-` id named in a rule or notes exists in `legal-tracker/research/*.csv` or `staging/*.csv`. I read each pointed-to statewide row to check the pointer says what the Adams row says it does.
- **Higher-law text read in full** (official C.R.S. 2026 on disk): 13-40-104 (all of (1), (4), (5)), 13-40-106, 13-40-107.5 (all), 13-40-108, 13-40-112, 13-40-113.5, 13-40-115, 13-40-122, 13-6-410; 30-1-104 (all of (1), (1.5), (2)), 30-1-105.5, 30-1-106, 30-1-107, 30-1-108, 30-1-109, 30-1-116. Rules from `~/court-corpus-build/CO/rules/lexis/`: C.R.C.P. 304 (all), 343(i).
- **Court and sheriff documents read in full:** `adams-county.txt`, `location-justice-center.txt`, `virtual-courtrooms.txt`, `webex-all-divisions.txt`, `legal-clinics-2026.txt` and `.raw.txt`, `sheriff-civil-process.txt`, `sheriff-service-information-form.txt`, `sheriff-civil-fee-schedule.txt`, `sheriff-eviction-information.pdf.txt`, `sheriff-eviction-information.txt`.
- **`rule` field (check 4).** One process word: the clinic row's "The saved flyer" (fix below). The virtual-prior-approval row's "contact the court for virtual appearance information" is the court's own instruction, quoted.
- **Office questions (check 6).** None in any rule.

---

## SERIOUS

### crt-co-adams-sheriff-notice-periods: SERIOUS

This is the row a landlord would use to choose a notice period. I found three problems with how it states the law and one missing period.

**Source 1.** C.R.S. 13-40-107.5(3) is the definition: "As used in this section, 'substantial violation' means any act or series of acts ...". The three-day period is in (4)(a):
> (4) (a) A tenancy may be terminated at any time on the basis of a substantial violation. The termination is effective three days after service of written notice to terminate tenancy.

**What the row says.** "A substantial violation ends the tenancy three days after a written notice (13-40-107.5(3), crt-co-substantial-violation-notice)". The citation field also says "13-40-107.5(3)".

**Problem 1.** The row cites the wrong subsection. The three-day rule is (4)(a).

**Source 2.** C.R.S. 13-40-104(1)(d): "ten days' notice ... except that, for a nonresidential agreement or an employer-provided housing agreement, three days' notice is required". And 13-40-104(5)(c): "'Employer-provided housing agreement' means a residential tenancy agreement between an employee and an employer ...".

**What the row says.** "For a landlord: a three-day rent demand on a residential tenancy is shorter than 13-40-104(1)(d) requires and doesn't meet it".

**Problem 2.** Employer-provided housing is a residential tenancy, and three days is its statutory period. So the landlord sentence is wrong for that case, and it contradicts the row's own earlier parenthetical. It is also wrong for an exempt residential agreement: three days is too short there, but the required period is five days, not ten.

**Source 3.** 13-40-104(1)(e.5)(II): residential "ten days after service of written notice to terminate tenancy"; for "a nonresidential tenancy or an employer-provided housing tenancy ... three days ... and ... an exempt residential agreement ... five days". 13-40-104(1)(j) has the same three- and five-day exceptions.

**What the row says.** "a repeat violation after a compliance notice, ten days residential (13-40-104(1)(e.5)); disturbing conduct, nuisance or negligent damage, ten days residential (13-40-104(1)(j) ...)".

**Problem 3.** These two clauses drop the three-day and five-day variants that the row gives for (d) and (e). Rule 79 requires each qualifier on its own sentence. The (j) clause also leaves out that the notice must describe the specific conduct.

**Source 4.** VERIFIED `crt-co-cares-30-day-notice`: "For a covered dwelling ... the landlord may not require the tenant to vacate before 30 days after giving the tenant a notice to vacate." `co-form-jdf99a-cure-periods-and-service` lists the form's 30-day CARES Act period.

**Problem 4.** The row presents its list as the periods that control, and it tells the landlord to "use the statutory periods". It never mentions the federal 30-day overlay. A landlord at a CARES Act covered property who follows the row would serve a 10-day notice and require the tenant to vacate too soon.

**Fix.** Replace `rule` with:
> The Adams County Sheriff's eviction information says a landlord's written demand to pay the rent due or vacate must be served three days before the landlord can go to court, and a notice to vacate 'for reasons of bad tenancy' ten days before, and that a lease can't waive either; its page repeats 'Must be served 3 days' and 'must be served 10 days prior'. Where this doesn't mesh: for nonpayment of rent, C.R.S. 13-40-104(1)(d) requires ten days' written notice for a residential tenancy, three days only for a nonresidential or employer-provided housing agreement, and five days for an exempt residential agreement; the lease may not waive it (crt-co-demand-nonpayment-period). For a breach of a lease condition, 13-40-104(1)(e) requires ten days residential (three nonresidential or employer-provided, five exempt residential; crt-co-demand-breach-period). A substantial violation ends the tenancy three days after a written notice to terminate (13-40-107.5(4)(a), crt-co-substantial-violation-notice). A repeat violation of the same condition after a compliance notice ends a residential tenancy ten days after a written notice to terminate (three nonresidential or employer-provided, five exempt residential; 13-40-104(1)(e.5)). Disturbing conduct, nuisance or negligent damage needs ten days' written notice describing the specific conduct (three nonresidential or employer-provided, five exempt residential; 13-40-104(1)(j), crt-co-demand-nuisance-damage). At a property covered by the federal CARES Act, the tenant can't be required to vacate before 30 days after a notice to vacate (crt-co-cares-30-day-notice, crt-co-cares-covered-property). Premises covered by part 13 of article 12 of title 38 need a cause ground or a no-fault notice (crt-co-for-cause-required, crt-co-no-fault-notice). The statute controls. For a landlord: a three-day rent demand meets 13-40-104(1)(d) only for a nonresidential or employer-provided housing agreement; for any other residential tenancy it is too short. Use the statutory periods and the statewide notice forms (co-form-jdf99a-cure-periods-and-service). What a demand must say and how it is delivered are statewide (crt-co-demand-contents, crt-co-notice-service-methods).

In `citation`, change "13-40-107.5(3)" to "13-40-107.5(4)(a)".

The notes are correct: (1)(e) has no waiver sentence of its own, and the sheet cites 13-40-106.

---

## MINOR

### crt-co-adams-courthouse: MINOR

**Source.** `adams-county.txt`: "Se ofrecen servicios de interpretacion. Favor de llamar a 303-659-1161 ." (Interpretation services are offered. Please call 303-659-1161.)

**What the row says.** "the page offers interpretation (in Spanish) at the same number".

**Problem.** The notice is written in Spanish. It doesn't limit the interpretation to Spanish, but the row's wording reads as if it does.

**Fix.** Replace "the page offers interpretation (in Spanish) at the same number" with:
> the page says, in Spanish, that interpretation services are offered at the same number

Everything else checks against the page: the address, the hours (windows 7:30 to 4:30, phones 8 to 4, building 7:30 to 5), the fourth-Wednesday closure and the mailing address.

### crt-co-adams-fed-no-local-notice: MINOR

**Source.** `webex-all-divisions.txt`, under ADAMS COUNTY: COUNTY COURT DIVISIONS: "Adams County Civil  Adams Evictions Returns  2661 015 0028". C.R.C.P. 312.5(a) (VERIFIED `co-rule-312-5-a-fed-answer-and-appear`) sets the return date as an appearance for the tenant.

**What the row says.** It says correctly that the court doesn't publish what happens at the return date. The landlord guidance is "follow the summons and the court's notices in the case".

**Problem.** Rule 6 requires a point that isn't published to come with the cautious course. Because the district runs a WebEx room for Adams eviction returns, the cautious course is to attend.

**Fix.** Replace the last sentence ("A WebEx room is listed for Adams eviction returns (crt-co-adams-fed-returns-webex).") with:
> A WebEx room is listed for Adams eviction returns (crt-co-adams-fed-returns-webex), so the cautious course is to attend at the return date and time in the summons, in person or remotely.

### crt-co-adams-fed-returns-webex: MINOR

**Source.** `virtual-courtrooms.txt` doesn't list an evictions room (no "evict" anywhere on the page). Most divisions there say "please dial 720-650-7664". Division 2 and Division X1 instead say "please dial any of these phone numbers ... 719-741-2484 / 970-488-2484 / 983-223-2484", and the WebEx sheet marks both "Court Call".

**What the row says.** "The Adams virtual courtrooms page has phone participants dial 720-650-7664 and enter the meeting number; the sheet gives no separate phone number for the evictions room."

**Problem.** The sentence reads as if that phone instruction covers the evictions room. The page lists only its divisions, and not all of them use that number.

**Fix.** Replace that sentence with:
> The Adams virtual courtrooms page, which doesn't list the evictions room, has phone participants for most divisions dial 720-650-7664 and enter the meeting number; the sheet gives no phone number for the evictions room.

### crt-co-adams-sheriff-service-request: MINOR

**Source.** C.R.S. 30-1-116(1):
> Except as provided in section 30-1-106, every officer shall collect every fee, as prescribed, for services performed by him or her in advance, if the same can be ascertained

30-1-106(2):
> A sheriff shall have the authority to establish billing accounts for licensed attorneys and licensed collection agencies that have a principal office located in the state.

The sheriff's page also gives the full mailing address: "4430 S. Adams County Pkwy., 1st Floor, Suite W5400, Brighton, CO 80601".

**What the row says.** "State law caps the fees and has them collected in advance where they can be worked out (C.R.S. 30-1-104, 30-1-116(1); ...), and any non-party aged 18 or older may also serve an eviction summons (C.R.C.P. 304(c); ...)."

**Problems.**
1. The row drops 30-1-116(1)'s opening exception. VERIFIED `crt-co-den-sheriff-writ-fee` keeps it.
2. C.R.C.P. 304(c) is the county court rule. A district court eviction follows C.R.C.P. 4.
3. The mailing address leaves out the floor and suite that the page prints.

**Fix.** Replace that sentence with:
> State law caps the fees and has them collected in advance where they can be worked out, except where the sheriff has set up a billing account for a licensed attorney or licensed collection agency with a principal office in Colorado (C.R.S. 30-1-104, 30-1-116(1), 30-1-106(2); crt-co-adams-sheriff-service-fees), and in a county court eviction any non-party aged 18 or older may also serve the summons (C.R.C.P. 304(c); crt-co-summons-service).

Change the mail address to "4430 S. Adams County Pkwy., 1st Floor, Suite W5400, Brighton, CO 80601". Add 30-1-106(2) to `citation`.

### crt-co-adams-sheriff-service-fees: MINOR

**Source.** C.R.S. 30-1-105.5(2):
> If a county has adopted a zone- or zip code-based mileage fee structure ... when any sheriff serves two or more papers on the same person, or serves papers on different persons at the same time and place in the same action, the sheriff shall charge the single zone- or zip code-based mileage fee for the first process and an additional ten dollars for each subsequent process served.

**What the row says.** It lists the per-paper fees and says "These are within the state caps", but it never mentions 30-1-105.5. Adams uses a zip-code structure. The VERIFIED Denver and Kit Carson fee rows (`crt-co-den-sheriff-service-fees`, `crt-co-kc-sheriff-service-fees`) both state the multiple-papers rule.

**Problem.** The rule matters when the sheriff serves co-tenants at one address. Without it, the row implies a full fee for each party.

**Fix.** After the mileage sentence ("... $25.00 for 80002)."), insert:
> When the sheriff serves two or more papers on the same person, or on different people at the same time and place in the same case (co-tenants at one address, for example), the charge is the single zip-code mileage fee for the first paper and $10 for each one after it (C.R.S. 30-1-105.5(2)); the schedule doesn't mention this.

Add 30-1-105.5(2) to `citation`.

I checked every figure against `sheriff-civil-fee-schedule.txt`, and each one matches: $35, $16, $60, $20, $60 levy, $60 return, $30 certificate of levy, and $4.00 and $25.00 mileage. Each statutory cap matches 30-1-104 as read: (a.5), (b.5), (c.5), (g), (j), (m), (ee) and (h.5)(II).

### crt-co-adams-sheriff-writ-fee: MINOR

**Source.** 30-1-116(1) and 30-1-106(2), both quoted above. 30-1-109:
> Any person liable for any costs or fees shall be entitled to receive on demand a certified bill of the same in which the items of service and the charges therefor shall be specifically stated.

30-1-104(1)(gg):
> A sheriff may charge a fee under this paragraph (gg) after the sheriff has provided a detailed accounting ...

**What the row says.**
- "30-1-116(1) has fees collected in advance where they can be worked out."
- "For a landlord: expect to prepay $200 plus the zip-code mileage to schedule the eviction; under (gg) the fee is charged after the sheriff gives the requester a detailed accounting of actual expenses."

**Problems.**
1. The row drops 30-1-116(1)'s 30-1-106 exception.
2. The last sentence puts "prepay" next to "the fee is charged after ... accounting" without saying how the two fit together. A landlord reads it as a contradiction.

**Fix.** Replace "30-1-116(1) has fees collected in advance where they can be worked out." with:
> 30-1-116(1) has fees collected in advance where they can be worked out, except as 30-1-106 provides (billing accounts a sheriff may set up for licensed attorneys and licensed collection agencies with a principal office in Colorado).

Replace the last sentence with:
> For a landlord: expect the sheriff to require $200 plus the zip-code mileage in advance to schedule the eviction. Under (gg) the requester is entitled to a detailed accounting of the sheriff's actual expenses before the fee is charged, and anyone liable for a fee may demand a certified fee bill (C.R.S. 30-1-109).

Add 30-1-106(2) and 30-1-109 to `citation`.

The rest of the row matches (gg) and (2) as read, and the page's "up to $200" sits beside the schedule's flat $200. The "for the courts" sentence is right.

**Drafter's question on the $66-an-hour deputy time.** The schedule's boxed note is headed "In regard to Order for Possession, Writ of Attachments and Notice of Levy". Its last line, "Deputy time for order, levies, and writs will be assessed for accrued time.", sits inside that box. The writ of restitution line is separate ("$200 + Mileage (no refund after scheduling)"). On its face the schedule doesn't apply deputy time to a writ of restitution, and the notes say this correctly. The schedule also doesn't say whether its "Order for Possession" lines ($75 service, $75 levy, $30 return) mean an order of possession of premises under (gg) or a replevin order for personal property. That isn't published. If they were (gg) orders, $75 plus deputy time would still be within the $200 cap for the first two hours. No row change.

### crt-co-adams-sheriff-summons-service-sheet: MINOR

**Source.** 13-40-104(1)(d) and (5)(c), quoted in the SERIOUS finding above. 13-40-115(1) says that after posting only, the court enters possession and may continue the case "until personal service upon the defendant is had". The money findings are in 13-40-115(2): "after personal service has been made ... the court or jury shall further find the amount of rent ...". VERIFIED `crt-co-posting-possession-only` cites "(1), (2)".

**What the row says.**
- "the sheet's three-day notice is not the residential period (crt-co-adams-sheriff-notice-periods)"
- "The money parts of a judgment are provided for only after personal service (13-40-115(1), crt-co-posting-possession-only)."

**Problems.**
1. The first sentence has the same overstatement as in the SERIOUS row: three days is the statutory period for employer-provided housing.
2. The money findings are in (2), not (1).

**Fix.** Replace "the sheet's three-day notice is not the residential period" with:
> the sheet's three-day rent notice meets the statute only for a nonresidential or employer-provided housing agreement

Change "(13-40-115(1), crt-co-posting-possession-only)" to "(13-40-115(1)-(2), crt-co-posting-possession-only)". Change "13-40-115(1)" in `citation` to "13-40-115(1)-(2)".

The rest checks against 13-40-112(1)-(3) and C.R.C.P. 304(c). This includes the next-business-day mailing, victim-survivor personal service only, 304(c)'s "not a party to the action" with no family bar, and the 7-day rule.

### crt-co-17jd-transcripts-no-audio: MINOR

**Source.** C.R.S. 13-6-410:
> A record shall be made of all small claims court proceedings ... A tape recording of the trial proceedings shall satisfy any requirements of a transcript for appeal, upon the payment of a nominal fee by the appellant.

**What the row says.** "The small claims appeal statute is such a law in part: C.R.S. 13-6-410 requires ... Whether that entitles the appellant to a copy of the recording is for the courts."

**Problems.**
1. "Such a law in part" decides that the district's "except when required by law" covers 13-6-410. The next sentence then leaves the practical point to the courts. The two sentences pull against each other.
2. `crt-co-kc-ao-2016-a-2-transcripts` is a 13th JD row, not a statewide one. It does set out the statewide statutes.

**Fix.** Replace those two sentences with:
> C.R.S. 13-6-410 requires a record of every small claims proceeding and makes a tape recording of the trial satisfy any transcript requirement for appeal, on payment of a nominal fee by the appellant; the statute controls. Whether it is a law that requires the district to provide the recording, or a copy of it to the appellant, is for the courts.

Replace "The county court appeal record rules are statewide (crt-co-kc-ao-2016-a-2-transcripts)." with:
> The county court appeal record statutes (C.R.S. 13-6-311, 13-6-410) are set out in crt-co-kc-ao-2016-a-2-transcripts.

### crt-co-17jd-collect-judgment-clinic: MINOR

**Source.** The flyer (`legal-clinics-2026.txt`) says at the top "Virtual Clinics are through Webex" and gives a Webex link. The collection clinic's column says "WHERE: Virtually (Zoom)". The last 2026 date listed is "DECEMBER 2".

**What the row says.** "... at 5:30 p.m. by Zoom ..." and "The saved flyer has no 2027 dates."

**Problems.**
1. The source contradicts itself on the platform, and the row states only one side of it.
2. "Saved" is a process word in `rule` (check 4).

**Fix.** Replace "by Zoom" with:
> virtually (its column says Zoom; the flyer's heading says its virtual clinics are through Webex)

Replace "The saved flyer has no 2027 dates." with:
> Its last 2026 date was December 2, and the flyer lists no 2027 dates.

---

## OK rows

| id | What was checked |
|---|---|
| crt-co-adams-virtual-prior-approval | Quotes found. 13-40-113.5(1)(a) is stated correctly, including the 48-hour discretion. C.R.C.P. 343(i) says what the row says ("governed by C.R.S. § 13-40-113.5"). The row says which controls, and the district/other-case split matches VERIFIED co-cjd-23-03-trials-in-person. The JDF 105 and 355(c) pointers are correct. |
| crt-co-adams-court-resource-center | Address, hours, fourth-Wednesday closure, phone, email, "Phone or email to schedule" and the four links all match `adams-county.txt`. The co-cjd-13-01 pointer is correct. |
| crt-co-adams-sc-no-local-info | "Information to come." is verbatim. Each statewide pointer (venue, 506(a), 504(a) 15 days, limit, 509(b)(1), 509(b)(3)) matches its VERIFIED row. The cautious course is stated. |
| crt-co-adams-sheriff-writ-execution | Every sentence matches `sheriff-eviction-information.pdf.txt`, including the phone hours, the sergeant (303) 655-3271, the movers and presence requirements, the one-hour rule and cancellation. 13-40-122(1)(c) lets the sheriff's office execute, and (2) gives the landlord immunity for following the officer's lawful directions, so the sheriff's practice and the statute fit together. The pointers to writ timing, 49 days, immunity and pets are correct. |

---

## Not checked

- **C.R.C.P. 4** (district court service, including 4(c) on who may serve) isn't on disk. So I couldn't check the sheet's "not an immediate family member" line against the district court rule (the drafter's third question). The row's county court statement under 304(c) is correct.
- **Adams County Resolution 2014-116** (county site, not fetched). I couldn't confirm the $200 writ fee or the mileage table against the resolution itself.
- **The "Demand" and "Notice" fees** ($35 plus mileage; the drafter's first question). 30-1-104 has no paragraph for serving a landlord's demand or notice: (a.5) covers "a summons or other writ of process". The schedule's $35 equals the (a.5) cap, and whether (a.5) reaches a landlord's demand is for the courts. A landlord may serve the demand without the sheriff (13-40-108, crt-co-notice-service-methods). The fee row doesn't state these fees, so nothing needs to change; the notes already handle it.
- **Statewide VERIFIED rows pointed to** were read only for what they say, not re-read against their own sources.
- **Sources the drafter didn't fetch:** the Spanish sheriff form, the Prohibited Items sheet, and the statewide transcript and records request forms.
