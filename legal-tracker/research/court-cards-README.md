# Court cards (`court-cards-<ST>.json`)

One short card per county court, for the Legal Tracker (`docs/legal-tracker.md`; layout agreed with Taylor, 2026-12-17). Drawn only from the VERIFIED rows (`court-rules-<ST>.csv`) and `court-contacts-<ST>.csv`; nothing new is researched here. Plain, short text for landlords; no research notes, no row ids outside `rowIds`.

**Left off on purpose:** the days and times a court holds returns, money cases or small claims. The date on the landlord's own summons is the one that counts; the app asks for it. The one exception is `pickDate`. Screen names for the two sheriff rows (Taylor, 2026-12-17): `serving` is "Serving the court papers", `evicting` is "Carrying out the eviction".

| Field | What it holds |
|---|---|
| `court`, `county` | The court's name as in `courts-<ST>.csv`; the county |
| `locations` | Each place evictions can be filed: `name` (null if only one), `address`, `mailingAddress`, `phone`, `hours`, `hoursNote` |
| `locations[].hours` | When a person can FILE, by weekday: `{"MON": [["07:30","16:00"]], ...}`, 24-hour, lunch closings split out, a closed weekday left out. Where sources disagree, the hours every source allows |
| `locations[].hoursNote` | Regular exceptions ("Opens at 8:00 on the fourth Wednesday"), sources that disagree ("Call first"), or null |
| `closedWeekdays` | Weekdays with no filing hours at any location, 0 Sunday to 6 Saturday, weekends left out |
| `openWeeks` | For a court open only some weeks: weekday number to the weeks of the month, `{"5": [3]}` for the third Friday; null elsewhere |
| `closedDates` | One-off full-day closures, YYYY-MM-DD, beyond state holidays |
| `closesEarly` | One-off early closings: `{"date","at"}` |
| `file` | How a landlord without a lawyer files an eviction: one or two short sentences |
| `attend` | `eviction` and `money`: does the landlord go to court on the summons date? `YES`, `NO` or `UNKNOWN` (not published: plan to go unless the clerk says otherwise); `then`: what happens next there, one or two sentences, or null |
| `pickDate` | Evictions only: the days and time to choose from, where the court's papers have the landlord choose or a published schedule says what to put on the summons (7 to 14 days after the summons issues); null elsewhere (use the date on the summons the clerk issues, and ask the clerk if it comes back blank). Money cases aren't covered yet: many courts publish days for them, in their rows |
| `wants` | Papers or steps this court adds to the state's, one per line |
| `remote` | Phone or video details for an eviction, or null |
| `serving` | Sheriff's office serving papers: `phone`, `fee`, `note`; nulls where not published. (The sheriff is optional for serving) |
| `evicting` | Who carries out the writ: `by`, `phone`, `address`, `hours`, `fee`, `bring`; nulls where not published |
| `selfHelp` | Phone for the self-help center or coordinator, or null |
| `differs` | Where the court's own instructions don't match state law and it matters to a landlord: "Its notice says X; state law Y." |
| `rowIds`, `checked` | The rows used; the earliest check date among the sources used |
