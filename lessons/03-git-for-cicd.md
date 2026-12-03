# 03. Git for CI/CD

[← Previous](02-core-concepts.md) | [Home](../README.md) | [Next: YAML basics →](04-yaml-basics.md)

Pipelines start from Git events, so you need these commands well.

## Daily commands

```bash
git status                     # what changed?
git add src/app.js             # choose files to save
git commit -m "Add login page" # save a snapshot
git push                       # send to GitHub
git pull                       # get others' changes
git log --oneline -5           # last 5 commits
```

## Start a new project

```bash
git init -b main
git add .
git commit -m "First commit"
gh auth login                                              # one time only
gh repo create my-cicd-demo --private --source=. --push    # create on GitHub and push
```

`gh` is the GitHub CLI. You can also create the repository on the website.

## The feature branch workflow (GitHub Flow)

```
main     ●────●─────────────●  ← merge (deploy happens here)
               \           /
feature         ●────●────●    ← pull request (CI runs here)
```

```bash
git switch -c feature/login      # 1. new branch
# ...write code...
git add .
git commit -m "Add login"
git push -u origin feature/login # 2. push the branch
gh pr create --fill              # 3. open a pull request
gh pr checks --watch             # 4. watch CI
gh pr merge --squash             # 5. merge when green
git switch main && git pull      # 6. update your local main
```

## Which Git event runs what?

| Event | Typical pipeline |
|-------|------------------|
| Push to a feature branch | Quick checks |
| Pull request to `main` | Full CI: lint, test, build |
| Merge (push) to `main` | CI, package, deploy |
| Tag `v1.2.0` | Release |

## Tags and versions

```bash
git tag -a v1.0.0 -m "First release"
git push origin v1.0.0
```

**Semantic versioning:** `MAJOR.MINOR.PATCH`

| Part | Increase when |
|------|---------------|
| MAJOR | You break old behaviour |
| MINOR | You add a feature, old behaviour still works |
| PATCH | You fix a bug |

## Protect the main branch

On GitHub: **Settings → Rules → Rulesets** (or **Branches**), for `main`:

- Require a pull request before merging
- Require status checks to pass (select your CI jobs; they appear after the first run)
- Block force pushes

Now nobody can merge broken code. Private repositories may need a paid plan for this.

## Undo safely

```bash
git revert <commit-id>   # new commit that cancels an old one (safe on shared branches)
git restore <file>       # throw away uncommitted changes in a file (cannot be undone)
```

## Never commit secrets

Put `.env` and key files in `.gitignore` **before** your first commit.
If a secret was pushed, deleting the file is not enough: it stays in history. **Change the secret.**

## Practice

Make a repository, create a branch, change the README, open a pull request, and merge it.

## Quiz

1. Why use `git revert` instead of deleting commits on `main`?

<details><summary>Show answer</summary>

It keeps history, so other people's copies do not break, and the pipeline runs again for the fix.

</details>

[← Previous](02-core-concepts.md) | [Home](../README.md) | [Next: YAML basics →](04-yaml-basics.md)
