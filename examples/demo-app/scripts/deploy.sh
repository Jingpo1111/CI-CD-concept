#!/usr/bin/env bash
# Usage: IMAGE=ghcr.io/user/repo TAG=<version> bash deploy.sh
# Starts the new version. If it is not healthy, goes back to the previous one.
set -euo pipefail

: "${IMAGE:?IMAGE is required}"
: "${TAG:?TAG is required}"
export IMAGE TAG

previous=""
if [[ -f .last_good_tag ]]; then
  previous=$(cat .last_good_tag)
fi

echo "Deploying $IMAGE:$TAG"
if docker compose up -d --wait --wait-timeout 60; then
  echo "$TAG" > .last_good_tag
  echo "Deploy OK"
else
  echo "Deploy FAILED" >&2
  docker compose logs --tail 50 >&2
  if [[ -n "$previous" ]]; then
    echo "Rolling back to $previous" >&2
    TAG="$previous" docker compose up -d --wait --wait-timeout 60
  fi
  exit 1
fi
