# 12. Environments and deployment strategies

[← Previous](11-deploy-to-vps.md) | [Home](../README.md) | [Next: GitLab CI/CD →](13-gitlab-ci.md)

## Environments

```
Development  →  Staging  →  Production
(your laptop)   (copy of production,  (real users)
                 for testing)
```

## GitHub environments

**Settings → Environments → New environment.** Each one can have:

- its own secrets and variables
- **required reviewers** (a person must approve)
- a limit on which branches can deploy

Some of these need a paid plan on private repositories.

```yaml
jobs:
  deploy-staging:
    runs-on: ubuntu-latest
    environment: staging
    steps:
      - run: echo "to staging"

  deploy-production:
    needs: deploy-staging
    runs-on: ubuntu-latest
    environment:
      name: production            # pauses here if reviewers are required
      url: https://example.com
    steps:
      - run: echo "to production"
```

```bash
gh secret set SSH_HOST --env production     # secret for one environment only
```

## Rollback: go back to the old version

**1. Redeploy an old image** (fast). On the server:

```bash
cd ~/demo-app
cat .last_good_tag
IMAGE=ghcr.io/your_username/your_repo TAG=OLD_COMMIT_SHA bash deploy.sh
```

**2. Revert the code** (keeps Git true):

```bash
git revert BAD_COMMIT_ID
git push
```

Do 1 to stop the pain, then 2 so the next deploy does not bring the bug back.

## Strategies

| Strategy | How it works | Downtime | Cost | Rollback |
|----------|--------------|----------|------|----------|
| **Recreate** | Stop old, start new | Yes | Low | Redeploy |
| **Rolling** | Replace servers one by one | No | Low | Slow |
| **Blue-Green** | Run two full copies, switch traffic | No | High | Instant |
| **Canary** | Send 5% of users to new, then more | No | Medium | Fast |
| **Feature flag** | Code is deployed but switched off | No | Low | Turn off |

The demo uses **Recreate**: a few seconds of downtime. This is fine for learning.

```
Blue-Green:   users → [Blue v1]      then switch      users → [Green v2]
                      [Green v2]                              [Blue v1]  (backup)

Canary:       95% → v1
               5% → v2   → healthy? → increase to 100%
```

## Database changes

Rolling back code is easy. Rolling back data is not.

- Use migration files (Flyway, Liquibase, Prisma Migrate).
- Make changes that work with **both** old and new code: add the new column first, remove the old one later.
- Back up before a migration.

## Measure your delivery (DORA metrics)

| Metric | Question |
|--------|----------|
| Deployment frequency | How often do you deploy? |
| Lead time for changes | How long from commit to production? |
| Change failure rate | How many deploys cause problems? |
| Recovery time | How fast do you fix a failed deploy? |

## Quiz

1. Which strategy gives instant rollback but needs double the servers?

<details><summary>Show answer</summary>

Blue-Green.

</details>

[← Previous](11-deploy-to-vps.md) | [Home](../README.md) | [Next: GitLab CI/CD →](13-gitlab-ci.md)
