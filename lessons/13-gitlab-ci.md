# 13. GitLab CI/CD

[← Previous](12-environments-and-strategies.md) | [Home](../README.md) | [Next: Jenkins →](14-jenkins.md)

## Same ideas, different words

| GitHub Actions | GitLab CI/CD |
|----------------|--------------|
| `.github/workflows/*.yml` | `.gitlab-ci.yml` (one file at the top) |
| Workflow | Pipeline |
| `jobs` | Top-level job names |
| `steps` / `run` | `script` |
| `runs-on` | `image` and `tags` |
| `needs` | `stages` and `needs` |
| `on` | `rules` / `workflow:rules` |
| `secrets` | CI/CD variables (Masked) |

## A small pipeline

```yaml
stages: [test, deploy]       # stages run in this order

test:
  stage: test
  image: node:24-alpine      # job runs inside this Docker image
  script:
    - npm ci
    - npm test

deploy:
  stage: deploy
  script:
    - echo "Deploying"
  rules:
    - if: $CI_COMMIT_BRANCH == $CI_DEFAULT_BRANCH
  environment: production
  when: manual               # wait for a click
```

If your rules need `when`, you can also write it inside the rule.

Jobs in the **same stage** run in parallel. The next stage waits.
The code is checked out automatically.

## The demo pipeline

Read [`.gitlab-ci.yml`](../examples/demo-app/.gitlab-ci.yml): lint, a test matrix, then build and push an image.

## Predefined variables

| Variable | Meaning |
|----------|---------|
| `CI_COMMIT_SHA` | Commit id |
| `CI_COMMIT_BRANCH` | Branch name |
| `CI_DEFAULT_BRANCH` | Usually `main` |
| `CI_REGISTRY_IMAGE` | Your project's image address |
| `CI_PIPELINE_SOURCE` | Why it ran (`push`, `merge_request_event`) |

Add your own: **Settings → CI/CD → Variables**.

## Commands

```bash
git remote add gitlab git@gitlab.com:YOUR_NAME/my-cicd-demo.git
git push gitlab main
```

With the GitLab CLI (`glab`):

```bash
glab auth login
glab ci status
glab ci view
glab ci lint          # check .gitlab-ci.yml
```

## Run your own runner

1. In GitLab: **Settings → CI/CD → Runners → New project runner**, and copy the token.
2. On your machine (after installing `gitlab-runner`):

```bash
sudo gitlab-runner register --url https://gitlab.com --token YOUR_RUNNER_TOKEN
```

The `build-image` job uses Docker-in-Docker, which needs a runner in **privileged** mode.
GitLab's hosted runners support it.

## Practice

Push the demo to GitLab and open **Build → Pipelines**. Compare it with your GitHub run.

[← Previous](12-environments-and-strategies.md) | [Home](../README.md) | [Next: Jenkins →](14-jenkins.md)
