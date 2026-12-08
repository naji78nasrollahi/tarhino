# AGENTS.md — Tarhino Engineering & AI Agent Guide

This file provides essential project rules, architecture boundaries, and workflow instructions for AI coding agents and contributors working in the **Tarhino** monorepo.

> Detailed documentation lives in [`docs/`](./docs/README.md). Always keep `AGENTS.md` and `docs/` synchronized when architecture, conventions, or scripts change.

---

## 1. Tech Stack & Runtime

- **Package Manager, Task Runner, & Test Runner:** `bun` (`bun@1.4.5`)
- **Monorepo Orchestrator:** `turbo` (`turbo@2.11.14`)
- **Frontend (`apps/web`):** Next.js `16.5.1` (App Router, Turbopack), React `19.3.1`, Tailwind CSS v4, `shadcn/ui`
- **Backend (`apps/api`):** NestJS `12.6.3` running on Bun
- **Database (`packages/db`):** PostgreSQL + Prisma `7.10.1` (`prisma.config.ts` + `@prisma/adapter-pg`)
- **Shared Contracts (`packages/shared`):** Shared TypeScript types, API response envelopes, and helpers
- **Formatter, Typechecker, & Test Runner:** Built-in Bun tools (`bun fmt`, `bun check`, `bun test`) configured via `bunfig.toml`
- **Git Hooks:** Lefthook (`lefthook.yml`) — pre-commit (`bun fmt --staged`), pre-push (`format:check`, `typecheck`, `test`)

---

## 2. Repository Structure

```text
Tarhino/
├── apps/
│   ├── api/            # NestJS 12 backend (@tarhino/api)
│   └── web/            # Next.js 16.5 frontend (@tarhino/web)
├── packages/
│   ├── db/             # Prisma 7 schema, migrations, and client (@tarhino/db)
│   └── shared/         # Shared DTO types and helpers (@tarhino/shared)
├── docs/               # Project documentation (linked from AGENTS.md)
├── .github/workflows/  # CI/CD workflows
├── bunfig.toml         # Bun runtime, test, and native formatter ([fmt]) config
├── lefthook.yml        # Git hook definitions
├── Makefile            # Developer shortcut commands
└── turbo.json          # Turborepo task graph
```

---

## 3. Core Engineering Conventions

1. **Always use Bun (`bun` / `bunx`)** — use Bun's built-in tooling (`bun fmt`, `bun check`, `bun test`, `bun build`) and never introduce `npm`, `yarn`, `pnpm`, or external formatter/linter configs unless explicitly requested.
2. **Keep shared contracts in `@tarhino/shared`** — API response types and shared interfaces belong in `packages/shared`, imported by both `apps/api` and `apps/web`.
3. **Keep database access in `@tarhino/db`** — all Prisma models go in `packages/db/prisma/schema.prisma`. After any schema edit, run `bun run db:generate` before typechecking or building.
4. **UI & Design System Rules (`apps/web`):**
   - **Mobile-first is mandatory:** design for small touch viewports first (`100dvh`, `safe-area-inset-*`, `40px–44px` interactive touch targets, `Sheet` drawer navigation), then enhance progressively for `md:`/`lg:` screens.
   - **ChatGPT-inspired visual language:** preserve the neutral light/dark palette (`#ffffff`/`#f9f9f9` light, `#212121`/`#171717`/`#2f2f2f` dark), hairline `1px` borders, pill buttons (`rounded-full`), `24px–26px` composer/card radii, and `32px` circular primary send buttons.
   - **Use `shadcn/ui` components:** add new UI primitives to `apps/web/src/components/ui/` via `bunx shadcn add <component>` from `apps/web` and align variants with ChatGPT proportions.
   - **Custom Fonts:** fonts live in `apps/web/public/fonts/` and are configured in `apps/web/src/app/fonts.ts`.
5. **NestJS Backend Rules (`apps/api`):**
   - Keep modules domain-scoped under `apps/api/src/<module>/`.
   - Validate inputs with `ValidationPipe` (`whitelist: true`, `forbidNonWhitelisted: true`) and return errors through `GlobalExceptionFilter` (`ApiErrorResponse`).
   - Do not modify `experimentalDecorators` or `emitDecoratorMetadata` in `apps/api/tsconfig.json`.

---

## 4. Verification Checklist Before Finishing Any Task

Run these commands from the repository root (or via `make ci`):

1. `bun run db:generate` (if Prisma schema changed)
2. `bun run format:check` (`bun fmt --no-script --check`)
3. `bun run typecheck` (`bun check` across all workspaces)
4. `bun run test` (`bun test` across all workspaces)
5. `bun run build` (Full Turborepo production build)

---

## 5. Documentation Index

- [`docs/README.md`](./docs/README.md) — Documentation hub
- [`docs/architecture.md`](./docs/architecture.md) — Monorepo, API, and database architecture
- [`docs/design-system.md`](./docs/design-system.md) — ChatGPT theme tokens, mobile-first layout, shadcn/ui & fonts
- [`docs/development.md`](./docs/development.md) — Local setup, Bun, Makefile, Prisma, and Lefthook
- [`docs/ci-cd.md`](./docs/ci-cd.md) — GitHub Actions CI & git hooks
