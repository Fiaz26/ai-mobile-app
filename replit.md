# AI Digital Tools Hub

A mobile app featuring 33 AI-powered tools for SEO, writing, social media, prompts, business, and utilities — powered by OpenAI via the user's API key.

## Run & Operate

- `pnpm --filter @workspace/api-server run dev` — run the API server (port 5000)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- Required env: `DATABASE_URL` — Postgres connection string

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- API: Express 5
- DB: PostgreSQL + Drizzle ORM
- Validation: Zod (`zod/v4`), `drizzle-zod`
- API codegen: Orval (from OpenAPI spec)
- Build: esbuild (CJS bundle)

## Where things live

_Populate as you build — short repo map plus pointers to the source-of-truth file for DB schema, API contracts, theme files, etc._

## Architecture decisions

_Populate as you build — non-obvious choices a reader couldn't infer from the code (3-5 bullets)._

## Product

33 AI tools organized into 6 categories: SEO & Research, Writing & Content, Social Media, Prompts & AI, Business Tools, and Utilities. Users browse or search tools, fill in inputs, and get streaming AI-generated output. Favorites and history are persisted locally via AsyncStorage.

## Architecture decisions

- Expo mobile app (frontend) + Express API server (backend AI proxy)
- AI calls are server-side via OpenAI SDK with `OPENAI_API_KEY` secret
- Streaming responses use SSE (text/event-stream) from server → `expo/fetch` ReadableStream on mobile
- AsyncStorage used for favorites and generation history (no DB needed)
- Simple in-memory rate limiter on `/api/ai/generate` (30 req/min per IP)

## User preferences

_Populate as you build — explicit user instructions worth remembering across sessions._

## Gotchas

_Populate as you build — sharp edges, "always run X before Y" rules._

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
