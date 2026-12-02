# Model codes (IPMC 2024, IFC 2024) from the ICC viewer, 2026-12-02

**Result: not read.** The publisher's site blocks Claude Code's shell outright, so no section text was obtained and no row changes are proposed from it.

## What happened

All requests were plain reads with curl's default user agent, a few seconds apart, with no cookies and no sign-in. The record is in `/home/tsteinbaugh/local-corpus-build/CO/_model-codes-2026-12-02/SOURCES.txt`, and the two saved responses are in its `raw/` folder.

| Time (UTC) | Request | Response |
|---|---|---|
| 23:46 | `GET https://codes.iccsafe.org/content/IPMC2024P1` | HTTP 403, CloudFront page: "ERROR: The request could not be satisfied ... Request blocked." (sha256 `62c2047f...a65a`) |
| 23:46 | `HEAD https://codes.iccsafe.org/` | HTTP 403, `server: CloudFront`, `x-cache: Error from cloudfront` |
| 23:47 | `GET https://codes.iccsafe.org/robots.txt` | HTTP 403, the same "Request blocked." page (sha256 `ee65fcc1...751e`) |

Even `robots.txt` is refused, so this is a block on the whole site at the CDN, not a JavaScript-rendering problem. No sign-in, paywall, terms box or CAPTCHA was shown, because nothing loaded at all. Under the task rules I stopped there. I did not try the IFC book, another fetcher, a changed user agent, an internal API, a mirror or a third-party copy (UpCodes and the like). I also didn't look for a government reprint: Boulder and Frederick print only their amendments. The IPMC and IFC are ICC copyrighted works, and I know of no Colorado government site that reprints them in full.

## Per section

None of these were read. The section numbers are the ones in the task and the rows' notes; I haven't checked them against the 2024 editions.

| Code | Section | Status |
|---|---|---|
| IPMC 2024 | 602.1, 602.2, 602.3 (with exceptions), 602.5 | Not read (site blocked) |
| IPMC 2024 | 404 (occupancy limitations, 404.1 onward) | Not read |
| IPMC 2024 | 704 (704.1 to 704.7), 705 (705.1, 705.2) | Not read |
| IPMC 2024 | 301.2, 304.14, 102, 202 (as needed) | Not read |
| IFC 2024 | 308.1.x (open-flame cooking devices on balconies) | Not read |
| IFC 2024 | 304.1.1; "valet trash" in ch. 2 | Not read |
| IFC 2024 | 901.6 | Not read |

## Per row

No bodyText changes are proposed, because nothing was read to support or correct any row. The gap sentences the rows already carry stay as they are. For example, "The model code's exceptions to that rule still apply; they aren't covered here" (Frederick heat), "The code's installation rules for smoke alarms are in the model code text ... check them with the city's rental housing inspector" (Boulder alarms), and "The rest of the appendix's base text isn't printed in the city code" (valet trash).

One notes addition is proposed, the same for each of the seven rows. Append it to the end of `notes` and leave `last_checked` unchanged:

- Old: (end of the existing notes)
- New: existing notes + ` 2026-12-02: ICC viewer (codes.iccsafe.org) blocked to Claude Code's shell (CloudFront 403 on the book page and robots.txt; model-codes-2026-12-02.md); base text still not read.`

Rows: `edu-indoor-heat-boulder`, `edu-furnished-heat-frederick`, `edu-smoke-co-alarms-boulder`, `edu-required-disclosures-boulder`, `edu-open-burning-outdoor-fireplaces-boulder`, `edu-valet-trash-boulder`, `edu-fire-systems-sprinklers-boulder`.

Once the text is read, these are the questions each row is waiting on:
- **`edu-indoor-heat-boulder`:** whether base 602.1 and 602.5 add anything for a landlord (for example a duty to keep heat at a set level in occupiable workspaces, which doesn't matter for homes). Also whether Boulder's amended 602.3 kept or dropped the base exceptions.
- **`edu-furnished-heat-frederick`:** the 602.3 exceptions (replacing "aren't covered here" with the real ones). Also whether 602.2 requires heating facilities even when the tenant pays, which is only a lead in the notes so far.
- **`edu-smoke-co-alarms-boulder`:** the 704.1 to 704.7 placement and interconnection rules, which Boulder adopted unchanged, so they can replace the "check with the inspector" sentence.
- **`edu-required-disclosures-boulder`:** the IPMC 404 numbers (minimum room sizes and occupants per area), so the row can say what "maximum occupancy levels" are measured against. This also unblocks the undrafted Boulder 9-8-5 row.
- **`edu-open-burning-outdoor-fireplaces-boulder`:** the base 308.1.x rule on charcoal and gas grills on balconies of multifamily buildings, which the row doesn't mention now.
- **`edu-valet-trash-boulder`:** the base 304.1.1 scope (which occupancy group) and the ch. 2 definition, which would replace the row's plain description "door-to-door collection ... from the corridors".
- **`edu-fire-systems-sprinklers-boulder`:** the base 901.6 duty (inspect, test and maintain to the referenced standards, and keep records). The occupancy classes R-1, R-2 and R-4 are in the IBC, which is also not read.

## How Taylor could read it in Chrome

This is for Taylor to do by hand, or for Claude Code through Claude in Chrome if Taylor approves. I didn't do it.

1. Open `https://codes.iccsafe.org/content/IPMC2024P1` in Chrome. If a cookie or terms box appears, Taylor decides whether to accept. The free view is read-only. If a section shows a "Premium" lock or asks for a sign-in, note which one and stop there.
2. In the IPMC table of contents, open these in order:
   - Chapter 6 (Mechanical and Electrical Requirements), section 602 (Heating Facilities): 602.1 to 602.5 with every exception.
   - Chapter 4 (Light, Ventilation and Occupancy Limitations), section 404 whole.
   - Chapter 7 (Fire Safety Requirements), sections 704 and 705 whole.
   - Chapter 3, 301.2 and 304.14 (insect screens).
   - Chapter 2, the definitions of "habitable space", "occupancy", "dwelling unit" and "sleeping unit", as needed.
3. Open `https://codes.iccsafe.org/content/IFC2024P1` (if that address doesn't resolve, use the IFC 2024 entry on the site's library page), then:
   - Chapter 3, 304.1.1 and its subsections, and 308.1 (look for "open-flame cooking devices", about 308.1.4).
   - Chapter 2, the definition of "valet trash".
   - Chapter 9, 901.6 and its subsections.
4. For each section, save the page text (select all, copy, paste into a `.txt`, plus the URL and date) into `/home/tsteinbaugh/local-corpus-build/CO/_model-codes-2026-12-02/`. Claude Code can then hash the files, add them to `SOURCES.txt` and draft the row changes.
