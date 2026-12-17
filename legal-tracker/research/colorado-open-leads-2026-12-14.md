# Colorado court research: open leads (2026-12-14)

Phase 4 is done (all 151 courts RESEARCHED; 1,003 VERIFIED rows in `court-rules-CO.csv`). Taylor, 2026-12-14: finish Colorado's open leads, then pause court research (`needs-taylor.md`, "Phase 5 decided").

**How this was built (read-only, 2026-12-14).** Every lead in `decision-log-CO.md` was gathered: the "Leads for Claude Code", "Leads (not done)", "**Leads:**", "Lead for a targeted fix", "For wrap-up" and "Not reached or not found" blocks. The court items in `docs/backlog.md` ("LLT research 2026-12-04/05", "2026-12-05" and "2026-12-08/09" follow-ups) and the open items in `needs-taylor.md` were added. Each lead was then checked against the later log sections, `git log -- legal-tracker/research` and the current text of `court-rules-CO.csv`, `court-contacts-CO.csv` and `courts-CO.csv`. The counts below come from scripted searches of those files today. A lead is open only if that check found no fix.

**Kinds.**
- **FIX:** a targeted edit from text already saved.
- **FETCH:** readable by a plain shell request.
- **CHROME:** must be read in Taylor's Chrome.
- **DATED:** a recheck on or after a date.
- **DROP:** only a clerk or agency could answer (`docs/court-research.md`, "Unpublished court practice"), or nothing is left for a landlord.

Sizes are rows affected, estimated where marked "about".

---

## FIX (31)

1. **Lease-library rows found wrong during court research** (5 lease rows, CO.csv, all VERIFIED).
   - Where logged: "Federal and statute layers (2026-12-01), Proposed targeted fixes"; "Statute rows: round 1 fixes"; "Statewide rows: round 2 fixes"; Larimer rounds 1-3; Douglas "For wrap-up"; Routt sheriff "Leads (not done)".
   - The rows:
     - `edu-post-writ-possessions-co`: add Colorado Works, the two exceptions and the 48-hour bar; drop the "public right-of-way" sentence.
     - `edu-for-cause-eviction-co`: the owner-residence exemption's single-family/duplex/triplex limit.
     - `edu-cares-act-notice-co`: Garate, 2023 CO 24, replacing "court decisions are not covered here".
     - `edu-entity-landlord-court-representation-co`: what part 1 of article 12 covers.
     - `edu-abandoned-property-co`: "signed by the addressee only".
   - Why open: none of the five texts has the change (checked in `lease-clause-library/clauses/CO.csv`), and no commit touches them.
   - **Status: done 2026-12-17:** all five corrected, each section read first; `lease-clause-decision-log-CO.md`, "2026-12-17: five education rows corrected from the court research".
   - Note: these are lease-library edits, so CLAUDE.md's library rules apply: read the statute first, a byte-exact round trip through `library.py`, `generate.py`, and the CO decision log.

2. **Writ and landlord-lien rows** (8 court rows).
   - Where logged: Larimer round 2/3 and Douglas "For wrap-up" (`crt-co-writ-property-immunity` states the lien without its limits); Routt round 3, "Lead for a targeted fix" (seven rows lack the whole-house caution); Routt sheriff "Leads (not done)" (`crt-co-pueblo-sheriff-faq-liens` lacks "signed by the addressee only").
   - The rows: `crt-co-writ-property-immunity`, `crt-co-pueblo-sheriff-faq-liens`, `-larimer-sheriff-removed-property`, `-douglas-sheriff-removed-property`, `-pueblo-sheriff-writ-execution`, `-mesa-sheriff-property-pets`, `-broomfield-bpd-property-pets`.
   - Why open: none of the seven has the whole-house wording, and the Pueblo liens row lacks "addressee only". Later units' rows have both.
   - **Status: done, check round 1 (1 serious, 4 minor) applied 2026-12-14, check round 2 (0 serious, 3 minor) applied 2026-12-14, rule 80 reads done, closed (group D, 2026-12-14):** 9 rows (the seven, plus Garfield's and Montrose's property-and-pets rows found by the same search) carry the whole-house caution and course; the Pueblo liens and Douglas rows add "signed by the addressee only"; the statewide immunity row states the lien's limits. decision-log-CO.md, "Targeted fix: writ, lien and fees, group D (2026-12-14)".
   - **Lead (group D check round 2, 2026-12-14; not done):** `crt-co-routt-sheriff-landlord-lien` (VERIFIED, outside group D) has the same servicemember course wording round 2 widened in group D: "if the tenant is in military service". The lien reaches household members' property (C.R.S. 38-20-102(3)(a)) and 50 U.S.C. 3958(a)(1) protects any servicemember's property, so the step would read "if the tenant, or a household member whose property it is, is in military service". A targeted fix for that row, read against both texts. decision-log-CO.md, "Targeted fix, group D: round 2 applied (2026-12-14)".

3. **36 U.S.C. 119 named but not cited** (about 78 rows).
   - Where logged: Hinsdale round 3, merge "Leads"; backlog, "LLT research 2026-12-08/09".
   - Why open: 86 rows name 36 U.S.C. 119, and only 8 carry it in `citation`. Citation only; no landlord text changes.
   - **Status: done (group A closed 2026-12-14)** (group A, 2026-12-14): 73 rows cited; 5 Hinsdale rows that name it only in a read list left.
   - **New lead (group B):** 70 rows name the National Day of Prayer in `rule` without 36 U.S.C. 119 in `citation` (group A check round 1, M1). decision-log-CO.md, "Targeted fix: notes and citations, group A (2026-12-14)".
     - **Status: done (group B closed 2026-12-14) (group B, 2026-12-14):** all 70 cited; decision-log-CO.md, "Targeted fix: quotes and citations, group B (2026-12-14)".

4. **National Day of Prayer line for `docs/court-research.md`** (1 doc, no rows).
   - Where logged: "National Day of Prayer: targeted fix applied (2026-12-08)", "For the wrap-up"; backlog 2026-12-08/09.
   - Why open: `docs/court-research.md` has no day-of-prayer text.
   - The proposed line is in the log. It covers count-backs, never extending the landlord's own deadline, and the Legal Tracker's deadline code.
   - **Status: done (group A closed 2026-12-14)** (group A, 2026-12-14): the paragraph is in `docs/court-research.md`, Phase 4. decision-log-CO.md, "Targeted fix: notes and citations, group A (2026-12-14)".

5. **Round notes missing from earlier units' rows** (103 rows; notes only).
   - Where logged: "Lead: round notes missing in earlier units' rows (2026-12-05)"; backlog 2026-12-04/05.
   - What's left: 103 rows still end their notes with "no independent check yet" and give no round or merge after it. The log estimated about 130. Examples: the 4th JD, El Paso, Montrose, Larimer, Boulder and Pueblo rows.
   - Why open: no commit appended the rounds. The Cheyenne merge tidied only the Cheyenne and Sedgwick rows.
   - **Status: done (group A closed 2026-12-14)** (group A, 2026-12-14): 126 rows given their unit's rounds; El Paso's round 3 and merge, missing from the log, are recorded there now. decision-log-CO.md, "Targeted fix: notes and citations, group A (2026-12-14)".

6. **"Later unit" notes tidy** (about 13 rule rows, about 27 contacts, 10 queue lines; notes only).
   - Where logged: nearly every unit's "Leads for Claude Code", from Teller through Kiowa; backlog "Costilla" and "Court leads".
   - Rule rows still calling a researched court a later unit, or stale since:
     - `crt-co-4jd-business-affidavit`, `-4jd-cjo-22-07-closures`, `-11jd-which-orders-govern`, `-9jd-which-orders-govern`, `-5jd-which-orders-govern`, `-14jd-which-orders-govern`, `-3jd-which-orders-govern`, `-moffat-self-help`, `-routt-self-help`;
     - `crt-co-15jd-which-orders-govern`: names only Prowers's empty order page, not Baca's, Cheyenne's or Kiowa's;
     - `crt-co-12jd-transcripts-recordings`: notes say JDF 4 wasn't fetched; it now is, at `saguache/jdf4-2025-09.pdf`;
     - `crt-co-9jd-which-orders-govern`: 25-03 and 25-04 aren't under "Read, no row";
     - `crt-co-23jd-cjo-25-31-weapons`: notes should add that the Lincoln County Courthouse, Hugo, is a 25-31 facility.
   - Contacts: the district contacts of the 1st, 3rd, 5th, 6th, 7th, 9th, 11th, 12th (one row), 14th, 15th, 16th, 22nd and 23rd JDs.
   - `courts-CO.csv`: the district `next_step` lines of the 1st, 3rd, 4th, 5th, 11th, 13th, 14th, 15th, 17th and 22nd JDs.
   - Why open: a scripted search found "later unit" in these rows with no update sentence after it. Commit f9e038a and the Jackson, Mineral and Phillips merges fixed only the 6th, 7th, 8th, 16th JD rows and some 12th and 13th JD contacts.
   - **Status: done (group A closed 2026-12-14)** (group A, 2026-12-14): 12 rule rows, 24 contacts, 10 queue lines (notes only; the 9th JD rule's "Read, no row" list itself is `rule` text and unchanged). decision-log-CO.md, "Targeted fix: notes and citations, group A (2026-12-14)".

7. **Chaffee quote marks** (3 rows).
   - Where logged: Park, "Leads for Claude Code".
   - The rows:
     - `crt-co-chaffee-returns` single-quotes 'at least 7 days before', but its quote reads "seven";
     - `crt-co-chaffee-remote` quotes a heading that isn't in its quote;
     - `crt-co-chaffee-courthouse-security` quotes a sign that is in capitals in the source.
   - Why open: all three single-quoted pieces are still in `rule`.
   - **Status: done (group B closed 2026-12-14) (group B, 2026-12-14)**; decision-log-CO.md, "Targeted fix: quotes and citations, group B (2026-12-14)".

8. **Fremont's "@ 3:00" with no "p.m."** (3 rows: `crt-co-11jd-cjd-16-05-closures`, `-fremont-fed-returns`, `-fremont-sc-not-published`).
   - Where logged: "Targeted fix: closure steps for seven counties (2026-12-10)", Leads.
   - Why open: the text is unchanged. The date has passed, so this is wording only.
   - **Status: done (group B closed 2026-12-14) (group B, 2026-12-14)**; decision-log-CO.md, "Targeted fix: quotes and citations, group B (2026-12-14)".

9. **30-1-105.5(1)'s "Except as provided in subsection (2)" quoted in `rule` but not in `quote`** (2 rows: `crt-co-routt-sheriff-service-fees`, `-summit-sheriff-service-fees`).
   - Where logged: "Clear Creek: round 3", Leads.
   - Why open: Clear Creek's row has the phrase in both fields; these two have it only in `rule`.
   - **Status: done (group B closed 2026-12-14) (group B, 2026-12-14)**; decision-log-CO.md, "Targeted fix: quotes and citations, group B (2026-12-14)".

10. **Whether 105.5(2)'s $35 is due on top of the zone fee for the first paper** (about 15 rows to read).
    - Where logged: "Las Animas and the 3rd JD: round 3", Lead; backlog 2026-12-04/05 ("zone-county rows that assume the $35").
    - Why open: later rows leave the question to the courts. Earlier zone-county rows don't: Adams, Jefferson, Pueblo, Mesa, Broomfield, Garfield, La Plata, Otero (4 rows), and the Lake and Summit collection-fee rows.
    - **Status: done, check round 1 (1 serious, 4 minor) applied 2026-12-14, check round 2 (0 serious, 3 minor) applied 2026-12-14, rule 80 reads done, closed (group D, 2026-12-14):** read from the text, it is for the courts (105.5(2) names only the zone or ZIP mileage fee and $10; (1) applies "Except as provided in subsection (2)"), and the cautious course is to pay the first paper's service fee if asked and get a certified fee bill; 26 rows now say so (the ledger's rows, plus every other earlier zone or ZIP-county row that settled either reading); Otero's eviction and small claims rows read, no change. decision-log-CO.md, "Targeted fix: writ, lien and fees, group D (2026-12-14)".

11. **4th JD orders tagged for El Paso only** (2 rows).
    - Where logged: Teller drafting, "Leads for targeted fixes to VERIFIED rows".
    - The rows:
      - `crt-co-4jd-cjo-2025-06-exhibits`: doesn't say 2025-06 is tagged and captioned for El Paso only, or that 2018-03, which it supersedes, is still tagged for Teller;
      - `crt-co-4jd-transcripts-no-audio`: rests partly on 2025-05, also tagged for El Paso only.
    - Why open: neither row says "El Paso only". (The Teller contact line in the same lead is fixed.)
    - **Status: done (group B closed 2026-12-14) (group B, 2026-12-14)**; decision-log-CO.md, "Targeted fix: quotes and citations, group B (2026-12-14)".

12. **`crt-co-22jd-ao-2026-02-paper-filings` not measured against C.R.C.P. 305(e)** (1 row).
    - Where logged: Moffat, "Lead for VERIFIED rows".
    - Why open: the row doesn't cite 305(e).
    - **Status: done, check round 1 (0 serious, 9 minor) applied 2026-12-14; rule 80 reads done, merged VERIFIED, closed (group E, 2026-12-14):** 305(e) stated and cited, with one added course step (ask that a paper refused only for its form be accepted); C.R.C.P. 5 stays CHROME item 4. decision-log-CO.md, "Targeted fix: district orders and statewide rows, group E (2026-12-14)".

13. **`crt-co-5jd-which-orders-govern` and 2026-13's judge reassignments** (1 row).
    - What's missing: Summit (Judge Gregory's recusals go to Judge Jones) and Clear Creek (the reverse).
    - Where logged: Summit "Lead for VERIFIED rows"; Clear Creek "Leads for Claude Code".
    - Why open: neither judge is named in the row.
    - **Status: done, check round 1 (0 serious, 9 minor) applied 2026-12-14; rule 80 reads done, merged VERIFIED, closed (group E, 2026-12-14):** 2026-13's county court reassignments named (Summit, Clear Creek, Eagle, Lake); course unchanged. decision-log-CO.md, "Targeted fix: district orders and statewide rows, group E (2026-12-14)".

14. **14th JD district rows and Routt's District Court Settings** (1 to 2 rows).
    - What's missing: Mondays 10-11 by phone, no notice to the clerk; no case management orders; district eviction returns are answer dates only.
    - Where logged: Routt "Leads (not done)"; Grand "Leads".
    - Why open: the settings appear only in `crt-co-routt-remote` and the Moffat returns row, not in the `crt-co-14jd-*` rows. (The C.R.C.P. 5 half is CHROME item 4.)
    - **Status: done, check round 1 (0 serious, 9 minor) applied 2026-12-14; rule 80 reads done, merged VERIFIED, closed (group E, 2026-12-14):** new staged row `crt-co-14jd-routt-district-settings` (NEEDS_REVIEW) and a pointer in `crt-co-14jd-which-orders-govern`. decision-log-CO.md, "Targeted fix: district orders and statewide rows, group E (2026-12-14)".

15. **`crt-co-11jd-which-orders-govern` naming Directive 18-05 and the Chaffee-only 20-03/10-02 listings** (1 row).
    - Where logged: Chaffee "Leads for Claude Code"; Park "Leads"; Custer.
    - 18-05 is saved (`chaffee/cjo-18-05.pdf`).
    - Why open: the row names none of them. (18-02 and 20-11 are FETCH item 3.)
    - **Status: done, check round 1 (0 serious, 9 minor) applied 2026-12-14; rule 80 reads done, merged VERIFIED, closed (group E, 2026-12-14):** 18-05, 18-02, 20-11, 20-03 (superseded by 22-02) and 10-02 named; course unchanged. decision-log-CO.md, "Targeted fix: district orders and statewide rows, group E (2026-12-14)".

16. **6th JD and order 2016-9** (2 rows).
    - What's open:
      - `crt-co-6jd-which-orders-govern` should name Archuleta's 2016-9 and point to `crt-co-archuleta-ao-2016-9-efiling`;
      - whether 2016-9, captioned for all three counties, governs La Plata filings (`crt-co-la-plata-clerk-filing`).
    - Where logged: Archuleta "Leads for Claude Code".
    - Why open: neither row mentions 2016-9. San Juan's half of the lead closed in its own unit.
    - **Status: done, check round 1 (0 serious, 9 minor) applied 2026-12-14; rule 80 reads done, merged VERIFIED, closed (group E, 2026-12-14):** both rows state 2016-9; whether it governs La Plata is for the courts, and La Plata's course gained two steps that meet it either way. decision-log-CO.md, "Targeted fix: district orders and statewide rows, group E (2026-12-14)".

17. **No row for a Broomfield money case** (1 new row).
    - Where logged: "Search-redo changes: independent check applied (2026-12-05)", Lead; backlog 2026-12-04/05.
    - The row would hold the money-case advisement and paragraph 9 of the 2021 order, both saved.
    - Why open: no `crt-co-broomfield-*money*` row exists.
    - **Status: done, check round 1 (0 serious, 9 minor) applied 2026-12-14; rule 80 reads done, merged VERIFIED, closed (group E, 2026-12-14):** new staged row `crt-co-broomfield-money-returns` (NEEDS_REVIEW). decision-log-CO.md, "Targeted fix: district orders and statewide rows, group E (2026-12-14)".

18. **Statewide 2021 "FAQs for Tenants" flagged as outdated** (1 new statewide row).
    - Why: its moratorium and 30-day answers expired in 2021.
    - Where logged: Prowers "Leads for Claude Code"; backlog.
    - The PDF is saved as `faqs-tenants-2021.pdf`.
    - Why open: 21 county rows mention the FAQs, but no statewide row flags them.
    - **Status: done, check round 1 (0 serious, 9 minor) applied 2026-12-14; rule 80 reads done, merged VERIFIED, closed (group E, 2026-12-14):** new staged statewide-form row `crt-co-form-faqs-tenants-2021` (NEEDS_REVIEW). decision-log-CO.md, "Targeted fix: district orders and statewide rows, group E (2026-12-14)".
    - Fetched 2026-12-14 (Broomfield's "Frequently Asked Questions for Tenants" link, the group E lead): `~/court-corpus-build/CO/statewide/fetch-2026-12-14b/broomfield-media-7304.pdf`. media/7304 redirects to the same `FAQs for Tenants English y Español 8.9.21.pdf`, and the file is byte-identical (SHA-256 3b4115f5...) to the saved `courts/prowers/faqs-tenants-2021.pdf`: it is the 2021 sheet. The link sits on the County Court - Civil page, labelled "Colorado Department of Local Affairs (DOLA) - Division of Housing". `crt-co-form-faqs-tenants-2021`'s note that the link wasn't fetched and its sameness unknown can now say it is the same file (a notes edit for a later fix; no row edited here).
    - **Status: done, check round 1 (0 serious, 7 minor) applied 2026-12-14; rule 80 reads done, merged VERIFIED, closed (group G, 2026-12-14):** `crt-co-form-faqs-tenants-2021`'s notes now say Broomfield's media/7304 is the same file (byte-identical, SHA-256 in `SOURCES.txt`), replacing the "not fetched" sentence. decision-log-CO.md, "Targeted fix: Denver sheriff pages, Clear Creek minutes, Broomfield's FAQs link, group G (2026-12-14)".

19. **Stale self-help phone numbers** (3 rows plus earlier units' self-help contacts).
    - Where logged: Prowers "Leads"; backlog ("compare earlier units' self-help phone numbers with the current Judges and Staff pages").
    - Why open: 719-336-8928 is still in `crt-co-prowers-self-help`, `-baca-self-help` and `-kiowa-self-help`. The cross-check of earlier units was never done.
    - **Status: done, check round 1 (0 serious, 9 minor) applied 2026-12-14; rule 80 reads done, merged VERIFIED, closed (group E, 2026-12-14):** the three rows already give 8928 only as the 2024 list's number and call 8929 (notes only); the cross-check of all 88 self-help contacts found no stale number. decision-log-CO.md, "Targeted fix: district orders and statewide rows, group E (2026-12-14)".

20. **CJD 05-03 checks** (about 6 to 8 rows; backlog 2026-12-04/05, "CJD 05-03 leads (unchecked)"; Archuleta "Leads").
    - The checks:
      - La Plata's local "listening" CD form and fee, against VI.D.2 and Appendix A;
      - stale CJD 05-03 section numbers in the older 1st, 13th, 14th, 18th and 21st JD order rows;
      - the 7th and 12th JDs' "Completed transcripts will not be uploaded", against VI.G.3.
    - Why open: only the Kit Carson and Grand rows cite VI.D.2 or VI.G.3.
    - **Status: done (group B closed 2026-12-14) (group B, 2026-12-14)**; decision-log-CO.md, "Targeted fix: quotes and citations, group B (2026-12-14)".

21. **`crt-co-12jd-ao-2016-06-closures` should say 24-11-110 controls the reset date** (1 row).
    - Where logged: backlog 2026-12-04/05, "Statewide time rule".
    - Why open: the row doesn't cite 24-11-110. (The other half, the Rule 306 row's Friday before a Saturday holiday, is done.)
    - **Status: done, done (group C closed 2026-12-14) (group C, 2026-12-14):** the row states 24-11-110 and 24-11-101(2) above the order ("the statute controls") with the repeating continuance step (with item 28). decision-log-CO.md, "Targeted fix: calendar and time counts, group C (2026-12-14)".

22. **12th JD small claims count-backs** (5 rows).
    - Where logged: "Mineral: round 3", Leads.
    - What's missing: the Friday before a Saturday holiday is missing from `crt-co-saguache-sc-not-published`, `-alamosa-sc-`, `-rio-grande-sc-`, `-conejos-sc-` and `-costilla-sc-`. The later December 24s are also missing from the first three.
    - Why open: only Mineral's row has both.
    - **Status: done, done (group C closed 2026-12-14) (group C, 2026-12-14):** all five rows count the later Friday and (Saguache, Alamosa, Rio Grande) the later December 24s as closed, with tool-checked examples; Rio Grande's row now names its posted closures. decision-log-CO.md, "Targeted fix: calendar and time counts, group C (2026-12-14)".

23. **Two Mineral items** (1 to 2 rows and 1 contact).
    - The items:
      - AO 2021-01 6(d)'s court-ordered mediation, in the 12th JD rows;
      - Judge Cortez-Rodriguez in the district courthouse contact (the Alamosa clerk contact names her). Check it against the saved Judges and Staff page.
    - Where logged: "Mineral: round 3", Leads.
    - Why open: no later fix.
    - **Status: done, check round 1 (0 serious, 9 minor) applied 2026-12-14; rule 80 reads done, merged VERIFIED, closed (group E, 2026-12-14):** the six 12th JD mediation rows state AO 2021-01 6(d) ("sets up or requires mediation"); the Mineral and Rio Grande courthouse contacts note Judge Cortez-Rodriguez. decision-log-CO.md, "Targeted fix: district orders and statewide rows, group E (2026-12-14)".

24. **Time rules for courts closed on some weekdays** (about 8 to 16 rows, from saved Lexis and order text).
    - The three rules:
      - C.R.C.P. 377, "deemed always open" (Jackson round 3);
      - C.R.C.P. 305.5(e): e-filing by 11:59 p.m., and "opt in as soon as the case is filed" (Hinsdale "Leads"; backlog "Court leads");
      - whether county court e-filing has C.R.C.P. 121 § 1-26(5)'s 11:59 p.m. cutoff (Dolores round 3).
    - Rows reached: the Friday- and weekday-closed courts (Ouray, San Juan, Dolores, Custer, Kiowa, San Miguel, Jackson, Mineral, Hinsdale).
    - Why open: only `crt-co-hinsdale-closures` cites 377 or 305.5(e).
    - **Status: done, done (group C closed 2026-12-14) (group C, 2026-12-14):** 377(a)-(b) and 305.5(e) with the opt-in caution in the 8 other closures rows; county e-filing's 11:59 p.m. rule is 305.5(e) (121 § 1-26(5) is the district counterpart). decision-log-CO.md, "Targeted fix: calendar and time counts, group C (2026-12-14)".

25. **13-40-110(1)(b)'s mediation waiver** (1 statewide row).
    - Where logged: "Jackson: round 3", Leads.
    - The gap: the mediation affidavit's grounds don't name the tenant's waiver.
    - Why open: no later fix. The county rows only point to it.
    - **Status: done, check round 1 (0 serious, 9 minor) applied 2026-12-14; rule 80 reads done, merged VERIFIED, closed (group E, 2026-12-14):** waiver stated with a cautious course; whether filing on a later, separate waiver is allowed is for the courts; no lease change. decision-log-CO.md, "Targeted fix: district orders and statewide rows, group E (2026-12-14)".

26. **An unposted December 24 as a return date the landlord fills in** (2 rows: Ouray and Hinsdale returns).
    - Where logged: San Miguel round 3, Leads; backlog "Court leads".
    - Why open: San Miguel's own rows were fixed in its round 2; Ouray's and Hinsdale's weren't.
    - **Status: done, done (group C closed 2026-12-14) (group C, 2026-12-14):** Ouray's return, filing-day and money-case date steps (and San Miguel's two date steps) leave out an unposted December 24; Hinsdale unchanged (its dates are third Fridays, never December 24). decision-log-CO.md, "Targeted fix: calendar and time counts, group C (2026-12-14)".

27. **Contacts' source fields** (about 5 to 20 contacts).
    - What's left:
      - the Ouray clerk contact's source fields (it should name the statewide e-filing page);
      - the merged Ouray small claims contact's Monday-trial line (San Miguel round 2's lead);
      - "the contacts' source-field gaps (also in earlier units)".
    - Where logged: Hinsdale round 3; San Miguel round 3; Jackson rounds 1 and 3.
    - Why open: no later fix. The size depends on a scan of `court-contacts-CO.csv`.
    - **Status: done (group A closed 2026-12-14)** (group A, 2026-12-14): 103 contacts' source fields (e-filing page 40, December announcement 51, 2027 Holiday Closures 5, Collections & Payments 47). Delta's D07 page added in check round 1; the Ouray small claims Monday-trial line, a claim change, moves to group C. decision-log-CO.md, "Targeted fix: notes and citations, group A (2026-12-14)".
    - **Ouray small claims Monday-trial line: done, done (group C closed 2026-12-14) (group C, 2026-12-14)**; decision-log-CO.md, "Targeted fix: calendar and time counts, group C (2026-12-14)".

28. **District closure-order rows and the continuance step** (about 11 district rows, plus 2 Teller rows).
    - What's open:
      - the continuance-step fix left district order rows out ("District order rows were out of scope", `fix-continuance-step-2026-12-10.md`; for example `crt-co-4jd-cjo-22-07-closures`, `-18jd-cjo-26-02-closures`, `-8jd-ao-2016-7-closures`, `-23jd-cjo-25-34-closures`);
      - Teller's general Order 2022-7 step "comes back only once" ("Targeted fix: year-end closures", Leads). The order resets cases automatically, so the check may find it right as written.
    - Why open: no later fix names these rows.
    - **Status: done, done (group C closed 2026-12-14) (group C, 2026-12-14):** 10 district rows state 24-11-110 above the order and give the repeating continuance step (simulator 14,798 cases, 0 misses); Teller's two rows repeat. decision-log-CO.md, "Targeted fix: calendar and time counts, group C (2026-12-14)".

29. **Consistency pass from the closure leads** (about 90 row edits; the groups overlap).
    - Where logged: "Targeted fix: closure leads (2026-12-10)", "Leads, for a consistency pass"; the mailing-step round 2 Leads.
    - The items:
      - about 25 clerk-filing rows cite only 13-40-112(2), with no 24-11-101;
      - 27 rows name the 2027 Fridays without citing the Holiday Closures page;
      - `crt-co-montezuma-sheriff-eviction-papers` says "closed all day" without citing the announcement (confirmed);
      - the contact hours of Huerfano, Las Animas, Teller and Montezuma omit the December 2026 closings (moot after December 31, 2026);
      - 33 rows' notes say "four" further weekdays were tested, where six were (**done (group A closed 2026-12-14)**, group A, 2026-12-14: 28 rows; decision-log-CO.md, "Targeted fix: notes and citations, group A (2026-12-14)");
      - a one-line gloss on `crt-co-summons-service` and `co-form-jdf100-posting-no-money-judgment` (confirmed absent);
      - Baca's "whenever the court is closed ... for any other reason" (7 rows, stricter than the law);
      - optional: a "mail it the day you file" tip.
    - **Citation items (24-11-101, the Holiday Closures page, Montezuma's announcement): done (group B closed 2026-12-14) (group B, 2026-12-14)**; decision-log-CO.md, "Targeted fix: quotes and citations, group B (2026-12-14)". The gloss, "any other reason" and December contact-hours items stay with group C.
    - **Gloss (2 rows), "any other reason" (20 rows, not 7) and December contact hours (19 contacts, and 72 more in check round 1): done, done (group C closed 2026-12-14) (group C, 2026-12-14)**; decision-log-CO.md, "Targeted fix: calendar and time counts, group C (2026-12-14)".
    - Why open: this is the last fix's own list. Nothing after it.

30. **Courts whose pages leave out a weekday without saying "closed"** (up to about 10 closures rows).
    - Where logged: Kiowa rounds 1-3, Leads.
    - What to do: read each unit's saved pages. Dolores and Jackson are known to say "closed".
    - Why open: no later fix.
    - **Status: done, done (group C closed 2026-12-14) (group C, 2026-12-14):** pages read; no row change (each row already treats the left-out weekdays as doubtful). decision-log-CO.md, "Targeted fix: calendar and time counts, group C (2026-12-14)".

31. **The "January 10, 2028" small claims example** (15 rows).
    - The example says "served by Thursday, December 23, 2027". It becomes Wednesday, December 22 if the 13th JD posts a December 23, 2027 noon closing.
    - Where logged: "Phillips: round 2", Lead.
    - The choice: add the conditional now (FIX), or settle it at the late-2027 recheck (DATED item 4).
    - **Status: done, done (group C closed 2026-12-14) (group C, 2026-12-14):** the conditional added now (17 rows, with Alamosa and Rio Grande); the DATED recheck stays. decision-log-CO.md, "Targeted fix: calendar and time counts, group C (2026-12-14)".

---

## FETCH (9)

1. **Denver Sheriff "Civil Processes" page** (denvergov.org; 0 rows depend).
   - Where logged: `needs-taylor.md`, "Denver County Court and Denver District Court"; `courts-CO.csv` 2nd JD line ("Open").
   - Why open: never fetched (the two-request limit). The Denver sheriff rows rest on D.R.M.C. 14-122 and 14-123.
   - Fetched 2026-12-14: `~/court-corpus-build/CO/statewide/fetch-2026-12-14b/denvergov-sheriff-civil-processes.html` (Denver Sheriff Department, Civil Processes; undated, page footer © 2026): the Civil Unit serves only inside the City and County of Denver, returns unserved any incomplete or invalid address, wants a Civil Process Information Form, one court-certified copy and prepaid fees (check or money order) sent to 201 W. Colfax Ave., 1st Floor Atrium, Denver 80202 (720-865-9556, Monday-Friday 8:00 a.m.-4:00 p.m., closed holidays), and mails any partial refund for an unserved paper from the Auditor's Office 4 to 6 weeks after the return. Also fetched, linked from it: `denvergov-sheriff-eviction-info-sheet.html` (Eviction Information Sheet: the writ goes to the Civil Unit; after the fee a deputy posts an Eviction Scheduled Notice and sets the date with the landlord, sunrise to sunset; cancel by 4:00 p.m. the business day before or the fees are forfeited; the landlord or a fully authorized representative must be there with enough movers to clear the unit in two hours, or the eviction is cancelled; a second cancellation isn't rescheduled; reschedule inside the writ's 49 days) and `denvergov-sheriff-fee-schedule.html` (Civilian Division Fee Schedule under 30-1-104 and D.R.M.C. 14-123: $35 served / $20 not served, $10 each extra paper at the same time and place, writ of restitution $120 "plus actual costs after two hours", ZIP-zone mileage from $0.55 to $18.15, its stated rate still "2012 ... 55.5 cents per mile", and settlements without sale shown as a flat $150 where the ordinance gives a percentage capped at $150). Bears on `crt-co-den-sheriff-writ-fee`, `-service-fees` and `-collection-fees` only as a source the rows could add (the figures match the ordinance but for the page's flat $150 and stale mileage line); the eviction sheet's cancellation, presence, movers and 49-day points are landlord steps no Denver row states yet. No row edited.
   - **Status: done, check round 1 (0 serious, 7 minor) applied 2026-12-14; rule 80 reads done, merged VERIFIED, closed (group G, 2026-12-14):** the three pages added as sources to `crt-co-den-sheriff-writ-fee`, `-service-fees` and `-collection-fees` (the page's 2012 mileage line and several-papers wording, and its $150 settlement line, with no percentage, stated against D.R.M.C. 14-123, the ordinance controlling on its face, courses safe either way); new staged row `crt-co-den-sheriff-eviction-steps` (NEEDS_REVIEW, `staging/court-group-g.csv`) for the eviction sheet's landlord steps, the 49 days measured against C.R.S. 13-40-115(3). decision-log-CO.md, "Targeted fix: Denver sheriff pages, Clear Creek minutes, Broomfield's FAQs link, group G (2026-12-14)".

2. **1st JD CJO 2019-17, "Weapons and Prohibited Items"** (up to 2 new district rows).
   - Where logged: Gilpin "Judgment calls" and "Leads".
   - 2020-19, on electronic devices, is already saved (`cjo-2020-19-electronic-devices.pdf`, a scan, so OCR it).
   - Why open: 2019-17 isn't in any row or saved file. 2020-19 is only mentioned in `crt-co-1jd-transcripts-no-audio`.
   - **Status: done, check round 1 (0 serious, 9 minor) applied 2026-12-14; rule 80 reads done, merged VERIFIED, closed (group E, 2026-12-14):** new staged rows `crt-co-1jd-cjo-2019-17-weapons` and `crt-co-1jd-cjo-2020-19-devices` (NEEDS_REVIEW). decision-log-CO.md, "Targeted fix: district orders and statewide rows, group E (2026-12-14)".
   - Fetched 2026-12-14: `~/court-corpus-build/CO/statewide/fetch-2026-12-14/cjo-1jd-2019-17-weapons.pdf` (media/6343, a scan; OCR in `txt/cjo-1jd-2019-17-weapons.ocr.txt`), 1st JD Chief Judge Order 2019-17, "Weapons and Prohibited Items", dated December 30, 2019: no one but peace officers may bring firearms or deadly, dangerous or illegal weapons into the court areas of the Jefferson County courts building (100 Jefferson County Parkway, Golden) and the Gilpin County Courthouse, a concealed-carry permit is no exception, and anyone entering may be searched on reasonable suspicion (enforced by the sheriff and by contempt). Also OCR'd, no request: the saved `courts/jefferson/cjo-2020-19-electronic-devices.pdf` into `~/court-corpus-build/CO/statewide/fetch-2026-12-14/txt/cjo-1jd-2020-19-electronic-devices.ocr.txt` (CJO 2020-19, Amended Order Regarding the Use of Electronic Devices in Court Facilities, September 17, 2020; it rescinds earlier 1st JD device orders, including 2019-14).

3. **11th JD Directives 18-02 (electronic devices, second amended June 21, 2024) and 20-11 (prohibited conduct)** (1 to 2 new district rows).
   - Where logged: Park "Leads"; Custer drafting and round 3 Leads.
   - Why open: neither is saved or in any row.
   - **Status: done, check round 1 (0 serious, 9 minor) applied 2026-12-14; rule 80 reads done, merged VERIFIED, closed (group E, 2026-12-14):** new staged rows `crt-co-11jd-cjd-18-02-devices` and `crt-co-11jd-cjd-20-11-conduct` (NEEDS_REVIEW). decision-log-CO.md, "Targeted fix: district orders and statewide rows, group E (2026-12-14)".
   - Fetched 2026-12-14: `~/court-corpus-build/CO/statewide/fetch-2026-12-14/cjd-11jd-18-02-second-amended-2024-06-21.pdf` (media/15592), 11th JD Chief Judge Directive 18-02, Order Regarding Electronic Devices in Judicial Buildings, dated August 7, 2018 (its footer notes amendments of 5/10/23 and 6/10/24; the listing calls it "Second Amended June 21, 2024"): in hallways and public areas devices must be silent and recording is allowed if not disruptive, but never at the clerk's window, jury areas, of jurors or in the Family Court Facilitator's and Self Represented Litigant Coordinator's offices; in courtrooms devices stay off except muted use for notes and stored case material, with no recording or transmission, and violations risk confiscation and contempt.
   - Fetched 2026-12-14: `~/court-corpus-build/CO/statewide/fetch-2026-12-14/cjd-11jd-20-11-prohibited-conduct.pdf` (media/15583), 11th JD Chief Judge Order 20-11, Prohibited Conduct Inside Court Facilities, August 10, 2020: inside the district's courthouses (in Custer, only the part of the county building the courts use) no demonstrating, picketing, distributing literature, campaigning, soliciting or commercial activity that interferes with court business.

4. **CJD 23-02, "Virtual Proceedings Policy" (media/6933)** (possibly 1 new statewide row).
   - Where logged: Chaffee "Leads"; backlog ("read CJD 23-02").
   - Why open: `crt-co-chaffee-remote`'s notes still say it wasn't fetched.
   - **Status: done, check round 1 (0 serious, 9 minor) applied 2026-12-14; rule 80 reads done, merged VERIFIED, closed (group E, 2026-12-14):** read; criminal live streaming only, so no row; `crt-co-chaffee-remote`'s notes record it. decision-log-CO.md, "Targeted fix: district orders and statewide rows, group E (2026-12-14)".
   - Fetched 2026-12-14: `~/court-corpus-build/CO/statewide/fetch-2026-12-14/cjd-23-02-virtual-proceedings.pdf` (media/6933). Linked as "Virtual Proceedings Policy", but its own title is "Live Streaming Coverage of Criminal Court Proceedings in the Trial Courts", Chief Justice Directive 23-02, adopted April 12, 2023, effective May 15, 2023. It governs live streaming of criminal proceedings only; the one point a landlord's case could touch is its viewer conduct rule (no recording, screenshots or photos of a live-streamed proceeding without the court's permission). It says nothing on civil or eviction remote appearances, so a statewide row looks unlikely.

5. **7th JD order 2020-05, "Court Closures to the Public"** (0 to 1 row).
   - Where logged: San Miguel round 3, Leads; backlog.
   - Why open: not saved. (The saved `cjo-2020-05-fed-filing.pdf` is the 1st JD's order of the same number.)
   - **Status: done, check round 1 (0 serious, 9 minor) applied 2026-12-14; rule 80 reads done, merged VERIFIED, closed (group E, 2026-12-14):** stated in `crt-co-7jd-which-orders-govern` as written; whether rescinded is for the courts; the row doesn't say courts are closed now, and adds a step to check the county page's hours and closures. decision-log-CO.md, "Targeted fix: district orders and statewide rows, group E (2026-12-14)".
   - Fetched 2026-12-14: `~/court-corpus-build/CO/statewide/fetch-2026-12-14/ao-7jd-2020-05-court-closures.pdf` (media/12100), 7th JD Administrative Order 2020-05, Court Closures to the Public, March 24, 2020: COVID-19 closure of the district's court locations to the public from March 25, 2020 "until this order is rescinded", essential functions continuing. It is a 2020 emergency order, so it bears on a landlord's case today only if it is still treated as in force (no rescinding order was found in the saved listings).

6. **Pitkin order 26-02** (reduced courthouse hours, 09/28/2026; listed with no file) (1 row: Pitkin clerk-filing).
   - Where logged: Pitkin "Leads".
   - What to do: recheck the listing for a file.
   - Fetched 2026-12-14: `~/court-corpus-build/CO/statewide/fetch-2026-12-14/pitkin-cjo-list-p0.html` (the Pitkin chief judge orders listing, refetched). 26-02, "Order Approving a Reduction in Courthouse Hours in Pitkin County" (09/28/2026), still has no file attached, so the reduced hours themselves are still unread; recheck later.

7. **County resolutions behind sheriff fee figures** (up to 3 rows).
   - The resolutions:
     - Clear Creek's R-10-81 and R-10-95 (zone and criminal mileage);
     - Routt's Resolution 2010-048 and its zone map (the fee sheet is saved, the resolution isn't);
     - Bent County Resolution 2024-15 (first-floor firearms).
   - Where logged: Clear Creek, Routt sheriff and Bent "Leads".
   - Fetch only from the county's own site, found from an official page.
   - Fetched 2026-12-14 (Clear Creek): `~/court-corpus-build/CO/statewide/fetch-2026-12-14b/clearcreek-bocc-minutes-2010-ADID70.pdf` (Archive Center, Board of County Commissioners minutes for 2010, 199 pages): the August 11, 2010 consent agenda approves "Resolution #10-81, Resolution concerning mileage fees charged by Clear Creek County Sheriff's Office for serving process in non-criminal actions" (noted as "per a statutory change"), and August 25, 2010 approves #10-95 for criminal actions. So R-10-81 is a commissioners' resolution on civil mileage, but its text (whether it sets figures or a per-mile formula recomputed each year) isn't in the minutes; the site search and Archive Center showed no copy (`clearcreek-search-R-10-81.html`, `clearcreek-archive.html`; `/163/Search-Records` now redirects to property records). `crt-co-clear-creek-sheriff-service-fees`'s "set by resolution" point stays conditional; the minutes could be added as a source for the resolution's existence and subject.
   - Not found (Routt): Resolution 2010-048 isn't linked from any Routt page read; the county's Commissioners Minutes archive (`routt-archive-amid38.html`) starts January 3, 2012, and the sheriff's Records page (`routt-records.html`) covers criminal records only. `crt-co-routt-sheriff-service-fees` unchanged; the zone map stays unread (interactive ArcGIS app).
   - Not requested (Bent): no official page read (the Bent County court pages, AO 2024-04) links Bent County's own site, so Resolution 2024-15 couldn't be reached by an allowed route; Bent's rows rest on AO 2024-04's description of it.
   - **Status: done, check round 1 (0 serious, 7 minor) applied 2026-12-14; rule 80 reads done, merged VERIFIED, closed (group G, 2026-12-14):** Clear Creek's minutes added as a source to `crt-co-clear-creek-sheriff-service-fees` (rule, quote, citation, notes); the resolution's text isn't saved, so the zone-county point stays conditional and the rule says so. Routt and Bent unchanged (not reached). decision-log-CO.md, "Targeted fix: Denver sheriff pages, Clear Creek minutes, Broomfield's FAQs link, group G (2026-12-14)".

8. **Rule Change 2025(25)** (C.R.C.P. 3.1 and 4, effective March 16, 2026, the district court counterpart) (0 rows expected).
   - Where logged: `needs-taylor.md`, "Held coloradojudicial.gov fetches".
   - Why open: listed as not fetched.
   - **Status: done, check round 1 (0 serious, 9 minor) applied 2026-12-14; rule 80 reads done, merged VERIFIED, closed (group E, 2026-12-14):** one new staged statewide-rule row, `co-rule-3-1-4-district-fed` (NEEDS_REVIEW), since district courts also hear evictions (13-40-109). decision-log-CO.md, "Targeted fix: district orders and statewide rows, group E (2026-12-14)".
   - Fetched 2026-12-14: `~/court-corpus-build/CO/statewide/fetch-2026-12-14/rule-change-2025-25.pdf`, Rule Change 2025(25), C.R.C.P. 3.1 and 4, adopted December 11, 2025, effective March 16, 2026: C.R.C.P. 3.1 says an eviction case starts with a complaint under 13-40-110 and the court has jurisdiction from filing; under C.R.C.P. 4 a represented plaintiff's eviction summons must be signed and issued by the attorney, must come with the completed JDF 101 complaint and blank JDF 103 answer and JDF 108 request for documents (other forms accepted if they meet 13-40-110 and 13-40-111), and may not be served without the court's case number in the caption.

9. **The governor's annual day-of-prayer proclamation date** (0 to 1 row).
   - Where logged: "National Day of Prayer: targeted fix applied", "For the wrap-up" ("a lead").
   - Why open: no later fix.
   - Not found / blocked 2026-12-14: no saved page links a governor's proclamation, and governor.colorado.gov refused the one plain request (connection failed after 21 s, curl exit 7; site stopped, no retry). Whether the governor appoints a day of prayer, and on what date, stays unknown; the rows' first-Thursday-in-May course (36 U.S.C. 119) is unchanged. Next route: Taylor's Chrome, or leave it, since a governor's day on the same Thursday changes nothing and only a different date would.

---

## CHROME (4)

1. **DONE 2026-12-17 (34 sheriff_civil rows added to court-contacts-CO.csv; Arapahoe already had one).** Sheriff civil-process pages for the 35 counties with no sheriff source (rows: 2 statute-only rows each, plus new rows and a sheriff_civil contact each).
   - The counties, by kind of row today:
     - no sheriff row at all: Arapahoe, Chaffee;
     - `-sheriff-service-not-published` and `-writ-not-published` only (33 counties): Archuleta, Baca, Bent, Cheyenne, Conejos, Costilla, Crowley, Custer, Dolores, Elbert, Gilpin, Grand, Gunnison, Hinsdale, Huerfano, Jackson, Kiowa, Las Animas, Lincoln, Mineral, Ouray, Park, Phillips, Pitkin, Prowers, Rio Blanco, Rio Grande, Saguache, San Juan, San Miguel, Sedgwick, Washington, Yuma.
   - Where logged: each unit's "Leads for Claude Code" (Arapahoe "Not reached or not found"; Chaffee through Kiowa); backlog 2026-12-04/05, 2026-12-05 and 2026-12-08/09.
   - Rules: find each sheriff's site from an official page, never a guessed domain; one page at a time.
   - Alamosa is closed: its colorado.gov site didn't load in Chrome on 2026-12-04, and its .org site has no civil pages.

2. **Denver County Court's Forms page** (loaded through `ajax.php`; "under internal review") (0 rows depend).
   - Where logged: `needs-taylor.md`, Denver.
   - Read it in Chrome once the forms return. It could fairly be dropped.

3. **Routt "1A Courtroom Expectations"** (judcous.sharepoint.com) (0 to 1 row).
   - Where logged: Routt "Leads (not done)".

4. **C.R.C.P. 5 on Lexis, for the 14th JD's 2025-02 district-court side** (1 row).
   - Where logged: Moffat and Routt leads; `courts-CO.csv` 14th JD line ("not on disk: the district-court side unmeasured").
   - Use the Lexis hottopics entry, with Taylor clearing the CAPTCHA.

---

## DATED (8)

1. **Larimer's county page, between 2026-12-21 and 2026-12-30** (plain fetch).
   - Why: it posts only December 24, so check whether a December 31 closing appears.
   - Rows: Larimer's closures step.
   - Where logged: "closure steps for seven counties", round 2 Leads.

2. **Conejos courthouse reopening, monthly, from 2027-01-14.**
   - Rows: clerk, returns and small claims, and the contacts' street address.
   - Where logged: Conejos Leads; backlog.

3. **On or after 2027-01-04:**
   - the Elizabeth Legal Clinic 2027 flyer (Elbert and Lincoln self-help);
   - the 13th JD Call4All flyer's 2027 dates (Yuma and the 13th JD self-help rows);
   - Jackson's 2027 County Court dates and hours (the returns row's "2026 only" sentences).
   - Where logged: Elbert, Lincoln, Yuma and Jackson "Leads".

4. **Year-end 2027 announcements, on or after 2027-11-01.**
   - The rechecks:
     - 13th JD noon closings: Washington, Sedgwick, Phillips, Yuma and the rest of the 13th JD; this settles FIX item 31's December 23, 2027;
     - 15th JD December 23 and 30, 2027: Cheyenne, Kiowa, Baca, Prowers;
     - 12th JD Friday after Thanksgiving and December 24: Saguache, Conejos, Costilla, Mineral.
   - Rows: each court's closures and assumed-closing sentences.
   - Where logged: Washington, Sedgwick, Cheyenne, Phillips, Kiowa, Saguache, Mineral and Conejos Leads.

5. **When the Judicial Branch posts its 2028 holiday list (from 2027-11-01): Friday, November 10, 2028.**
   - Why: Veterans Day falls on a Saturday.
   - Rows: Hinsdale's, and any Friday-count rows.
   - Where logged: Hinsdale round 3.

6. **Rechecks of undated hours and phone numbers, from 2027-01-04, then each November** (proposed dates; the log says "now and then").
   - The rechecks:
     - Ouray's undated Friday closure;
     - San Juan's hours;
     - Hinsdale's hours and its 970-944-2777 against 970-944-2227;
     - San Miguel's Friday arrangement and 970-369-3000;
     - Mineral's hours;
     - the Rio Blanco judge, after the vacancy notice;
     - the county-page link errors at Sedgwick and Phillips;
     - Lincoln's two collections emails.
   - Where logged: Ouray, San Juan, Hinsdale, San Miguel, Mineral, Rio Blanco, Sedgwick, Phillips and Lincoln Leads.

7. **Weekday December 24s in 2029-2030, on or after 2029-11-01.**
   - The dates: Monday, December 24, 2029 (Costilla, Dolores) and Tuesday, December 24, 2030 (Dolores).
   - Where logged: Costilla and Dolores Leads.

8. **Kit Carson's undated county-fair notice, on or after 2030-01-01** (its weekdays line up again in 2030).
   - Where logged: "closure steps where rows had none", Leads.

---

## DROP (6 groups)

1. **"Not published" practice in every early unit's "Not reached or not found" list, Arapahoe through Alamosa.**
   - Examples: return days, who hears small claims, mail or email filing, sheriff mileage resolutions.
   - Also the clerk questions in `needs-taylor.md`: the Weld magistrate waiver and trial scheduling order, Kit Carson's magistrate and AO 2020-G, Arapahoe's four questions.
   - Why dropped: withdrawn 2026-12-02 ("Unpublished court practice"). Each row already gives the cautious course.

2. **18th JD BBPs 17-03, 14-02, 22-01, 12-04 and the 2016 e-filing AO.** They are listed in CJO 25-01 but not posted; only the court could produce them (`courts-CO.csv` 18th JD line).

3. **Questions for the courts, already handled with a cautious course in the rows:**
   - Mineral: which hours source governs, and fifth Fridays;
   - Hinsdale: whether a third Friday's 8:30-1:30 is a "full business day".

4. **Discrepancies no row relies on:**
   - judge names: Rengel/Ryan (Jackson); Baca/Ottman (6th JD overview); the 7th JD 2026-03 Attachment A names;
   - Order 2019-2's blank date line;
   - Huerfano's two dial-in numbers;
   - Rangely's phone on the collections page;
   - Pitkin's mailto behind "PCAspen@".

5. **Mobile-home park items**, out of scope by rule: the Clear Creek sheriff's 2021 PDF, and the Adams and El Paso sheriff papers.

6. **Pages the units left unfetched on purpose, with no row depending on them**: Spanish pages, Find Dockets, ODR rosters, advisement videos, Prohibited Items sheets and similar.

**Not research leads** (for the app backlog, not this ledger):
- Washington round 3: show the returns course as steps in the Legal Tracker.
- Sedgwick round 3: a simpler general follow-on wording "for future units". This is moot while court research is paused.

---

## Proposed order

**FIX, one check round per group:**
- **A. Notes, citations and docs only** (no landlord text): items 3, 4, 5, 6, 27, plus item 29's "four weekdays" notes. **Done 2026-12-14: applied, check round 1 (0 serious, 4 minor) applied, closed.**
- **B. Quote and citation precision:** items 7, 8, 9, 11, 20, plus item 29's citation items (24-11-101, the Holiday Closures page, Montezuma's announcement). **Done 2026-12-14: applied, check round 1 (0 serious, 2 minor) applied, closed.**
- **C. Calendar and time counts** (the simulator checkers): items 21, 22, 24, 26, 28, 30, 31, plus item 29's gloss and "any other reason" items. Do the December contact hours only if this runs before 2026-12-31; otherwise drop them. **Drafted and applied 2026-12-14; check round 1 (0 serious, 5 minor) applied 2026-12-14, with 72 more contacts' December 2026 closings (finding 5); rule 80 reads done; closed.**
- **C follow-ups (fold into D):** the eight county rows still saying the statute controls take M1's wording; the three contacts with unequal source lists. **Done, with group D (2026-12-14; group D round 2 applied, rule 80 reads done; closed):** 7 rows reworded (Archuleta small claims read and left: its "statute controls" is 13-6-410 over the recordings order); the 3 contacts' source lists paired.
- **D. Writ, lien and fees:** items 2 and 10. **Drafted and applied 2026-12-14; check round 1 (1 serious, 4 minor) applied 2026-12-14 (the statewide immunity row's lien limits completed, the servicemember bar in seven county lien rows, Garfield's attorney step, Lake's zone condition, the several-papers sentence in four more collection rows); check round 2 (0 serious, 3 minor) applied 2026-12-14 (the hub row's one-year record, "peaceably" and Routt pointer, the servicemember step widened to household members' property in eight rows, the Routt pointer in five county rows); rule 80 reads done; closed.**
- **E. District orders and statewide rows** (added text or new rows): items 12, 13, 14, 15, 16, 17, 18, 19, 23, 25. Run it after FETCH items 2-5, so the new district rows go in the same round. **Drafted and applied 2026-12-14; check round 1 next.**
- **F. Lease-library rows:** item 1, alone, under the library rules (statute read, `library.py`, `generate.py`, CO decision log, guards).
- **G. Denver sheriff pages and two sources** (FETCH item 1, FETCH item 7's Clear Creek minutes, FIX item 18's Broomfield link; from the fetch in `~/court-corpus-build/CO/statewide/fetch-2026-12-14b/`): **Drafted and applied 2026-12-14; check round 1 (0 serious, 7 minor) applied 2026-12-14; rule 80 reads done, merged VERIFIED, closed.** decision-log-CO.md, "Targeted fix: Denver sheriff pages, Clear Creek minutes, Broomfield's FAQs link, group G (2026-12-14)".

**FETCH:** items 3, 2, 5 and 4 first, all from coloradojudicial.gov (one site, one worker, paced); they feed FIX group E. Then item 6 (Pitkin listing) and item 8. Then item 1 (Denver sheriff, denvergov.org). Then item 7 (county sites). Then item 9.

**CHROME:**
- **Lexis:** item 4, C.R.C.P. 5.
- **Sheriff pages** (item 1): grouped by host once each sheriff's official link is found. The counties on the colorado.gov county platform go together, in queue order, busiest first: Arapahoe, then Chaffee, Las Animas, Prowers, Grand and the rest. Then the stand-alone sheriff sites, one site per sitting.
- **Single pages:** items 3 (Routt SharePoint) and 2 (Denver forms; skip if still "under internal review").

**DATED, kept apart:**
- 2026-12-21 to 12-30: Larimer.
- From 2027-01-04: the January batch and the first hours recheck.
- From 2027-01-14, monthly: Conejos.
- From 2027-11-01: the 2027 year-end and 2028 holiday-list batch.
- From 2029-11-01: weekday December 24s.
- From 2030-01-01: Kit Carson's fair notice.

---

## Closed leads (fixed later; for the record)

- **29 C.R.C.P. rows waiting on the compiled rules:** Lexis reviews A, B and C (fd57056, 8058d75).
- **Weld sheriff page:** "Weld County Sheriff, Civil Unit (2026-12-02)" (4b99a50).
- **Kit Carson sheriff pages:** bf590c2.
- **The staging step in `docs/court-research.md` "Files":** present.
- **Columbus Day in the 22 holiday rows:** "Targeted fix: Rule 306 holidays" (2eca028); the statewide row (5c055c0).
- **Firearms in vehicles, 18-12-114.5:** cc8970d.
- **Mail filing of a new eviction (13-40-112(2)):** ebf2147. In the clerk contacts, Routt's included: 6282255.
- **Small claims backward count, and the Eagle and Summit guides' closed-day clause:** a15c063.
- **The Pueblo, Fremont and La Plata sheriff closed-day clause:** 5425c9c.
- **Fee-waiver "later papers" wording:** 9c2ebd1.
- **Site searches void:** redone in d92a3e1, with the Clear Creek 5th JD volunteer mediators and Teller CARES.
- **Adams money cases against media/7297:** `crt-co-adams-money-mediation-2020` ("Adams money mediation row: round 3", 2026-12-05).
- **CARES 38-12-1502 in the 30-day rows:** Eagle rounds 2-3.
- **The Grand leads** (Moffat quote piece, handbook comma, 20th JD wording): 8c87102.
- **ADA copies:** 1a7b5d1, 46f92c9.
- **The 13-6-410 record sentence:** cdd1ce6.
- **Archuleta closures weekend gap:** d41d0eb.
- **The 9th JD 05-07 transcript addresses** (Rio Blanco and Pitkin): cc21dcf.
- **23rd JD 25-34's "same time and place":** the Elbert unit.
- **The National Day of Prayer statewide look** (Washington, Crowley, Ouray and San Juan leads; Ouray's and Washington's returns rows): c914efe.
- **"Later unit" notes for the 6th, 7th and 16th JDs, and the 16th JD's three orders:** f9e038a. The 8th JD at the Jackson merge; some 12th JD contacts at the Mineral merge; the 13th JD contacts at the Phillips merge.
- **Mineral and AO 2011-04; the Baca, Cheyenne and Kiowa listings:** their own units.
- **Baca and Prowers noon closings:** 50068ff, be6758c.
- **Prowers's mailing step on Friday closures, Columbus Day and the Day of Prayer:** the mailing-step fix (46960ca, 55748be).
- **The continuance follow-on in Ouray-shape rows** (Cheyenne, Phillips and Sedgwick leads; Yuma's every-year course): 0f8a9da, 556d6c8.
- **Closures rows with no step** (Logan, Morgan, Montezuma, Kit Carson, Denver), the Chaffee, Park and Gunnison paraphrase, Custer's and Park's general step, and the Rangely Mondays and Fridays: ede01f7.
- **The year-end closures:** the December 24 and 31, 2026 closures in 10 rows, the 3 p.m. closings, Gunnison's December 24, Custer's Fridays and the statewide announcement lead (03a05f9).
- **The seven counties with no closures step, and the January 8, 2027 count-back:** ad9ad32, ede8991.
- **The bare mailing lines, the Las Animas continuance and the Custer contacts:** e5c9a61.
- **Mailing glosses, counter hours, the Holiday Closures page in 21 rows, the Rangely contacts:** 0bf85a0.
- **The statewide E-Filing page's fee-waiver line:** each clerk-filing row now quotes it with 13-40-113.5.
- **Douglas's $80 answer fee and its 2027 sheet's weekday mismatch:** both stated in the rows (`crt-co-douglas-civil-return-dates`).
- **Teller's sheriff_civil contact line:** no longer present.
- **Kiowa's "one week before Columbus Day" note:** Kiowa round 3.
- **The Alamosa county site:** closed 2026-12-04 (c715ca4).
- **Judged "no edit" by the checker:** Columbus Day's "for the courts" generosity and Jackson under reading B (`check-continuance-step-2026-12-10-r1.md`, M6 and M7).
