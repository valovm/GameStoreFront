# syntax=docker/dockerfile:1
# Nuxt 3 SSR — build the Nitro server bundle, then run it on Node.

ARG NODE_VERSION=22

FROM node:${NODE_VERSION}-bookworm-slim AS build
WORKDIR /app
# Resolve deps from package.json (NOT the committed package-lock.json). The lockfile
# was generated on macOS and, due to npm bug #4828, pins only Darwin native binaries;
# `npm ci`/`npm install` against it then fail on linux with
# "Cannot find module '@rollup/rollup-linux-*-gnu'". Installing without the lockfile
# lets npm pick the correct Rollup/esbuild binaries for the build arch (amd64/arm64).
# Skip lifecycle scripts here (`nuxt prepare` needs the full source, copied below).
COPY package.json ./
RUN npm install --ignore-scripts
COPY . .
RUN npm run build

FROM node:${NODE_VERSION}-bookworm-slim AS runtime
WORKDIR /app
ENV NODE_ENV=production \
    HOST=0.0.0.0 \
    PORT=3000
COPY --from=build /app/.output ./.output
EXPOSE 3000
CMD ["node", ".output/server/index.mjs"]
