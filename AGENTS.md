<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# AGENTS.md — Arkatra Engineering & AI Development Rules

## 1. Project Identity & Stack
- **Project:** Arkatra (Open-Source AI-Orchestrated Modular ERP, License: GNU AGPL-3.0).
- **Stack:** Next.js 16 (App Router, `src/`), React 19, TypeScript (strict), Tailwind CSS v4, Prisma ORM, PostgreSQL 16, Zod, `@dnd-kit`, `lucide-react`.
- **Architecture:** Schema-Driven Composable App (Domain-Driven under `src/modules/`).

## 2. Hard Financial & Database Guardrails (NEVER VIOLATE)
- **No floating-point money:** Always use `Decimal(18, 2)` in Prisma/DB and string/Decimal arithmetic in code. Never use JS `number` float for currency calculations.
- **No hard delete on posted records:** Never run `DELETE` on `POSTED` journal entries, invoices, bills, or payments. Always use `VOID` status + reversal journal entry.
- **Double-entry integrity:** Every `JournalEntry` posted MUST run inside `prisma.$transaction()` and verify `SUM(debit) === SUM(credit)`.
- **Audit trail mandatory:** Every `POST`, `APPROVE`, `REJECT`, or `VOID` action MUST write an entry to `audit_logs`.
- **Tenant isolation:** Every query MUST explicitly filter by `workspaceId`. Never query cross-tenant records.
- **RBAC enforcement:** Every mutating API route / Server Action MUST check granular permission (`resource:action`) via `roles` & `role_permissions`.

## 3. Hard AI & Modular Canvas Guardrails
- **0% runtime AI codegen:** LLM is ONLY allowed to return JSON layout/config blueprints, never executable code or raw SQL.
- **Strict Zod validation:** Every LLM response MUST be validated with `AiWorkspaceBlueprintSchema` (Zod) against the official `BLOCK_REGISTRY` enum. Unknown `blockCode` MUST be rejected (max 1 retry with Zod error feedback, then fallback to sector preset).
- **Schema versioning:** Every `PageBlock.configJson` MUST carry `schemaVersion: 1` and pass through a config migrator before rendering.
- **BYOK & Demo-friendly:** Support user-supplied `GEMINI_API_KEY` (BYOK) and cached presets so public demos run at $0 cost.

## 4. Brand & UI Rules (Arkatra Official Palette)
- **Light-mode first:** Canvas `#F6F8F7` (`arkatra-snow`), Blocks `#FFFFFF`, Borders `#E2E8E5`, Primary Anchor `#0B2B26` (`arkatra-forest`), Accent Light `#84CC16` (`arkatra-lime`), Soft Highlight `#ECFCCB` (`arkatra-mint`).
- **Keep `src/app/` thin:** Put business logic, Zod schemas, and Prisma services inside `src/modules/<domain>/`. Keep `src/app/api/` and pages strictly for routing and UI composition.