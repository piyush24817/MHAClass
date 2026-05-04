# HeroQuest

HeroQuest is a full-stack gamified self-improvement platform built with React, Tailwind CSS, Node.js, Express, and MongoDB.

## Project Structure

- `backend/`
  - `server.js` - Express API entry point
  - `config/db.js` - MongoDB connection
  - `models/User.js` - User and hero schema
  - `routes/auth.js` - Signup/login routes
  - `routes/user.js` - Profile route
  - `routes/tasks.js` - Task listing and completion
  - `routes/leaderboard.js` - Leaderboard route
  - `middleware/auth.js` - JWT verification
  - `data/tasks.js` - Predefined ability tasks

- `frontend/`
  - `src/main.jsx` - React app bootstrap
  - `src/App.jsx` - Router and protected route setup
  - `src/context/AuthContext.jsx` - Authentication state
  - `src/services/api.js` - API helpers
  - `src/components/` - Reusable UI components
  - `src/pages/` - Dashboard, Missions, Profile, Leaderboard, Login, Signup
  - `index.css` - Tailwind global styles

## Features

- Email/password signup and login
- JWT authentication
- Hero creation with Strength, Speed, or Intelligence ability
- Level and XP system with threshold-based progression
- Daily missions and task completion
- Filterable mission list by difficulty
- Profile page with achievements and history
- Leaderboard for top heroes
- Dark neon UI with responsive layout and subtle animations

## Setup Instructions

### Prerequisites

- Node.js 18+
- npm
- MongoDB running locally or remote

### Backend

1. Open terminal in `backend/`.
2. Copy `.env.example` to `.env` and update values if needed.
   - Make sure MongoDB is running locally on `127.0.0.1:27017`, or set `MONGODB_URI` to your remote database.
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the API server:
   ```bash
   npm run dev
   ```
5. The backend runs at `http://localhost:5000`.

### Frontend

1. Open terminal in `frontend/`.
2. Install dependencies:
   ```bash
   npm install
   ```
   If PowerShell blocks this with `npm.ps1` errors, use:
   ```powershell
   npm.cmd install
   ```
3. Start the app:
   ```bash
   npm run dev
   ```
   If PowerShell blocks this with `npm.ps1` errors, use:
   ```powershell
   npm.cmd run dev
   ```
4. The frontend runs at `http://localhost:5173`.

### Use the app

- Visit `http://localhost:5173`.
- Sign up with email, password, hero name, and ability.
- Complete tasks to earn XP.
- Track progress on Dashboard and Profile.
- Compare heroes on the Leaderboard.

## Live Tracker

- The app now includes a `Tracker` page for live body movement tracking using your camera.
- The camera feed is processed with TensorFlow MoveNet pose detection to track body motion.
- Pose events are sent to the backend at `POST /api/tracker/event`.
- Tracker data is stored in MongoDB in the `trackerevents` collection.
- To use the tracker, open the `Tracker` page and allow camera access.

## Sharing and deployment

- Deploy the frontend as a static Vite app on Vercel, Netlify, or any static hosting service.
- Deploy the backend on Render, Railway, Fly.io, or a similar Node.js host.
- Use MongoDB Atlas or another hosted MongoDB instance for production data.
- Set `MONGODB_URI` in the backend environment to the deployed database connection string.
- Ensure CORS in `backend/server.js` allows your frontend domain.

## Notes

- The backend uses a JWT token stored in `localStorage`.
- Tasks are defined in `backend/data/tasks.js` and served by API routes.
- The UI is built using Tailwind CSS with a black and blue neon visual theme.
