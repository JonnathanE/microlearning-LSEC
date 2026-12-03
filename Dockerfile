# pnpm is installed explicitly because corepack is no longer bundled from Node 25
FROM node:26-alpine AS base
RUN npm install -g pnpm@12.15.0
# The Cypress binary is not needed inside the image
ENV CYPRESS_INSTALL_BINARY=0
WORKDIR /app
RUN chown node:node /app
USER node
COPY --chown=node:node package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN pnpm install --frozen-lockfile

# Development: Vite dev server; src/, public/ and index.html are mounted by docker compose
FROM base AS dev
COPY --chown=node:node . .
EXPOSE 3000
CMD ["pnpm", "dev", "--host", "0.0.0.0"]

# Compiles into dist/. Vite embeds VITE_API_URL at build time.
FROM base AS build
ARG VITE_API_URL=http://localhost:5000/api
ENV VITE_API_URL=$VITE_API_URL
COPY --chown=node:node . .
RUN pnpm build

# Production: static files served by nginx as a non-root user
FROM nginxinc/nginx-unprivileged:1.30-alpine AS prod
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 8080
