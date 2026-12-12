# Event Booking Platform

A full-stack web application for discovering events, booking tickets, and managing event reservations.

This project is being developed as part of the Incubyte Software Craftsperson Apprentice assessment.

## Project Overview

The Event Booking Platform aims to provide a centralized system where users can explore upcoming events, book tickets, manage their bookings, and cancel reservations.

Administrators will be able to create, update, and manage events through a dedicated interface.

The application follows a Modular Monolith architecture with a layered backend design, a React frontend, and PostgreSQL as the persistent database.

## Technology Stack

### Frontend
- React.js
- JavaScript
- Vite
- Tailwind CSS
- Vitest
- React Testing Library
- ESLint

### Backend
- Node.js
- Express.js
- JavaScript ES Modules
- PostgreSQL
- node-postgres (`pg`)

### Database and Migrations
- PostgreSQL 16
- Docker
- Docker Compose
- node-pg-migrate

### Testing
- Jest
- Supertest
- Vitest
- React Testing Library

### Development Tools
- Git
- GitHub
- npm
- VS Code
- GitHub Copilot

## Project Structure

```text
Event_Booking/
│
├── backend/
│   ├── migrations/
│   ├── src/
│   │   ├── config/
│   │   │   └── database.js
│   │   ├── app.js
│   │   └── server.js
│   │
│   ├── tests/
│   │   ├── database/
│   │   │   └── database.test.js
│   │   └── health/
│   │       └── appHealth.test.js
│   │
│   └── package.json
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.test.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
│
├── docs/
│   ├── implementation.md
│   └── Introduction.md
│
├── prompts/
├── .env.example
├── .gitignore
├── docker-compose.yml
├── AGENTS.md
└── README.md
```

The structure above describes the current project foundation. Additional modules, routes, controllers, services, repositories, and components will be introduced as application development progresses.

## Prerequisites

Make sure the following tools are installed:

- Node.js
- npm
- Docker Desktop
- Git

## Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/Satyam-Private/Event_ticket_booking.git

cd Event_ticket_booking
```

### 2. Configure Environment Variables

Create a local `.env` file using the example configuration:

```powershell
Copy-Item .env.example .env
```

Update the values in `.env` according to your local environment.

Example configuration:

```env
# Application
PORT=5000

# PostgreSQL Database
DB_HOST=localhost
DB_PORT=5433
DB_NAME=event_booking_db
DB_USER=event_booking_user
DB_PASSWORD=replace_with_your_local_password
```

Do not commit the `.env` file or expose database credentials.

The `.env.example` file contains placeholder values and can safely be committed to the repository.

### 3. Start PostgreSQL Using Docker

The project uses Docker Compose to run PostgreSQL 16.

Start the database container from the project root:

```bash
docker compose up -d db
```

Check the container status:

```bash
docker ps
```

Wait until the PostgreSQL container reports a healthy status.

The configured host port is `5433`, mapped to PostgreSQL's internal port `5432`.

### 4. Install Backend Dependencies

Navigate to the backend directory:

```bash
cd backend

npm install
```

### 5. Run Database Migrations

The project uses node-pg-migrate to manage database schema changes.

Apply pending migrations:

```bash
npm run migrate -- up
```

Create a new migration:

```bash
npm run migration:create -- create-migration-name
```

Migrations maintain a version-controlled history of database schema changes.

Each migration defines:

- `up()` - Applies database schema changes.
- `down()` - Reverses database schema changes where possible.

### 6. Start the Backend

For development:

```bash
npm run dev
```

For normal startup:

```bash
npm start
```

The backend runs at:

```text
http://localhost:5000
```

### 7. Verify the Backend Health Check

The backend provides a health-check endpoint:

```http
GET http://localhost:5000/api/health
```

Expected response:

```json
{
  "success": true,
  "message": "Event Booking Platform API is running"
}
```

### 8. Install Frontend Dependencies

Open another terminal and navigate to the frontend directory:

```bash
cd frontend

npm install
```

### 9. Start the Frontend

```bash
npm run dev
```

The Vite development server normally runs at:

```text
http://localhost:5173
```

## Running Tests

### Backend Tests

The backend uses Jest and Supertest for automated testing.

Navigate to the backend directory:

```bash
cd backend
```

Run the test suite:

```bash
npm test
```

Current backend tests cover:

- API health-check endpoint.
- PostgreSQL database connectivity.
- Database identity verification.

### Frontend Tests

The frontend uses Vitest and React Testing Library.

Navigate to the frontend directory:

```bash
cd frontend
```

Run the frontend test suite:

```bash
npm test
```

Current frontend tests cover:

- Rendering of the main application component.
- Verification of the platform name and introduction.

## Build and Code Quality

### Frontend Production Build

Generate an optimized production build:

```bash
cd frontend

npm run build
```

### Frontend Linting

Run ESLint to identify potential code quality issues:

```bash
npm run lint
```

### Preview Production Build

```bash
npm run preview
```

## Available Commands

### Backend Commands

| Command | Description |
|---|---|
| `npm install` | Install backend dependencies |
| `npm run dev` | Start backend in development mode |
| `npm start` | Start backend |
| `npm test` | Run backend tests |
| `npm run migrate -- up` | Apply pending migrations |
| `npm run migration:create -- name` | Create a new migration |

### Frontend Commands

| Command | Description |
|---|---|
| `npm install` | Install frontend dependencies |
| `npm run dev` | Start Vite development server |
| `npm test` | Run frontend tests |
| `npm run build` | Generate production build |
| `npm run lint` | Run ESLint |
| `npm run preview` | Preview production build |

## Database Architecture

PostgreSQL is used as the persistent database.

The backend connects to PostgreSQL using the `pg` connection pool.

Database schema changes are managed through node-pg-migrate instead of manually modifying the database schema.

Each migration is version-controlled and recorded in the migration tracking table.

The initial migration workflow has been configured and successfully verified against PostgreSQL.

### Test Database Strategy

The current development database (`event_booking_db`) is used for application development and read-only database integration tests.

A separate test database is deferred until database-writing integration tests are introduced in Phase 2.

Before implementing database-writing tests, a dedicated test database or an equivalent reliable isolation and cleanup strategy will be established to prevent test operations from affecting development data.

A separate PostgreSQL server is not required. A separate database on the existing PostgreSQL instance will be sufficient.

## Architecture

The application follows a Modular Monolith architecture with a layered backend design.

The planned backend layers are:

- Routes: Define API endpoints.
- Controllers: Handle HTTP requests and responses.
- Services: Contain application and business logic.
- Repositories: Handle database operations.
- Middleware: Handle shared request processing, authentication, and error handling.

The frontend communicates with the backend through REST APIs, while the backend manages persistent data through PostgreSQL.

These application layers will be introduced incrementally as the corresponding features are implemented.

## Development Progress

### Phase 1 - Project Foundation

**Status: Completed**

The initial project foundation has been established and verified.

Completed work:

- Git repository initialized and connected to GitHub.
- React application initialized using Vite.
- Tailwind CSS configured.
- Express backend initialized.
- PostgreSQL 16 configured using Docker Compose.
- Backend PostgreSQL connection pool configured.
- Environment variable loading configured.
- Database configuration validation implemented.
- node-pg-migrate configured and verified.
- Jest and Supertest configured.
- Backend health-check endpoint implemented and tested.
- PostgreSQL integration test implemented.
- Vitest and React Testing Library configured.
- Initial frontend automated test implemented.
- Frontend production build verified.
- Frontend ESLint checks verified.
- `.env.example` created.
- README setup instructions documented.
- Git ignore rules configured to protect environment files and dependencies.

### Phase 2 - Database Schema and Core Backend

Planned work:

- Design the relational database schema.
- Define users, events, and bookings entities.
- Establish primary key and foreign key relationships.
- Define database constraints and indexes.
- Create database migrations.
- Implement the backend module structure.
- Develop core application functionality using TDD.

## Planned Application Features

### Authentication and Authorization
- User registration.
- User login.
- JWT-based authentication.
- User and administrator roles.
- Protected API endpoints.

### Event Management
- Create events.
- Update events.
- Delete events where permitted.
- Add seats to existing events.
- View upcoming events.
- Search and filter events.

### Ticket Booking
- Book event tickets.
- Validate ticket availability.
- Maintain booking history.
- Cancel bookings subject to business rules.
- Prevent overbooking through transactional database operations.

### Administration
- Administrator event management.
- Event and seat management.
- Role-based access control.

These features are planned and should not be considered implemented until development and testing are complete.

## AI Usage

AI-assisted development tools, including GitHub Copilot in VS Code, are used as development assistants throughout this project.

AI assistance includes:

- Discussing system architecture and technical design decisions.
- Understanding implementation approaches and evaluating alternatives.
- Generating initial code suggestions and boilerplate.
- Debugging errors and troubleshooting development issues.
- Reviewing code and identifying potential improvements.
- Designing test cases and validating application behavior.
- Preparing technical documentation.

AI-generated suggestions are reviewed, understood, modified where necessary, and tested before being incorporated into the project.

Technical decisions, implementation changes, and final results are reviewed and validated by me.

Complete AI conversation records are maintained in the `prompts/` directory as required by the assessment.

## License

This project is developed as part of the Incubyte Software Craftsperson Apprentice assessment.