# Database

A React + Vite web application that serves as a **Student Portal**, fetching and displaying student data in real-time from a Firebase Firestore database.

## Features

- **Real-time Data Fetching** — Uses Firestore `onSnapshot` for live updates
- **Alphabetical Sorting** — Students are automatically sorted A-Z by name
- **Total Marks Calculation** — Dynamically calculates total marks from Physics, Chemistry, and Maths
- **Search Bar** — Filter students by name or total marks in real-time
- **Premium Dark Mode UI** — Glassmorphism design with smooth animations
- **Responsive Layout** — Works on all screen sizes

## Tech Stack

- **Frontend**: React 19, Vite 6
- **Database**: Firebase Firestore
- **Styling**: Vanilla CSS (Glassmorphism, Outfit font)
- **Icons**: Lucide React

## Firebase Configuration

The app connects to the `test2-a4147` Firebase project and reads from the `students` collection in Firestore.

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## Project Structure

```
├── index.html
├── package.json
├── vite.config.js
├── src/
│   ├── main.jsx          # Entry point
│   ├── App.jsx           # Root component
│   ├── App.css
│   ├── index.css         # Global styles (dark mode glassmorphism)
│   ├── firebase.js       # Firebase/Firestore config
│   └── components/
│       └── StudentList.jsx  # Main data display component
```
