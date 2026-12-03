# 16. Debugging a red pipeline

[← Previous](15-security.md) | [Home](../README.md) | [Next: Final project →](17-final-project.md)

## Method

1. Find the **first** red step.
2. Read the **error lines**, not only the last line.
3. Run the same command on your computer.
4. Change **one** thing, then push again.

## Commands

```bash
gh run list --limit 5
gh run view RUN_ID --log-failed     # only the failed parts
gh run rerun RUN_ID --failed        # retry failed jobs
gh run rerun RUN_ID --debug         # retry with extra logs
```

## Print information in the pipeline

```yaml
- name: Debug info
  if: failure()
  run: |
    pwd
    ls -la
    node --version
    echo "ref=$GITHUB_REF event=$GITHUB_EVENT_NAME"
```

Do not print all environment variables or secrets.

## Common problems

| Error or symptom | Likely cause | Fix |
|------------------|--------------|-----|
| Workflow never starts | Wrong folder, branch filter, or YAML error | Check `.github/workflows/` and `on` |
| `package.json` not found | No `actions/checkout`, or sub-folder project | Add checkout, or set `working-directory` |
| `npm ci` fails | Lock file missing or out of date | `npm install`, then commit the lock file |
| `Permission denied` on a script | Not executable | `bash script.sh` or `git update-index --chmod=+x` |
| `denied` when pushing image | Missing permission | `permissions: packages: write` |
| `repository name must be lowercase` | Capital letters | Make the image name lowercase |
| `Permission denied (publickey)` | Wrong key or user | Test `ssh -i key user@host` yourself |
| `Host key verification failed` | Wrong `SSH_KNOWN_HOSTS` | Create it again with `ssh-keyscan` |
| `exec format error` | ARM server, x86 image | Build on an ARM runner (lesson 11) |
| `port is already allocated` | Port in use | `docker ps`, `ss -ltnp` |
| Container `unhealthy` | App crashed or wrong port | `docker compose logs` |
| Passes locally, fails in CI | Different version, missing env var, file name case | Compare versions; Linux is case-sensitive |
| Test sometimes fails | Flaky test: timing or shared data | Fix the test; do not only rerun |

## On the server

```bash
docker ps -a
docker compose logs --tail 100
docker inspect --format '{{json .State.Health}}' CONTAINER
df -h                       # disk full?
docker system df            # space used by Docker
docker image prune          # remove untagged old images
```

## Check workflow files before pushing

- VS Code: the **GitHub Actions** extension.
- [`actionlint`](https://github.com/rhysd/actionlint): a command-line checker for workflow files.

## Practice

Break the demo in three ways (wrong command, missing checkout, failing test).
Read each log and write down the line that showed the cause.

[← Previous](15-security.md) | [Home](../README.md) | [Next: Final project →](17-final-project.md)
