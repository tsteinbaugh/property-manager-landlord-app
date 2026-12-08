// "About this clause" (Taylor, 2026-11-24): when to use a provided clause and the
// landlord education linked to it in the lease's state. For the landlord only;
// it never prints in the lease.
const fs = require("fs");
const path = require("path");
const { CLAUSE_GUIDANCE } = require("./clauseGuidance");

const cache = new Map();

function educationFile(name) {
  if (!cache.has(name)) {
    const file = path.join(__dirname, "education", `${name}.json`);
    const rows = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, "utf8")) : [];
    cache.set(name, new Map(rows.map((r) => [r.id, r])));
  }
  return cache.get(name);
}

// The list's summary: the Use when line, and the states with education.
function aboutSummary(templateId) {
  const guidance = CLAUSE_GUIDANCE[templateId];
  if (!guidance) return {};
  return {
    ...(guidance.useWhen && { useWhen: guidance.useWhen }),
    educationStates: Object.keys(guidance.education),
  };
}

// Education text names other clauses and rows by id in backticks
// (`guest-policy`, `edu-required-fees-or`); the landlord sees the title in
// quotes instead (2026-11-27). An id the app doesn't know loses its backticks.
let titles = null;
function readableIds(text, state) {
  if (!titles) titles = new Map(require("./clauseTemplates").CLAUSE_TEMPLATES.map((t) => [t.id, t.title]));
  const titleOf = (id) => titles.get(id) || educationFile(state).get(id)?.title || educationFile("shared").get(id)?.title;
  return text
    .replace(/`([a-z0-9]+(?:-[a-z0-9]+)+)`/g, (m, id) => (titleOf(id) ? `"${titleOf(id)}"` : id))
    .replace(/\b[a-z0-9]+(?:-[a-z0-9]+)+\b/g, (id) => (titleOf(id) ? `"${titleOf(id)}"` : id));
}

function clauseEducation(templateId, state) {
  const links = CLAUSE_GUIDANCE[templateId]?.education || {};
  // Only a state the map names is ever read, so `state` can't reach another file.
  if (!Object.hasOwn(links, state)) return [];
  return links[state]
    .map((id) => educationFile(state).get(id) || educationFile("shared").get(id))
    .filter(Boolean)
    .map(({ id, title, bodyText }) => ({ id, title, bodyText: readableIds(bodyText, state) }));
}

// The Knowledge base (Taylor, 2026-11-30; it began 2026-11-27 as "Things to
// know", only the rows no clause links to): all of a state's landlord
// education, its own rows and the federal ones tagged for it, by section then
// title. Rows a clause links to also show under that clause. Only a state with
// an education file is read.
const EDUCATION_STATES = new Set(fs.readdirSync(path.join(__dirname, "education")).filter((f) => f.endsWith(".json") && f !== "shared.json").map((f) => f.slice(0, -5)));
function stateEducation(state) {
  if (!EDUCATION_STATES.has(state)) return null;
  const federal = [...educationFile("shared").values()].filter((r) => (r.states || []).includes(state));
  return [...educationFile(state).values(), ...federal]
    .map(({ id, title, group, bodyText }) => ({ id, title, group, bodyText: readableIds(bodyText, state) }))
    .sort((a, b) => a.group.localeCompare(b.group) || a.title.localeCompare(b.title));
}

// A state's education rows on some topics (the Move-out card, 2026-12-01), each with its topic.
function stateEducationOn(state, topics) {
  if (!EDUCATION_STATES.has(state)) return [];
  const want = new Set(topics);
  const federal = [...educationFile("shared").values()].filter((r) => (r.states || []).includes(state));
  return [...educationFile(state).values(), ...federal]
    .filter((r) => want.has(r.topicKey))
    .map(({ id, title, topicKey, bodyText }) => ({ id, title, topicKey, bodyText: readableIds(bodyText, state) }));
}

// The Knowledge base entries a formatting warning links to (phase 4,
// 2026-12-07): all of the provided clause's linked education in the first of
// `states` that has any (Taylor: link every one).
function formatEducation(templateId, states) {
  for (const state of states) {
    const rows = clauseEducation(templateId, state);
    if (rows.length) return { state, entries: rows.map((r) => ({ id: r.id, title: r.title })) };
  }
  return null;
}

module.exports = { aboutSummary, clauseEducation, stateEducation, stateEducationOn, formatEducation };
