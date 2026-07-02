# SportsSurvey Portal

Digital platform for sports impact assessments and survey management. Built for the Football Academy Impact Assessment at ES Sumba, Nyamagabe District (2023–2026).

## Features

- **Public Website**: Homepage, Team, Contact Us, and interactive survey forms
- **Pre-built Surveys**: Student, Parent, Coach, and Spiritual Leader questionnaires
- **Admin Dashboard**: Analytics, applications, form builder, user management, and messages
- **Form Builder**: Admins can create new survey forms for future assessments

## Tech Stack

- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS
- PostgreSQL (Railway)
- Prisma ORM
- Recharts

## Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `DATABASE_URL` | Yes | PostgreSQL connection string |
| `JWT_SECRET` | Yes | Secret for auth tokens |
| `ADMIN_EMAIL` | Yes | Default admin email (seed) |
| `ADMIN_PASSWORD` | Yes | Default admin password (seed) |
| `SEED_SECRET` | No | Protects `/api/seed` in production |

## Local Development

```bash
npm install
npm run db:push
npm run db:seed
npm run dev
```

Use the **public** Railway PostgreSQL URL locally (not `postgres.railway.internal`).

## Deploy to Vercel

1. Push this project to GitHub
2. Import the repo in [Vercel](https://vercel.com)
3. Set **Root Directory** to `sports-survey` if the repo root is the parent folder
4. Add environment variables in Vercel → Settings → Environment Variables:

```
DATABASE_URL=postgresql://...@hayabusa.proxy.rlwy.net:40017/railway
JWT_SECRET=your-strong-secret
ADMIN_EMAIL=admin@sportsurvey.rw
ADMIN_PASSWORD=your-secure-password
SEED_SECRET=optional-seed-token
```

5. Deploy — Vercel runs `prisma generate` via `postinstall` and builds automatically
6. After first deploy, seed the database once:

```bash
curl -X POST https://your-app.vercel.app/api/seed \
  -H "Authorization: Bearer YOUR_SEED_SECRET"
```

Or log in as admin and call the seed endpoint while authenticated.

## Default Admin Login

- **Email:** `admin@sportsurvey.rw`
- **Password:** `admin123` (change before production)

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Production build |
| `npm run lint` | Run ESLint |
| `npm run db:push` | Sync schema to database |
| `npm run db:seed` | Seed forms and admin user |
