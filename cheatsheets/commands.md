# Cheat sheet: commands

[Home](../README.md)

## Git

| Command | Does |
|---------|------|
| `git status` | Show changes |
| `git add <file>` | Stage a file |
| `git commit -m "msg"` | Save a snapshot |
| `git push` / `git pull` | Send / receive |
| `git switch -c <branch>` | Create and open a branch |
| `git switch main` | Go to main |
| `git log --oneline -10` | Short history |
| `git tag -a v1.0.0 -m "msg"` | Create a tag |
| `git push origin v1.0.0` | Push a tag |
| `git revert <sha>` | Undo with a new commit |

## GitHub CLI

| Command | Does |
|---------|------|
| `gh auth login` | Log in |
| `gh repo create <name> --private --source=. --push` | Create repository |
| `gh pr create --fill` | Open pull request |
| `gh pr checks --watch` | Watch PR checks |
| `gh pr merge --squash` | Merge |
| `gh workflow list` | List workflows |
| `gh workflow run <file.yml>` | Start manually |
| `gh run list` | List runs |
| `gh run watch` | Follow live |
| `gh run view <id> --log-failed` | Failed logs |
| `gh run rerun <id> --failed` | Retry |
| `gh run download <id>` | Get artifacts |
| `gh secret set <NAME>` | Add secret |
| `gh variable set <NAME> --body <v>` | Add variable |

## npm

| Command | Does |
|---------|------|
| `npm ci` | Clean install from lock file |
| `npm test` | Run tests |
| `npm run <script>` | Run a script |
| `npm audit` | Security check |

## Maven

| Command | Does |
|---------|------|
| `./mvnw test` | Run tests |
| `./mvnw -B verify` | Full check, no questions |
| `./mvnw package` | Build the JAR |

## Docker

| Command | Does |
|---------|------|
| `docker build -t name:tag .` | Build image |
| `docker run -d -p 3000:3000 --name x name:tag` | Run |
| `docker ps -a` | List containers |
| `docker logs -f x` | Logs |
| `docker exec -it x sh` | Shell inside |
| `docker rm -f x` | Remove container |
| `docker images` | List images |
| `docker login ghcr.io` | Log in to registry |
| `docker push <image>` / `docker pull <image>` | Upload / download |
| `docker compose up -d` | Start services |
| `docker compose up -d --wait` | Start and wait until healthy |
| `docker compose logs -f` | Service logs |
| `docker compose down` | Stop and remove |

## SSH

| Command | Does |
|---------|------|
| `ssh-keygen -t ed25519 -f key` | Create key pair |
| `ssh -i key user@host` | Connect |
| `ssh user@host "command"` | Run one command |
| `scp file user@host:path` | Copy file |
| `ssh-keyscan -t ed25519 host` | Get server public key |
| `chmod 600 key` | Protect private key |

## Linux checks

| Command | Does |
|---------|------|
| `echo $?` | Exit code of last command |
| `curl -f <url>` | Request, fail on HTTP error |
| `ss -ltnp` | Which ports are open |
| `df -h` | Disk space |
| `uname -m` | CPU type |
