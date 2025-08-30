# The Next Mantine Prisma Auth Template

A neutral starter template combining Next.js 15 (App Router) with Mantine UI, Prisma (PostgreSQL), Auth.js (NextAuth) with Google OAuth, Docker Compose, and Adminer.

## Features

- Next.js 15 App Router with a simple Mantine shell (`src/components/AppHeader.tsx`)
- Mantine v8 theming and notifications
- Auth.js (NextAuth) with Google provider + Prisma adapter
- Prisma schema for NextAuth models and generated Prisma Client
- Docker Compose dev stack: app, PostgreSQL, Redis, Adminer
- Adminer UI for DB inspection at http://localhost:8080
- Basic smoke tests using Node's `node:test`

## Getting Started

### Quickstart

```bash
cp .env.example .env
docker compose up -d --build
# App:     http://localhost:3000
# Adminer: http://localhost:8080
```

1) Copy environment file

```bash
cp .env.example .env
```

2) Fill in the `.env` values (see below).

3) Start the dev stack

```bash
docker compose up -d --build
```

- App: http://localhost:3000
- Adminer: http://localhost:8080

4) Open Adminer and connect

- System: PostgreSQL
- Server: postgres
- User: postgres
- Password: postgres
- Database: appdb

## Environment variables

Minimal required variables (see `.env.example`):

```
# NextAuth
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=YOUR_NEXTAUTH_SECRET

# Google OAuth
GOOGLE_CLIENT_ID=YOUR_GOOGLE_CLIENT_ID
GOOGLE_CLIENT_SECRET=YOUR_GOOGLE_CLIENT_SECRET

# Database
DATABASE_URL=postgresql://postgres:postgres@postgres:5432/appdb?schema=public
DIRECT_URL=postgresql://postgres:postgres@postgres:5432/appdb?schema=public

# Redis (optional)
REDIS_URL=redis://redis:6379
```

## Google OAuth setup

- Authorized JavaScript origins: `http://localhost:3000`
- Authorized redirect URI: `http://localhost:3000/api/auth/callback/google`

Place your client ID and secret in `.env`.

## Scripts

- `pnpm dev` – local dev
- `pnpm db:push` – push Prisma schema to database
- `pnpm db:migrate` – create/apply migrations (dev)
- `pnpm test` – run smoke tests

## Notes

- Template only: replace titles/branding as you need. Core stack (Mantine shell, Auth, Prisma) remains intact.
- Dev Compose stack exposes Postgres on 5432 and Adminer on 8080 locally.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
