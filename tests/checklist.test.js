const assert = require("node:assert/strict");

function canUnlockChecklist(items) {
  if (!Array.isArray(items) || items.length === 0) return false;
  return items.every((item) => Boolean(item && item.verified === true));
}

function validateExtractedPayload(payload) {
  if (!payload || typeof payload !== "object") return false;
  if (typeof payload.summary !== "string" || !payload.summary.trim()) return false;
  if (!Array.isArray(payload.items)) return false;
  return payload.items.every(
    (it) =>
      typeof it.category === "string" &&
      typeof it.text === "string" &&
      typeof it.source_quote === "string"
  );
}

assert.equal(
  validateExtractedPayload({
    summary: "Pending water dues due by 18 Dec 2026.",
    items: [
      {
        category: "Fee",
        text: "Pay Rs 1,640 water dues",
        source_quote: "Pending water & sanitation dues of Rs 1,640"
      }
    ]
  }),
  true
);

assert.equal(
  canUnlockChecklist([
    { id: 1, verified: true },
    { id: 2, verified: false }
  ]),
  false
);

assert.equal(
  canUnlockChecklist([
    { id: 1, verified: true },
    { id: 2, verified: true }
  ]),
  true
);

console.log("All NyaySetu verification tests passed.");
