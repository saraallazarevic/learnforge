# LearnForge — Claude Code Rules

## What we're building

An LMS platform for AI-powered course generation, assessment, and learner tracking.
Teacher (manager) creates projects, assigns to students (learners), tracks progress.
Directly mirrors TeachersAI domain: assessment, feedback, school admin.

## Stack

- Next.js 15 App Router, TypeScript strict, Tailwind v4
- Postgres + Drizzle ORM (coming)
- Anthropic API with streaming (coming)
- Vitest for unit tests, Playwright for e2e (coming)

## Code rules — non-negotiable

- TypeScript strict. No `any`. No `as X` unless unavoidable, then comment why.
- Every function has explicit return type.
- Components go in `src/components/`, one file per component.
- Server components by default. Add `"use client"` only when needed, comment why.
- No component over 150 lines. Split before it gets there.
- No business logic in components. Logic goes in `lib/` or server actions.

## File structure

src/
app/ # routes only, minimal logic
components/ # UI components, one per file
lib/ # business logic, utilities
types/ # shared TypeScript types
server/ # server actions, db queries

## How to work with me

- One task at a time. Finish and verify before next.
- After every change: check TypeScript compiles, check lint passes.
- Never generate placeholder data in production code. Use proper types.
- When stuck, stop and ask. Don't guess and generate.

## Commands

- `npm run dev` — start dev server
- `npm run build` — production build
- `npm run lint` — ESLint
- `npm run typecheck` — tsc --noEmit

## Current status

- [x] Project setup
- [x] CLAUDE.md
- [x] TypeScript types
- [x] Mock data
- [x] Teacher dashboard (stats, project list, detail)
- [x] AI course generation (mock response)
- [x] localStorage persistence + useProjects hook
- [x] Learner flow
- [x] Quiz engine
- [ ] Auth (NextAuth)
- [ ] Database schema (Drizzle + Postgres)

https://github.com/saraallazarevic/learnforge.git
