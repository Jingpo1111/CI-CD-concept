# Cheat sheet: GitHub Actions syntax

[Home](../README.md)

```yaml
name: Example

on:
  push:
    branches: [main]
  pull_request:
  schedule:
    - cron: '0 1 * * *'
  workflow_dispatch:

permissions:
  contents: read

env:
  APP: demo

concurrency:
  group: ${{ github.workflow }}-${{ github.ref }}
  cancel-in-progress: true

jobs:
  build:
    runs-on: ubuntu-latest
    timeout-minutes: 10
    strategy:
      matrix:
        node: [22, 24]
    steps:
      - uses: actions/checkout@v7
      - uses: actions/setup-node@v7
        with:
          node-version: ${{ matrix.node }}
          cache: npm
      - name: Install and test
        run: |
          npm ci
          npm test

  deploy:
    needs: build
    if: github.ref == 'refs/heads/main' && github.event_name == 'push'
    runs-on: ubuntu-latest
    environment: production
    steps:
      - run: echo "Deploy $APP"
        env:
          TOKEN: ${{ secrets.TOKEN }}
```

## Quick reference

| Need | Write |
|------|-------|
| Wait for a job | `needs: build` |
| Only on main | `if: github.ref == 'refs/heads/main'` |
| Even after failure | `if: always()` |
| Step output | `echo "k=v" >> "$GITHUB_OUTPUT"` |
| Env for later steps | `echo "K=v" >> "$GITHUB_ENV"` |
| Run summary text | `echo "## Done" >> "$GITHUB_STEP_SUMMARY"` |
| Secret | `${{ secrets.NAME }}` |
| Variable | `${{ vars.NAME }}` |
| Call a reusable workflow | job with `uses: ./.github/workflows/x.yml` |
