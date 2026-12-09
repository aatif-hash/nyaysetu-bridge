"use strict";

const assert = require("node:assert/strict");
const {
  canUnlockChecklist,
  normalizeExtractedItems,
  countManualCheckItems,
  validateExtractedPayload,
  formatChecklistText
} = require("../src/verifier.js");

const samplePayload = {
  plain_summary: "Pending water dues of Rs 1,640 are due by 18 Dec 2026.",
  items: [
    {
      id: "item_1",
      category: "Fee",
      action_title: "Pay Rs 1,640 water and sanitation dues before 18 Dec 2026",
      source_quote: "Pending water & sanitation dues of Rs 1,640 must be cleared by 18 Dec 2026",
      confidence: 95,
      needs_manual_check: false
    }
  ]
};

assert.equal(validateExtractedPayload(samplePayload), true);
assert.equal(validateExtractedPayload({ items: [] }), false);
assert.equal(validateExtractedPayload(null), false);

const normalized = normalizeExtractedItems([
  {
    category: "Document",
    action_title: "Carry address proof",
    source_quote: "Ward 12 residence proof",
    confidence: 65,
    needs_manual_check: false
  },
  {
    category: "Deadline",
    action_title: "Submit before 18 Dec 2026",
    source_quote: "by 18 Dec 2026",
    confidence: 92,
    needs_manual_check: false
  }
]);
assert.equal(normalized.length, 2);
assert.equal(normalized[0].needs_manual_check, true);
assert.equal(countManualCheckItems(normalized), 1);

assert.equal(canUnlockChecklist([]), false);
assert.equal(
  canUnlockChecklist([
    { id: "1", verified: true },
    { id: "2", verified: false }
  ]),
  false
);
assert.equal(
  canUnlockChecklist([
    { id: "1", verified: true },
    { id: "2", verified: true }
  ]),
  true
);

const exported = formatChecklistText("Test summary", ["Carry ID", "Pay fee"]);
assert.match(exported, /1\. \[VERIFIED\] Carry ID/);
assert.match(exported, /2\. \[VERIFIED\] Pay fee/);

console.log("All NyaySetu modular verifier and checklist tests passed.");
