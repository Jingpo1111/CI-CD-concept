# 08. Variables and secrets

[← Previous](07-testing-and-linting.md) | [Home](../README.md) | [Next: Matrix, cache, artifacts →](09-matrix-cache-artifacts.md)

## Three kinds of values

| Kind | Where it lives | Use for | Read with |
|------|----------------|---------|-----------|
| `env` | In the YAML file | Normal settings | `$NAME` |
| **Variables** | Repository settings | Non-secret config (URL, flags) | `${{ vars.NAME }}` |
| **Secrets** | Repository settings, encrypted | Passwords, keys, tokens | `${{ secrets.NAME }}` |

## `env` at three levels

```yaml
env:
  APP_NAME: demo            # all jobs
jobs:
  build:
    runs-on: ubuntu-latest
    env:
      NODE_ENV: test        # this job
    steps:
      - run: echo "$APP_NAME $NODE_ENV $LEVEL"
        env:
          LEVEL: step       # this step only
```

The closest level wins.

## Create secrets and variables

Website: **Settings → Secrets and variables → Actions**

Command line:

```bash
gh secret set API_TOKEN                 # asks you to paste the value
gh secret set SSH_KEY < ~/.ssh/deploy_key
gh secret list                          # names only, values are never shown

gh variable set DEPLOY_ENABLED --body true
gh variable list
```

Do not type a secret directly in a command: it stays in your shell history.

## Use a secret

```yaml
- name: Call the API
  env:
    API_TOKEN: ${{ secrets.API_TOKEN }}
  run: curl -H "Authorization: Bearer $API_TOKEN" https://api.example.com
```

Pass secrets through `env`, then use `$API_TOKEN` in the script.

## Safety facts

- GitHub hides secret values in logs as `***`. This is **not** perfect: if you change the value (for example base64), it may be printed.
- Workflows from **fork** pull requests do not receive your secrets.
- A secret that does not exist becomes an empty string. Check the name if something "has no password".

## `GITHUB_TOKEN`

GitHub creates this temporary token for every job. You do not need to make it.
Give it only the rights it needs:

```yaml
permissions:
  contents: read      # read the code
  packages: write     # push Docker images to GHCR
```

## `.env` files on your computer

```bash
echo ".env" >> .gitignore
cp .env.example .env     # commit .env.example with fake values, never .env
```

## Practice

Create a variable `GREETING` and print it in a workflow. Create a secret and print it. What do you see in the log?

<details><summary>Show answer</summary>

The variable prints normally. The secret appears as `***`.

</details>

[← Previous](07-testing-and-linting.md) | [Home](../README.md) | [Next: Matrix, cache, artifacts →](09-matrix-cache-artifacts.md)
