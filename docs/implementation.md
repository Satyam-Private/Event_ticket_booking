# Event Booking Platform — Implementation Plan

## Purpose

Build the Event Booking Platform as a full-stack application for the Incubyte Software Craftsperson Apprentice assessment. Development will proceed phase by phase, using test-driven development so each behavior is understood and verified before moving on.

## Assessment requirements

The assessment in [Introduction.md](./Introduction.md) requires:

- A REST API backed by a persistent database.
- User registration and login, with token-based authentication protecting relevant endpoints.
- Admin-only event creation, update, deletion, and seat additions.
- Upcoming-event listing and search by name, venue, category, date range, and price range.
- Ticket booking, booking history, and cancellation subject to ownership and event-time rules.
- A React single-page application with authentication, event discovery, booking, “My Bookings,” cancellation, and admin event management.
- Meaningful tests, a clear TDD-oriented Git history, and submission documentation.

The assessment lists HTML, CSS, Tailwind, and React for the frontend; a persistent database such as PostgreSQL; and several backend options including Node.js. The project will use the selected stack below.

## Agreed product direction

- There are two roles: `user` and `admin`.
- Users can browse and search events, book tickets, view their bookings, and cancel eligible bookings.
- Admins can manage events across the platform.
- Public registration always creates a `user`. Admin accounts are created through a private seed/setup process. Multiple accounts of either role are supported.
- Event browsing will require authentication, following the assessment’s “Protected” label for event endpoints, unless this is deliberately revisited before implementation.
- An event with any booking record cannot be hard-deleted, preserving booking history.
- An event update must not invalidate confirmed bookings. In particular, capacity cannot be reduced below confirmed tickets.
- A booking retains the price recorded at booking time; changing an event’s price affects future bookings, not existing booking records.
- Payment processing is out of scope. A booking total is recorded, but the application must not represent it as paid.
- Event description is not explicitly required by the assessment; it may be included as a small product enhancement.

## Technology

- Frontend: React and JavaScript.
- Backend: Node.js and Express.js.
- Database: PostgreSQL, run locally with Docker.
- Authentication: JWT and bcrypt.
- Backend tests: Jest and Supertest.
- Frontend tests: Vitest and React Testing Library.
- Frontend styling: include Tailwind if following the assessment’s listed styling stack.

## Development and TDD workflow

For each behavior, use the Red–Green–Refactor cycle:

1. Agree on the expected behavior and important edge cases.
2. Write a focused test and run it to verify it fails for the intended reason (Red).
3. Implement the smallest change that makes the test pass (Green).
4. Refactor while keeping the tests green.
5. Run the relevant test set and review the change before committing.

Tests should verify observable behavior and business rules rather than merely restating implementation details. Backend integration tests should use PostgreSQL, not an in-memory substitute. Frontend tests should focus on user-visible behavior.

Work one phase at a time. Discuss significant design decisions before implementation; avoid generating large modules without first agreeing on their behavior and structure. Use small, descriptive commits that reflect the work completed and preserve the TDD progression. For commits using AI assistance, include the required AI co-author information.

## Phases

### Phase 1 — Project foundation

**Goal:** Establish a reproducible application and test environment.

**Tasks**

- Initialize the fresh project and Git repository required by the assessment.
- Set up a minimal frontend and backend structure.
- Configure PostgreSQL with Docker and separate application/test configuration.
- Configure the selected test runners and basic test commands.
- Document initial setup and environment variables without committing secrets.

**Acceptance criteria**

- PostgreSQL can be started locally through Docker.
- Frontend and backend test commands run successfully.
- A minimal frontend test and backend check pass.
- Setup instructions allow another developer to start the application and run tests.

Status: Completed

Completed tasks:

- Initialized Git repository and connected GitHub remote.
- Initialized React frontend using Vite.
- Configured Tailwind CSS.
- Initialized Express backend using JavaScript ES Modules.
- Configured PostgreSQL 16 using Docker Compose.
- Configured PostgreSQL connection pooling using pg.
- Implemented database environment variable validation.
- Configured node-pg-migrate and verified migration execution.
- Configured Jest and Supertest.
- Implemented backend health-check endpoint and tests.
- Implemented PostgreSQL integration test.
- Configured Vitest and React Testing Library.
- Implemented initial frontend automated test.
- Verified frontend production build.
- Verified frontend ESLint checks.
- Created .env.example.
- Documented project setup and execution instructions in README.md.
- Configured Git ignore rules for environment files and dependencies.

All Phase 1 frontend and backend verification commands completed successfully.
### Phase 2 — Authentication and roles

**Goal:** Support secure registration and login for multiple users and admins.

**Tasks**

- Define the user model and role rules.
- Write tests for registration, login, password hashing, and protected routes.
- Implement JWT authentication and authorization middleware.
- Ensure public registration always creates a regular user.
- Add a private, repeatable admin seed/setup process.

**Acceptance criteria**

- Multiple users and admins can be created and authenticated.
- Passwords are stored as bcrypt hashes, not plaintext.
- Invalid credentials and invalid or missing authentication tokens are rejected.
- Public input cannot grant admin privileges.
- Admin-only routes reject regular users.

### Phase 3 — Admin event management

**Goal:** Allow admins to create and maintain events.

**Tasks**

- Define event fields and validation: unique event code, name, venue, category, date/time, price, and available seats.
- Decide whether to include the optional event description.
- Write tests and implement event creation, update, deletion, and seat additions.
- Enforce admin-only access and the agreed booking-history protections.

**Acceptance criteria**

- Admins can create, update, and add seats to events; regular users cannot.
- Duplicate event codes are rejected with a clear error.
- Invalid event data is rejected without partial changes.
- Capacity cannot be reduced below the number of confirmed tickets.
- Events with booking records cannot be hard-deleted.
- Past events cannot be booked (booking enforcement is completed in Phase 5).

### Phase 4 — Event discovery and search

**Goal:** Let authenticated users find upcoming events.

**Tasks**

- Write tests and implement upcoming-event listing.
- Add search filters for name, venue, category, date range, and price range.
- Agree on and test inclusive/exclusive date and price boundaries and how combined filters behave.

**Acceptance criteria**

- Authenticated users can list upcoming events and apply each supported filter.
- Past events are excluded from the upcoming list.
- Combined filters return events matching all supplied criteria.
- Invalid filter inputs have predictable, documented behavior.

### Phase 5 — Booking and cancellation

**Goal:** Enforce ticket availability, booking ownership, and cancellation rules reliably.

**Tasks**

- Write tests for ticket quantity, availability, event start time, booking details, and total price.
- Implement booking creation with database safeguards against concurrent overselling.
- Write tests and implement booking history for the authenticated user.
- Implement cancellation with ownership checks, event-time checks, and seat restoration.

**Acceptance criteria**

- Ticket quantity must be a whole number of at least one and cannot exceed available seats.
- Invalid booking requests do not create a booking or change available seats.
- Events that have started or passed cannot be booked.
- Every successful booking records user, event, ticket count, total price, booking time, and status.
- Concurrent booking requests cannot reserve more tickets than are available.
- Users can only view their own bookings and cancel their own bookings.
- Cancellation is allowed only before the event starts, cannot be performed twice, and restores seats exactly once.
- A booking’s recorded total remains unchanged if the event price changes later.

### Phase 6 — Frontend user journeys

**Goal:** Provide the core user and admin workflows through the React application.

**Tasks**

- Build registration and login forms.
- Build event listing, search/filter, and event detail views.
- Add ticket quantity selection and booking feedback.
- Build “My Bookings” and cancellation flows.
- Build admin forms and controls for event creation, update, deletion, and seat additions.
- Add focused component and interaction tests with Vitest and React Testing Library.

**Acceptance criteria**

- Users can complete registration, login, discovery, booking, booking-history, and cancellation flows through the UI.
- Booking controls are disabled or unavailable for sold-out and already-started events.
- Admin controls are presented only to admins; server-side authorization remains authoritative.
- Loading, empty, validation, and error states are understandable.
- The application is responsive and user-friendly on common mobile and desktop sizes.

### Phase 7 — Verification and submission

**Goal:** Verify the complete application and prepare all required deliverables.

**Tasks**

- Run backend and frontend tests, then the broadest practical verification suite.
- Verify setup and test instructions from a clean environment.
- Complete the README with project explanation, local setup, screenshots, test report, and the mandatory “My AI Usage” section.
- Maintain the required `prompts/` folder with complete AI conversation histories or public share links; do not summarize or edit histories, except for permitted redactions.
- Review the commit history and prepare the public repository or Git bundle for submission.
- Consider deployment as an optional enhancement after the required application is complete.

**Acceptance criteria**

- Documented setup and test commands work from a clean environment.
- Meaningful tests cover success paths, validation failures, authorization, and booking edge cases.
- All mandatory README sections and AI-history deliverables are present.
- The project is committed and can be submitted as a public repository or verified Git bundle.
- If deployment is pursued, the live application and its required services are verified independently.

## Decisions to confirm before the relevant phase

- Whether event browsing remains authenticated-only, as indicated by the assessment’s protected-event wording.
- Exact date/time input and timezone convention.
- Inclusivity rules for date and price range filters.
- Whether admins can book tickets, or whether booking is limited to regular users.
- Whether event descriptions are included.
- The exact fields that admins may change after bookings exist, beyond protecting confirmed ticket capacity and preserving booking price history.
