# Parra Digital — Marketing & Web Engineering Homepage

Full-stack homepage for **Parra Digital**, a web engineering and performance marketing studio founded by German Parra in Austin, TX.

## Stack

- **Backend:** FastAPI, Pydantic, Uvicorn, SQLite (`backend/`)
- **Frontend:** React 18, Vite, Tailwind CSS, Lucide Icons (`frontend/`)

## Running Locally

### Quick start (single server — serves API + built React site)

```bash
cd frontend && npm install && npm run build
cd ../backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

Open `http://127.0.0.1:8000` for the homepage and `http://127.0.0.1:8000/docs` for the interactive API docs.

### Development mode (hot reload)

Run FastAPI in one terminal (`uvicorn main:app --reload --port 8000`) and Vite in another:

```bash
cd frontend
npm run dev
```

Open `http://127.0.0.1:5173`. Vite proxies `/api/*` requests to `http://127.0.0.1:8000`.

## API Endpoints

- `GET /api/health` — Service health check
- `GET /api/catalog` — Full homepage catalog (services, pricing tiers, one-time packages, process steps, founder profile, FAQs)
- `GET /api/services` — Services list
- `GET /api/pricing` — Retainer tiers and fixed-scope packages
- `GET /api/profile` — Founder profile and endorsements
- `POST /api/inquiries` — Validate and persist client consultation inquiries to SQLite (returns a reference code; optionally dispatches email if SMTP env vars are set)
- `GET /api/inquiries` — List recent submitted inquiries

## Deploying to Vercel

This repository is configured for Vercel using [vercel.json](vercel.json) (matching `personal_website`):

- **Frontend:** Built with `@vercel/static-build` from `frontend/package.json` (`distDir: "dist"`).
- **Backend:** Deployed as a Python serverless function with `@vercel/python` from `backend/main.py`, handling all `/api/*` routes.

### Deployment steps

1. Push this repository to GitHub and import it in the Vercel dashboard (keep the project **Root Directory** at `.`).
2. Add the optional SMTP environment variables in **Vercel Project Settings → Environment Variables** so consultation form submissions email your inbox directly (see `backend/.env.example`):
   - `SMTP_HOST` (e.g. `smtp.gmail.com`)
   - `SMTP_PORT` (`587`)
   - `SMTP_USER`
   - `SMTP_PASSWORD` (Gmail App Password)
   - `CONTACT_RECEIVER_EMAIL` (`germanparra321@gmail.com`)
3. Deploy — Vercel routes `/api/*` to FastAPI and serves the React app from the CDN.

> **Note on SQLite on Vercel:** When `VERCEL=1` is detected, the backend writes its SQLite database to `/tmp/parra_digital_inquiries.db` (since Vercel's deployment directory is read-only). Because `/tmp` is ephemeral across serverless cold starts, configuring the SMTP env vars (or plugging in a hosted Postgres/Supabase DB later) ensures you never miss an inquiry.

## Tests

```bash
cd backend
.venv/bin/pip install -r requirements-dev.txt
.venv/bin/pytest
```
