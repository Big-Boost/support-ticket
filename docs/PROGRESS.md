# Progress

A task is complete only when its acceptance criteria are verified in review and you can explain it.

## Setup (done by mentor, 2026-12-14)

Scaffold, tooling, database, health endpoint, documentation.

## Assignments

| #   | Assignment        | Module | Status      | Verified | Notes |
| --- | ----------------- | ------ | ----------- | -------- | ----- |
| 1   | Graceful shutdown | 1      | Not started |          |       |

## Understanding checks

| Module | Questions answered | Gaps to revisit |
| ------ | ------------------ | --------------- |
| 1      | No                 |                 |

## Assignment 1: graceful shutdown (acceptance criteria)

1. `SIGTERM` and `SIGINT` both start a shutdown.
2. New connections are refused; requests already in flight are allowed to finish.
3. Prisma disconnects only after the HTTP server has closed.
4. Exit code is 0 for a clean shutdown, non-zero for a failure or timeout.
5. A forced exit happens after `SHUTDOWN_TIMEOUT_MS` (validated in `config/env.js`, default below
   Docker's 10 s grace period).
6. A second signal does not run the shutdown twice.
7. Start and outcome of shutdown are logged.
8. Unit tests cover success, failure, timeout and repeated signals without exiting the test process.
9. `docker compose --env-file backend/.env --profile full stop backend` takes under 2 s when idle
   and the container exit code is 0.
