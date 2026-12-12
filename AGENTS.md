# AGENTS.md — Frontend Microlearning LSEC

Web application to teach Ecuadorian Sign Language (LSEC) through microlearning. Originally built as a university thesis; now being modernized.

- API (separate repo): https://github.com/JonnathanE/api-microlearning-LSEC
- Modernization plan: `docs/PLAN-MODERNIZACION.md` — **read it before starting any task** and tick off checkboxes as items are completed.

## Current state (update as phases complete)

- Phases 0–6 done; phase 7 done except the release (`release/4.0.0`, tag `v4.0.0`). TypeScript (strict), React 19, Vite 8, pnpm, Node 26, React Router 8 (declarative mode), TanStack Query 5, Tailwind 4 (`@tailwindcss/vite`), react-hook-form + zod 4, Vitest + Testing Library, Cypress 16, Biome, GitHub Actions. Works against API `v3.0.0`.
- Target: Node 26, pnpm, Vite, Docker, React 19, TanStack Query, Tailwind 4 without MUI or twin.macro, zod, Vitest, Biome, TypeScript (strict).
- Phase order: 0 baseline → 1 pnpm + cleanup → 2 Vite + Vitest → 3 Docker → 4 API 3.0 → 5 libraries → 6 TypeScript → 7 quality + release. Do not jump ahead.
- Out of scope: refresh token, cookies, API versioning and gamification, which belong to `docs/PLAN-EVOLUCION.md` in the API repo.

## Commands

```bash
pnpm install           # set CYPRESS_INSTALL_BINARY=0 to skip the Cypress binary
pnpm dev               # Vite dev server (port 3000)
pnpm build             # production build into ./dist
pnpm preview           # serve ./dist on port 3000
pnpm typecheck         # tsc on src/ and cypress/
pnpm lint              # Biome: lint + format check (pnpm format applies the fixes)
pnpm test:run          # Vitest, single run (pnpm test = watch mode)
pnpm cypress:run       # E2E tests (headless); cypress:open for the UI. See "E2E tests" below

docker compose up --build web                          # dev server with hot reload on :3000
docker compose --profile prod up --build web-prod      # nginx production image on :8080
```

### E2E tests

They need the API with `NODE_ENV=test` (it exposes `/api/testing/reset` and `/api/testing/admin` and fakes Cloudinary) and the production build of the frontend:

```bash
# in the API repository
NODE_ENV=test PORT=5000 docker compose up -d
# here
pnpm build && pnpm preview   # in another terminal
pnpm cypress:run
```

Run them against `pnpm preview`, not `pnpm dev`: with the dev server the browser stops loading pages after about 10 tests in the same spec. Shared commands (`setupAdmin`, `createLesson`, `createContent`...) are in `cypress/support/commands.ts`; they create the data through the API, not the forms (each form has its own spec), which keeps the specs fast; `apiUrl` is read with `Cypress.expose()` (Cypress 16 removed `Cypress.env()`).

The API runs from its own repository. Its local `.env` uses `PORT=3000`, which clashes with the frontend: start it with `PORT=5000 docker compose up -d`.

Packages with install scripts must be declared in `allowBuilds` (`pnpm-workspace.yaml`).

All Vitest tests pass, without the API: keep it that way (CI runs `pnpm lint`, `pnpm typecheck`, `pnpm build`, `pnpm test:run` and the Cypress specs on every push and PR).

Environment variables: `VITE_API_URL` (`<server>/api`, see `.env.example`), read only in `src/config.ts`. Vite embeds it at build time.

## Structure

```
src/index.tsx      entry point (loaded from /index.html): QueryClient, AuthProvider and Routes
src/routes/        Routes.tsx (pages loaded with React.lazy, except the landing page) and guards (Private/Public + Student/Admin) that wrap the page element
src/auth/          session.ts (only module that touches localStorage 'user'/'auth'), AuthProvider, useAuth
src/api/           requestMethods (apiClient + interceptors), errors (apiErrorMessage), apiCallsUser, apiCallsAdmin
src/utils/         validation (zod helpers for required fields), imageFile (zod rule with the API upload limits), alerts (sweetalert2 notices), shuffle
src/pages/         one folder per screen, with its test
src/components/    shared components, with their tests
src/types/         api.ts: contract of the API v3
src/hook/          useDarkMode, useClickAway
cypress/           e2e/*.cy.ts specs, support/commands.ts (custom commands, typed on Cypress.Chainable), fixtures, tsconfig.json
docs/              modernization plan
```

Domain: `Module` → has `Lesson`s → each lesson has `Microlearning`s (learning capsules) and `Card`s (knowledge cards with question/answer). Students learn at `/learn`; administrators manage content at `/admin`. Roles: `student`, `moderator`, `admin`.

## Conventions

- **User-facing text in Spanish**; code comments and identifiers in English.
- API errors have the form `{ error, code, details? }`: show them with `apiErrorMessage(error, fallback)` from `src/api/errors.ts` rather than hardcoding messages.
- Notices and confirmations go through `src/utils/alerts.ts` (`alertSuccess`, `alertApiError`, `confirmSave`, `confirmDelete`...); do not import `sweetalert2` elsewhere. Cypress relies on its classes (`.swal2-success`, `.swal2-confirm`).
- Pages do not handle 401: the `apiClient` interceptor ends the session and the route guards redirect.
- Forms validate with zod and `zodResolver`. Use the helpers in `src/utils/validation.ts` for required fields, and `imageFile(...)` with `IMAGE_ACCEPT` from `src/utils/imageFile.ts` for file inputs (it gives the selected `File`). Type the form values with `z.output<typeof schema>`.
- All API calls go through `src/api/`; pages do not call axios directly.
- Formatting and lint are Biome's (`pnpm format`): 4-space indentation, single quotes, 120 columns. Fix lint findings rather than disabling rules; no `console.*` in `src/`.
- Loaders called from `useEffect` are `useCallback`s with their real dependencies (see `UpdateLesson.tsx`); list items use `_id` as `key`.

## Git

- git-flow: work in `feature/*` branches cut from `develop`; merge to `master` only through `release/*` or `hotfix/*`.
- **Never touch `master-legacy` or the `v-tesis` tag**: they preserve the original thesis version.
- Do not commit `.env`, `node_modules/`, `build/`, `dist/` or `coverage/`.
- Commits follow [Conventional Commits](https://www.conventionalcommits.org/): `<type>(<optional scope>): <description>`, e.g. `feat(practice): shuffle answers`, `fix(signup): show API error`, `chore(deps): upgrade react`. Types: `feat`, `fix`, `refactor`, `perf`, `test`, `docs`, `build`, `ci`, `chore`, `style`, `revert`. Breaking changes use `!` or a `BREAKING CHANGE:` footer.
- **Do not add co-authors** or attribution lines (`Co-Authored-By`, "Generated with...") to commits or PRs.

## Known pitfalls

- `VITE_API_URL` is embedded at build time: the production image needs `--build-arg VITE_API_URL=...` and a rebuild to change it.
- All code is TypeScript (`allowJs: false`); files with JSX use `.tsx`. `pnpm typecheck` checks `src/` and `cypress/` (its own `tsconfig.json`, so the Cypress globals stay out of the app). API types live in `src/types/api.ts`: references are generic (`Lesson<Module>`), since the admin endpoints populate them and `/home` does not.
- Documents loaded by a page start as `null`, not `{}`; render what needs them once they arrive.
- The package is ESM (`"type": "module"`): a CommonJS config file must use `.cjs`.
- Tailwind 4 is configured in CSS (`src/index.css`: `@theme`, `@plugin`, the `dark` variant by class); there is no `tailwind.config` or PostCSS config.
- Plain CSS outside a layer beats every Tailwind utility in Tailwind 4. Put global or component CSS inside `@layer base` or `@layer components` (see `notFoundPage.css` and the loaders).
- Styles are plain Tailwind classes in `className`. Variants that depend on props go in a class map or a small function that returns the class string (see `Alert.tsx`, `Practice.tsx`). Keep conflicting utilities (two backgrounds, two text colors) in separate branches of the condition rather than in the same string, because the order in the CSS decides which one wins, not the order in `className`.
- Import everything from `react-router` (v8 has no `react-router-dom`). Use absolute paths in `to` and `navigate()`: relative ones resolve against the route, not the URL.
- `BrowserRouter` has `useTransitions={false}` on purpose: with transitions, a state change (logging out) renders before the navigation it triggers, and the route guards redirect to the wrong page.
- The `auth` flag in `localStorage` only controls what the UI shows; the API is what enforces permissions.
- Chart.js 4 only draws what is registered: `Progress.tsx` registers `ArcElement`, `Legend`, `Title` and `Tooltip`; a new chart type needs its own elements.
- `StrictMode` runs effects twice in development (React 18+), so data loads can show two requests in the dev server; production runs them once.
- Cypress needs the API's `/api/testing/admin` route (in the API's `develop` since its PR #5, not in `v3.0.0`): the public signup only creates students.
- `src/setupTests.ts` mocks `lottie-react` (lottie-web needs a canvas, which jsdom lacks) and `window.matchMedia` (sweetalert2 uses it).
