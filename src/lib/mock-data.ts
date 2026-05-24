export const mockDocs = {
  summary: `# Project Intelligence Brief

**NovaCart** is a production-ready commerce platform. DocuMind AI analyzed **142 files** across **18,420 lines** and detected a server-first Next.js 14 architecture with Stripe, Auth.js, Drizzle, and PostgreSQL.

## At a glance

| Signal | Detected value |
| --- | --- |
| Project | NovaCart |
| Type | Full-stack web application |
| Primary language | TypeScript (78%) |
| Framework | Next.js 14 App Router |
| Database | PostgreSQL + Drizzle ORM |
| Payments | Stripe Checkout + webhooks |
| Auth | Auth.js with OAuth and magic links |
| Deployment target | Vercel Edge |

## What it does

NovaCart powers a storefront, cart, checkout, and admin operations console. Server Components read directly from the database, server actions handle mutation paths, and Stripe webhooks reconcile order state.

## Key takeaways

- Strong type safety across schema, actions, and UI contracts.
- Clean route grouping keeps storefront and admin areas easy to navigate.
- Critical payment and role paths need stronger integration coverage.
- Public mutation routes should add rate limiting before scale.

## Recommended next steps

1. Add Playwright coverage for checkout and admin access.
2. Introduce rate limits on cart and checkout mutation endpoints.
3. Expand the admin role model into scoped RBAC.
4. Add a contributor map for onboarding new engineers.`,
  readme: `# NovaCart

> A modern, full-stack ecommerce platform built with **Next.js 14**, **TypeScript**, and **PostgreSQL**.

NovaCart includes a public storefront, authenticated checkout, Stripe order processing, and an admin analytics console.

## Features

- Server Components and streaming with the Next.js App Router
- Cart and checkout flow powered by Stripe
- Auth.js authentication with Google, GitHub, and email magic links
- PostgreSQL and Drizzle ORM with type-safe migrations
- Admin dashboard with sales analytics and inventory controls

## Tech stack

| Layer | Tech |
| --- | --- |
| Framework | Next.js 14 App Router |
| Language | TypeScript |
| Styling | Tailwind CSS + shadcn/ui |
| Database | PostgreSQL + Drizzle |
| Payments | Stripe |

## Quick start

\`\`\`bash
git clone https://github.com/your-org/novacart.git
cd novacart
pnpm install
cp .env.example .env
pnpm db:migrate
pnpm dev
\`\`\`

Visit \`http://localhost:3000\` to run the app locally.`,
  apis: `# API Reference

All endpoints live under \`/api\` and return JSON. Authenticated routes require a valid session cookie.

## \`GET /api/products\`

List all products with pagination.

**Query parameters**

- \`page\`: number, default 1
- \`limit\`: number, default 24
- \`category\`: string, optional

**Response**

\`\`\`json
{ "items": [], "total": 142, "page": 1 }
\`\`\`

## \`POST /api/cart\`

Adds an item to the current user's cart.

\`\`\`json
{ "productId": "prd_123", "quantity": 2 }
\`\`\`

## \`POST /api/checkout\`

Creates a Stripe Checkout session and returns the redirect URL.

## \`POST /api/webhooks/stripe\`

Receives Stripe events, verifies the signature, updates order state, and triggers fulfillment.

## \`GET /api/admin/analytics\`

Admin-only route for revenue, top products, and conversion metrics.`,
  structure: `# Folder Structure

\`\`\`
novacart/
|-- app/                  # Next.js App Router pages and layouts
|   |-- (shop)/           # Public storefront routes
|   |-- admin/            # Protected admin dashboard
|   \`-- api/              # Route handlers and webhooks
|-- components/           # Reusable UI components
|   |-- ui/               # shadcn/ui primitives
|   \`-- cart/             # Cart-specific composites
|-- lib/                  # Server-side helpers
|   |-- db/               # Drizzle client and schema
|   |-- auth/             # Auth.js configuration
|   \`-- stripe/           # Stripe SDK wrapper
|-- drizzle/              # Generated migrations
\`-- public/               # Static assets
\`\`\`

### Highlights

- \`app/(shop)\` uses route groups so storefront URLs stay clean.
- \`lib/db/schema.ts\` is the single source of truth for migrations.
- \`components/ui\` mirrors shadcn conventions and stays framework-agnostic.`,
  setup: `# Setup Guide

## Prerequisites

- Node.js 20+
- pnpm 9+
- PostgreSQL 15+
- Stripe test account

## 1. Clone and install

\`\`\`bash
git clone https://github.com/your-org/novacart.git
cd novacart
pnpm install
\`\`\`

## 2. Configure environment

\`\`\`
DATABASE_URL=postgres://...
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
AUTH_SECRET=replace-with-generated-secret
\`\`\`

## 3. Database

\`\`\`bash
pnpm db:migrate
pnpm db:seed
\`\`\`

## 4. Run locally

\`\`\`bash
pnpm dev
\`\`\`

## 5. Stripe webhooks

\`\`\`bash
stripe listen --forward-to localhost:3000/api/webhooks/stripe
\`\`\``,
  architecture: `# Architecture

NovaCart follows a layered, modular architecture optimized for the Next.js App Router.

## Request lifecycle

1. Edge middleware handles auth and locale routing.
2. Server Components fetch product and admin data directly from Drizzle.
3. Server Actions process cart and checkout mutations.
4. Stripe webhooks reconcile payments and trigger fulfillment.

## Data flow

- Read path: browser -> edge -> React Server Component -> Drizzle -> Postgres
- Write path: client form -> Server Action -> Drizzle transaction -> cache revalidation
- Payment path: checkout action -> Stripe -> webhook -> order update

## Observability

- Structured logs with request correlation
- Error tracking hooks around route handlers
- Recommended OpenTelemetry spans for checkout and webhook latency`,
  insights: `# AI Insights

## Strengths

- Strong typing connects Drizzle, Zod, and public UI states.
- Clean separation of UI, data access, payment integrations, and auth.
- Server-first data fetching avoids unnecessary client waterfalls.

## Risks

- Test coverage is around 32 percent and misses the Stripe webhook path.
- Public cart mutations have no rate limit.
- Admin routes rely on a single role check; scoped permissions would be safer.

## Suggested next steps

1. Add Playwright tests for checkout and admin access.
2. Add rate limits around public mutation routes.
3. Extract Stripe behavior into a focused service module.
4. Add onboarding docs for route groups, database schema, and deployment.`,
};

export const mockChat = [
  {
    role: "assistant" as const,
    content:
      "Analysis complete. I mapped the auth flow, checkout path, database layer, and route structure. Ask me about `auth.py`, backend architecture, or why the Stripe webhook is high risk.",
  },
];

export const mockChatReplies: Record<string, string> = {
  auth:
    "Authentication is configured in `lib/auth/config.ts`. It supports Google, GitHub, and email magic-link providers. Sessions are stored in HTTP-only cookies, and middleware protects `/admin/*` routes by checking the user role on each request.",
  framework:
    "The project uses Next.js 14 with the App Router and React Server Components. Tailwind CSS and shadcn/ui power the interface, while Drizzle ORM talks to PostgreSQL.",
  database:
    "The database layer uses Drizzle ORM with PostgreSQL. The schema lives in `lib/db/schema.ts`, migrations are generated from that schema, and server components query data without a client waterfall.",
  checkout:
    "The checkout flow starts in `app/(shop)/checkout/page.tsx`, calls a server action, creates a Stripe Checkout session, then receives payment events at `/api/webhooks/stripe`. The webhook should get the next test pass.",
  test:
    "Test coverage is roughly 32 percent. Pricing helpers and cart math have unit tests, but Stripe integration, webhook verification, and admin access need end-to-end coverage.",
};

export const mockMermaid = `flowchart LR
  Client[Browser]
  Edge[Vercel Edge]
  RSC[React Server Components]
  Actions[Server Actions]
  DB[(PostgreSQL)]
  Stripe[(Stripe API)]
  Webhook[/api/webhooks/stripe/]

  Client --> Edge --> RSC --> DB
  Client -->|mutation| Actions --> DB
  Actions --> Stripe
  Stripe -.event.-> Webhook --> DB`;

export const mockFiles = [
  { path: "app/(shop)/page.tsx", size: "4.2 KB" },
  { path: "app/(shop)/products/[slug]/page.tsx", size: "6.1 KB" },
  { path: "app/api/cart/route.ts", size: "2.8 KB" },
  { path: "app/api/checkout/route.ts", size: "3.5 KB" },
  { path: "app/api/webhooks/stripe/route.ts", size: "4.4 KB" },
  { path: "lib/db/schema.ts", size: "5.9 KB" },
  { path: "lib/auth/config.ts", size: "2.1 KB" },
  { path: "lib/stripe/checkout.ts", size: "3.0 KB" },
  { path: "components/cart/CartDrawer.tsx", size: "5.2 KB" },
  { path: "components/ui/button.tsx", size: "1.4 KB" },
];

export const mockMetrics = {
  files: 142,
  lines: 18420,
  pullRequests: 37,
  risks: 6,
  languages: [
    { name: "TypeScript", pct: 78, color: "#3b82f6" },
    { name: "TSX", pct: 16, color: "#8b5cf6" },
    { name: "CSS", pct: 4, color: "#22d3ee" },
    { name: "JSON", pct: 2, color: "#10b981" },
  ],
  scores: [
    { label: "Maintainability", value: 88, hue: 265 },
    { label: "Documentation Quality", value: 94, hue: 205 },
    { label: "Beginner Friendliness", value: 81, hue: 188 },
    { label: "Complexity Score", value: 67, hue: 300 },
  ],
};
