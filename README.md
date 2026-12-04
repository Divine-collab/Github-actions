
# Booking Platform — CI/CD Pipeline

## Project Overview

A simple online booking platform that allows users to create,
view and cancel bookings.

The main objective of this project is to design and implement
a reliable, efficient and maintainable CI/CD pipeline using
GitHub Actions.

## Technology Stack

- Frontend: React and TypeScript
- Backend: Node.js, Express and TypeScript
- Database: PostgreSQL
- Package manager: npm
- Testing: Jest and Supertest
- Code quality: ESLint and Prettier
- Containerization: Docker and Docker Compose
- CI/CD: GitHub Actions

## Running the Application

Requirements:

- Git
- Docker
- Docker Compose

Start the application:

```bash
docker compose up --build -d
```

Access the application:

- Frontend: http://localhost:5173
- Backend: http://localhost:3000
- Health endpoint: http://localhost:3000/health

Stop the application:

```bash
docker compose down
```

## CI/CD Pipeline

The pipeline consists of four jobs:

1. Quality Checks
2. Automated Tests
3. Build Application
4. Deploy to Production

Quality checks and automated tests run in parallel.
The build starts only when both jobs succeed.

Production deployment is restricted to the main branch
and requires manual approval.

Deployment is simulated for this assignment.

## Documentation

- [Pipeline Architecture](architecture.md)
- [Design Decisions](decisions.md)
- [Scenario Answers](scenarios.md)
- [Workflow Implementation](.github/workflows/ci-cd.yml)
