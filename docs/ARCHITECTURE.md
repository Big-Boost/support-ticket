# Architecture

## Current shape

```text
Browser -> Vite dev server (:5173) --/api proxy--> Express (:3000) -> Prisma -> PostgreSQL (:5433)
```

## Backend layers

| Layer        | Responsibility                                     | Must not                | Frontend analogy       |
| ------------ | -------------------------------------------------- | ----------------------- | ---------------------- |
| routes       | Map method and path to handlers, attach middleware | contain logic           | React Router config    |
| validators   | Zod schemas for input                              | query the database      | form validation schema |
| controllers  | Translate HTTP to service calls and back           | contain business rules  | container component    |
| services     | Business rules, permissions, transactions          | know about `req`/`res`  | a saga's orchestration |
| repositories | Data access through Prisma                         | make business decisions | API client module      |
| middleware   | Cross-cutting concerns                             | be feature specific     | Redux middleware       |

Dependencies are created by factory functions and passed in (`createApp({ healthRepository })`),
so tests substitute fakes without module mocking. `GET /api/health` shows the wiring.
It is deliberately trivial: whether every feature needs every layer is yours to argue.

## Decisions

| Decision                         | Reason                                                                           | Cost to revisit                                      |
| -------------------------------- | -------------------------------------------------------------------------------- | ---------------------------------------------------- |
| npm workspaces                   | One install and lockfile                                                         | Docker build context is the repo root                |
| ES modules                       | Current standard                                                                 | Jest ESM support is still experimental               |
| `prisma-client-js` generator     | The newer `prisma-client` generator emits TypeScript; this project is JavaScript | It is the legacy path; revisit when upgrading Prisma |
| Prisma `pg` driver adapter       | Required by Prisma 7                                                             | Pool settings live in the adapter                    |
| RTK Query                        | Request caching without hand-written sagas                                       | Different model from Redux-Saga                      |
| Vite proxy                       | No CORS in development                                                           | Production hosting needs its own answer              |
| Database in Docker, Node on host | Fast reload, reproducible database                                               | Container path must be checked separately            |

## Your decisions (record them here)

Add a short entry per decision: context, options, choice, consequences.
