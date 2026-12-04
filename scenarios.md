
# Pipeline Scenario Answers

## Scenario 1: Tests now take 15 minutes.

How would you reduce pipeline time?

I would first identify the slowest tests.

Then, I would divide independent tests into smaller
groups and execute them in parallel using a matrix strategy.

For example, a 15-minute test suite could potentially
be divided into three groups of approximately five minutes.

Each group would use an isolated database when necessary
to avoid conflicts between tests.

The build job would wait for all test groups to succeed.

The trade-off is increased runner usage in exchange
for faster feedback.

## Scenario 2: The team adds a staging environment.

How would the deployment flow change?

I would add a staging deployment job after the build job.

The application would first be deployed to staging,
where smoke tests would verify its functionality.

Production deployment would require successful staging
verification and manual approval.

The same versioned artifact or Docker image would be
used in both environments.

The new flow would be:

Build -> Staging Deployment -> Smoke Tests
-> Production Approval -> Production Deployment

Staging and production would have separate configurations
and secrets.

## Scenario 3: A developer pushes several commits quickly.

Should all pipeline runs execute?

No. Older pull request runs become unnecessary when
newer commits are available.

I would use concurrency groups to cancel outdated runs
and prioritize verification of the latest commit.

This saves runner resources and provides faster feedback.

However, an active production deployment should not
be automatically cancelled because interrupting it
could leave production in an inconsistent state.

## Scenario 4: Dependency installation is repeated in

several jobs. Is there a better approach?

I would cache downloaded npm package data using
actions/setup-node.

The cache key would depend on the package-lock.json files.

Each job would still execute npm ci to install
dependencies in its isolated environment.

Jobs should install only the dependencies they need.

Sharing node_modules through artifacts is possible,
but it introduces transfer overhead and potential
compatibility issues.

Caching npm package data is simpler and more reliable
for this project.

## Scenario 5: A deployment fails halfway through.

How would you reduce the risk of a broken environment?

I would preserve the previous stable application version
and use versioned release artifacts or Docker images.

After deployment, health checks would verify that
the new version works correctly.

If verification fails, the deployment should stop
and restore the previous stable version.

A blue-green deployment strategy could further reduce
risk by keeping the old version available until the
new version has passed verification.

Database migrations should be backward-compatible
where possible, with appropriate backups and recovery plans.

The team should also receive a failure notification.

These mechanisms are proposed improvements because
the current deployment is simulated.
