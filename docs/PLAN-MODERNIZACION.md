# Plan de modernización — Frontend Microlearning LSEC

> Estado inicial congelado en el tag `v-tesis` y la rama `master-legacy` (v3.1.4, noviembre de 2022).
>
> La API ya está modernizada en [`v3.0.0`](https://github.com/JonnathanE/api-microlearning-LSEC/releases/tag/v3.0.0). Los cambios de contrato están en su `CHANGELOG.md`. Las mejoras posteriores (refresh token, gamificación, etc.) están en `docs/PLAN-EVOLUCION.md` de la API y **quedan fuera de este plan**.

## Objetivos

1. Usar pnpm en lugar de npm.
2. Migrar de Create React App a Vite.
3. Configurar Docker para el proyecto.
4. Adaptar la aplicación al contrato de la API 3.0.
5. Actualizar las librerías.
6. Instalar TypeScript y migrar a este lenguaje.

## Punto de partida

- **Código:** 97 archivos JS/JSX (unas 6.500 líneas), con React 17 y Create React App, que está deprecado.
- **Tests:** 30 archivos de Jest con Testing Library (844 líneas), sobre todo de renderizado, sin simular la API. Además hay 6 specs de Cypress 9 que necesitan la API real.
- **Estilos:** Tailwind 3 con `twin.macro` en 30 archivos (36 usos) y 11 archivos CSS.
- **Hoy no funciona contra la API 3.0** (ver fase 4).

## Flujo de ramas

Igual que en la API: `develop` tiene el contenido de `master`. Cada fase se trabaja en una rama `feature/*` desde `develop`, con Conventional Commits. Al terminar se crea `release/4.0.0` y se publica el tag `v4.0.0`.

## Orden de las fases

El orden cambia un poco respecto a la lista de objetivos, porque cada fase necesita a la anterior:

| Fase | Contenido | Por qué en este orden |
|---|---|---|
| 0 | Línea base | Hay que saber qué tests pasan hoy para detectar regresiones. |
| 1 | pnpm y limpieza | No vale la pena migrar dependencias y páginas que no se usan. |
| 2 | Vite y Vitest | Create React App es lo que más bloquea. Vite define los comandos y variables que usa Docker. |
| 3 | Docker | Se configura una sola vez, ya sobre Vite. |
| 4 | Adaptación a la API 3.0 | Con la app funcionando de punta a punta, Cypress sirve de red de seguridad para lo que sigue. |
| 5 | Actualizar librerías | Es la fase más grande y riesgosa: requiere esa red de seguridad. |
| 6 | TypeScript | Es más fácil tipar sobre las APIs definitivas de las librerías. |
| 7 | Calidad y release | Cierre: Biome, CI y publicación. |

---

## Fase 0 — Línea base

- [x] Crear la rama `feature/pnpm` desde `develop`.
- [x] Ejecutar los 30 archivos de tests con Node 24 y anotar qué pasa y qué falla.
- [x] Comprobar que el build de Create React App funciona.
- [x] Levantar la API `v3.0.0` y anotar qué pantallas fallan.

### Resultado (noviembre de 2026, Node 24.22.1)

**Instalación:** `npm ci` falla porque `package-lock.json` no está sincronizado con `package.json` (npm 11 exige `@testing-library/dom` y otras dependencias que el lock no tiene). La línea base se tomó con `pnpm import`, que conserva las versiones resueltas del lock.

**Tests (Jest):** 17 de 30 suites pasan; 33 de 52 tests pasan. Los fallos ya existían y no dependen de la API:

| Causa | Suites |
|---|---|
| `lottie-web` usa `canvas`, que jsdom no implementa, y la suite no llega a ejecutarse | `LoginUser`, `SignUp` |
| `sweetalert2-react-content` falla en jsdom (`querySelector` de `null`) al abrir la alerta de error de la carga inicial, porque los tests no simulan la API, y el formulario no llega a renderizarse | `AddModules`, `AddLesson`, `AddMicrolearning`, `AddCard`, `UpdateModule`, `UpdateLesson`, `UpdateMicrolearning`, `UpdateCard`, `UpdateIcon` |
| El test espera textos o datos que no se renderizan sin la API | `LoginAdmin`, `Home` |

**Build:** `react-scripts build` compila con 13 advertencias de `react-hooks/exhaustive-deps`. Con `CI=true` falla, porque CRA convierte las advertencias en errores.

**API `v3.0.0`:** se repitieron con curl las peticiones del front, con los mismos datos. Todos los endpoints que usa responden según el contrato 3.0. Los fallos están en cómo el front maneja las respuestas:

| Pantalla | Qué falla |
|---|---|
| Todas las de administración y las de estudiante con sesión | Tras iniciar sesión, `userRequest` envía `Bearer undefined` hasta recargar la página, porque `requestMethods.js` lee el token al cargar el módulo. La API responde 401. |
| `SignUp` | Lee `data.message`, así que no muestra el error de la API. El mínimo de la contraseña ahora es 8. |
| `AddModules` y `UpdateModule` | Un duplicado ahora es 409: se muestra el mensaje genérico en lugar del de duplicado. |
| `ShowModules` y `ShowLessons` | Borrar con contenido responde 409 y se muestra un mensaje genérico. |
| `ShowLessons`, `ViewLesson`, `UpdateIcon` y `Section` | El ícono por `/lesson/icon/:id` sigue funcionando gracias a la redirección 302, pero hay que pasar a `icon_url`. |
| Cypress | `signup` con `roles` crea un estudiante, así que los specs de administración no pueden iniciar sesión como admin (403). |

## Fase 1 — pnpm y limpieza

### pnpm
- [x] `pnpm import`, borrar `package-lock.json` y fijar `packageManager`.
- [x] Declarar en `allowBuilds` los paquetes con scripts de instalación: `cypress` sí, `core-js` y `core-js-pure` no (solo muestran un mensaje).

### Código sin uso
- [x] Páginas sin ruta: `pages/LearningCapsule`, `pages/Practice` y `pages/UpdateUser`. Las rutas usan `LearningCapsuleAll` y `PracticeAll`. Conservar el historial en `v-tesis`.
- [x] `getLearnContent` y `getCards` paginados de `apiCallsUser.js`, si dejan de usarse junto con esas páginas.
- [x] `src/i18n/`, `reportWebVitals.js` y componentes sin referencias. Comprobar cada uno antes de borrarlo. Se calculó qué archivos no son alcanzables desde `src/index.js` y se borraron además `components/Navigation`, `components/NavigationAdmin` (con sus tests), `components/card/KnowledgeCard.jsx` (importaba un CSS que no existe), 5 CSS, 3 animaciones y 3 SVG sin uso.

### Dependencias a eliminar
| Paquete | Motivo |
|---|---|
| `@material-ui/core` | No se importa. Convive con `@mui/material`. |
| `css-what`, `dotenv` | No se importan. |
| `web-vitals` | Solo lo usa `reportWebVitals.js`. |
| `reactstrap` | Solo lo usa `pages/Practice`, que no tiene ruta. |

`chart.js` no se importa directamente, pero **no se elimina**: es requerido por `react-chartjs-2`.

- [x] Dependencias eliminadas. Tras la fase 1, tests y build quedan igual que en la línea base (sin las 2 suites borradas: 15 de 28 pasan).

## Fase 2 — Vite y Vitest

Node 26 en `engines` y `.nvmrc`, igual que la API.

- [x] Instalar `vite` y `@vitejs/plugin-react`, y crear `vite.config.ts`.
- [x] Mover `public/index.html` a la raíz y quitar `%PUBLIC_URL%`.
- [x] Renombrar a `.jsx` todos los `.js` que contengan JSX. Vite no los procesa de otra forma.
- [x] `REACT_APP_API_URL` → `VITE_API_URL` y `process.env` → `import.meta.env`. Solo se usa en `src/config.js`. Crear `.env.example`.
- [x] Mantener el puerto 3000, que es el que esperan Cypress y `CORS_ORIGINS` de la API.
- [x] `build/` → `dist/` en `.gitignore`.
- [x] Mantener `twin.macro` temporalmente con `babel-plugin-macros` en el plugin de React, hasta eliminarlo en la fase 5.
- [x] Migrar los tests a **Vitest** con `jsdom`: `jest.*` → `vi.*`, `setupTests.js` y `@testing-library/jest-dom/vitest`.
- [x] Quitar `react-scripts` y `eslintConfig`.
- [x] Metadatos heredados de la plantilla: `manifest.json` ("Create React App Sample") y la descripción de `index.html`.

**Criterio de cierre:** `pnpm dev` y `pnpm build` funcionan, y los tests pasan igual que en la línea base.

### Resultado
- Vite 8, `@vitejs/plugin-react` 6 y Vitest 5 con `jsdom`. Vitest pasa los mismos tests que Jest: 15 de 28 suites, con los mismos 19 tests fallando.
- `@vitejs/plugin-react` 6 ya no incluye Babel: `twin.macro` funciona con `@rolldown/plugin-babel`, Babel 7 y `babel-plugin-macros`, y lee `tailwind.config.cjs`.
- El paquete pasa a ESM (`"type": "module"`), así que las configuraciones CommonJS se renombran a `.cjs`, incluido el plugin de Cypress.
- No hizo falta cambiar `jest.*` por `vi.*`: los tests no los usan. Vitest corre con `globals: true`.
- El `@import` de la fuente DM Sans estaba después de las directivas de Tailwind y no se aplicaba; ahora va primero.
- Se eliminan los íconos de la plantilla de CRA (`favicon.ico`, `logo192.png`, `logo512.png`); el `apple-touch-icon` usa `logo_lsec192.png`.
- El bundle pesa 1,4 MB (366 kB comprimido). La carga diferida de rutas está en la fase 7.



## Fase 3 — Docker

- [x] `Dockerfile` multi-stage:
  - `dev`: Vite con todas las dependencias.
  - `build`: compila con `VITE_API_URL` como `ARG`, porque Vite lo incrusta al compilar.
  - `prod`: `nginx` sin privilegios sirviendo `dist/`, con fallback a `index.html` para las rutas del cliente, compresión y caché de los assets.
- [x] `docker-compose.yml` con el servicio `web`, hot reload y `host: true` en Vite. La API se levanta desde su propio repositorio y se accede en `localhost:5000`.
- [x] `.dockerignore`.
- [x] Probar la imagen de producción: recargar una ruta interna como `/learn/progress` no debe dar 404.

**Nota:** con la imagen de producción, cambiar la URL de la API requiere recompilar.

### Resultado
- `dev` y `build` parten de una etapa `base` con `node:26-alpine`, pnpm 12 y usuario `node`. El binario de Cypress no se instala en la imagen.
- `dev` arranca con `pnpm dev --host 0.0.0.0` en lugar de fijar `host: true` en `vite.config.ts`, para que fuera de Docker el servidor no se exponga a la red. El hot reload funciona con `src/`, `public/` e `index.html` montados.
- `prod` usa `nginxinc/nginx-unprivileged:1.30-alpine` (usuario 101, puerto 8080, 93 MB) con `nginx.conf`: fallback a `index.html`, gzip, caché inmutable en `/assets/`, `no-cache` en `index.html`, 404 para assets que no existen y `server_tokens off`.
- `docker-compose.yml` tiene el servicio `web` (puerto 3000) y `web-prod` en el perfil `prod` (puerto 8080).
- Comprobado: `/learn/progress` y `/admin/dashboard` responden 200 en la imagen de producción, y `--build-arg VITE_API_URL` cambia la URL incrustada.

## Fase 4 — Adaptación a la API 3.0

### Contrato

Local: `VITE_API_URL=http://localhost:5000/api` y `CORS_ORIGINS=http://localhost:3000` en la API.

| Dónde | Cambio |
|---|---|
| `SignUp` | Leer `data.error` en lugar de `data.message`. |
| `AddModules` y `UpdateModule` | Un duplicado ahora es 409, no 400. Mostrar el mensaje de la API. |
| `SignUp` y formularios de contraseña | Mínimo de 8 caracteres. |
| `ShowModules` y `ShowLessons` | Mostrar `data.error` cuando el borrado responde 409 por tener contenido. |
| `AddLesson` y similares | Quitar las comprobaciones de `data.error` en respuestas correctas: axios ya lanza una excepción ante un error. |
| Formularios con archivos | Solo PNG, JPEG, GIF y WEBP. Ícono: 1 MB. Resto: 10 MB. Mostrar el error 413. |
| `ShowLessons`, `ViewLesson`, `UpdateIcon` y `Section` | Usar `lesson.icon_url?.url` en lugar de `/lesson/icon/:id` y unificar `url_buffer` y `url` en `ShowImage`. |
| `LoginAdmin` | Mostrar el mensaje de la API. Un usuario sin rol de admin ahora responde 403. |
| Lecciones sin contenido | Comprobar el estado vacío. Con paginación, la API responde 404. |

### Autenticación centralizada
Hoy `requestMethods.js` lee el token una sola vez, al cargar el módulo, así que tras iniciar sesión puede quedar desactualizado hasta recargar. Además, cuatro pantallas pasan `auth.user.token` a mano y repiten el manejo del 401.

- [x] Un solo cliente HTTP con un interceptor que lee el token en cada petición.
- [x] Un interceptor que, ante un 401, cierra la sesión y redirige, reemplazando el código repetido.
- [x] Quitar el parámetro `token` de `getCompleteLearn` y `addCompleteLearn`.
- [x] Un único módulo de sesión para leer y guardar el token. Cuando llegue el refresh token (plan de evolución), solo cambiará este módulo.
- [x] Sigue en `localStorage` durante este plan. La cookie llega con el plan de evolución.

### Respuestas aleatorias
Hoy `PracticeAll` siempre muestra la respuesta correcta primero.

- [x] Mezclar las respuestas con Fisher-Yates, una vez por tarjeta (`useMemo`), para que no cambien de lugar al seleccionar.
- [x] Es la solución inmediata. La corrección en el servidor está en el plan de evolución.

### Cypress como red de seguridad
- [x] Actualizar a la última versión: `cypress.json` → `cypress.config.ts` e `integration/*.spec.js` → `e2e/*.cy.js`.
- [x] `baseUrl` y `Cypress.env` en lugar de `localhost` escrito en cada spec.
- [x] Contraseñas de 8 caracteres o más.
- [x] **Requiere un cambio en la API:** los specs crean admins con `signup` y `roles`, que ya no funciona. Agregar a `/api/testing`, solo con `NODE_ENV=test`, un endpoint para crear admins.
- [x] Cloudinary: decidir entre credenciales de prueba o simular la subida en el entorno de test de la API.

**Criterio de cierre:** los flujos de estudiante y administrador funcionan contra la API 3.0, y los 6 specs pasan.

### Resultado
- `src/auth/session.js` es el único módulo que lee y escribe la sesión. `requestMethods.js` exporta un solo cliente, `apiClient`, que lee el token en cada petición.
- Un 401 en una petición **con token** cierra la sesión y los guardas de ruta redirigen al inicio de sesión, con un aviso de sesión expirada. Un 401 sin token (contraseña incorrecta) lo maneja la pantalla.
- `src/api/errors.js` (`apiErrorMessage`) muestra `data.error` en todas las pantallas, con un mensaje propio para un 413 sin cuerpo. `LoginAdmin` muestra el 403 de la API.
- `src/utils/imageFile.js` valida tipo y tamaño de los archivos con los mismos límites que la API (ícono: 1.000.000 bytes; resto: 10 MiB) y limita `accept` a PNG, JPEG, GIF y WEBP.
- Errores previos corregidos: `UpdateModule` mostraba "¡Guardado!" cuando fallaba y `AddLesson` mostraba los datos del formulario como error.
- No había comprobaciones de `data.error` en respuestas correctas que quitar. El front no usa los endpoints paginados, así que una lección sin contenido responde `[]` y se ve el estado vacío.
- `UpdateIcon` recarga la lección tras guardar, para mostrar el nuevo `icon_url`.
- Tests: 20 de 32 suites pasan (las 4 nuevas y `UpdateIcon`, que dejó de romperse sin lección); los 18 tests que fallan son de la línea base.
- **Cypress 16**: `cypress.config.ts`, specs en `cypress/e2e/*.cy.js`, `baseUrl` y `apiUrl` en la configuración. Cypress 16 eliminó `Cypress.env()`: `apiUrl` se lee con `Cypress.expose()`. `cypress-file-upload` se reemplaza por `selectFile`, y el ícono SVG por un PNG (la API ya no acepta SVG). Se borraron las fixtures de la plantilla.
- Los specs ya no coincidían con la UI desde el rediseño de julio de 2022 (textos y `data-testid` que no existen). Ahora visitan las rutas directamente y usan selectores por `name` y por texto. Se agregaron casos: contraseña corta, 403 de un estudiante en `LoginAdmin`, sesión expirada, terminar una lección y respuestas de la práctica.
- **Cambios en la API** (rama `feature/e2e-testing`): con `NODE_ENV=test`, `POST /api/testing/admin` crea un usuario con todos los roles, y las subidas no llegan a Cloudinary (devuelven una imagen de marcador). `NODE_ENV=test PORT=5000 docker compose up -d` la levanta en ese modo.
- **58 de 58 tests de Cypress pasan** contra `pnpm build && pnpm preview`. Contra `pnpm dev` el navegador deja de cargar páginas tras unos 10 tests en el mismo spec, por la cantidad de módulos que sirve Vite en desarrollo: los E2E se corren contra el build.
- Comprobado con Playwright contra la API `v3.0.0`: registro y validación de contraseña, error de correo duplicado, completar una lección justo después de registrarse, progreso, respuestas mezcladas, token expirado, 403 de `LoginAdmin`, 409 al crear un módulo duplicado y al borrar uno con lecciones, e íconos desde `icon_url`.

## Fase 5 — Actualizar librerías

Una librería por commit, con tests y Cypress en verde entre cada una. Las versiones son las últimas disponibles en noviembre de 2026; hay que revisar su guía de migración al implementar.

| Paquete | Actual | Destino | Impacto |
|---|---|---|---|
| `react`, `react-dom` | 17 | 19 | `ReactDOM.render` → `createRoot`. `StrictMode` ejecuta efectos dos veces en desarrollo. |
| `react-router-dom` | 5 | `react-router` 8 | **68 archivos.** `Switch` → `Routes`, `Redirect` → `Navigate`, `useHistory` → `useNavigate` y guardas de ruta como componentes contenedores. |
| `react-query` | 3 | `@tanstack/react-query` 5 | **17 archivos, 57 usos.** Sintaxis de objeto, y `keepPreviousData` → `placeholderData`. |
| `tailwindcss` | 3 | 4 | `@tailwindcss/vite`, y configuración en CSS o con `@config`. Revisar el modo oscuro por clase, `@tailwindcss/forms` y los colores `bookmark-*`. |
| `twin.macro` | 2 | **Eliminar** | **30 archivos.** Reemplazar por clases de Tailwind. Quita un paso de Babel. |
| `@mui/material`, `@emotion/*` | 5 | **Eliminar** | Solo se usan `Backdrop`, `CircularProgress`, `ClickAwayListener` y `LinearProgress`, que son fáciles de reemplazar con Tailwind. |
| `yup` | 0.32 | **`zod` 4** | **15 formularios.** Igual que en la API. |
| `react-hook-form`, `@hookform/resolvers` | 7, 2 | últimas | Revisar los resolvers para zod 4. |
| `chart.js`, `react-chartjs-2` | 3, 3 | 4, 5 | Requiere registrar los componentes de forma explícita (`Chart.register`). |
| `axios` | 0.21 | última | Tiene vulnerabilidades conocidas en versiones antiguas. |
| `sweetalert2`, `sweetalert2-react-content` | 11, 4 | últimas | **25 archivos.** Conviene centralizarlo en un helper de avisos. |
| `react-icons`, `lottie-react` | 4, 2 | últimas | Bajo impacto. |
| Testing Library | 11, 12 | últimas | Bajo impacto. |

Orden sugerido: quitar `twin.macro` → Tailwind 4 → quitar MUI → React 19 → React Router → TanStack Query → zod → el resto.

- [x] Quitar `twin.macro`, `babel-plugin-macros`, `@rolldown/plugin-babel` y `@babel/core`. Vite ya no pasa `src/` por Babel.
- [x] Tailwind 4, con `@tailwindcss/vite` y la configuración en `src/index.css`.
- [x] Quitar MUI y `@emotion/*`: `Backdrops` con Tailwind y un spinner SVG, `ProgressBar` en lugar de los dos `BorderLinearProgress` y el hook `useClickAway` en lugar de `ClickAwayListener`.
- [x] React 19 con `createRoot`. Arrastra `@testing-library/react` 16 (con `@testing-library/dom` 10, ahora en `devDependencies`), `sweetalert2-react-content` 5, `chart.js` 4 + `react-chartjs-2` 6 (con `ChartJS.register`) y versiones menores de `react-hook-form`, `lottie-react`, `react-router-dom` 5.3 y `react-query` 3.39. Se quitó `@testing-library/user-event`, que no usaba ningún test. `react-query` 3 declara React 18 como máximo: funciona, y se reemplaza en su paso.
- [x] React Router 8 (`react-router`; v8 eliminó `react-router-dom`), en modo declarativo. `Switch` → `Routes` con `element`, los guardias pasan a envolver la página (`<PrivateRouteAdmin><DashBoard /></PrivateRouteAdmin>`) y redirigen con `<Navigate replace>`, `useHistory` → `useNavigate`, `Redirect` → `Navigate` y `NavLink exact` → `end`. `Section` usaba rutas relativas (`learn/...`) que en v6+ se resuelven contra la ruta y no contra la URL: ahora son absolutas. Los enlaces de cerrar sesión apuntan a `/` (antes `to=''`), y `BrowserRouter` lleva `useTransitions={false}`: con transiciones, al cerrar sesión la página privada se volvía a renderizar antes de navegar y su guardia mandaba a `/signin`.
- [x] TanStack Query 5: `useQuery({ queryKey, queryFn })`, `invalidateQueries({ queryKey })` y `keepPreviousData` → `placeholderData: keepPreviousData`. `ShowUsers` usaba la clave `["modules"]`, la misma que `ShowModules`, y las dos listas compartían caché: ahora es `["users"]`.
- [x] zod 4 en lugar de yup, con `@hookform/resolvers` 7. Ayudantes en `src/utils/validation.js` (`requiredString`, `requiredEmail`, `positiveInteger`) que imitan a yup: un campo vacío o sin elegir muestra el mensaje de requerido, y el formato del correo solo se revisa si hay texto. El número de módulo vacío mostraba el error en inglés de yup (`number must be a number type...`): ahora muestra el mensaje del campo. `LoginAdmin` también mostraba en inglés el error de correo inválido.
- [x] El resto: `axios` 1, `sweetalert2` 11.26, `react-icons` 5 y `lottie-react` 3 (`react-hook-form`, `chart.js` y Testing Library se actualizaron con React 19). `lottie-react` 3 cambió el hook `useLottie` por el componente `<Lottie src autoplay loop>`; la animación ocupa la misma caja que antes. También se actualizaron dependencias transitivas viejas del lock (`cross-spawn` en Cypress y `@babel/runtime` en Testing Library): `pnpm audit` queda sin vulnerabilidades.
- [x] Centralizar `sweetalert2` en `src/utils/alerts.ts` (se decidió mantenerlo; ver "Avisos" al final del plan). Las páginas ya no lo importan, y se quitó `sweetalert2-react-content`: los títulos con `<p>` pasaron a texto. Las confirmaciones muestran "Cancelar" en vez de "Cancel". Los tests de componentes con alertas ya no fallan por `sweetalert2-react-content`; siguen fallando por los botones "Regresar" comentados y otros textos que no se renderizan sin la API. `setupTests.ts` simula `window.matchMedia`, que jsdom no tiene y sweetalert2 usa para dibujar los iconos.

**Resultado de la fase 5:** todas las librerías en su última versión, sin `twin.macro`, MUI, Babel, PostCSS ni yup. Los 58 specs de Cypress pasan después de cada paso. En Vitest siguen fallando los mismos 18 tests de la línea base, y se agregaron 9 tests nuevos (`ProgressBar`, `useClickAway`, `validation`). Un cambio de comportamiento que vale la pena revisar a mano: al cerrar sesión ahora se navega explícitamente a `/`.

**`twin.macro`:** los 77 componentes `tw.tag` se reemplazaron por el elemento con su `className`, y los 14 `styled` con props por mapas de clases o funciones que devuelven la clase. Se comparó el estilo computado de todos los elementos en 22 rutas (escritorio y móvil, claro y oscuro) contra `develop`: es idéntico salvo dos cambios. `shadow-md` en `ShowMicrolearning` ahora usa los valores del Tailwind del proyecto y no los del Tailwind interno de twin, y el menú móvil ahora tiene el fondo `bg-white/70` que pretendía (la clase tenía una errata, `bg-withe/70`).

**Tailwind 4:** se usó `@tailwindcss/upgrade` (renombra clases como `shadow-sm` → `shadow-xs` y `flex-shrink-0` → `shrink-0`, y pasa `tailwind.config.cjs` a `@theme`) y se cambió PostCSS por `@tailwindcss/vite`. Ajustes a mano, comprobados con la misma comparación de estilos contra el commit anterior:

- El CSS sin capa le gana a cualquier utilidad en Tailwind 4. El reset `*` de `index.css` se quitó (preflight ya lo hace) y `notFoundPage.css` y los loaders pasaron a `@layer base` y `@layer components`. Las reglas globales de `notFoundPage.css` siguen aplicando a toda la app, como antes.
- De `notFoundPage.css` se quitaron los márgenes de `body` y `h2`: en Tailwind 3 el preflight siempre los anulaba, y en Tailwind 4 empezarían a aplicarse.
- El preflight de Tailwind 4 quita el estilo del botón de `input[type=file]` y pone `cursor: default` en los botones: se restauraron los dos en `index.css`.
- `ring-opacity-5` → `ring-black/5`.

Diferencias que quedan: la paleta de Tailwind 4 está en `oklch` y cambia los colores de forma casi imperceptible, el botón de archivo mide 2 px menos, y los `select` (que tenían `type='text'` por error) ahora reservan el espacio de la flecha, porque el plugin de formularios usa `:where()`.

## Fase 6 — TypeScript

En el frontend se puede migrar por partes, con `allowJs` activo durante la transición.

- [x] `tsconfig.json` con `strict`, `noUncheckedIndexedAccess`, `verbatimModuleSyntax` y `jsx: react-jsx`.
- [x] Tipos del contrato de la API en `src/types/api.ts`: `User`, `Module`, `Lesson`, `Microlearning`, `Card`, `Asset`, `Paginated<T>` y `ApiError`.
- [x] Migrar de abajo hacia arriba: `config` → `api` → `auth` → `hook` → `components` → `pages` → `routes`.
- [x] Inferir los tipos de los formularios desde zod (`z.infer`).
- [x] Migrar los tests y los specs de Cypress.
- [x] Al terminar, `allowJs: false`: no debe quedar ningún `.js` ni `.jsx` en `src/`.

## Fase 7 — Calidad y release

- [x] Biome con la misma configuración que la API (`pnpm lint`, `pnpm format`).
- [x] CI en GitHub Actions: lint, `typecheck`, build y tests. Cypress necesita la API y MongoDB; evaluar si corre en cada PR o solo en `develop`.
- [x] Carga diferida de las rutas de administración con `React.lazy`, para reducir el bundle inicial.
- [x] Quitar los `console.log` que quedan (5 archivos).
- [x] Corregir nombres con errores: `UpsateLesson.test.js`, `UserDropsown.jsx`, etc.
- [x] README: requisitos, Docker, pnpm y variables. Sección "About this version" con enlaces a `master-legacy` y `v-tesis`. **Quitar el enlace a la demo**, igual que en la API.
- [x] `release/4.0.0`, tag `v4.0.0` y GitHub Releases para `v4.0.0` y `v-tesis`.

### Resultado
- **Biome 2.6.4** con la configuración de la API, más `jsxQuoteStyle: single` (el JSX ya usaba comillas simples), las directivas de Tailwind en el CSS y `noConsole`. Excluye las animaciones de Lottie y los SVG de `src/img`. El formateo y el orden de los imports van en commits propios.
- Los ~130 avisos del lint se corrigieron en el código en lugar de desactivar reglas:
  - `type='button'` en los 24 botones que no están en un formulario, y cada `<label>` asociada a su campo con `htmlFor` e `id`.
  - Los efectos que cargan datos declaran sus dependencias: los loaders usan `useCallback` y leen el id de la ruta, en lugar de recibirlo con `!`. Si el id de la URL cambia, la página vuelve a cargar los datos.
  - Las listas usan `_id` como `key` en lugar del índice.
  - El interruptor de tema y la casilla de cada lección en `/learn` pasan de `div` con `onClick` a `button`, accesibles con teclado. Se comparó el estilo computado contra `develop`: misma posición y tamaño; ahora muestran el cursor de enlace.
- Los dos `console.log` que quedaban muestran el error: `Progress` con un aviso (salvo un 401, que maneja el cliente) y `Section` con un mensaje en el módulo.
- Renombrados: `UserDropsown` → `UserDropdown`, `UpsateLesson.test` → `UpdateLesson.test`, `Signup` → `SignUp`, y las carpetas `AddModules` → `AddModule`, `LearningCapsuleAll` → `LearningCapsule` y `PracticeAll` → `Practice` (las versiones sin "All" se borraron en la fase 1). También identificadores (`previusObjectUrl`, `clicKLesson`, `setCopleteLesson`, `allLesons`...) y textos visibles: "Restpuesta", "Correo electrótrico", "Título del Microcontenio" y "Título de la Cápsulas".
- **Carga diferida de todas las páginas** menos la landing, con el loader como `fallback`. Así también salen del bundle inicial las animaciones de Lottie y Chart.js. Bundle inicial: de 1.533 kB (403 kB comprimido) a 458 kB (143 kB), y desaparece el aviso de Vite por tamaño.
- **Tests de la línea base:** los 18 que fallaban se actualizaron a la UI actual. Buscaban botones "Regresar" que estaban comentados desde el rediseño (se borró ese código muerto), textos que cambiaron (`Email` → `Correo electrónico`) y textos de `UpdateIcon`/`UpdateGif`/`UpdateImage`, que solo aparecen con datos y tienen sus propios tests. `lottie-react` se simula en `setupTests.ts`, porque jsdom no tiene `canvas`. CP07 escribía en el campo del correo en vez del de la contraseña. **72 de 72 pasan**, también sin la API.
- **CI** (`.github/workflows/ci.yml`): un job `quality` (lint, `typecheck`, build y Vitest, sin descargar Cypress) y un job `e2e` que corre en cada push y PR, porque tarda unos 2 minutos. Levanta MongoDB como servicio, clona la API en `develop` (la ruta `/api/testing/admin` todavía no está en una release), la arranca con `NODE_ENV=test` y corre Cypress contra `pnpm preview`. Los pasos se probaron en local: 58 de 58. Cuando la API publique una versión con el modo de test, conviene fijar esa versión en lugar de `develop`.
- `pnpm audit`: sin vulnerabilidades.
- Los comandos de Cypress que preparan datos (`createLesson`, `createMicro`, `createCard`) usan la API en lugar de los formularios, que tienen sus propios specs: los specs pasan de 2:00 a 1:06 en CI y el job `e2e` de 3m13s a 2m29s.
- **Release 4.0.0** (12 de diciembre de 2026): `CHANGELOG.md`, versión en `package.json`, tag `v4.0.0` y GitHub Releases para `v4.0.0` y `v-tesis`.

## Decisiones a confirmar

| Tema | Recomendación | Alternativa |
|---|---|---|
| E2E | Mantener Cypress, porque ya hay 6 specs | Migrar a Playwright |
| Avisos (`sweetalert2`) | Mantenerlo y centralizarlo (**decidido**, hecho en la fase 5) | Reemplazarlo por un sistema propio de toasts |
| Estructura | Mantener `pages` y `components` en este plan | Organizar por funcionalidad, cuando la API pase a módulos |

## Criterios de terminado

- `docker compose up` levanta el frontend sin pasos manuales, salvo crear el `.env`.
- `pnpm test`, `pnpm typecheck`, `pnpm lint` y `pnpm build` pasan en local y en CI.
- Los specs de Cypress pasan contra la API `v3.0.0` (más el endpoint de testing).
- No hay vulnerabilidades altas en `pnpm audit`.
- El README está actualizado y sin el enlace a la demo.
