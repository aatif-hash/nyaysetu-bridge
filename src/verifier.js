"use strict";

function canUnlockChecklist(items) {
  if (!Array.isArray(items) || items.length === 0) {
    return false;
  }
  return items.every((item) => Boolean(item && item.verified === true));
}

function normalizeExtractedItems(rawItems) {
  if (!Array.isArray(rawItems)) {
    return [];
  }
  return rawItems
    .filter((item) => item && typeof item === "object")
    .map((item, index) => {
      const numericConf = Number(item.confidence);
      const confidence = Number.isFinite(numericConf)
        ? Math.max(0, Math.min(100, Math.round(numericConf)))
        : 75;

      return {
        id: typeof item.id === "string" && item.id.trim() ? item.id.trim() : `item_${index + 1}`,
        category: typeof item.category === "string" && item.category.trim() ? item.category.trim() : "Action",
        action_title: typeof item.action_title === "string" && item.action_title.trim()
          ? item.action_title.trim()
          : "Verify notice detail manually",
        source_quote: typeof item.source_quote === "string" && item.source_quote.trim()
          ? item.source_quote.trim()
          : "Source quote not provided",
        confidence,
        needs_manual_check: Boolean(item.needs_manual_check) || confidence < 80
      };
    });
}

function countManualCheckItems(items) {
  if (!Array.isArray(items)) return 0;
  return items.filter((item) => Boolean(item && item.needs_manual_check)).length;
}

function validateExtractedPayload(payload) {
  if (!payload || typeof payload !== "object") {
    return false;
  }
  const summaryText = String(payload.plain_summary ?? payload.summary ?? "").trim();
  if (!summaryText) {
    return false;
  }
  if (!Array.isArray(payload.items) || payload.items.length === 0) {
    return false;
  }
  return payload.items.every(
    (it) =>
      it &&
      typeof it === "object" &&
      typeof it.category === "string" &&
      typeof it.action_title === "string" &&
      typeof it.source_quote === "string"
  );
}

function formatChecklistText(summary, items) {
  const cleanSummary = String(summary || "").trim();
  const lines = (Array.isArray(items) ? items : [])
    .map((text, idx) => `${idx + 1}. [VERIFIED] ${String(text || "").trim()}`)
    .filter((line) => !line.endsWith("[VERIFIED]"));

  return [
    "NyaySetu – Verified Action Checklist",
    cleanSummary ? `Summary: ${cleanSummary}` : null,
    "",
    ...lines
  ]
    .filter((x) => x !== null)
    .join("\n");
}

module.exports = {
  canUnlockChecklist,
  normalizeExtractedItems,
  countManualCheckItems,
  validateExtractedPayload,
  formatChecklistText
};
