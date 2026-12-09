# NyaySetu – Verified Notice & Action Bridge

Built for **PromptWars × In AI Era** (*From Chaos to Action – The Gemini Life Bridge*).

## Key Features
- **Unstructured Input to Structured Actions:** Converts notice text or photos into deadlines, fees, required documents, and actions using Gemini (`gemini-3.5-flash-lite`).
- **Source Evidence & Confidence:** Maps extracted points to exact source quotes and flags items that need manual review.
- **Human-in-the-Loop Verification:** Requires manual verification of every item before unlocking the final checklist.
- **Accessibility & Voice:** Supports simple Hindi and English summaries with browser speech synthesis (`Listen Summary`).

## Security & Privacy
- API keys are entered for the active browser session only and are never hardcoded in the repository.
- Users are advised to confirm official dates, fees, and rules with the issuing authority.

## Running Tests
```bash
npm test
