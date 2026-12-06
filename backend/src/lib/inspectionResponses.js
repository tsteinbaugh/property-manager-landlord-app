// Inspection responses (Taylor, 2026-12-05). One set of ratings and photos per
// inspection, filled in by one party; the other party answers it:
//   1. the response: each original item marked true and accurate or disputed
//      (a note, and a photo if they have one), plus anything they think was
//      missed (an addition: an item with its condition, note and photos), plus
//      overall comments;
//   2. the reply: the party who filled it in marks each addition the same way.
// Nothing is overwritten: the inspection, each answer and each addition keep
// who said what. Move-in and move-out only (not the renewal walk-through).
// Until the tenant portal exists, the landlord enters the tenant's part (from
// the tenant's paper response or at the walk-through); the screens say so.
//
// Who fills it in: the landlord, except a move-in where the law has the tenant
// complete the condition form (read 2026-12-05):
//   MI: Mich. Comp. Laws § 554.608(2)-(3), the tenant reviews the checklist,
//       notes the condition and returns a copy within 7 days of possession;
//   AZ: A.R.S. § 33-1321(C), "a move-in form for specifying any existing damages";
//   WI: Wis. Stat. § 704.08, "a check-in sheet that the tenant may use to make
//       comments", 7 days to complete and return;
//   UT: Utah Code § 57-22-4(6)(b), when the owner picks the tenant's form.
//
// Windows (everything warns, nothing blocks; a late answer is marked late):
//   MA: Mass. Gen. Laws ch. 186, § 15B(2)(c) (malegislature.gov): the tenant's
//       list "within fifteen days after you receive this list or within fifteen
//       days after you move in, whichever is later"; the landlord answers a
//       separate list within fifteen days of receiving it;
//   VA: Va. Code § 55.1-1214(A)-(B) (law.lis.virginia.gov): the move-in report
//       is deemed correct unless the other party objects in writing within five
//       days after receipt, whether the landlord or (under a written policy) the
//       tenant prepared it;
//   elsewhere 7 days (Taylor, 2026-12-05).

const TENANT_FILLS = {
  MI: "Michigan has the tenant complete the move-in checklist and return it within 7 days after getting possession (Mich. Comp. Laws § 554.608).",
  AZ: "Arizona has you give the tenant a move-in form for listing existing damage (A.R.S. § 33-1321(C)).",
  WI: "Wisconsin has you give a new tenant a check-in sheet to comment on the condition, with 7 days to complete and return it (Wis. Stat. § 704.08).",
  UT: "Utah lets you give the tenant a form to document the condition and return within a reasonable time after moving in, as one of three choices (Utah Code § 57-22-4(6)).",
};
const RESPONDS_TO = ["MOVE_IN", "MOVE_OUT"];
const DAY = 24 * 60 * 60 * 1000;

const other = (party) => (party === "TENANT" ? "LANDLORD" : "TENANT");
const day = (d) => (d ? new Date(Date.UTC(new Date(d).getUTCFullYear(), new Date(d).getUTCMonth(), new Date(d).getUTCDate())) : null);
const plus = (d, n) => new Date(day(d).getTime() + n * DAY);
const later = (a, b) => (!b || a >= b ? a : b);

// Can the tenant fill in this inspection (a move-in where the law has them)?
const tenantCanFill = (inspection, state) => inspection.kind === "MOVE_IN" && Object.hasOwn(TENANT_FILLS, state);

function responseWindow(inspection, lease, state) {
  const given = day(inspection.givenForReviewOn);
  if (!given) return null;
  if (inspection.kind === "MOVE_IN" && state === "MA" && inspection.filledBy === "LANDLORD") {
    return { due: plus(later(given, day(lease?.startDate)), 15), rule: "Massachusetts: 15 days after the tenant receives it or moves in, whichever is later." };
  }
  if (inspection.kind === "MOVE_IN" && state === "VA") return { due: plus(given, 5), rule: "Virginia: the report is treated as correct unless objected to in writing within 5 days after receiving it." };
  return { due: plus(given, 7), rule: "7 days after it was given for review." };
}

function replyWindow(inspection, state) {
  const got = day(inspection.responseSubmittedAt);
  if (!got) return null;
  if (inspection.kind === "MOVE_IN" && state === "MA" && inspection.filledBy === "LANDLORD") return { due: plus(got, 15), rule: "Massachusetts: answer the tenant's list within 15 days of receiving it." };
  return { due: plus(got, 7), rule: "7 days after the response." };
}

// The response's state for the page and the PDF.
function responseView(inspection, lease, state) {
  const filledBy = inspection.filledBy || "LANDLORD";
  const responder = other(filledBy);
  const items = inspection.items || [];
  const reviews = inspection.reviews || [];
  const answered = (party) => new Set(reviews.filter((r) => r.party === party).map((r) => r.itemId));
  const original = items.filter((i) => !i.addedBy);
  const additions = items.filter((i) => i.addedBy === responder);
  const byResponder = answered(responder);
  const byFiller = answered(filledBy);
  const response = responseWindow(inspection, lease, state);
  const reply = replyWindow(inspection, state);
  const isLate = (submittedAt, w) => Boolean(w && submittedAt && day(submittedAt) > w.due);
  const phase = !RESPONDS_TO.includes(inspection.kind)
    ? "none"
    : !inspection.givenForReviewOn
      ? "not-given"
      : !inspection.responseSubmittedAt
        ? "response"
        : additions.length && !inspection.replySubmittedAt
          ? "reply"
          : "done";
  return {
    filledBy,
    responder,
    tenantCanFill: tenantCanFill(inspection, state),
    tenantFillsNote: tenantCanFill(inspection, state) ? TENANT_FILLS[state] : null,
    phase,
    givenForReviewOn: inspection.givenForReviewOn || null,
    responseDue: response?.due || null,
    responseRule: response?.rule || null,
    responseLeft: original.filter((i) => !byResponder.has(i.id)).length,
    responseLate: isLate(inspection.responseSubmittedAt, response) || (phase === "response" && response && day(new Date()) > response.due),
    replyDue: reply?.due || null,
    replyRule: reply?.rule || null,
    replyLeft: additions.filter((i) => !byFiller.has(i.id)).length,
    replyLate: isLate(inspection.replySubmittedAt, reply) || (phase === "reply" && reply && day(new Date()) > reply.due),
    disputed: reviews.filter((r) => r.verdict === "DISPUTED").length,
  };
}

// Who may answer which item now: the responder answers the original items
// (until the response is submitted), the party who filled it in answers the
// additions (after the response, until the reply is submitted).
function mayReview(inspection, item, party) {
  const filledBy = inspection.filledBy || "LANDLORD";
  if (!inspection.givenForReviewOn) return "Give the inspection for review first.";
  if (!item.addedBy) {
    if (party !== other(filledBy)) return "The party who filled in the inspection doesn't answer its own items.";
    if (inspection.responseSubmittedAt) return "The response is submitted; it can't be changed.";
    return null;
  }
  if (party !== filledBy) return "An addition is answered by the party who filled in the inspection.";
  if (!inspection.responseSubmittedAt) return "Additions are answered after the response is submitted.";
  if (inspection.replySubmittedAt) return "The reply is submitted; it can't be changed.";
  return null;
}

module.exports = { TENANT_FILLS, RESPONDS_TO, other, tenantCanFill, responseView, mayReview };
