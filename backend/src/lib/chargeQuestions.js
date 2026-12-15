// "Question this charge" (tenant portal part 6, docs/tenant-portal.md,
// 2026-12-09). A tenant asks about a rent period (its rent and late fee), a
// repair charge or a line of the deposit statement, as the portal shows it;
// the landlord answers on the lease page. The household sees each question
// with the asker's name. Nothing here changes the books: a question isn't a
// dispute the app decides, and the answer is the landlord's words.
const prisma = require("./prisma");

const KINDS = ["RENT", "REPAIR", "SETTLEMENT", "NOTICE"];
const money = (n) => `$${Number(n || 0).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
const longDay = (s) => (s ? new Date(`${String(s).slice(0, 10)}T00:00:00Z`).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" }) : "");

// What the tenant is asking about, found in their own lease view; null if it isn't there.
function itemFor(leaseView, kind, ref) {
  if (kind === "RENT") {
    const r = (leaseView.rent || []).find((x) => x.period === ref);
    return r ? `Rent for the period from ${longDay(r.period)}: ${money(r.expected)} due ${longDay(r.dueDate)}${r.lateFee ? `, late fee ${money(r.lateFee)}${r.lateFeeWaived ? " (waived)" : ""}` : ""}` : null;
  }
  if (kind === "REPAIR") {
    const c = (leaseView.charges || []).find((x) => x.ref === ref);
    return c ? `${c.title}: ${money(c.amount)} charged ${longDay(c.chargedOn)}` : null;
  }
  if (kind === "SETTLEMENT") {
    const s = leaseView.settlement;
    if (!s) return null;
    if (ref === "statement") return "The deposit statement";
    const c = (s.charges || []).find((x) => x.ref === ref);
    return c ? `Deposit statement: ${c.description}, ${money(c.amount)}` : null;
  }
  return null;
}

const questionView = (q, names) => ({
  id: q.id,
  kind: q.kind,
  ref: q.ref,
  label: q.label,
  question: q.question,
  askedBy: names.get(q.tenantId) || null,
  askedAt: q.askedAt,
  answer: q.answer,
  answeredAt: q.answeredAt,
});

async function questionsFor(leaseId) {
  const [rows, lts] = await Promise.all([
    prisma.chargeQuestion.findMany({ where: { leaseId }, orderBy: { askedAt: "desc" } }),
    prisma.leaseTenant.findMany({ where: { leaseId }, include: { tenant: true } }),
  ]);
  const names = new Map(lts.map((lt) => [lt.tenantId, `${lt.tenant.firstName} ${lt.tenant.lastName}`.trim()]));
  return rows.map((q) => questionView(q, names));
}

// From the portal: the tenant's own lease view decides what can be asked about.
async function ask(leaseView, tenantId, body = {}) {
  const kind = body.kind;
  if (!KINDS.includes(kind)) return { error: `kind must be one of: ${KINDS.join(", ")}` };
  const ref = typeof body.ref === "string" ? body.ref.slice(0, 200) : "";
  const question = typeof body.question === "string" ? body.question.trim().slice(0, 4000) : "";
  if (!question) return { error: "Write your question." };
  // A formal notice this tenant was sent on this lease ("Ask about this notice", 2026-12-14).
  let label = itemFor(leaseView, kind, ref);
  if (kind === "NOTICE") {
    const d = await prisma.noticeDelivery.findFirst({ where: { tenantId, sentNotice: { id: ref, leaseId: leaseView.id } }, include: { sentNotice: true } });
    label = d && !d.sentNotice.kind.startsWith("VISIT_") ? `${d.sentNotice.title}, sent ${longDay(d.sentNotice.sentAt.toISOString())}` : null;
  }
  if (!label) return { error: "That charge isn't on this lease.", status: 404 };
  await prisma.chargeQuestion.create({ data: { leaseId: leaseView.id, kind, ref, label, question, tenantId } });
  return { questions: await questionsFor(leaseView.id) };
}

module.exports = { KINDS, itemFor, ask, questionsFor };
