# CommentsApp

## Description
A comments app for posting, liking, and deleting comments.

## Features
- Add comments with a name and message
- Display each comment with the author's name and initial
- Like or unlike individual comments
- Delete comments and view the current comment count

## Tech Stack
- React (Vite)
- Class components
- CSS
- Lucide React for like and delete icons
- uuid for unique comment IDs

## How to Run
```bash
cd CommentsApp
npm install
npm run dev
```

Open the local URL printed by Vite.

## Project Structure
```
CommentsApp/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── CommentsApp/
│   │   │   ├── index.jsx
│   │   │   └── index.css
│   │   └── CommentItem/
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
- Component composition and passing comment data and callbacks through props
- Class component state management with `setState`
- Controlled form inputs that clear after submission
- List rendering and like-state updates with `map`
- Removing comments with `filter` and deriving the count from the list length
- Applying a CSS class based on whether a comment is liked
