# Requirements

Documented only. Nothing here is implemented yet.

## Users

- Register and authenticate.
- Passwords are stored hashed (bcrypt).
- JWT access and refresh tokens.
- Role-based access control: Administrator, Agent, Customer.

## Tickets

- Create, retrieve, update.
- Delete with appropriate permissions.
- Assign to agents.
- Filter, search, sort and paginate.
- Comment on tickets.
- Keep a status history.

Statuses: `OPEN`, `IN_PROGRESS`, `RESOLVED`, `CLOSED`
Priorities: `LOW`, `MEDIUM`, `HIGH`, `CRITICAL`

## Entities you will design

`User`, `Ticket`, `Comment`, `TicketHistory`, `RefreshToken`.
Relationships, constraints, indexes and transaction boundaries are your responsibility.

## Non-functional

- Validate all input; return consistent error responses.
- Never log or return secrets, password hashes or internal error details.
- Automated tests for business rules and endpoints.
- List endpoints are bounded.

## Open questions (answer before the relevant module)

1. Can anyone register, and with which role? How is the first administrator created?
2. Which status transitions are allowed, and by whom? Can a closed ticket reopen?
3. What can a customer see and change on their own tickets?
4. Does "delete" mean removing the row? What happens to comments and history?
5. Are some comments visible to staff only?
6. What happens to assigned tickets when an agent is deactivated?
7. What should happen when two agents update the same ticket at once?

## Stretch goals (only after the core works)

Redis caching, queues, rate limiting, advanced transactions, optimistic concurrency, WebSockets,
AWS Lambda, API Gateway, SQS, cloud deployment, GitHub Actions, load testing, OpenTelemetry.
