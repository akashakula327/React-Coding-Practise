# Moodmatch

## Description
A fun and interactive emoji memory game where players must select all 12 unique emojis without clicking the same emoji twice. The emojis are shuffled after every successful click to challenge the player's memory.

## Features
- Display 12 unique emoji cards
- Shuffle emojis after every successful click
- Track current score and personal best score
- Detect previously selected emojis
- Display winning and losing screens
- Restart and Play Again functionality
- Responsive and modern pastel UI

## Tech Stack
- React (Vite)
- Class Components
- JavaScript (ES6+)
- CSS
- Lucide React

## How to Run
```bash
cd Moodmatch
npm install
npm run dev
```

## Project Structure
```text
Moodmatch/
├── public/
├── src/
│   ├── components/
│   │   ├── EmojiGame/
│   │   │   ├── index.jsx
│   │   │   └── index.css
│   │   ├── Navbar/
│   │   │   ├── index.jsx
│   │   │   └── index.css
│   │   ├── EmojiCard/
│   │   │   ├── index.jsx
│   │   │   └── index.css
│   │   └── WinOrLoseCard/
│   │       ├── index.jsx
│   │       └── index.css
│   ├── App.jsx
│   ├── main.jsx
│   ├── App.css
│   └── index.css
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Key Concepts
- Class component state management
- Event handlers (onClick)
- Updating state using setState()
- Props and parent-child component communication
- Conditional rendering
- List rendering using map()
- Duplicate detection using includes()
- Random shuffling using Math.random() and sort()
- Best score calculation using Math.max()
- Spread operator
- CSS Flexbox and Grid
- Responsive web design
- Reusable component structure