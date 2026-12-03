# 05. Your first workflow

[← Previous](04-yaml-basics.md) | [Home](../README.md) | [Next: Workflow syntax →](06-workflow-syntax.md)

## Where the file goes

```
my-project/
└── .github/
    └── workflows/
        └── hello.yml     ← any name, ending in .yml or .yaml
```

## Create it

```bash
mkdir -p .github/workflows
```

Save this as `.github/workflows/hello.yml`:

```yaml
name: Hello                      # name shown in the Actions tab

on:                              # WHEN to run
  push:
  workflow_dispatch:             # manual "Run workflow" button

jobs:                            # WHAT to run
  greet:                         # job id (you choose it)
    runs-on: ubuntu-latest       # WHERE to run
    steps:
      - name: Say hello
        run: echo "Hello CI/CD!"

      - name: Download my code
        uses: actions/checkout@v7

      - name: Look around
        run: |
          pwd
          ls -la
          git log --oneline -1
```

## Run it

```bash
git add .github
git commit -m "Add first workflow"
git push

gh run list               # see runs
gh run watch              # follow the current run live
gh run view --log         # read the logs
```

Or open your repository → **Actions** tab.

The manual button and `gh workflow run hello.yml` work only after the file is on the default branch.

## `run` and `uses`

| Key | Meaning | Example |
|-----|---------|---------|
| `run` | Run a shell command | `run: npm test` |
| `uses` | Run a ready-made **action** | `uses: actions/checkout@v7` |

An **action** is reusable code that someone published. `@v7` is the version.

> **Why `actions/checkout`?** The runner starts **empty**. Your code is not there until you check it out.

## Reading the result

| Icon | Meaning |
|------|---------|
| Green check | All steps passed |
| Red cross | A step failed. Open it and read the last lines |
| Yellow circle | Running |
| Grey | Skipped or cancelled |

## Break it on purpose

Add this step, push, and watch it turn red:

```yaml
      - name: Fail
        run: exit 1
```

Then remove it. Learning to read a failure is a key skill.

## Practice

1. Add a step that prints the date (`date`).
2. Add a second job called `info` that runs `uname -a`. Do the two jobs run at the same time?

<details><summary>Show answer for 2</summary>

Yes. Jobs run in parallel unless you connect them with `needs`.

```yaml
  info:
    runs-on: ubuntu-latest
    steps:
      - run: uname -a
```

</details>

[← Previous](04-yaml-basics.md) | [Home](../README.md) | [Next: Workflow syntax →](06-workflow-syntax.md)
