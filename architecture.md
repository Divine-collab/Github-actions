
# CI/CD Pipeline Architecture

## Workflow triggers

- Pull requests targeting main.
- Pushes to main, including merged pull requests.
- Production deployment only after a successful push to main.

## Pipeline diagram

```mermaid
flowchart TD
    A[Pull request or push to main] --> B[Quality checks]
    A --> C[Automated tests]
    B --> D[Build application]
    C --> D
    D --> E{Push to main?}
    E -->|No| F[CI completed]
    E -->|Yes| G[Production approval]
    G --> H[Simulated deployment]
```

## Pipeline stages

1. Quality checks: ESLint and Prettier.
2. Automated tests: Jest with PostgreSQL.
3. Build: Compile frontend and backend.
4. Deployment: Deploy approved changes to production.

Quality checks and tests run in parallel.
The build starts only when both jobs succeed.
Deployment starts only after a successful build
on main and production approval.
