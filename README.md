# Nuxt Minimal Starter

Look at the [Nuxt documentation](https://nuxt.com/docs/getting-started/introduction) to learn more.

## Setup

Make sure to install dependencies:

```bash
# npm
npm install

# pnpm
pnpm install

# yarn
yarn install

# bun
bun install
```

## Dashboard analytics

The `/dashboard` page reads visit data from Neon Postgres through Drizzle ORM.

1. Copy `.env.example` to `.env` and fill in `DATABASE_URL`.
2. Generate the SQL migration after schema changes:

   ```bash
   npm run db:generate
   ```

3. Apply migrations to Neon:

   ```bash
   npm run db:migrate
   ```

4. Start the app. Visits are recorded automatically by
   `app/plugins/analytics.client.ts` through `POST /api/analytics/visit`.

Schema: `server/database/schema.ts` (table `analytics_visits`).
Dashboard endpoint: `server/api/dashboard/summary.get.ts`.
GitHub endpoint: `server/api/dashboard/github.get.ts`.

Useful scripts: `db:generate`, `db:migrate`, `db:push`, `db:studio`.

## Development Server

Start the development server on `http://localhost:3000`:

```bash
# npm
npm run dev

# pnpm
pnpm dev

# yarn
yarn dev

# bun
bun run dev
```

## Production

Build the application for production:

```bash
# npm
npm run build

# pnpm
pnpm build

# yarn
yarn build

# bun
bun run build
```

Locally preview production build:

```bash
# npm
npm run preview

# pnpm
pnpm preview

# yarn
yarn preview

# bun
bun run preview
```

Check out the [deployment documentation](https://nuxt.com/docs/getting-started/deployment) for more information.
