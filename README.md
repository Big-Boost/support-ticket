# Customer Support Ticket Management System

A learning project: agents create, assign, manage and resolve customer support tickets.
The scaffold is provided. Domain models, authentication, CRUD and features are yours to build.

**Stack:** React, Vite, Redux Toolkit, Material UI / Node.js, Express 5, Prisma 7, PostgreSQL 18,
Zod, Pino / Jest, Supertest, React Testing Library / Docker Compose.

## Prerequisites (Windows, macOS or Linux)

| Tool                     | Version                            | Check                    |
| ------------------------ | ---------------------------------- | ------------------------ |
| Node.js                  | 24 LTS recommended (22.18 minimum) | `node -v`                |
| npm                      | 10+                                | `npm -v`                 |
| Git                      | any recent                         | `git --version`          |
| Docker Desktop (running) | with Compose v2                    | `docker compose version` |

## First-time setup

```bash
npm install
npm run setup      # creates backend/.env, starts PostgreSQL, generates the Prisma client
npm run dev        # API on :3000, web app on :5173
```

Then open:

- Web app: http://localhost:5173 (should show "API ok, database up")
- Health: http://localhost:3000/api/health
- API docs (Swagger UI): http://localhost:3000/api/docs
- Postman: import `docs/postman_collection.json`

Make the first commit once it runs:

```bash
git add .
git status          # confirm no .env file is listed
git commit -m "chore: scaffold support ticket system"
```

## Commands (run from the repository root)

| Command                                 | What it does                                                      |
| --------------------------------------- | ----------------------------------------------------------------- |
| `npm run dev`                           | Backend and frontend with reload                                  |
| `npm run dev:backend` / `dev:frontend`  | One side only                                                     |
| `npm start -w backend`                  | Backend without file watching                                     |
| `npm run db:up` / `db:down` / `db:logs` | Manage PostgreSQL (data persists in a volume)                     |
| `npm run db:generate`                   | Regenerate the Prisma client after schema changes                 |
| `npm run db:migrate`                    | Create and apply a migration (once you have models)               |
| `npm run db:studio`                     | Browse data                                                       |
| `npm run docker:up` / `docker:down`     | Run database and backend in containers (stop `npm run dev` first) |
| `npm test`                              | Backend unit and frontend tests (no database needed)              |
| `npm run test:integration`              | Backend integration tests (database must be up)                   |
| `npm run lint` / `lint:fix`             | ESLint                                                            |
| `npm run format` / `format:check`       | Prettier                                                          |
| `npm run build`                         | Production frontend build                                         |

## Troubleshooting

- **`db:up` fails to connect to Docker:** start Docker Desktop and wait until it reports running.
- **Port 5433, 3000 or 5173 in use:** change `POSTGRES_PORT` (and the port in `DATABASE_URL`) or
  `PORT` in `backend/.env`. If you change `PORT`, update the proxy in `frontend/vite.config.mjs`.
  The container setup publishes port 3000 in `docker-compose.yml`.
- **Password authentication failed after recreating `.env`:** the database volume keeps the old
  password. `docker compose --env-file backend/.env down -v` deletes the volume **and all data**.
- **TLS errors in `docker:up` behind a corporate proxy:** the image build needs your organisation's
  CA certificate. Do not disable TLS verification.

## Known limitations

- `npm audit` reports moderate advisories in `glob`, pulled in by Jest (development only).
  `npm audit --omit=dev` was clean on 2026-12-14. Do not run `npm audit fix --force`.
- `package.json` overrides `effect` (used by the Prisma CLI) to a patched 3.x release.
  Remove the override when Prisma ships the fix.
- Prisma 8 was still a release candidate at setup time, so Prisma 7.10.1 is pinned.
- Jest needs Node's experimental VM modules flag for ES modules; the warning is expected.
- No CI, rate limiting, security headers, CORS policy, central error handler or graceful shutdown
  yet. Several of these are upcoming assignments.

See [docs/](docs/) for architecture, requirements, roadmap, progress and interview preparation.
