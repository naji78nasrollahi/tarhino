.PHONY: help setup dev dev-web dev-api build format format-check check typecheck test db-generate db-migrate db-push db-studio hooks ci clean

help:
	@echo "Tarhino Monorepo Commands (powered by Bun + Turborepo):"
	@echo "  make setup         Install dependencies, generate Prisma client, and install git hooks"
	@echo "  make dev           Run web and api in parallel"
	@echo "  make dev-web       Run Next.js frontend only"
	@echo "  make dev-api       Run NestJS backend only"
	@echo "  make build         Build all apps and packages"
	@echo "  make format        Format all files using bun fmt"
	@echo "  make format-check  Verify formatting using bun fmt --check"
	@echo "  make typecheck     Run Bun typechecker (bun check) across workspace"
	@echo "  make check         Run format check and typecheck"
	@echo "  make test          Run Bun test suite (bun test) across workspace"
	@echo "  make db-generate   Generate Prisma Client"
	@echo "  make db-migrate    Run Prisma migrations (dev)"
	@echo "  make db-push       Push Prisma schema to database"
	@echo "  make db-studio     Open Prisma Studio"
	@echo "  make ci            Run full CI pipeline locally (check, test, build)"
	@echo "  make clean         Remove build and cache directories"

setup:
	bun install
	bun run db:generate
	bun run prepare

dev:
	bun run dev

dev-web:
	bun run dev:web

dev-api:
	bun run dev:api

build:
	bun run build

format:
	bun run format

format-check:
	bun run format:check

typecheck:
	bun run typecheck

check:
	bun run check

test:
	bun run test

db-generate:
	bun run db:generate

db-migrate:
	bun run db:migrate

db-push:
	bun run db:push

db-studio:
	bun run db:studio

hooks:
	bun run prepare

ci: check test build

clean:
	bun x turbo clean
