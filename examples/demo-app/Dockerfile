FROM node:24-alpine
WORKDIR /app
ENV NODE_ENV=production

# Copy dependency files first, so Docker can reuse this layer from cache.
COPY package.json package-lock.json ./
RUN npm ci --omit=dev

COPY src ./src

ARG APP_VERSION=dev
ENV APP_VERSION=$APP_VERSION

USER node
EXPOSE 3000
HEALTHCHECK --interval=5s --timeout=3s --retries=5 \
  CMD wget -qO- http://127.0.0.1:3000/health || exit 1
CMD ["node", "src/server.js"]
