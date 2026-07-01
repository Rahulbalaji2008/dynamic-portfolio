# Installation Guide

## Prerequisites

- Node.js 20 or newer
- MongoDB Atlas connection string
- Git

## Setup

```bash
cd Dynamic-Portfolio
npm run install:all
```

Create `backend/.env`:

```env
MONGO_URI=your_mongodb_atlas_uri
JWT_SECRET=your_long_random_secret
JWT_EXPIRES_IN=7d
PORT=5000
CLIENT_URL=http://localhost:5173
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=ChangeMe123!
```

Create `client/.env`:

```env
VITE_API_URL=http://localhost:5000/api
```

Seed the database:

```bash
npm run seed
```

Run the project:

```bash
npm run dev
```
