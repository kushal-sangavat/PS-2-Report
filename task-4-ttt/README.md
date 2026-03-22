# Assignment 4 — Tic-Tac-Toe Game

**Week:** 7 (Feb 16 – Feb 20, 2026)  
**Mentor:** Techon Dater Systems Pvt. Ltd.  
**Stack:** React 18, TypeScript, Bootstrap 5, Vite

## Overview

A fully functional **Tic-Tac-Toe** game built with React 18 and TypeScript, demonstrating state management with `useState`, game logic, and conditional rendering. This was a fun break from the multi-app assignment and helped solidify understanding of React's unidirectional data flow.

## Features

- ✅ **3×3 Game Board** — Each cell is a button component, styled for clear X/O display
- ✅ **Turn Tracking** — Alternates between Player X and Player O, displayed in the status bar
- ✅ **Win Detection** — Checks all 8 winning combinations (3 rows, 3 columns, 2 diagonals) after every move
- ✅ **Draw Detection** — Detects when all 9 cells are filled with no winner
- ✅ **Score Tracker** — Persistent score for X wins, O wins, and draws across multiple rounds
- ✅ **Reset Button** — Clears the board without resetting the score
- ✅ **New Game Button** — Resets both board and scores
- ✅ **Responsive Layout** — Bootstrap grid centers the board across all screen sizes

## Tech Stack

| Tool | Purpose |
|------|---------|
| React 18 | UI and state management |
| TypeScript | Typed board state (`('X' \| 'O' \| null)[]`) |
| Vite | Build tool |
| Bootstrap 5 | Layout and button styles |

## Game Logic

```typescript
// Board is a flat array of 9 cells
type Cell = 'X' | 'O' | null;
const [board, setBoard] = useState<Cell[]>(Array(9).fill(null));

// Winning combinations (indices)
const WINS = [
  [0,1,2], [3,4,5], [6,7,8], // rows
  [0,3,6], [1,4,7], [2,5,8], // cols
  [0,4,8], [2,4,6]            // diagonals
];
```

## How to Run

```bash
npm install
npm run dev
```

Open `http://localhost:5173`.

## Key Learnings

- How to represent a 2D board as a flat array (index = row * 3 + col)
- Immutability in React state: always spread `[...board]` before modifying a cell
- Conditional rendering with early returns: check for winner before rendering "Next player" text
- The importance of TypeScript union types (`'X' | 'O' | null`) for modeling game state clearly
