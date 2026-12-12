# DNA — Dr. Neha Answers

Website for DNA, Dr. Neha Ghugare's digital homoeopathy practice. Built with **Next.js 16** (App Router, Cache Components, Turbopack), **Tailwind CSS v4**, **Motion**, and a built-in **SQLite** backend.

## Run it

```bash
npm install
cp .env.example .env.local   # then set ADMIN_PASSWORD and SESSION_SECRET
npm run dev                  # http://localhost:3000
```

Production: `npm run build && npm start`. Requires **Node.js 22.13+** (uses the built-in `node:sqlite`).

## What's inside

| Area | Path |
| --- | --- |
| Home, About, Services, Products, Product detail, Contact | `src/app/(site)/…` |
| Policy pages (privacy, terms, consultation, shipping, disclaimer) | `src/app/(site)/policies/[slug]`, content in `src/lib/policies.ts` |
| Enquiry forms (consultation, purchase, general) | `src/components/forms/*`, server actions in `src/app/actions/enquiry.ts` |
| Admin dashboard: view, filter, search, status, notes, delete, CSV export | `/admin` → `src/app/admin/*` |
| Database (SQLite, auto-created at `data/dna.sqlite`) | `src/lib/db.ts` |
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

## Deployment note

SQLite needs a persistent disk, so deploy to a Node host with a volume (e.g. Railway, Render, Fly.io, or a VPS) and set `DATABASE_PATH` to it. For serverless hosting (e.g. Vercel), swap `src/lib/db.ts` for a hosted database such as Postgres. It is the only file that touches storage. The in-memory rate limiter assumes a single instance.
