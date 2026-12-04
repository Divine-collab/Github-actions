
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


## Additional architectural decisions

- CI and CD use the same workflow to simplify maintenance
  and artifact sharing.
- npm package data is cached to reduce repeated downloads.
- Each job installs its own required dependencies.
- Build artifacts are uploaded by the build job and
  downloaded by the deployment job.
- Failed quality checks or tests prevent the build.
- A failed build prevents deployment.
- Branch protection prevents merging failing code.
- Outdated pull request runs are cancelled.
- Production deployment is simulated.
