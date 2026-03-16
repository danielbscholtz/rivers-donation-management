# Rivers Donation Management Monorepo

## Workspace layout

- `apps/web`: React + Vite + Tailwind admin UI with route shells for integrations, import inbox, accounting mapping, and weekly donations reports.
- `apps/api`: TypeScript Express API with REST endpoints, Prisma DB layer, and a scheduled weekly donations job.
- `packages/shared`: Shared enums and contracts used by web/api packages.

## Local setup

1. Copy `.env.example` to `.env` and adjust values.
2. Start local dependencies:
   ```bash
   docker compose up -d
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Generate Prisma client + apply migrations:
   ```bash
   npm run prisma:generate
   npm run prisma:migrate
   ```
5. Run services:
   ```bash
   npm run dev:api
   npm run dev:web
   ```
