Based on this previous project: https://github.com/Solrac12345/HotelR

# Hotel Alura - Web Application

Hotel management system built with React + Express.js + MySQL.

## Prerequisites

- **Node.js** (v18 or higher)
- **MySQL** running on port 3306
- Database `hotel_alura_pe` created (see [Database Schema](#database-schema) below)

## Project Structure

```
Hotel-Web/
├── client/          # React frontend (Vite + Tailwind CSS)
├── server/          # Express.js API backend
└── package.json     # Root orchestrator
```

## Setup

### 1. Install dependencies

Open a terminal in the `Hotel-Web` folder and run:

```bash
npm run install:all
```

This installs dependencies for the root, server, and client.

## Running the App

### Option A: Single command (both servers)

```bash
npm run dev
```

This starts both the backend (port 3001) and frontend (port 5173) concurrently.

### Option B: Run each server manually

You need **two separate terminals**.

**Terminal 1 - Backend:**

```bash
cd server
node index.js
```

**Terminal 2 - Frontend:**

```bash
cd client
npm run dev
```

---

## Running from VS Code

1. Open the `Hotel-Web` folder in VS Code
2. Open the integrated terminal: `` Ctrl+` ``
3. Run `npm run dev`
4. Open http://localhost:5173 in your browser

**Alternative with split terminals:**

1. Open terminal: `` Ctrl+` ``
2. Run `cd server && node index.js`
3. Split terminal: `Ctrl+Shift+5`
4. In the new terminal run `cd client && npm run dev`
5. Open http://localhost:5173

---

## Available URLs

| Service  | URL                     |
|----------|-------------------------|
| Frontend | http://localhost:5173   |
| Backend  | http://localhost:3001   |

## Tech Stack

- **Frontend:** React 18, Vite, Tailwind CSS, React Router
- **Backend:** Express.js, MySQL2, JWT
- **Languages:** Spanish, English, French (built-in i18n)
