# 06. Workflow syntax

[← Previous](05-first-workflow.md) | [Home](../README.md) | [Next: Testing and linting →](07-testing-and-linting.md)

## 1. Triggers (`on`)

```yaml
on:
  push:
    branches: [main, 'release/**']
    paths: ['src/**', 'package*.json']   # only when these files change
  pull_request:
    branches: [main]
  schedule:
    - cron: '0 1 * * *'                  # every day 01:00 UTC
  workflow_dispatch:                     # manual, can have inputs
    inputs:
      target:
        type: choice
        options: [staging, production]
```

**Tags:**

```yaml
on:
  push:
    tags: ['v*']
```

**Cron format:** `minute hour day month weekday`

| Cron | Meaning |
|------|---------|
| `*/15 * * * *` | Every 15 minutes |
| `0 1 * * *` | Every day at 01:00 UTC (08:00 in Cambodia) |
| `0 0 * * 1` | Every Monday at 00:00 UTC |

Scheduled runs can start late when GitHub is busy.

## 2. Jobs and order

```yaml
jobs:
  lint:
    runs-on: ubuntu-latest
    steps: [{ run: echo lint }]
  test:
    runs-on: ubuntu-latest
    steps: [{ run: echo test }]
  deploy:
    needs: [lint, test]          # waits for both to succeed
    runs-on: ubuntu-latest
    steps: [{ run: echo deploy }]
```

```
lint ─┐
      ├─→ deploy
test ─┘
```

## 3. Conditions (`if`)

```yaml
deploy:
  if: github.ref == 'refs/heads/main'       # only on main

steps:
  - run: echo "Something failed"
    if: failure()                           # only after a failure
  - run: echo "Always clean up"
    if: always()
```

## 4. Contexts and expressions

`${{ ... }}` reads information about the run.

| Expression | Value |
|------------|-------|
| `github.sha` | Commit id |
| `github.ref_name` | Branch or tag name |
| `github.actor` | Who started it |
| `github.event_name` | `push`, `pull_request`, ... |
| `github.repository` | `owner/repo` |
| `runner.os` | `Linux`, `Windows`, `macOS` |

## 5. Passing data

**Between steps** (same job):

```yaml
- id: ver
  run: echo "version=1.2.3" >> "$GITHUB_OUTPUT"
- run: echo "Version is ${{ steps.ver.outputs.version }}"

- run: echo "STAGE=test" >> "$GITHUB_ENV"   # env var for later steps
- run: echo "$STAGE"
```

**Between jobs:**

```yaml
jobs:
  build:
    runs-on: ubuntu-latest
    outputs:
      version: ${{ steps.ver.outputs.version }}
    steps:
      - id: ver
        run: echo "version=1.2.3" >> "$GITHUB_OUTPUT"
  use:
    needs: build
    runs-on: ubuntu-latest
    steps:
      - run: echo "${{ needs.build.outputs.version }}"
```

## 6. Useful settings

```yaml
concurrency:                      # cancel old runs of the same branch
  group: ci-${{ github.ref }}
  cancel-in-progress: true        # use false for deployments

defaults:
  run:
    working-directory: backend    # for projects in a sub-folder

jobs:
  test:
    runs-on: ubuntu-latest
    timeout-minutes: 10           # stop hanging jobs (default is 360)
    steps:
      - run: echo "might fail"
        continue-on-error: true   # do not fail the job
```

## 7. Service containers (a database for tests)

```yaml
jobs:
  integration:
    runs-on: ubuntu-latest
    services:
      postgres:
        image: postgres:18
        env:
          POSTGRES_PASSWORD: test-only-password
        ports: ['5432:5432']
        options: >-
          --health-cmd "pg_isready -U postgres"
          --health-interval 5s
          --health-retries 10
    env:
      DATABASE_URL: postgres://postgres:test-only-password@localhost:5432/postgres
    steps:
      - run: pg_isready -h localhost -p 5432
```

This database lives only during the job, so a test password here is fine.

## Quiz

1. How do you make `deploy` wait for `test`?
2. Why set `timeout-minutes`?

<details><summary>Show answers</summary>

1. `needs: test`
2. So a stuck job does not run for hours and use your free minutes.

</details>

[← Previous](05-first-workflow.md) | [Home](../README.md) | [Next: Testing and linting →](07-testing-and-linting.md)
