# 07. Testing and linting (real CI)

[← Previous](06-workflow-syntax.md) | [Home](../README.md) | [Next: Variables and secrets →](08-variables-and-secrets.md)

## Rule: make it work on your machine first

A pipeline only runs commands. If they fail on your computer, they fail in CI.

```bash
cd examples/demo-app
npm ci          # install exactly what the lock file says
npm run lint    # check code quality
npm test        # run tests
npm start       # http://localhost:3000  (Ctrl+C to stop)
```

## `npm install` and `npm ci`

| `npm install` | `npm ci` |
|---------------|----------|
| May change `package-lock.json` | Never changes it |
| For development | For CI and builds |
| | Fails if lock file and `package.json` do not match |

**Commit `package-lock.json`.** Without it, `npm ci` cannot run.

## A test

From [`test/app.test.js`](../examples/demo-app/test/app.test.js):

```js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { add } from '../src/app.js';

test('add() sums two numbers', () => {
  assert.equal(add(2, 3), 5);
});
```

Node.js has a test runner built in (`node --test`). If an assertion fails, it exits with a non-zero code, and CI turns red.

## The CI workflow

```yaml
name: CI
on:
  pull_request:
    branches: [main]
  push:
    branches: [main]

permissions:
  contents: read              # give the pipeline only what it needs

jobs:
  check:
    runs-on: ubuntu-latest
    timeout-minutes: 10
    steps:
      - uses: actions/checkout@v7

      - uses: actions/setup-node@v7
        with:
          node-version: 24
          cache: npm          # reuse downloaded packages

      - run: npm ci
      - run: npm run lint
      - run: npm test
```

The demo's [`ci.yml`](../examples/demo-app/.github/workflows/ci.yml) is a bigger version of this.

## Same idea for Spring Boot (Java)

```yaml
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
      - uses: actions/setup-java@v6
        with:
          distribution: temurin
          java-version: '25'     # use the version in your pom.xml
          cache: maven
      - run: ./mvnw -B verify    # compile + test + package
```

If you see `Permission denied` for `mvnw`:

```bash
git update-index --chmod=+x mvnw
git commit -m "Make mvnw executable"
```

## The pattern for every language

```
1. checkout code
2. install the language
3. install dependencies
4. lint
5. test
6. build
```

## Practice

1. Copy the demo app into its own repository (see [README](../README.md#demo-app)) and push it.
2. On a new branch, change `add` to return `a - b`. Open a pull request. CI must fail.
3. Fix it, push again, and watch it turn green.

## Quiz

1. Why use `npm ci` in a pipeline?

<details><summary>Show answer</summary>

It installs exactly the versions in the lock file, so every run uses the same dependencies.

</details>

[← Previous](06-workflow-syntax.md) | [Home](../README.md) | [Next: Variables and secrets →](08-variables-and-secrets.md)
