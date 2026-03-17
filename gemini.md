# Data Schema & Maintenance

## Input Shapes
- **Player Input:** `{ name: string }`
- **Score Input (per turn):** `{ playerId: string, roundNumber: number, score: number }`

## Output Shapes (Payload)
- **Local Storage `currentGame` State:**
```json
{
  "id": "uuid",
  "status": "in_progress|completed",
  "createdAt": "ISOString",
  "players": [{ "id": "string", "name": "string", "totalScore": "number" }],
  "rounds": [{ "roundNumber": "number", "scores": { "playerId": "number" } }],
  "currentTurnPlayerId": "string"
}
```
- **Local Storage `gameHistory` State:** `[ ...completedGames ]`
- **Local Storage `theme` State:** `"dark" | "light"`

## Maintenance Log
- **Initialized**: LocalStorage schema based on Discovery.
- **Fixed (Link Phase)**: Resolved Node compatibility with Vite 5.
- **Fixed (Architect Phase)**: Hardened `useGame` loading to prevent crashes from malformed `localStorage`.
- **Polished (Stylize Phase)**: Integrated `lucide-react` icons and premium glassmorphic CSS.
- **Ready (Trigger Phase)**: Application is ready for static hosting deployment.
- **Planned (Theme Phase)**: Add light/dark mode selection and persistence.

