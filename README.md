# visapollari.fi

The source for [visapollari.fi](https://visapollari.fi), Visa Pollari's Finnish-language personal website. It contains the main profile, articles, election material, and interactive voting and budget tools.

## Technology

- Next.js App Router and React
- TypeScript
- Tailwind CSS
- Supabase for database-backed features

## Local development

Install the locked dependencies and start the development server:

```bash
npm ci
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). To investigate a slow request, select Request Insights in Next.js DevTools. Most content works without database credentials, but the database-backed API routes require the environment variables below.

## Environment variables

Copy `.env.example` to `.env.local` and provide:

| Variable                    | Purpose                                                                      |
| --------------------------- | ---------------------------------------------------------------------------- |
| `SUPABASE_URL`              | Supabase project URL used by the server-side client                          |
| `SUPABASE_KEY`              | Supabase key used by the server-side client                                  |
| `SUPABASE_SERVICE_ROLE_KEY` | Optional server key alias; takes precedence over `SUPABASE_KEY`              |
| `SUBMISSION_IP_HEADER`      | Outside Vercel, a client IP header overwritten by your trusted reverse proxy |

Do not commit real credentials or expose the key through a `NEXT_PUBLIC_` variable.

## Scripts

| Command                 | Purpose                                         |
| ----------------------- | ----------------------------------------------- |
| `npm run analyze`       | Open the interactive Turbopack bundle analyzer  |
| `npm run dev`           | Start the local development server              |
| `npm run build`         | Create a production build                       |
| `npm run build:analyze` | Create a production build and bundle report     |
| `npm start`             | Run the production server after a build         |
| `npm run format`        | Format the repository with Prettier             |
| `npm run format:check`  | Check formatting without changing files         |
| `npm run lint`          | Run Oxlint and reject warnings                  |
| `npm run lint:fix`      | Apply safe lint fixes                           |
| `npm test`              | Run the Node.js test suite                      |
| `npm run typecheck`     | Generate Next.js route types and run TypeScript |
| `npm run check`         | Check formatting, lint, types, and tests        |

`npm run build:analyze` writes the report to `.next/diagnostics/analyze`.

Before opening a pull request, run:

```bash
npm run check
npm run build
```

The same commands run in GitHub Actions for every pull request and every push to `main`.

## Project structure

- `app/` contains App Router pages, metadata, and route handlers.
- `components/` contains shared UI and interactive features.
- `lib/` contains data access, schemas, and other server-side utilities.
- `public/` contains static images and public files.
- `styles/` contains the global Tailwind stylesheet.

## Deployment

The application can be deployed to any Node.js platform that supports Next.js. Install with `npm ci`, build with `npm run build`, and start with `npm start`. Configure `SUPABASE_URL` and `SUPABASE_KEY` in the deployment environment for database-backed routes.

The Telegram feed and Finnish party registry use Vercel's Runtime Cache for their public data. Next.js can reuse unexpired entries across deployments while the cached code and its dependencies are unchanged. Self-hosted deployments use an in-memory cache by default.

Submission APIs validate candidate rankings and bound the JSON request body. They allow 30 submission attempts per minute per address and endpoint, with counters held in each running server instance. Vercel supplies the trusted IP header automatically. On other hosts, set `SUBMISSION_IP_HEADER` to a supported header that your proxy overwrites, and prevent direct access that bypasses the proxy. Without a trusted address, requests share one limit bucket per endpoint. Multi-instance deployments can enforce a shared limit at their hosting proxy.
