# 10. Docker in CI/CD

[← Previous](09-matrix-cache-artifacts.md) | [Home](../README.md) | [Next: Deploy to a VPS →](11-deploy-to-vps.md)

## Why Docker?

A Docker **image** is your app **plus** everything it needs.
The same image runs on your laptop, in CI, and on the server.

```
Dockerfile ──build──→ Image ──push──→ Registry ──pull──→ Server ──run──→ Container
```

| Word | Meaning |
|------|---------|
| Dockerfile | The recipe |
| Image | The packaged app |
| Container | A running image |
| Registry | Image store (Docker Hub, GHCR) |
| Tag | Version label of an image |

## The Dockerfile

From the [demo app](../examples/demo-app/Dockerfile):

```dockerfile
# Start from a small Node image
FROM node:24-alpine
WORKDIR /app
ENV NODE_ENV=production

# Dependency files first, so this layer is cached
COPY package.json package-lock.json ./
# No test or lint tools in production
RUN npm ci --omit=dev

# Code changes often, so copy it last
COPY src ./src

# Value given at build time
ARG APP_VERSION=dev
ENV APP_VERSION=$APP_VERSION

# Do not run as root
USER node
EXPOSE 3000
HEALTHCHECK --interval=5s --timeout=3s --retries=5 \
  CMD wget -qO- http://127.0.0.1:3000/health || exit 1
CMD ["node", "src/server.js"]
```

In a Dockerfile, a comment must be on its **own line**.

**`.dockerignore`** keeps `node_modules`, `.git` and `.env` out of the image.

## Commands

```bash
cd examples/demo-app

docker build -t demo-app:v1 .                       # build
docker images                                       # list images
docker run -d --name demo -p 3000:3000 demo-app:v1  # run in background
curl http://localhost:3000/health                   # test
docker ps                                           # running containers and health
docker logs -f demo                                 # follow logs
docker exec -it demo sh                             # open a shell inside
docker rm -f demo                                   # stop and remove
```

`-p 3000:3000` means `computer port : container port`.

## Docker Compose

```bash
TAG=v1 docker compose up -d      # start
docker compose ps
docker compose logs -f
docker compose down              # stop
```

## Push to GitHub Container Registry (GHCR)

By hand (the token needs the `write:packages` scope):

```bash
echo "$CR_PAT" | docker login ghcr.io -u YOUR_USERNAME --password-stdin
docker tag demo-app:v1 ghcr.io/your_username/demo-app:v1
docker push ghcr.io/your_username/demo-app:v1
```

Image names must be **lowercase**.

## In the pipeline

Part of [`cd.yml`](../examples/demo-app/.github/workflows/cd.yml):

```yaml
publish:
  needs: ci
  runs-on: ubuntu-latest
  permissions:
    contents: read
    packages: write                       # allowed to push images
  steps:
    - uses: actions/checkout@v7
    - id: name
      run: echo "image=ghcr.io/${GITHUB_REPOSITORY,,}" >> "$GITHUB_OUTPUT"
    - uses: docker/setup-buildx-action@v4
    - uses: docker/login-action@v4
      with:
        registry: ghcr.io
        username: ${{ github.actor }}
        password: ${{ secrets.GITHUB_TOKEN }}
    - uses: docker/build-push-action@v7
      with:
        context: .
        push: true
        tags: |
          ${{ steps.name.outputs.image }}:${{ github.sha }}
          ${{ steps.name.outputs.image }}:latest
        build-args: APP_VERSION=${{ github.sha }}
        cache-from: type=gha
        cache-to: type=gha,mode=max
```

`${GITHUB_REPOSITORY,,}` is a Bash trick that makes text lowercase.

## Tag images well

| Tag | Good for | Warning |
|-----|----------|---------|
| Commit SHA | Deploying. Always points to one exact build | |
| `v1.2.0` | Releases | Do not reuse it |
| `latest` | Quick tests | You cannot know which version it is |

## Practice

Build the image, run it, and open `http://localhost:3000`. Change the message, build `v2`, and run it.

[← Previous](09-matrix-cache-artifacts.md) | [Home](../README.md) | [Next: Deploy to a VPS →](11-deploy-to-vps.md)
