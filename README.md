# Vehicle Breakdown Management Helper

A full-stack **MERN** web application (branded in the UI as **My Road Assistant**) that connects stranded vehicle owners with nearby mechanics for roadside assistance, booking management, and status tracking. Both services are containerized with multi-stage Docker builds for deployment.

![Node.js](https://img.shields.io/badge/Backend-Node.js%2022%20%2B%20Express%205-green)
![React](https://img.shields.io/badge/Frontend-React%2019%20%2B%20Vite%207-blue)
![Database](https://img.shields.io/badge/Database-MongoDB%20%2B%20Mongoose-brightgreen)
![Docker](https://img.shields.io/badge/Container-Docker%20%2B%20Nginx-2496ED)
![License](https://img.shields.io/badge/License-GPL--3.0-lightgrey)

---

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started (Local Development)](#getting-started-local-development)
- [Running with Docker](#running-with-docker)
- [API Endpoints](#api-endpoints)
- [Frontend Routes](#frontend-routes)
- [Current Notes & Known Limitations](#current-notes--known-limitations)
- [License](#license)

---

## Features

- **Separate User & Mechanic Authentication**
  - Vehicle owners register and log in via `/user/register` and `/user/login` (bcrypt-hashed passwords and 3-day JWT tokens).
  - Mechanics register and log in via `/register` and `/login`, picking their workshop/service coordinates on an interactive Leaflet map during signup.
- **Map-Based Mechanic Discovery (`/findMechanics`)**
  - Users select their breakdown location on an interactive **Leaflet** map.
  - Calculates Haversine distance and filters mechanics within a **20 km** radius, sorted closest-first.
- **Booking Lifecycle & Dashboards**
  - **User Dashboard (`/userDashboard`)**: Track bookings (`pending`, `confirmed`, `completed`), view mechanic phone numbers and estimated arrival times, or cancel pending requests.
  - **Mechanic Dashboard (`/dashboard`)**: View incoming customer requests, confirm bookings with an estimated arrival time, mark jobs as completed, or cancel pending bookings.
- **Containerized Frontend & Backend**
  - Production multi-stage `Dockerfile`s and `.dockerignore` configurations for both `backend/` (Node 22 Alpine, non-root `node` user) and `frontend/` (Vite build served via Nginx Alpine with SPA routing).

---

## Tech Stack

### Frontend (`/frontend`)

- **Framework & Build**: React 19, Vite 7, React Router DOM 7
- **Maps**: Leaflet & React-Leaflet
- **HTTP Client**: Axios (`frontend/src/api/axios.js`)
- **UI & Styling**: Bootstrap 5, React-Bootstrap, Tailwind CSS 4 (`@tailwindcss/vite`), Lucide React

### Backend (`/backend`)

- **Runtime & Framework**: Node.js 22, Express 5
- **Database**: MongoDB with Mongoose 8
- **Auth & Security**: `bcryptjs` / `bcrypt`, `jsonwebtoken`, `cors`, `dotenv`

### Containerization

- **Backend Image**: `node:22-alpine` multi-stage build running `server.js` on port `5000`
- **Frontend Image**: `node:22-alpine` builder + `nginx:alpine` static server on port `80`

---

## Project Structure

```text
vehicle-app/
├── backend/
│   ├── config/
│   │   └── db.js                   # Mongoose connection helper
│   ├── middlewares/
│   │   └── auth.middleware.js      # Placeholder (JWT verify currently inline in booking routes)
│   ├── models/
│   │   ├── booking.model.js        # Booking schema (user, mechanic, status, arrivalTime)
│   │   ├── mechanic.model.js       # Mechanic schema (profile + lat/lng location)
│   │   ├── message.model.js        # Contact message schema
│   │   └── user.model.js           # User schema
│   ├── routes/
│   │   ├── auth.routes.js          # Mechanic register & login (/api/auth)
│   │   ├── booking.routes.js       # Booking CRUD & status transitions (/api/booking)
│   │   ├── contact.routes.js       # Contact route (unmounted in server.js)
│   │   ├── mechanic.routes.js      # Mechanic lookup & booking endpoints (/api/mechanic)
│   │   └── user.routes.js          # User register & login (/api/user)
│   ├── .dockerignore
│   ├── Dockerfile
│   ├── package.json
│   └── server.js                   # Express app entry point
├── frontend/
│   ├── components/
│   │   ├── Map.jsx                 # Geolocation mechanic listing component
│   │   ├── Navbar.jsx              # Top navigation bar
│   │   └── VideoBackground.jsx     # Background video wrapper
│   ├── pages/
│   │   ├── Contact.jsx             # Contact Us page
│   │   ├── FindMechanics.jsx       # Interactive Leaflet map & nearby booking page
│   │   ├── Login.jsx               # Mechanic login page
│   │   ├── MechanicDashboard.jsx   # Mechanic booking management dashboard
│   │   ├── Register.jsx            # Mechanic registration with map picker
│   │   ├── UserDashboard.jsx       # User booking tracker dashboard
│   │   ├── UserLogin.jsx           # User login page (also mounted at /)
│   │   └── UserRegister.jsx        # User registration page
│   ├── public/
│   │   └── bg-video.mp4
│   ├── src/
│   │   ├── api/axios.js            # Axios instance (baseURL: http://localhost:5000/api)
│   │   ├── App.jsx                 # Application router
│   │   └── main.jsx                # React entry point
│   ├── .dockerignore
│   ├── Dockerfile
│   ├── package.json
│   └── vite.config.js
├── LICENSE                         # GPL-3.0 License
└── README.md
```

---

## Getting Started (Local Development)

### Prerequisites

- Node.js (v20+ / v22 recommended) & npm
- A running MongoDB instance (local or MongoDB Atlas)

### 1. Backend Setup

```bash
cd backend
npm install
```

Create `backend/.env`:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/vehicle-app
JWT_SECRET=your_jwt_secret_key
CORS=http://localhost:5173
```

Start the backend server:

```bash
npm run dev   # development with nodemon
# or
npm start     # production with node server.js
```

### 2. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

The Vite dev server runs on `http://localhost:5173` by default (matching the `CORS` value above) and proxies `/api` to `http://localhost:5000`.

---

## Running with Docker

Both `backend/` and `frontend/` include multi-stage `Dockerfile`s.

### Build & Run Backend

```bash
docker build -t vehicle-app-backend ./backend
docker run -d --name vehicle-backend \
  -p 5000:5000 \
  --env-file ./backend/.env \
  vehicle-app-backend
```

> Make sure `CORS` in `backend/.env` matches the origin where you serve the frontend (for example, `http://localhost:8080`).

### Build & Run Frontend

```bash
docker build -t vehicle-app-frontend ./frontend
docker run -d --name vehicle-frontend \
  -p 8080:80 \
  vehicle-app-frontend
```

The Nginx container serves the built React app on `http://localhost:8080` and handles client-side routes via `try_files $uri $uri/ /index.html`.

---

## API Endpoints

Mounted in `backend/server.js`:

| Prefix          | Method & Path           | Description                                     |
| --------------- | ----------------------- | ----------------------------------------------- |
| `/api/user`     | `POST /register`        | Register a vehicle owner                        |
| `/api/user`     | `POST /login`           | Authenticate user and return JWT + profile      |
| `/api/auth`     | `POST /register`        | Register a mechanic (with `lat`/`lng` location) |
| `/api/auth`     | `POST /login`           | Authenticate mechanic and return profile        |
| `/api/mechanic` | `GET /all`              | Fetch all registered mechanics                  |
| `/api/mechanic` | `GET /:email`           | Fetch a mechanic by email                       |
| `/api/mechanic` | `GET /bookings/:id`     | Fetch booking by ID                             |
| `/api/mechanic` | `PUT /confirm/:id`      | Confirm booking with `arrivalTime`              |
| `/api/booking`  | `POST /create`          | Create a new breakdown assistance booking       |
| `/api/booking`  | `GET /my`               | Fetch mechanic bookings using Bearer JWT        |
| `/api/booking`  | `GET /mechanic/:id`     | Fetch all bookings for a mechanic               |
| `/api/booking`  | `GET /user/:id`         | Fetch all bookings for a user                   |
| `/api/booking`  | `PUT /confirm/:id`      | Confirm booking and set `arrivalTime`           |
| `/api/booking`  | `POST /complete/:id`    | Mark booking as `completed`                     |
| `/api/booking`  | `POST /user/cancel/:id` | Cancel a non-confirmed booking (user)           |
| `/api/booking`  | `POST /cancel/:id`      | Cancel a non-confirmed booking (mechanic)       |

---

## Frontend Routes

| Path                | Page Component      | Purpose                                        |
| ------------------- | ------------------- | ---------------------------------------------- |
| `/` & `/user/login` | `UserLogin`         | Vehicle owner sign-in (default landing route)  |
| `/user/register`    | `UserRegister`      | Vehicle owner registration                     |
| `/findMechanics`    | `FindMechanics`     | Map picker & nearby mechanic booking           |
| `/userDashboard`    | `UserDashboard`     | User's booking history & cancellation          |
| `/register`         | `Register`          | Mechanic registration with map location picker |
| `/login`            | `Login`             | Mechanic sign-in                               |
| `/dashboard`        | `MechanicDashboard` | Mechanic booking management                    |
| `/contact`          | `Contact`           | Contact form UI                                |

---

## Current Notes & Known Limitations

- **Frontend API Base URL**: `frontend/src/api/axios.js` currently hardcodes `http://localhost:5000/api`. For non-local or Kubernetes/Ingress deployments, replace this with an environment-driven URL (e.g., `import.meta.env.VITE_API_URL` or a relative `/api` path behind a reverse proxy).
- **Contact Route Not Mounted**: `backend/routes/contact.routes.js` and `backend/models/message.model.js` are written using ES module syntax (`import`/`export`), while `backend/server.js` uses CommonJS and does not mount `/api/contact` yet. Submitting the `/contact` page form will fail until the route is converted/mounted.
- **Auth Middleware & Route Checks**: `backend/middlewares/auth.middleware.js` is currently empty, and `booking.routes.js` defines its JWT `verify` middleware inline for `GET /api/booking/my` only. Note also that `bcrypt.compare` in `auth.routes.js` and `user.routes.js` is called without `await`, and `Register.jsx` / `Map.jsx` make direct `axios` calls to `http://localhost:5000/api/...` instead of using the shared `API` instance.

---

## License

This project is licensed under the **GNU General Public License v3.0**. See [LICENSE](LICENSE) for details.
