const prisma = require("./prisma");
const { RENT_TRACKER_CATEGORIES } = require("./rentTracker");

// Assembles the flat "income unit" list buildRentTracker expects: every
// plain single-category Income row tied to this lease, plus one unit per
// IncomeAllocation line item on a split payment (sharing that payment's
// Income id/date/method, since it's still just one real transaction). A
// payment only gets IncomeAllocation children when it actually spans more
// than one category/period — see the schema comment on IncomeAllocation.
async function loadRentTrackerIncomes(leaseId) {
  const [plainIncomes, allocationRows] = await Promise.all([
    prisma.income.findMany({
      where: {
        leaseId,
        category: { in: RENT_TRACKER_CATEGORIES },
        appliesToPeriod: { not: null },
        allocations: { none: {} },
        deleted: false,
      },
    }),
    prisma.incomeAllocation.findMany({
      where: { income: { leaseId, deleted: false } },
      include: { income: { select: { date: true, paidBy: true, method: true } } },
    }),
  ]);

  const allocationUnits = allocationRows.map((a) => ({
    id: a.incomeId,
    leaseId,
    category: a.category,
    amount: a.amount,
    appliesToPeriod: a.period,
    date: a.income.date,
    paidBy: a.income.paidBy,
    method: a.income.method,
  }));

  return [...plainIncomes, ...allocationUnits];
}

module.exports = { loadRentTrackerIncomes };
