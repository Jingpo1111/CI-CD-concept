# 11. Deploy to a VPS

[← Previous](10-docker.md) | [Home](../README.md) | [Next: Environments and strategies →](12-environments-and-strategies.md)

## The plan

```
git push to main
   → CI (lint, test)
   → build image, push to GHCR
   → SSH into the server
   → docker compose up with the new tag
   → health check (if bad, roll back)
```

## Step 1: Prepare the server

On the server:

```bash
uname -m                          # x86_64 or aarch64? Remember it
docker --version                  # install from https://docs.docker.com/engine/install/
docker compose version

# Ubuntu / Debian (on other systems use: sudo useradd -m deploy)
sudo adduser --disabled-password deploy
sudo usermod -aG docker deploy
```

> A user in the `docker` group has power equal to `root`. Protect its SSH key.

> **ARM server?** If `uname -m` says `aarch64` (common on Oracle Cloud free machines),
> change the `publish` job in `cd.yml` to `runs-on: ubuntu-24.04-arm`.
> Otherwise the container fails with `exec format error`.

## Step 2: Create a key only for the pipeline

On your computer:

```bash
ssh-keygen -t ed25519 -f ~/.ssh/deploy_key -N "" -C "github-actions-deploy"
```

This makes `deploy_key` (private) and `deploy_key.pub` (public).

On the server, add the **public** key:

```bash
sudo install -d -m 700 -o deploy -g deploy /home/deploy/.ssh
sudo nano /home/deploy/.ssh/authorized_keys      # paste deploy_key.pub
sudo chown deploy:deploy /home/deploy/.ssh/authorized_keys
sudo chmod 600 /home/deploy/.ssh/authorized_keys
```

Test from your computer:

```bash
ssh -i ~/.ssh/deploy_key deploy@YOUR_SERVER_IP "docker ps"
```

## Step 3: Let the server pull your image

If the image is private, log in **once** on the server as `deploy`.
Use a GitHub classic token with only `read:packages`.

```bash
read -rs CR_PAT        # paste the token, press Enter
echo "$CR_PAT" | docker login ghcr.io -u YOUR_USERNAME --password-stdin
```

Docker saves this login in a file on the server, so use a token with small rights.

## Step 4: Save secrets in GitHub

```bash
ssh-keyscan -t ed25519 YOUR_SERVER_IP > known_hosts_server   # server identity

gh secret set SSH_HOST --body "YOUR_SERVER_IP"
gh secret set SSH_USER --body "deploy"
gh secret set SSH_KEY < ~/.ssh/deploy_key
gh secret set SSH_KNOWN_HOSTS < known_hosts_server
gh variable set DEPLOY_ENABLED --body true

rm known_hosts_server
```

Check the fingerprint, so you know you are talking to your real server:

```bash
ssh-keyscan -t ed25519 YOUR_SERVER_IP | ssh-keygen -lf -     # on your computer
ssh-keygen -lf /etc/ssh/ssh_host_ed25519_key.pub             # on the server: must match
```

## Step 5: The deploy job

From [`cd.yml`](../examples/demo-app/.github/workflows/cd.yml):

```yaml
- name: Copy deploy files
  run: |
    ssh "$SSH_USER@$SSH_HOST" 'mkdir -p ~/demo-app'
    scp compose.yaml scripts/deploy.sh "$SSH_USER@$SSH_HOST:demo-app/"

- name: Deploy
  run: ssh "$SSH_USER@$SSH_HOST" "cd demo-app && IMAGE='$IMAGE' TAG='$TAG' bash deploy.sh"
```

## Step 6: What `deploy.sh` does

Open [`scripts/deploy.sh`](../examples/demo-app/scripts/deploy.sh):

1. `set -euo pipefail`: stop on any error.
2. Reads the last good version from `.last_good_tag`.
3. `docker compose up -d --wait`: start the new version and **wait until healthy**.
4. Healthy: save the new tag.
5. Not healthy: print logs, start the old version, and fail the pipeline.

## Step 7: Deploy

```bash
git push                         # to main
gh run watch
curl http://YOUR_SERVER_IP:3000  # "version" shows your commit id
```

Open port 3000 in your cloud firewall. Note that ports published by Docker can bypass `ufw` rules.
For a real website, put Nginx or Caddy with HTTPS in front of the app.

## Without Docker (for comparison)

```bash
ssh deploy@SERVER 'cd app && git pull && npm ci --omit=dev && pm2 restart app'
```

Simple, but the server builds the code itself, and rollback is harder.

## Practice

Deploy the demo. Then change the message, push, and watch the server update by itself.

[← Previous](10-docker.md) | [Home](../README.md) | [Next: Environments and strategies →](12-environments-and-strategies.md)
