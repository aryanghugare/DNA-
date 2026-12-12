# DNA — Dr. Neha Answers

Website for DNA, Dr. Neha Ghugare's digital homoeopathy practice. Two parts, deployed separately:

- **Website** (this folder): Next.js 16, Tailwind CSS v4, Motion. Deployed on **Vercel**.
- **Backend** (`backend/`): a small Node API that stores enquiries in **Postgres**. Deployed on **Render**.

Only the website's server talks to the backend, using a shared secret (`BACKEND_API_KEY` = backend `API_KEY`). Browsers never call the backend directly.

## Run it

```bash
# 1. Backend (needs a Postgres database; a local Docker one works)
cd backend
npm install
cp .env.example .env          # set DATABASE_URL and a random API_KEY
npm run dev                   # http://localhost:4000

# 2. Website (in another terminal, from the project root)
npm install
cp .env.example .env.local    # set ADMIN_PASSWORD, SESSION_SECRET, BACKEND_URL=http://localhost:4000, BACKEND_API_KEY
npm run dev                   # http://localhost:3000
```

Local Postgres with Docker: `docker run -d --name dna-pg -e POSTGRES_USER=dna -e POSTGRES_PASSWORD=dna -e POSTGRES_DB=dna -p 54329:5432 postgres:16-alpine`, then `DATABASE_URL=postgresql://dna:dna@localhost:54329/dna`.

## What's inside

| Area | Path |
| --- | --- |
| Home, About, Services, Products, Product detail, Contact | `src/app/(site)/…` |
| Policy pages (privacy, terms, consultation, shipping, disclaimer) | `src/app/(site)/policies/[slug]`, content in `src/lib/policies.ts` |
| Enquiry forms (consultation, purchase, general) | `src/components/forms/*`, server actions in `src/app/actions/enquiry.ts` |
| Admin dashboard: view, filter, search, status, notes, delete, CSV export | `/admin` → `src/app/admin/*` |
| Backend API (enquiries, stats, status/notes, delete; table auto-created) | `backend/server.mjs`, `backend/db.mjs` |
| Website's client for the backend | `src/lib/db.ts` |
| Admin auth (signed httpOnly cookie, guarded by `src/proxy.ts`) | `src/lib/session.ts` |
| Spam protection: honeypot + per-IP rate limit | `src/lib/rate-limit.ts` |
| Optional email alert on new enquiries (Resend) | `src/lib/notify.ts` |

## Before going live (from the brief)

All brand, contact and product content lives in **`src/lib/site.ts`**. Fields left as `null` show "To be announced" until filled in:

- [ ] `contact.phone`, `contact.whatsapp`, `contact.email`, `contact.address`, `contact.instagram`
- [ ] `doctor.registration` (verified registration details) and `doctor.portrait` (put the photo in `public/images/`)
- [ ] Final product photos (replace the illustrated bottles in `src/components/product-visual.tsx`), confirmed ingredients, directions, precautions, price
- [ ] Consultation fees and policies: complete the `[bracketed]` items in `src/lib/policies.ts` and have them reviewed
- [ ] Set `NEXT_PUBLIC_SITE_URL`, a strong `ADMIN_PASSWORD` and a random `SESSION_SECRET`

## Deploy

### 1. Database (free Postgres)
Create a Postgres database on [Neon](https://neon.tech) or Prisma Postgres (`npx create-db`) and copy its connection string. The backend creates the table on first start.

### 2. Backend on Render
1. Render dashboard → **New → Blueprint** → choose this GitHub repo. Render reads `render.yaml` (service `dna-backend`, root `backend/`, free plan, Singapore region).
2. When asked, paste the Postgres connection string as `DATABASE_URL`. `API_KEY` is generated for you.
3. After it deploys, open `https://<your-service>.onrender.com/health`; it should show `{"ok":true}`.
4. Copy the service URL and the generated `API_KEY` (Service → Environment).

Free Render services sleep after ~15 minutes idle; the first request after that takes up to ~50 seconds. The website waits up to 60 seconds, so a form still goes through, just slowly. A paid instance avoids the delay.

### 3. Website on Vercel
1. Vercel → **Add New → Project** → import this repo. Framework: Next.js; root directory: the repo root (leave as is).
2. Environment variables: `BACKEND_URL` (Render URL), `BACKEND_API_KEY` (Render's `API_KEY`), `ADMIN_PASSWORD`, `SESSION_SECRET` (32+ random characters), `NEXT_PUBLIC_SITE_URL` (your domain). Optional: `RESEND_API_KEY`, `NOTIFY_EMAIL_TO`, `NOTIFY_EMAIL_FROM`.
3. Deploy, then submit a test enquiry and check it at `/admin`.

Every push to `main` redeploys both automatically. The in-memory login rate limiter is per server instance.
