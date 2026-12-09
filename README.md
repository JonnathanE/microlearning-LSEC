# Microlearning LSEC

A web application to teach Ecuadorian Sign Language (LSEC) through microlearning.

The project is built with React and TypeScript. The API is in its own repository:

- API: https://github.com/JonnathanE/api-microlearning-LSEC

## About this version

This is a new, modernized version of the project, which was originally built as a university thesis.

The original thesis version is preserved unchanged in the [`master-legacy`](https://github.com/JonnathanE/microlearning-LSEC/tree/master-legacy) branch and the [`v-tesis`](https://github.com/JonnathanE/microlearning-LSEC/tree/v-tesis) tag.

## Screenshots

![Landing page](https://user-images.githubusercontent.com/33469147/184988559-4c83d403-7fc6-4ccb-974b-2333bca5ff79.png)

![Lessons of a student](https://user-images.githubusercontent.com/33469147/184989020-80b9cb5c-4f47-4453-a26f-dbb858644e79.png)

![Administration dashboard](https://user-images.githubusercontent.com/33469147/184989122-dff64906-d2dc-45f7-8409-163aac31c627.png)

## Tech Stack

**Client:** React 19, TypeScript, Vite, React Router, TanStack Query, Tailwind CSS 4, react-hook-form + zod

**Server:** Node 26, TypeScript, Express 5, MongoDB (see the API repository)

**Tooling:** pnpm, Vitest + Testing Library, Cypress, Biome, Docker

## Requirements

- Node.js 26 (see `.nvmrc`)
- pnpm 12 (`npm install -g pnpm@12`)
- Docker with Docker Compose, to run the app or the API in containers
- The [API](https://github.com/JonnathanE/api-microlearning-LSEC), running on `http://localhost:5000`

## Environment Variables

Copy `.env.example` to `.env`:

```bash
cp .env.example .env
```

| Variable | Description |
|---|---|
| `VITE_API_URL` | URL of the API, ending in `/api` (e.g. `http://localhost:5000/api`) |

Vite embeds the value in the code at build time: changing it requires a new build.

The API must allow the frontend's origin in its `CORS_ORIGINS` (`http://localhost:3000` by default).

## Run Locally

```bash
git clone https://github.com/JonnathanE/microlearning-LSEC.git
cd microlearning-LSEC
pnpm install
pnpm dev        # http://localhost:3000
```

Set `CYPRESS_INSTALL_BINARY=0` before `pnpm install` to skip downloading Cypress.

The API runs from its own repository. Start it on port 5000 so that it does not clash with the frontend:

```bash
# in the API repository
PORT=5000 docker compose up -d
```

## Run with Docker

```bash
# Development server with hot reload on http://localhost:3000
docker compose up --build web

# Production image (nginx) on http://localhost:8080
docker compose --profile prod up --build web-prod
```

`VITE_API_URL` defaults to `http://localhost:5000/api`. For the production image it is a build argument (`--build-arg VITE_API_URL=...`), so changing it requires rebuilding.

## Running Tests

Unit and component tests (Vitest):

```bash
pnpm test        # watch mode
pnpm test:run    # single run
```

End-to-end tests (Cypress) need the API in test mode, which exposes `/api/testing` and does not upload files to Cloudinary, and the production build of the frontend:

```bash
# in the API repository
NODE_ENV=test PORT=5000 docker compose up -d

# here
pnpm build
pnpm preview          # in another terminal, on http://localhost:3000
pnpm cypress:run      # or pnpm cypress:open for the interactive runner
```

Run them against `pnpm preview` rather than `pnpm dev`: with the dev server, the browser stops loading pages after about ten tests in the same spec.

## Lint, Types and Build

```bash
pnpm lint        # Biome: lint and format check
pnpm format      # Biome: apply the fixes and formatting
pnpm typecheck   # TypeScript, for src/ and cypress/
pnpm build       # production build into dist/
pnpm preview     # serve dist/ on http://localhost:3000
```

GitHub Actions runs the lint, the type check, the build and the Vitest suite on every push and pull request, and the Cypress specs against the API's `develop` branch.
