# 02. Core concepts

[← Previous](01-what-is-cicd.md) | [Home](../README.md) | [Next: Git for CI/CD →](03-git-for-cicd.md)

## The words you must know

| Word | Simple meaning |
|------|----------------|
| **Pipeline** | The whole automatic process, from code to release |
| **Trigger** | The event that starts it (push, pull request, timer, button) |
| **Stage** | A big phase: build, test, deploy |
| **Job** | A group of steps that runs on **one machine** |
| **Step** | One command or one action |
| **Runner / Agent** | The machine that does the work |
| **Artifact** | A file the pipeline produces and keeps (build output, report) |
| **Cache** | Downloaded files saved to make the next run faster |
| **Registry** | A store for packages or Docker images |
| **Environment** | A place where the app runs: dev, staging, production |

GitHub Actions says **workflow** for one pipeline file.

## How they fit together

```
Trigger: git push
   │
Pipeline (workflow)
   ├── Job: lint        (Runner A)  steps: checkout → install → lint
   ├── Job: test        (Runner B)  steps: checkout → install → test
   │        lint and test run at the same time
   └── Job: deploy      (Runner C)  waits for lint and test
```

## Three rules to remember

**1. Each job starts on a clean machine.**
Files made in job A do not exist in job B. To share files, use artifacts or a registry.

**2. Exit code decides success.**
Every command returns a number. `0` means success. Anything else means failure, and the pipeline stops.

```bash
ls /tmp;        echo $?   # prints 0  (success)
ls /not-exist;  echo $?   # prints 2  (failure)
```

This is the most important idea in CI. A test tool "fails the pipeline" only by returning a non-zero code.

**3. Fail fast.**
Run quick checks (lint) before slow ones (build image, deploy).

## Types of tests in a pipeline

| Test | Checks | Speed | How many |
|------|--------|-------|----------|
| Lint | Code style and obvious mistakes | Very fast | Every file |
| Unit | One function | Fast | Many |
| Integration | Parts working together (app + database) | Medium | Some |
| End-to-end | The app like a real user | Slow | Few |

## Runners

| Type | Who manages it | Good for |
|------|----------------|----------|
| **Hosted** (e.g. `ubuntu-latest`) | GitHub | Most projects. Fresh machine every time |
| **Self-hosted** | You | Special hardware or private network |

## Build once, deploy many

Build the app **one time**, then move that same package from staging to production.
If you rebuild for production, you may release something you never tested.

## Practice

Draw a pipeline for your project: what is the trigger, which jobs, and which job waits for which?

## Quiz

1. A command exits with code `1`. What happens?
2. Can job B read a file created by job A?

<details><summary>Show answers</summary>

1. The step fails, so the job fails, and jobs that depend on it are skipped.
2. Not directly. They run on different machines. Upload an artifact in A and download it in B.

</details>

[← Previous](01-what-is-cicd.md) | [Home](../README.md) | [Next: Git for CI/CD →](03-git-for-cicd.md)
