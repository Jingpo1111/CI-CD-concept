# 17. Final project

[← Previous](16-debugging.md) | [Home](../README.md)

Build a full CI/CD pipeline for **your own** project. A small web app or API is perfect.

## Level 1: CI

- [ ] Project is on GitHub with a good `.gitignore`
- [ ] Lint and tests run on your computer
- [ ] Workflow runs them on every pull request
- [ ] `main` requires a green check before merge

## Level 2: Package

- [ ] `Dockerfile` and `.dockerignore`
- [ ] App has a `/health` endpoint
- [ ] Image is pushed to GHCR, tagged with the commit SHA

## Level 3: Deploy

- [ ] Server has a `deploy` user and its own SSH key
- [ ] Merge to `main` deploys automatically
- [ ] A failed health check rolls back

## Level 4: Professional

- [ ] Staging and production environments
- [ ] Manual approval before production
- [ ] Dependabot enabled
- [ ] HTTPS with a domain
- [ ] README explains how to deploy and how to roll back

## Test your pipeline

| Do this | Expected result |
|---------|-----------------|
| Open a PR with a failing test | Merge is blocked |
| Merge a good change | Server updates by itself |
| Make `/health` return 500 and merge | Deploy fails, old version keeps running |
| Redeploy an old SHA | Old version is back |

The third test works only if your tests do not catch it first. Try it on a practice project, not a real service.

## Explain it (good for exams and interviews)

1. What is the difference between Continuous Delivery and Deployment?
2. Why does each job need its own checkout?
3. Where do you keep passwords?
4. Why deploy an image by SHA, not `latest`?
5. How do you roll back?

<details><summary>Show answers</summary>

1. Delivery waits for human approval. Deployment releases automatically.
2. Each job runs on a fresh machine.
3. In the CI tool's secret store, never in Git.
4. A SHA always points to one exact build, so you know what runs and can return to it.
5. Redeploy the last good image, then revert the bad commit.

</details>

## What to learn next

| Topic | Tools |
|-------|-------|
| Orchestration | Kubernetes, Helm |
| Infrastructure as Code | Terraform, Ansible |
| GitOps | Argo CD, Flux |
| Monitoring | Prometheus, Grafana |

Congratulations, you finished the course!

[← Previous](16-debugging.md) | [Home](../README.md)
