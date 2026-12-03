# 15. Security

[← Previous](14-jenkins.md) | [Home](../README.md) | [Next: Debugging →](16-debugging.md)

Your pipeline holds keys to your servers. Protect it like production.

## 1. Least privilege

```yaml
permissions:
  contents: read      # default for the whole workflow; add more only per job
```

## 2. Keep secrets secret

- Never write passwords in code, YAML, or Dockerfiles.
- Never pass secrets with `ARG` in Docker: they can stay in the image.
- Use one key per purpose. Change keys if they may have leaked.

## 3. Be careful with third-party actions

An action runs code inside your pipeline and may see your secrets.

```yaml
- uses: some-org/some-action@v2                 # tag: the owner can move it
- uses: some-org/some-action@FULL_COMMIT_SHA    # SHA: cannot change (safest)
```

Use few actions, from owners you trust.

## 4. Script injection

Text from users (PR title, branch name, issue text) can contain commands.

```yaml
# DANGEROUS: the title is pasted into the script
- run: echo "${{ github.event.pull_request.title }}"

# SAFE: the title is only data
- env:
    TITLE: ${{ github.event.pull_request.title }}
  run: echo "$TITLE"
```

## 5. Pull requests from forks

Avoid `pull_request_target` unless you fully understand it.
It has access to secrets, so running a stranger's code with it is very dangerous.
Be careful with self-hosted runners on public repositories for the same reason.

## 6. Check your dependencies

```bash
npm audit                # known problems in npm packages
```

Add Dependabot as `.github/dependabot.yml`:

```yaml
version: 2
updates:
  - package-ecosystem: npm
    directory: /
    schedule: { interval: weekly }
  - package-ecosystem: github-actions
    directory: /
    schedule: { interval: weekly }
```

## 7. Cloud login without long-lived keys

For AWS, Azure or Google Cloud, use **OIDC** (`permissions: id-token: write`).
The pipeline gets a short-lived token, so you store no cloud password.

## 8. DevSecOps words

| Term | Checks |
|------|--------|
| SAST | Your source code |
| SCA | Your dependencies |
| Secret scanning | Leaked keys in Git |
| Image scanning | Problems inside Docker images |
| DAST | The running application |

## Checklist

- [ ] `permissions` set to the minimum
- [ ] No secrets in Git
- [ ] Main branch protected
- [ ] Actions from trusted sources
- [ ] No user text directly inside `run`
- [ ] Dependency updates enabled
- [ ] Deploy user is not `root`
- [ ] Production needs approval

[← Previous](14-jenkins.md) | [Home](../README.md) | [Next: Debugging →](16-debugging.md)
