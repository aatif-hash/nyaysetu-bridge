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

function validateExtractedPayload(payload) {
  if (!payload || typeof payload !== "object") {
    return false;
  }
  if (typeof payload.plain_summary !== "string" && typeof payload.summary !== "string") {
    return false;
  }
  const summaryText = String(payload.plain_summary || payload.summary || "").trim();
  if (!summaryText) {
    return false;
  }
  if (!Array.isArray(payload.items)) {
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

module.exports = {
  canUnlockChecklist,
  normalizeExtractedItems,
  validateExtractedPayload
};
