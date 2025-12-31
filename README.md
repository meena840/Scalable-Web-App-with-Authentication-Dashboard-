# Scalable Web App (React + Node + MongoDB)

Modern starter with a React/Tailwind dashboard and an Express API secured by JWT. Frontend and backend live in separate folders.

## Quick Start

Prereq: Node 18+, npm. Replace demo MongoDB URI in `backend/.env.example` with your own credentials.

```bash
# Backend
cd backend
cp .env.example .env
npm install
npm run dev

# Frontend (separate terminal)
cd ../frontend
cp .env.example .env
npm install
npm run dev
```

Frontend runs at `http://localhost:5173`, backend at `http://localhost:5000`.

## API (backend)

- `POST /api/auth/register` – `{ name, email, password }` → `{ token, user }`
- `POST /api/auth/login` – `{ email, password }` → `{ token, user }`
- `GET /api/auth/me` – JWT required → `{ user }`
- `PUT /api/auth/me` – `{ name?, email?, password? }` → `{ user }`
- `GET /api/tasks` – query: `search`, `status` → `{ tasks }`
- `POST /api/tasks` – `{ title, description?, status?, dueDate? }` → `{ task }`
- `GET /api/tasks/:id` → `{ task }`
- `PUT /api/tasks/:id` – update fields → `{ task }`
- `DELETE /api/tasks/:id` → `{ message }`

All protected routes require `Authorization: Bearer <token>`.

## Folder Structure

- `frontend/` – React + Vite + Tailwind, auth pages, protected dashboard, task CRUD UI.
- `backend/` – Express server, MongoDB via Mongoose, auth + task routes, JWT middleware.

## Security Notes

- Passwords hashed with bcrypt.
- JWT middleware protects profile and task routes.
- Validation via `express-validator`; central error messages returned to the client.
- CORS origin configured via `CLIENT_URL` env.

## Scaling Notes

- Split by feature: controllers/routes/models make it easy to add new modules (e.g., notifications).
- Add request logging/metrics (morgan already included) and rate limiting (e.g., `express-rate-limit`) for production.
- Swap MongoDB URI to managed service; add indexes on frequently queried fields.
- Frontend API layer (`src/services/api.js`) centralizes auth headers—swap base URL for staging/prod easily via env.
- For deployment, build frontend (`npm run build`) and serve via CDN; deploy backend behind a reverse proxy (NGINX) with HTTPS and environment-specific configs.
