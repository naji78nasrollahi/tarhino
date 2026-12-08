# Architecture Overview

> Back to [Documentation Index](./README.md) | [AGENTS.md](../AGENTS.md)

## Monorepo Layout

Tarhino uses **Bun workspaces** orchestrated by **Turborepo** (`turbo.json`).

| Workspace         | Package Name      | Purpose                                                      |
| ----------------- | ----------------- | ------------------------------------------------------------ |
| `apps/web`        | `@tarhino/web`    | Next.js 16.5 App Router frontend (mobile-first, `shadcn/ui`) |
| `apps/api`        | `@tarhino/api`    | NestJS 12 backend API running on Bun                         |
| `packages/db`     | `@tarhino/db`     | Prisma 7 schema, migrations, and `@prisma/adapter-pg` client |
| `packages/shared` | `@tarhino/shared` | Shared TypeScript types, API contracts, and pure utilities   |

## Task Dependency Graph (`turbo.json`)

- `db:generate` runs before `build`, `dev`, `typecheck`, and `test` across dependent workspaces (`^db:generate`).
- `build` runs upstream package builds first (`^build`).
- `dev` runs persistently without caching for `apps/web` (`:3000`) and `apps/api` (`:4000`).

## Backend (`apps/api`)

- Prefix: all HTTP routes are served under `/api` (e.g., `GET /api/health`).
- Swagger/OpenAPI: available in non-production environments at `/api/docs`.
- Validation & Errors: global `ValidationPipe` and `GlobalExceptionFilter` standardize responses to `ApiErrorResponse` from `@tarhino/shared`.
- Database: `PrismaModule` is `@Global()`, exposing `PrismaService` backed by `@tarhino/db`.

## Database (`packages/db`)

Prisma 7 separates schema definition from connection configuration:

- `packages/db/prisma/schema.prisma` defines models and the `prisma-client-js` generator (`src/generated/prisma`).
- `packages/db/prisma.config.ts` loads `.env` and provides `datasource.url`.
- `packages/db/src/index.ts` initializes `PrismaClient` using `PrismaPg` (`@prisma/adapter-pg`).
