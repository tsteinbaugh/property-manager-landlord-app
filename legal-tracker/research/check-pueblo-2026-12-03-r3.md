# Independent check, round 3 (last): Pueblo County Court, Small Claims Division, 10th JD, Pueblo County Sheriff

Staging file: `legal-tracker/research/staging/court-pueblo.csv` (23 rows). Checked 2026-12-03 from disk only, with no fetches; the CSV was not edited.

**Counts: 23 checked. OK 19, MINOR 4, SERIOUS 0.**

MINOR: `crt-co-pueblo-sheriff-faq-liens`, `crt-co-pueblo-sheriff-faq-lease-termination`, `crt-co-pueblo-sheriff-civil-service`, `crt-co-pueblo-fed-dockets`.

What I did:
- **Quotes.** I split every quote on `[...]`, normalized it (NFKC, curly quotes and dashes folded, whitespace collapsed, statute page headers removed) and searched for it in `courts/pueblo/txt/` and `ocr/`, `courts/douglas/txt/`, `rules/lexis/` and the C.R.S. 2026 text. All 132 pieces were found verbatim. I compared AO 18-02's OCR with the page image (p-1.png) and it matches.
- **Pages read whole:** the sheriff's Eviction FAQ, Lease Termination FAQ, Liens FAQ and Civil Fees pages; the Notice to Attorneys (sections 1-14); AOs 18-02, 18-05, 13-06 and 23-02; JDF 102's footer; and the E-Filing for Non-Attorneys page (Douglas copy).
- **Higher law read in full** (official C.R.S. 2026):
  - 38-12-1302; 1303 (all of it, including (3)(c)(I)-(III)); 1304;
  - 13-40-104 (all of it); 107; 107.5; 108; 109; 111; 112; 113(3)-(4); 113.5; 114-118; 122(1)-(4);
  - 13-32-101(1)(c)(V) (both versions);
  - 30-1-104 (all of it); 105.5; 109;
  - 38-20-102(3); 107; 109; 116(1)-(2);
  - 13-6-311; 13-6-410;
  - C.R.C.P. 306(a).
- **Related ids.** Every `crt-`, `co-` and `edu-` id exists in `court-rules-CO.csv`, the staging files or `lease-clauses.csv`.
- **The 45-day military wording (faq-notices).** "forty-five where the landlord moving in, or whose family member is moving in, is on active military duty or is the spouse of someone who is, 38-12-1303(3)(c)(II)" matches (3)(c)(II). That subsection sits inside (3)(c), the move-in ground for the landlord or the landlord's family, and it turns on the landlord's own status. The shorter "forty-five for some military move-ins", used earlier in the row and in faq-lease-termination, is fine as a summary.
- **The end-of-term analysis and the 1302(1)(e) wording** in faq-notices and faq-lease-termination now match 1302(1)(e), 1303(2)(c), (3) and (5), 104(1)(c) and 107(1) and (4).
- **High-stakes rows:**
  - **Writ fee.** (gg)'s $200 cap, the accounting precondition and the once-per-location transportation charge are stated correctly. (2) excludes mileage. The $210 combined total exceeds the cap.
  - **E-filing.** 18-02 and 113.5(1)(b), (c)(II) and (e) are stated correctly.
  - **Remote appearances.** 113.5(1)(a) and (2) are stated correctly, with the 48-hour discretion.
  - **Summons form.** The amendment dates in 13-40-111(4) and (6) match the source note, and JDF 102 is "R: August 8, 2025".

---

## MINOR

### crt-co-pueblo-sheriff-faq-liens: MINOR (the landlord line says to mail the sale notice, but the statute requires delivery to an owner who lives in the county; the residue goes to the owner, not always the tenant)

C.R.S. 38-20-109(1):
> after delivering to the owner of such personal property or, if he or she does not reside in the county, transmitting by mail to him or her at his or her usual place of abode, if known, a copy of such notice [...] He or she shall render the residue of the proceeds and of the property unsold to the owner.

The rule paragraph correctly says "delivered or mailed to the owner". The landlord line, though, says "mail the sale notice to the tenant". Under the statute, mail serves only an owner who doesn't live in the county, so a landlord who only mails to a tenant still in Pueblo County hasn't met it. The lien also reaches household members' property (102(3)(a)), so the residue goes to whoever owns the property.

1. Replace "the residue of the proceeds and any unsold property go back to the tenant (38-20-109(1));" with "the residue of the proceeds and any unsold property go back to their owner (38-20-109(1));".
2. Replace "mail the sale notice to the tenant as well as publishing it;" with "deliver a copy of the sale notice to the owner of the property (mail it to the owner's usual home only if the owner doesn't live in the county) as well as publishing it;".

### crt-co-pueblo-sheriff-faq-lease-termination: MINOR (the notes still say 1303 rests on the statewide rows)

The rule now relies on 38-12-1302(1)(a), (b), (d), (e) and (f) and on 1303(3)(c)(II). Both are cited, and the round 2 line says they were read. The older sentence in the notes contradicts that line. Round 2 fixed the same sentence in faq-notices.

In notes, replace "38-12-1303 is as stated in the VERIFIED statewide rows." with "38-12-1302(1) and 38-12-1303 read in full 2026-12-03 in the official 2026 text."

### crt-co-pueblo-sheriff-civil-service: MINOR (30-1-105.5 charges the highest fee for the first paper, not just "the first fee")

C.R.S. 30-1-105.5(1):
> when any sheriff serves two or more papers on the same person, or serves papers on different persons at the same time and place in the same action, the sheriff shall charge the highest individual fee allowable pursuant to section 30-1-104 for the first process and an additional ten dollars for each subsequent process served.

Under (2), where a county uses ZIP-code mileage, the first process is charged the single ZIP-code mileage fee.

Replace "papers served at the same time and place in the same action cost the first fee plus $10 for each further paper (30-1-105.5)" with "two or more papers served on the same person, or on different persons at the same time and place in the same action, cost the highest single fee allowed for the first paper plus $10 for each further paper (30-1-105.5)".

### crt-co-pueblo-fed-dockets: MINOR (the citation leaves out 113(4)(a.5), which the rule states)

The rule says: "if a tenant who asserts the victim-survivor defense of 13-40-104(4)(a) asks to extend the trial, the court must find good cause to set it more than ten days after the answer". That is 13-40-113(4)(a.5), which the notes say was read.

In citation, replace "C.R.S. 13-40-111(1), 13-40-113(4)(a)" (end of field) with "C.R.S. 13-40-111(1), 13-40-113(4)(a), (a.5)".

---

## OK

| Row | Checked |
|---|---|
| crt-co-pueblo-clerk-filing | Address, hours, the spam warning, the Collections mailing address and "no phone payments" all match. 18-02's paper option and the CCE page's "cannot be started in CCE" are stated correctly |
| crt-co-pueblo-fed-summons-form | Section 8 matches. 111(1) and (4)-(6) match, and the dates match the source note. JDF 102 is R: August 8, 2025 |
| crt-co-pueblo-remote | The Virtual Courtrooms page and sections 2, 8 and 14 match. 113.5(1)(a), with the 48-hour discretion, and (2) match. The conflict is limited to residential county court evictions |
| crt-co-pueblo-fed-mediation | Section 11 matches. 110(1)(a) is as stated in rounds 1 and 2 |
| crt-co-pueblo-civil-returns | Section 4, including the Don'ts, matches. The note on how the court treats a plaintiff without an attorney is sized right |
| crt-co-pueblo-civil-trials | Sections 10 and 12 match |
| crt-co-pueblo-collection-hearings | Sections 5 and 7 match |
| crt-co-pueblo-self-help | Section 3 and the county page match |
| crt-co-pueblo-sheriff-writ-fee | The fee page matches. (gg) and (2) are read right. The $210 total exceeds the $200 cap for work under two hours. The cancellation question is left for the courts |
| crt-co-pueblo-sheriff-writ-execution | The Writ page matches. 122(1)(a), (a.5), (b), (2), (2.5), (3) and 115(3) are right |
| crt-co-pueblo-sheriff-faq-notices | Round 2's fixes are applied. 104(1)(c)-(e), 107, 108, 115(4), 1302(1) and 1303(1)-(3) and (5) are right. The 45-day wording matches 1303(3)(c)(II) |
| crt-co-pueblo-sheriff-faq-procedure | Round 2's fix (the 112(1) trigger) is applied. 111(1), 112(2)-(4), 115(1)-(2), 122(1), 13-32-101(1)(c)(V) and 113.5(1)(c)(II) are right |
| crt-co-pueblo-sc-not-published | Section 1's exclusion, the empty search result and the sheriff's fees match |
| crt-co-10jd-which-orders-govern | Round 2's fix is applied, and the listing and pages match |
| crt-co-10jd-ao-18-02-efiling | The OCR matches the page image. 113.5(1)(b), (c)(II) and (e) and the CCE page are right. Calling it a difference, not a conflict, is right |
| crt-co-10jd-ao-18-05-transcripts | The order matches. 13-6-410, 13-6-311(1)-(2) and 13-40-117(1), 118 and 120 are right |
| crt-co-10jd-ao-16-07-closures | As in round 2. C.R.C.P. 306(a)(1)-(2) is right |
| crt-co-10jd-ao-13-06-notice-to-set | The order matches. The 306(a) backward count is right |
| crt-co-10jd-ao-23-02-mifp | The order and its date (April 5, 2023) match. 13-32-101(1)(c)(V) is right |
