# Dynamic Portfolio

A production-ready full-stack portfolio with a protected admin dashboard. Portfolio pages, contact details, and the PDF resume all read from the same MongoDB data source, so edits in the dashboard update the public site and generated resume without duplicated resume data.

## Tech Stack

- Frontend: React, Vite, Tailwind CSS, React Router, Framer Motion, Lucide React, React PDF
- Backend: Node.js, Express, MongoDB Atlas, Mongoose
- Security: JWT auth, bcrypt password hashing, Helmet, rate limiting, validation and sanitization
- Deployment: Vercel frontend, Render backend

## Quick Start

1. Copy `.env.example` to `backend/.env` and `client/.env`.
2. Fill `backend/.env` with `MONGO_URI`, `JWT_SECRET`, `CLIENT_URL`, `ADMIN_EMAIL`, and `ADMIN_PASSWORD`.
3. Fill `client/.env` with `VITE_API_URL=http://localhost:5000/api`.
4. Install dependencies:

```bash
npm run install:all
```

5. Seed demo data:

```bash
npm run seed
```

6. Start both apps:

```bash
npm run dev
```

Frontend: http://localhost:5173  
Backend health: http://localhost:5000/api/health

## Admin Login

The seed script creates an admin from `ADMIN_EMAIL` and `ADMIN_PASSWORD`. The dashboard is available at `/admin`.

## Project Structure

```text
Dynamic-Portfolio/
  client/       React/Vite application
  backend/      Express API and Mongoose models
  Documentation/
```

Additional deployment, API, and MongoDB setup guides are in `Documentation/`.
