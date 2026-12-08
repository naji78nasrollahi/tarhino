# Development Workflow

> Back to [Documentation Index](./README.md) | [AGENTS.md](../AGENTS.md)

## Prerequisites

- **Bun** `>= 1.4.0`
- **PostgreSQL** (local instance or Docker container for database features)
- **Make** (optional, for `Makefile` shortcuts; on Windows with MSYS2 use `mingw32-make`)

## Quick Start

```bash
cp .env.example .env
bun install
bun run db:generate
bun run prepare
bun run dev
```

Or using `Makefile`:

```bash
make setup
make dev
```

## Key Commands

| Action                               | Bun Command                                      | Make Target         |
| ------------------------------------ | ------------------------------------------------ | ------------------- |
| Start all apps                       | `bun run dev`                                    | `make dev`          |
| Start web only                       | `bun run dev:web`                                | `make dev-web`      |
| Start api only                       | `bun run dev:api`                                | `make dev-api`      |
| Format files (`bun fmt`)             | `bun run format`                                 | `make format`       |
| Check formatting (`bun fmt --check`) | `bun run format:check`                           | `make format-check` |
| Typecheck workspace (`bun check`)    | `bun run typecheck`                              | `make typecheck`    |
| Format check + Typecheck             | `bun run check`                                  | `make check`        |
| Run all tests (`bun test`)           | `bun run test`                                   | `make test`         |
| Production build                     | `bun run build`                                  | `make build`        |
| Generate Prisma Client               | `bun run db:generate`                            | `make db-generate`  |
| Run Prisma migrations                | `bun run db:migrate`                             | `make db-migrate`   |
| Full local CI check                  | `bun run check && bun run test && bun run build` | `make ci`           |

## Adding `shadcn/ui` Components

Run from `apps/web`:

```bash
cd apps/web
bunx shadcn add dialog dropdown-menu avatar
```
