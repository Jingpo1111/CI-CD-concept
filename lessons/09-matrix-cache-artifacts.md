# 09. Matrix, cache, artifacts, reuse

[← Previous](08-variables-and-secrets.md) | [Home](../README.md) | [Next: Docker →](10-docker.md)

## Matrix: one job, many versions

```yaml
strategy:
  fail-fast: false              # let the others finish if one fails
  matrix:
    node-version: [22, 24, 26]
    os: [ubuntu-latest, windows-latest]
runs-on: ${{ matrix.os }}
steps:
  - uses: actions/checkout@v7
  - uses: actions/setup-node@v7
    with:
      node-version: ${{ matrix.node-version }}
```

3 versions × 2 systems = **6 jobs** running in parallel.

## Cache: do not download again

Easy way:

```yaml
- uses: actions/setup-node@v7
  with:
    node-version: 24
    cache: npm
```

Manual way, for any folder:

```yaml
- uses: actions/cache@v6
  with:
    path: ~/.npm
    key: npm-${{ runner.os }}-${{ hashFiles('**/package-lock.json') }}
    restore-keys: npm-${{ runner.os }}-
```

When the lock file changes, the key changes, so a new cache is made.

## Artifacts: keep or share files

```yaml
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - run: mkdir dist && echo "built" > dist/app.txt
      - uses: actions/upload-artifact@v7
        with:
          name: dist
          path: dist/
          retention-days: 7

  use:
    needs: build
    runs-on: ubuntu-latest
    steps:
      - uses: actions/download-artifact@v8
        with:
          name: dist
          path: dist/
      - run: cat dist/app.txt
```

```bash
gh run download --name dist     # download to your computer
```

## Cache or artifact?

| Cache | Artifact |
|-------|----------|
| Makes runs faster | Is a result of the run |
| Safe to lose | You want to keep it |
| Dependencies | Build output, test reports |

## Reusable workflows: do not repeat yourself

The workflow to be reused adds `workflow_call`:

```yaml
# ci.yml
on:
  pull_request:
  workflow_call:
```

Another workflow calls it as a **job**:

```yaml
# cd.yml
jobs:
  ci:
    uses: ./.github/workflows/ci.yml
  publish:
    needs: ci
```

This is how the demo makes sure **nothing is published unless CI passes**.

## Make pipelines faster

1. Cache dependencies.
2. Run independent jobs in parallel.
3. Run quick checks first.
4. Use `paths` filters. (Careful: a required check that is skipped by a path filter can block a pull request.)
5. Cancel old runs with `concurrency`.

## Quiz

1. How many jobs does a matrix of 2 databases × 3 versions make?

<details><summary>Show answer</summary>

6.

</details>

[← Previous](08-variables-and-secrets.md) | [Home](../README.md) | [Next: Docker →](10-docker.md)
