# Deployment Guide

## Backend on Render

1. Push the repository to GitHub.
2. Create a Render Web Service.
3. Root directory: `backend`
4. Build command: `npm install`
5. Start command: `npm start`
6. Add environment variables from `.env.example`.
7. Set `CLIENT_URL` to your Vercel URL.

## Frontend on Vercel

1. Import the GitHub repository.
2. Root directory: `client`
3. Build command: `npm run build`
4. Output directory: `dist`
5. Add `VITE_API_URL=https://your-render-service.onrender.com/api`.

After both deployments are live, update backend CORS by setting `CLIENT_URL` to the final Vercel domain.
