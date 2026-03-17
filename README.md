# Scrabble Tracker 🧩✍️

A premium, mobile-friendly web application for tracking family Scrabble games. Built with React and Vite, featuring a sleek glassmorphic design with support for both Dark and Light modes.

## ✨ Features

- **Multi-Player Support**: Add 2+ players and track their scores round by round.
- **Turn Tracking**: Always know whose turn it is with clear UI indicators.
- **Historical Leaderboard**: Tracks game history and displays total wins over time.
- **Dynamic Theming**: Toggle between Dark and Light modes. Preference is saved automatically!
- **Data Persistence**: Uses `localStorage` to ensure your active game and history are never lost.
- **Mobile-First Design**: Optimized for a smooth experience on any device.

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- [npm](https://www.npmjs.com/)

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/mlewallen/scrabble-tracker.git
   ```
2. Navigate to the project directory:
   ```bash
   cd scrabble-tracker
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```

## 🏗️ Technical Stack

- **Framework**: React 18+
- **Build Tool**: Vite
- **Icons**: Lucide React
- **Persistence**: Browser `localStorage`
- **Styling**: Vanilla CSS with modern variable-based design systems

## 🛠️ Architecture

The project follows the **A.N.T.** 3-layer architecture:
1. **Layer 1 (Architecture)**: Core logic SOPs and data schemas.
2. **Layer 2 (Navigation)**: React component logic and view management.
3. **Layer 3 (Tools/App)**: Client-side storage utilities and custom hooks (`useGame`).

## 📜 License

Distributed under the MIT License. See `LICENSE` for more information.
