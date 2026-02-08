# Hotel Alura - Web Application

Hotel management system built with React + Express.js + MySQL.

## Prerequisites

- **Node.js** (v18 or higher)
- **MySQL** running on port 3306
- Database `hotel_alura_pe` created (see [Database Schema](#database-schema) below)

## Database Schema

Run the following SQL to create the database and tables:

```sql
CREATE DATABASE IF NOT EXISTS hotel_alura_pe;
USE hotel_alura_pe;

CREATE TABLE usuarios (
    id INT AUTO_INCREMENT PRIMARY KEY,
    usuario VARCHAR(50) NOT NULL UNIQUE,
    contrasena VARCHAR(100) NOT NULL
);

CREATE TABLE reservas (
    id INT AUTO_INCREMENT PRIMARY KEY,
    fecha_entrada DATE NOT NULL,
    fecha_salida DATE NOT NULL,
    valor VARCHAR(20) NOT NULL,
    forma_de_pago VARCHAR(50) NOT NULL
);

CREATE TABLE huespedes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    apellido VARCHAR(100) NOT NULL,
    fecha_nacimiento DATE NOT NULL,
    nacionalidad VARCHAR(100) NOT NULL,
    telefono VARCHAR(20) NOT NULL,
    id_reserva INT NOT NULL,
    FOREIGN KEY (id_reserva) REFERENCES reservas(id)
);

-- Default admin user (change password after first login)
INSERT INTO usuarios (usuario, contrasena) VALUES ('admin', 'admin');
```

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

### 2. Configure environment

Copy the example file and fill in your credentials:

```bash
cp server/.env.example server/.env
```

Then edit `server/.env` with your MySQL credentials:

```
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=hotel_alura_pe
JWT_SECRET=your_jwt_secret_key
PORT=3001
```

> **Note:** The `.env` file is excluded from git. The `.env.example` file is included as a template.

---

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

## Running from Cursor

1. Open the `Hotel-Web` folder in Cursor
2. Open the integrated terminal: `` Ctrl+` ``
3. Run `npm run dev`
4. Open http://localhost:5173 in your browser

**Alternative with split terminals:**

1. Open terminal: `` Ctrl+` ``
2. Run `cd server && node index.js`
3. Click the **+** icon in the terminal panel (or `Ctrl+Shift+5`) to open a second terminal
4. Run `cd client && npm run dev`
5. Open http://localhost:5173

---

## Stopping the App & Killing Ports

### Stop the app

- If running with `npm run dev`, press `Ctrl+C` in the terminal to stop both servers.
- If running split terminals, press `Ctrl+C` in each terminal.

### Kill ports manually

If the ports are still in use after stopping (e.g. "EADDRINUSE" error), kill them with:

**Using npx (cross-platform):**

```bash
npx kill-port 3001 5173
```

**Windows (CMD):**

```cmd
netstat -ano | findstr :3001
taskkill /PID <PID> /F

netstat -ano | findstr :5173
taskkill /PID <PID> /F
```

Replace `<PID>` with the process ID shown by `netstat`.

**Windows (PowerShell):**

```powershell
Stop-Process -Id (Get-NetTCPConnection -LocalPort 3001).OwningProcess -Force
Stop-Process -Id (Get-NetTCPConnection -LocalPort 5173).OwningProcess -Force
```

**Linux / macOS:**

```bash
lsof -ti:3001 | xargs kill -9
lsof -ti:5173 | xargs kill -9
```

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
