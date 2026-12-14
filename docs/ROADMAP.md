# 14-day backend roadmap

One module per day, about 3 to 5 hours. Acceptance criteria matter more than the calendar.

## Module 1: Node.js fundamentals and the event loop

**Estimated time:** 4 h

**Learning objectives**

- Explain how one thread serves many requests
- Manage process lifecycle

**Concepts**

- Event loop phases, microtasks vs macrotasks
- Blocking vs non-blocking I/O, libuv thread pool
- Signals, exit codes, unhandled rejections

**Implementation tasks**

- Assignment 1: graceful shutdown
- Experiment: predict then run the order of setTimeout, setImmediate, nextTick and promise callbacks

**Acceptance criteria**

- Assignment 1 criteria met
- You can explain why CPU-bound work delays every request

**Common mistakes**

- Assuming async makes CPU work non-blocking
- Calling process.exit while work is pending
- Forgetting open handles keep the process alive

**Official documentation**

- https://nodejs.org/en/learn/asynchronous-work/event-loop-timers-and-nexttick
- https://nodejs.org/api/process.html#signal-events

**Interview questions**

- How does the Node event loop differ from the browser's?
- What uses the thread pool?
- What happens to in-flight requests during a deploy?

## Module 2: Express routing and middleware

**Estimated time:** 4 h

**Learning objectives**

- Trace a request through the middleware chain
- Centralise error and 404 handling

**Concepts**

- Middleware order, routers, next(err)
- Express 5 handling of rejected promises
- Request context and correlation IDs

**Implementation tasks**

- 404 handler and central error handler with one JSON error shape
- Request ID in logs and responses

**Acceptance criteria**

- Unknown routes and thrown errors return JSON
- No stack traces in production responses
- Tests cover 400, 404 and 500

**Common mistakes**

- Error handler without four parameters
- Registering it before routes
- Responding twice

**Official documentation**

- https://expressjs.com/en/guide/using-middleware.html
- https://expressjs.com/en/guide/error-handling.html

**Interview questions**

- How is Express middleware like Redux middleware, and how is it not?
- Operational vs programmer errors?

## Module 3: REST API design and CRUD

**Estimated time:** 4 h

**Learning objectives**

- Design resource-oriented endpoints before coding them

**Concepts**

- Methods, status codes, idempotency
- PUT vs PATCH
- Filtering, sorting, offset vs cursor pagination
- Versioning

**Implementation tasks**

- Write the ticket API contract in OpenAPI
- Build ticket CRUD against an in-memory repository

**Acceptance criteria**

- Contract reviewed before code
- Correct status codes, bounded page size
- Tests per endpoint

**Common mistakes**

- Verbs in URLs
- 200 for every outcome
- Unbounded lists

**Official documentation**

- https://swagger.io/specification/
- https://www.rfc-editor.org/rfc/rfc9110

**Interview questions**

- Is PATCH idempotent?
- When would you choose cursor pagination?
- 401 vs 403 vs 404?

## Module 4: SQL fundamentals

**Estimated time:** 4 h

**Learning objectives**

- Write the queries the ORM will generate

**Concepts**

- SELECT, joins, grouping, subqueries
- Indexes and EXPLAIN ANALYZE
- Transactions and isolation levels

**Implementation tasks**

- Practise in psql on scratch tables
- Compare a query plan before and after adding an index

**Acceptance criteria**

- You can write a filtered, joined, paginated query by hand
- You can read a basic query plan

**Common mistakes**

- SELECT * everywhere
- Indexing every column
- Building SQL by string concatenation

**Official documentation**

- https://www.postgresql.org/docs/current/tutorial.html
- https://www.postgresql.org/docs/current/using-explain.html

**Interview questions**

- INNER vs LEFT JOIN?
- Why might an index be ignored?
- What does ACID mean?

## Module 5: Relational database design

**Estimated time:** 4 h

**Learning objectives**

- Design the five entities yourself and defend the design

**Concepts**

- Keys, relationships, normalisation
- Constraints and referential actions
- Index design from access patterns

**Implementation tasks**

- Draw an ERD
- List the top queries and the index for each
- State each transaction boundary

**Acceptance criteria**

- Design survives review
- Each constraint and index has a written reason

**Common mistakes**

- Rules enforced only in application code
- Cascade deletes that destroy audit history
- Composite index columns in the wrong order

**Official documentation**

- https://www.postgresql.org/docs/current/ddl-constraints.html
- https://www.postgresql.org/docs/current/indexes.html

**Interview questions**

- When would you denormalise?
- UUID vs integer keys?
- Soft vs hard delete?

## Module 6: Prisma, migrations and integration

**Estimated time:** 5 h

**Learning objectives**

- Turn the design into versioned migrations

**Concepts**

- Schema, relations, migrations
- select/include and N+1
- Transactions
- Connection pooling

**Implementation tasks**

- Implement models and first migration
- Seed script
- Replace the in-memory repository

**Acceptance criteria**

- Migrations apply to an empty database
- Query logs show no N+1 on ticket lists
- Data survives restart

**Common mistakes**

- Editing applied migrations
- Creating a client per request
- Returning password hashes through include

**Official documentation**

- https://www.prisma.io/docs/orm/prisma-schema
- https://www.prisma.io/docs/orm/prisma-migrate

**Interview questions**

- How do you change a column without downtime?
- What is pool exhaustion?

## Module 7: Layers and dependency injection

**Estimated time:** 4 h

**Learning objectives**

- Put each rule in the right layer

**Concepts**

- Controllers, services, repositories
- Composition root
- SOLID in JavaScript

**Implementation tasks**

- Refactor ticket features into layers
- Move status rules into a service
- Record history atomically with status changes

**Acceptance criteria**

- Services are testable without HTTP or a database
- A failed history write leaves the ticket unchanged

**Common mistakes**

- Pass-through layers with no purpose
- Passing req into services
- Leaking Prisma errors to controllers

**Official documentation**

- https://www.prisma.io/docs/orm/prisma-client/queries/transactions

**Interview questions**

- What does dependency injection buy you?
- Where do transactions belong?
- When is a repository layer overkill?

## Module 8: Authentication and token management

**Estimated time:** 5 h

**Learning objectives**

- Implement registration, login, refresh and logout safely

**Concepts**

- Password hashing and cost factor
- JWT signing and verification
- Refresh rotation, reuse detection, revocation
- Cookie vs header storage

**Implementation tasks**

- Auth endpoints and middleware
- Frontend login with token refresh

**Acceptance criteria**

- Expired and tampered tokens rejected
- Logout revokes refresh
- Secrets only from environment

**Common mistakes**

- Trusting decoded but unverified tokens
- Storing refresh tokens in plain text
- Different errors revealing which emails exist

**Official documentation**

- https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html
- https://www.rfc-editor.org/rfc/rfc8725

**Interview questions**

- How do you revoke a JWT?
- Why is bcrypt slow on purpose?
- XSS vs CSRF for token storage?

## Module 9: Authorization, validation and API security

**Estimated time:** 4 h

**Learning objectives**

- Enforce who can do what to which record

**Concepts**

- RBAC and ownership checks
- Zod at the boundary
- Rate limiting, headers, CORS
- OWASP API Top 10

**Implementation tasks**

- Permission matrix, then enforcement
- Validate body, params and query
- Harden the app

**Acceptance criteria**

- A test per role for each protected action
- Unknown fields cannot set role or owner

**Common mistakes**

- Checking role but not ownership
- Spreading req.body into a database write
- Relying on hidden UI buttons

**Official documentation**

- https://owasp.org/API-Security/
- https://zod.dev

**Interview questions**

- What is broken object level authorization?
- Is CORS a security control for your API?

## Module 10: Error handling, logging and observability

**Estimated time:** 3 h

**Learning objectives**

- Diagnose a failure from logs alone

**Concepts**

- Error taxonomy
- Structured logs, levels, redaction
- Liveness vs readiness
- Metrics and traces

**Implementation tasks**

- Map database errors to HTTP responses
- Add readiness endpoint
- Review redaction

**Acceptance criteria**

- A failing request is traceable by ID
- No secrets or personal data in logs

**Common mistakes**

- Logging the same error at every layer
- console.log
- Liveness that depends on the database

**Official documentation**

- https://getpino.io
- https://opentelemetry.io/docs/languages/js/

**Interview questions**

- What would you alert on?
- Why separate liveness from readiness?

## Module 11: Unit and integration testing

**Estimated time:** 4 h

**Learning objectives**

- Test behaviour at the cheapest useful level

**Concepts**

- Test pyramid, fakes vs mocks
- Isolated test database
- Coverage limits

**Implementation tasks**

- Service unit tests
- Endpoint tests on a separate database
- Test transactions and permissions

**Acceptance criteria**

- Tests pass in any order and repeatedly
- Failure paths covered

**Common mistakes**

- Testing against the development database
- Mocking the thing under test
- Chasing coverage numbers

**Official documentation**

- https://jestjs.io/docs/getting-started
- https://jestjs.io/docs/ecmascript-modules
- https://github.com/forwardemail/supertest

**Interview questions**

- What do you not unit test?
- How do you keep integration tests independent?

## Module 12: Docker, CI/CD and deployment

**Estimated time:** 4 h

**Learning objectives**

- Ship the same artefact through a pipeline

**Concepts**

- Layers and multi-stage builds
- Health checks
- Migrations in deployment
- Secrets management

**Implementation tasks**

- Review and shrink the Dockerfile
- GitHub Actions: lint, test, build
- Deploy to one cloud target

**Acceptance criteria**

- Pipeline fails on a broken test
- Image runs as non-root with no secrets in layers

**Common mistakes**

- Running migrate dev in production
- Baking .env into the image
- Using the latest tag

**Official documentation**

- https://docs.docker.com/build/building/best-practices/
- https://docs.github.com/en/actions
- https://www.prisma.io/docs/orm/prisma-client/deployment

**Interview questions**

- How do you roll back a release that migrated the schema?

## Module 13: System design, caching, queues and concurrency

**Estimated time:** 5 h

**Learning objectives**

- Reason about the system under load and contention

**Concepts**

- Caching and invalidation
- Queues, retries, idempotent consumers
- Optimistic concurrency
- Horizontal scaling, load testing

**Implementation tasks**

- Prevent lost ticket updates
- Design (optionally build) async notifications
- Load test the list endpoint

**Acceptance criteria**

- Concurrent update test passes
- One-page design for 100x traffic with trade-offs

**Common mistakes**

- Caching before measuring
- Assuming exactly-once delivery
- Keeping state in process memory

**Official documentation**

- https://redis.io/docs/latest/
- https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/welcome.html

**Interview questions**

- Optimistic vs pessimistic locking?
- How do you make a retried POST safe?

## Module 14: Technical interview preparation

**Estimated time:** 4 h

**Learning objectives**

- Explain and defend every decision aloud

**Concepts**

- Project walkthrough
- Debugging method
- Trade-off framing

**Implementation tasks**

- Two mock interviews
- Timed build of a small endpoint without notes
- Fill gaps in INTERVIEW_PREP.md

**Acceptance criteria**

- 5 minute project walkthrough
- Endpoint with validation and tests in 45 minutes

**Common mistakes**

- Reciting tools instead of reasons
- Guessing instead of saying how you would find out

**Official documentation**

- docs/INTERVIEW_PREP.md

**Interview questions**

- What would you change if you started again?
- Describe the hardest bug you fixed here.
