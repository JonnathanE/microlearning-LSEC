# Changelog

## 4.0.0 (2026-12-12)

Primera versión modernizada del frontend. La versión original de la tesis (3.1.4) se conserva en el tag `v-tesis` y la rama `master-legacy`.

> **Requiere la API [`v3.0.0`](https://github.com/JonnathanE/api-microlearning-LSEC/releases/tag/v3.0.0)** o posterior. No funciona contra la API de la tesis.

### Plataforma

- Node 26 y pnpm en lugar de npm; Vite 8 en lugar de Create React App. La URL de la API se configura con `VITE_API_URL` (antes `REACT_APP_API_URL`).
- TypeScript estricto en todo el código, con los tipos del contrato de la API en `src/types/api.ts`.
- Docker: servidor de desarrollo con recarga en caliente e imagen de producción con nginx.
- React 19, React Router 8, TanStack Query 5, Tailwind 4 (sin MUI ni `twin.macro`), react-hook-form con zod 4, Chart.js 4 y axios 1.

### Funcionalidad

- Adaptado al contrato de la API 3.0: errores `{ error, code }`, códigos 201/204/404/409, contraseñas de al menos 8 caracteres y límites de tamaño y tipo de las imágenes.
- La sesión vive en un solo módulo: un 401 la cierra y redirige al inicio de sesión.
- Avisos y confirmaciones centralizados, con los mensajes que envía la API.
- Formularios validados con zod; cada etiqueta está asociada a su campo.
- Las páginas se cargan bajo demanda: el bundle inicial baja de 1.533 kB a 458 kB.
- Se corrigieron textos con errores ("Restpuesta", "Correo electrótrico"...). El README ya no enlaza la demo, que dejó de existir.

### Calidad

- Vitest y Testing Library (72 tests), Cypress 16 (58 specs) contra la API en modo test, y Biome para lint y formato.
- CI en GitHub Actions en cada push y PR: lint, tipos, build, tests unitarios y e2e.
- `pnpm audit` sin vulnerabilidades.
