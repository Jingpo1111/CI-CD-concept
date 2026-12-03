# CI/CD Full Course

Learn CI/CD from zero to a real deployment, in simple English.
Click any lesson to open it.

```
 You write code  →  git push  →  Robot tests it  →  Robot builds it  →  Robot deploys it
                                 └──────── CI ───────┘└──────────── CD ───────────┘
```

## How to study

1. Read the lessons **in order**.
2. **Type** every command yourself. Do not only copy and paste.
3. Do the **Practice** part before moving on.
4. Answer the **Quiz**, then click to check your answer.

## Part 1: Foundations

| # | Lesson | You will learn |
|---|--------|----------------|
| 01 | [What is CI/CD?](lessons/01-what-is-cicd.md) | The problem, CI, Delivery, Deployment |
| 02 | [Core concepts](lessons/02-core-concepts.md) | Pipeline, stage, job, step, runner, artifact |
| 03 | [Git for CI/CD](lessons/03-git-for-cicd.md) | Branches, pull requests, tags |
| 04 | [YAML basics](lessons/04-yaml-basics.md) | The language of pipeline files |

## Part 2: GitHub Actions

| # | Lesson | You will learn |
|---|--------|----------------|
| 05 | [Your first workflow](lessons/05-first-workflow.md) | Make a pipeline run in 10 minutes |
| 06 | [Workflow syntax](lessons/06-workflow-syntax.md) | Triggers, jobs, `needs`, `if`, outputs |
| 07 | [Testing and linting](lessons/07-testing-and-linting.md) | A real CI for Node.js and Spring Boot |
| 08 | [Variables and secrets](lessons/08-variables-and-secrets.md) | Store passwords safely |
| 09 | [Matrix, cache, artifacts, reuse](lessons/09-matrix-cache-artifacts.md) | Faster and cleaner pipelines |

## Part 3: Delivery and deployment

| # | Lesson | You will learn |
|---|--------|----------------|
| 10 | [Docker in CI/CD](lessons/10-docker.md) | Build an image and push it to a registry |
| 11 | [Deploy to a VPS](lessons/11-deploy-to-vps.md) | SSH, Docker Compose, automatic deploy |
| 12 | [Environments and strategies](lessons/12-environments-and-strategies.md) | Staging, approval, rollback, blue-green, canary |

## Part 4: Other tools and real work

| # | Lesson | You will learn |
|---|--------|----------------|
| 13 | [GitLab CI/CD](lessons/13-gitlab-ci.md) | The same ideas in GitLab |
| 14 | [Jenkins](lessons/14-jenkins.md) | A self-hosted CI server |
| 15 | [Security](lessons/15-security.md) | Protect your pipeline |
| 16 | [Debugging](lessons/16-debugging.md) | Fix a red pipeline |
| 17 | [Final project](lessons/17-final-project.md) | Build the whole pipeline yourself |

## Cheat sheets

- [Commands](cheatsheets/commands.md): Git, GitHub CLI, Docker, SSH, npm
- [Workflow syntax](cheatsheets/workflow-syntax.md): GitHub Actions on one page
- [Glossary](cheatsheets/glossary.md): every word explained in one line

## Demo app

[`examples/demo-app/`](examples/demo-app/) is a small Node.js web app with all pipeline files.

| File | Used in |
|------|---------|
| [`.github/workflows/ci.yml`](examples/demo-app/.github/workflows/ci.yml) | Lessons 07, 09 |
| [`.github/workflows/cd.yml`](examples/demo-app/.github/workflows/cd.yml) | Lessons 10, 11 |
| [`Dockerfile`](examples/demo-app/Dockerfile), [`compose.yaml`](examples/demo-app/compose.yaml) | Lessons 10, 11 |
| [`scripts/deploy.sh`](examples/demo-app/scripts/deploy.sh) | Lessons 11, 12 |
| [`.gitlab-ci.yml`](examples/demo-app/.gitlab-ci.yml) | Lesson 13 |
| [`Jenkinsfile`](examples/demo-app/Jenkinsfile) | Lesson 14 |

> **Important:** GitHub only reads `.github/workflows/` at the **top** of a repository.
> To run the demo pipelines, copy `demo-app` into its **own** repository:
>
> ```bash
> cp -r examples/demo-app ~/my-cicd-demo
> cd ~/my-cicd-demo
> ```

## What you need

- Git, and a GitHub account
- Node.js 22 or newer
- Docker with Docker Compose (from lesson 10)
- A Linux server you can SSH into (only for lesson 11)

## Official documentation

- GitHub Actions: <https://docs.github.com/en/actions>
- Docker: <https://docs.docker.com>
- GitLab CI/CD: <https://docs.gitlab.com/ci/>
- Jenkins Pipeline: <https://www.jenkins.io/doc/book/pipeline/>

Tool versions in this course were checked in December 2026. Newer versions may exist when you read it.

**Start here → [Lesson 01: What is CI/CD?](lessons/01-what-is-cicd.md)**
