
# Pipeline Design Decisions

## 1. Parallelism and Job Dependencies

Quality checks and automated tests run in parallel because
they are independent.

Quality checks analyze code using ESLint and Prettier,
while automated tests verify backend functionality using
Jest and PostgreSQL.

The build job uses `needs: [quality, test]` to ensure
that both verification jobs succeed before building.

This reduces pipeline execution time while avoiding
unnecessary builds when verification fails.

## 2. Caching Strategy

The pipeline uses actions/setup-node to cache downloaded
npm package data.

The cache key depends on the package-lock.json files.
When dependencies change, the lock files change and
a new cache key is generated.

Each job still executes npm ci because the cache contains
downloaded package data rather than installed dependencies.

If the cache is unavailable, the pipeline continues
normally, but installation may take longer.

## 3. Dependency Management

Each job runs on an isolated GitHub-hosted runner.

Therefore, the quality, test and build jobs install
their own required dependencies using npm ci.

A separate installation job would not automatically
share installed dependencies with other runners.

The test job installs only backend dependencies because
the current automated tests target the backend.

The build job uploads compiled application files as
an artifact, which the deployment job downloads.

This avoids rebuilding the application during deployment.

## 4. Workflow Triggers

Pull requests targeting main trigger quality checks,
automated tests and application builds.

Pushes to main trigger the same verification stages,
followed by production deployment if verification succeeds.

Feature branch pushes without an open pull request
do not trigger the workflow.

CI and CD are implemented in the same workflow to
simplify maintenance and artifact sharing.

## 5. Failure Handling

If quality checks or automated tests fail, the build
and deployment jobs are skipped.

If the build fails, deployment is skipped.

Branch protection prevents developers from merging
changes when required CI checks fail.

This behavior was verified by intentionally introducing
a failing test on a temporary feature branch.

Quality checks passed, automated tests failed,
the build was skipped and merging was blocked.

## 6. Production Protection and Security

Production deployment is restricted to pushes to main
and requires manual approval through the GitHub
production environment.

This follows a Continuous Delivery approach.

Real production credentials should be stored in GitHub
Environment Secrets or obtained using short-lived credentials.

The database credentials used in the test job are
temporary test credentials, not production secrets.

The workflow uses read-only repository permissions.

Self-approval is allowed for this individual assignment.
In a real team, an independent reviewer would be preferred.

## 7. Concurrency

Concurrency groups cancel outdated pull request runs
when newer commits are pushed.

This reduces unnecessary runner usage.

Active main-branch workflows are not automatically
cancelled to avoid interrupting production deployment.

Pending runs may still be replaced by newer runs.

## 8. Limitations

Production deployment is simulated.

The current pipeline compiles the application but does
not publish Docker images to a container registry.

Automated tests currently cover the backend only.

Future improvements include frontend tests, staging,
Docker image publishing, production rollback and
updating deprecated GitHub Actions versions.
