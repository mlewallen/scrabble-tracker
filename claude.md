# Project Constitution

## Data Schemas
- Defined in `gemini.md`. Relies on `localStorage` for session & historical persistence.

## Behavioral Rules
- System Pilot Identity: High reliability, deterministic logic.
- 3-Layer Architecture enforced.
- Data-First Rule enforced.
- **Rule 1:** Delivery must be mobile-friendly and easily deployable to Vercel/Netlify.
- **Rule 2:** Only track players, rounds, and scores. No complex dictionary logic yet.
- **Rule 3:** The payload should have a beautiful, premium visual aesthetic.

## Architectural Invariants
- Layer 1: Architecture (SOPs in Markdown)
- Layer 2: Navigation (Decision Making/Routing)
- Layer 3: Tools/App Layers (React/Vite app hosted globally, data stored locally via `localStorage`)
