# AppointmentsApp

## Description
An appointment planner for adding appointments, viewing your schedule, and starring important appointments.

## Features
- Add appointments with a title and date
- Display appointment titles and formatted dates
- Star or unstar appointments and switch between All and Starred views
- View total and starred appointment counts

## Tech Stack
- React (Vite)
- Class components
- CSS
- date-fns for date formatting
- uuid for unique appointment IDs

## How to Run
```bash
cd AppointmentsApp
npm install
npm run dev
```

Open the local URL printed by Vite.

## Project Structure
```
AppointmentsApp/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── AppointmentApp/
│   │   │   ├── index.jsx
│   │   │   └── index.css
│   │   └── AppointmentItem/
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
- Component composition and passing data and callbacks through props
- Class component state management with `setState`
- Controlled form inputs and form submission
- List rendering with `map` and filtering with `filter`
- Conditional rendering for the All and Starred views
