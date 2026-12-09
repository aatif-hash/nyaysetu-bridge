# NyaySetu Architecture & Trust Model

## 1. End-to-End Flow
1. **Input Capture:** User provides notice text or an image (`JPG`, `PNG`, `WEBP`, up to 5 MB) and chooses Hindi or English output.
2. **Structured Extraction:** The client requests structured JSON from Gemini (`gemini-3.5-flash-lite`) with timeout (`AbortController`) and bounded retry.
3. **Normalization & Risk Flagging:** `src/verifier.js` validates payload structure, clamps confidence scores (`0-100`), and sets `needs_manual_check: true` when confidence is below `80%` or explicitly flagged.
4. **Human-in-the-Loop Gate:** Users can edit extracted actions, inspect source quotes, and must check every item before unlocking the final checklist.
5. **Export & Voice:** Verified checklists can be copied or downloaded as `.txt`, and summaries can be read aloud via Web Speech API.

## 2. Security & Privacy Controls
- API keys are entered per browser session and never hardcoded in source files or persisted in `localStorage`.
- Dynamic UI elements are constructed with DOM nodes and `textContent` / `.value` assignment rather than raw HTML injection.
- File MIME type and size are validated client-side before reading.

## 3. Limitations & Responsibility
- AI extraction can misread low-resolution scans or ambiguous legal/official phrasing.
- Always confirm deadlines, fees, penalties, and eligibility rules with the issuing authority.
- 
