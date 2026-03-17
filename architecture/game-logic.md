# Scrabble Tracker Game Logic SOP

## Overview
The application handles multi-player Scrabble scoring by tracking turns, rounds, and individual scores per turn.

## Data Structures
- **Game State**: Stored in `localStorage` as `scrabble_current_game`.
- **History**: Stored in `localStorage` as `scrabble_history`.

## Key Logics

### 1. Initializing a Game
- Inputs: List of player names.
- Output: Game object with `status: 'in_progress'`, empty `rounds` array, and `currentTurnPlayerId` set to the first player.

### 2. Recording a Score
- Every player gets one turn per round.
- When a score is submitted:
  - Add the score to the current round for that player.
  - Update the player's `totalScore`.
  - Advance `currentTurnPlayerId` to the next player in the list.
  - If it was the last player's turn, increment `roundNumber` and start a new round entry.

### 3. Ending a Game
- Transition `status` to `completed`.
- Append the finished game object to `scrabble_history`.
- Clear `scrabble_current_game`.

### 4. Leaderboard Calculation
- Parse `scrabble_history`.
- Group by player name and count wins (highest totalScore in a game).
- Sort by win count descending.

## Edge Cases
- **Page Refresh**: State must be rehydrated from `localStorage` on mount.
- **Empty Game**: Do not save games with zero rounds to history.
- **Tie Breakers**: Logic should handle identifying multiple winners if scores are identical.
