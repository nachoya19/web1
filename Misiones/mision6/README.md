# PokéEquipo — M6 · Boss Final: Next.js

Aplicación web construida con **Next.js 16 (App Router)**, **React 19**, **TypeScript** y **Tailwind CSS v4** que consume la API pública [PokéAPI](https://pokeapi.co/api/v2/pokemon/) para explorar los 151 Pokémon de Kanto y gestionar un equipo de hasta seis integrantes con apodo opcional mediante un Route Handler propio.

## Funcionalidades principales

- **Inicio (`/`)**: presentación de la aplicación y cuadrícula de Pokémon destacados obtenida en el servidor desde PokéAPI.
- **Catálogo (`/pokemon`)**: listado paginado (24 por página) con búsqueda por nombre o número mediante `searchParams` asíncronos, estado de carga (`loading.tsx`) y límite de error (`error.tsx`).
- **Ficha dinámica (`/pokemon/[slug]`)**: metadatos dinámicos (`generateMetadata`), tipos, altura, peso, habilidades, barras de estadísticas base, manejo de Pokémon inexistente (`notFound()` + `not-found.tsx`) y formulario para añadir o quitar del equipo.
- **Mi equipo (`/pokemon/equipo`)**: gestión de hasta 6 Pokémon sin duplicados conectada al API propio `/api/equipo`.

## Arquitectura de rutas y layouts

```text
src/
├── app/
│   ├── layout.tsx                    # Layout raíz (Server Component): fuentes, cabecera, pie
│   ├── page.tsx                      # Inicio (Server Component)
│   ├── not-found.tsx                 # 404 global
│   ├── api/
│   │   └── equipo/
│   │       ├── route.ts              # Route Handler: GET y POST /api/equipo
│   │       └── [slug]/
│   │           └── route.ts          # Route Handler: GET y DELETE /api/equipo/[slug]
│   └── pokemon/
│       ├── layout.tsx                # Layout anidado: subnavegación Catálogo / Mi equipo
│       ├── error.tsx                 # Error boundary de sección
│       ├── (listado)/                # Route group para aislar loading.tsx del detalle
│       │   ├── page.tsx              # Catálogo /pokemon
│       │   └── loading.tsx           # Skeleton de carga del catálogo
│       ├── [slug]/
│       │   ├── page.tsx              # Ficha dinámica /pokemon/[slug]
│       │   ├── not-found.tsx         # 404 específico cuando notFound() se ejecuta
│       │   └── error.tsx             # Error boundary del detalle
│       └── equipo/
│           └── page.tsx              # Vista de equipo /pokemon/equipo
├── components/
│   ├── CatalogSearch.tsx             # 'use client' (buscador con useRouter)
│   ├── TeamActionForm.tsx            # 'use client' (añadir/quitar en ficha)
│   └── TeamManager.tsx               # 'use client' (sincronizar/quitar en /pokemon/equipo)
└── lib/
    ├── pokeapi.ts                    # Cliente tipado de PokéAPI y traducción de etiquetas
    └── team-store.ts                 # Almacén en memoria (globalThis) y validación
```

### Detalle clave del App Router

- **Grupo de rutas `(listado)`**: el `loading.tsx` del catálogo vive en `src/app/pokemon/(listado)/loading.tsx` para que no envuelva a `/pokemon/[slug]`. Así, cuando un Pokémon no existe y se llama a `notFound()`, Next.js devuelve un código HTTP **404 real** antes de iniciar el streaming.

## Frontera Server Components vs Client Components

Se mantienen **Server Components por defecto** para todo el renderizado, la obtención de datos desde PokéAPI (`revalidate: 3600`) y la lectura inicial del equipo en el servidor. Solo se usa `'use client'` en tres hojas interactivas:

| Componente | Motivo de `'use client'` |
| --- | --- |
| `src/components/CatalogSearch.tsx` | Usa `useState` para el input controlado y `useRouter` para navegar con `?q=`. |
| `src/components/TeamActionForm.tsx` | Gestiona el envío del formulario (`POST /api/equipo`), borrado (`DELETE /api/equipo/[slug]`) y feedback accesible (`role="alert"`, `role="status"`). |
| `src/components/TeamManager.tsx` | Gestiona los botones de sincronización (`GET /api/equipo`) y retirada de miembros (`DELETE /api/equipo/[slug]`). |
| `error.tsx` (rutas de error) | Requisito de Next.js App Router para capturar errores en cliente y ofrecer `reset()`. |

## Route Handlers propios (`/api/equipo`)

El almacenamiento en memoria vive en `src/lib/team-store.ts` usando `globalThis.__pokeTeam` (siguiendo los apuntes de la Unidad 6) para compartir la misma instancia entre Server Components y Route Handlers.

| Método | Ruta | Respuestas |
| --- | --- | --- |
| `GET` | `/api/equipo` | `200 OK` con `{ team, count, max }` |
| `POST` | `/api/equipo` | `201 Created` si es válido, `400 Bad Request` si falla validación o el equipo tiene 6 Pokémon, `409 Conflict` si el Pokémon ya está en el equipo |
| `GET` | `/api/equipo/[slug]` | `200 OK` con `{ member }` o `404 Not Found` |
| `DELETE` | `/api/equipo/[slug]` | `200 OK` tras eliminar o `404 Not Found` si no estaba en el equipo |

## Ejecución local

Requisitos: Node.js 20 o superior.

```bash
npm install
npm run dev
```

Abrir `http://localhost:3000`.

Comprobaciones de calidad y compilación:

```bash
npm run lint
npx tsc --noEmit
npm run build
```

## Despliegue

- URL de producción (Vercel): pendiente de despliegue.

## Uso de IA

Para el desarrollo de esta práctica se utilizó un agente de IA como apoyo de implementación bajo supervisión directa:

- **Instrucciones dadas**: crear una aplicación sencilla y fácil de estudiar con Next.js 16 (App Router), React 19, TypeScript y Tailwind CSS v4 conectada a PokéAPI, separada en 5 commits y sin añadir dependencias innecesarias.
- **Supervisión y decisiones corregidas**:
  1. Se verificó que `next.config.ts` no activara `cacheComponents` para mantener el modelo estándar de caché de Next.js 16 (`next: { revalidate }`) explicado en la asignatura.
  2. Se aisló `loading.tsx` dentro del grupo de rutas `(listado)` para evitar que `/pokemon/[slug]` devolviera HTTP 200 al invocar `notFound()` en slugs inexistentes.
  3. Se usó `globalThis.__pokeTeam` en `src/lib/team-store.ts` en lugar de un array de módulo para evitar copias separadas entre páginas y Route Handlers.
  4. Se validó manualmente con `npm run lint`, `tsc --noEmit`, `npm run build`, pruebas `curl` sobre el API y revisión visual en navegador en escritorio y móvil.
