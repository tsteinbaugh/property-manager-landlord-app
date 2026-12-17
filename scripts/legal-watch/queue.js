// Which states the daily legal-watch job runs (Taylor, 2026-12-16): every state
// once every four months (rounds start in January, May and September), states
// never checked first, then alphabetically. Three months was too tight for the
// limit below: the last states missed their turn.
//   node queue.js            -- every state still due this round, in order
//   node queue.js --can-start -- exit 0 if another state may start this month
//
// LegiScan's free limit is 10,000 calls a month for all states together, so no
// new state starts once the month has used MONTHLY_BUDGET. The rest leaves room
// for the last state started and for manual runs; a run that does meet the
// limit pauses (checkCitations.js) and is finished after the reset.
// Territories use no LegiScan sections and keep their own monthly workflows.
const fs = require("fs");
const path = require("path");
const { STATE_CONFIG } = require("./stateConfig.js");

const MONTHLY_BUDGET = 8500;
const FIRST_DAY = "2027-01-01"; // December 2026's limit is used up

const monthOf = (day) => day.slice(0, 7);
const roundOf = (day) => `${day.slice(0, 4)}-${Math.ceil(Number(day.slice(5, 7)) / 4)}`; // 2027-1 is January to April

// states: { CO: <its state file's contents, or null if it has none> }
function dueStates(states, day) {
  const round = roundOf(day);
  const never = (s) => !s || Object.keys(s.sections || {}).length === 0;
  return Object.keys(states)
    .filter((code) => states[code]?.round !== round && !states[code]?.paused)
    .sort((a, b) => never(states[b]) - never(states[a]) || a.localeCompare(b));
}
const callsThisMonth = (states, day) => Object.values(states).reduce((n, s) => n + (s?.calls?.month === monthOf(day) ? s.calls.n : 0), 0);
// A pause at the limit means the month is spent, whatever our own count says.
const canStart = (states, day) =>
  day >= FIRST_DAY && callsThisMonth(states, day) < MONTHLY_BUDGET && !Object.values(states).some((s) => s?.paused?.reason === "limit" && s.paused.until > day);

function readStates() {
  const out = {};
  for (const [code, cfg] of Object.entries(STATE_CONFIG)) {
    if (cfg.legiscanSections === false) continue;
    const file = path.join(__dirname, "state", `${code}.json`);
    out[code] = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, "utf8")) : null;
  }
  return out;
}

if (require.main === module) {
  const day = new Date().toISOString().slice(0, 10);
  const states = readStates();
  if (process.argv.includes("--can-start")) {
    const ok = canStart(states, day);
    console.log(`${callsThisMonth(states, day)} LegiScan calls used in ${monthOf(day)}; ${ok ? "another state may start" : "no new state starts"}`);
    process.exit(ok ? 0 : 1);
  }
  for (const code of dueStates(states, day)) console.log(code);
}

module.exports = { dueStates, canStart, callsThisMonth, roundOf, monthOf, readStates, MONTHLY_BUDGET };
