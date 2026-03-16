# SecureFlow Platform — AI-Powered Security SaaS Dashboard

![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue?logo=typescript)
![License](https://img.shields.io/badge/License-MIT-green)
![Build](https://img.shields.io/badge/Build-Passing-brightgreen)

A full-stack AI-powered SaaS platform built with Next.js 15, featuring streaming AI chat, NextAuth v5 authentication, Stripe payment integration, and a responsive Tailwind CSS design system.

## Architecture

```mermaid
graph TD
  A[User] --> B[Next.js App Router]
  B --> C[Marketing Pages]
  B --> D[Auth / NextAuth v5]
  B --> E[AI Chat Interface]
  E --> F[Vercel AI SDK]
  F --> G[OpenAI GPT-4o]
  D --> H[PostgreSQL / Drizzle]
  C --> I[Stripe Payments]
```

## Features

- **Next.js 15 App Router + React 19** — Server components, streaming SSR, and file-based routing
- **NextAuth v5 with social login providers** — GitHub, Google OAuth, credential-based auth, and password reset
- **AI chat with streaming via Vercel AI SDK** — Real-time token streaming from OpenAI GPT-4o
- **Stripe payment integration with pricing tiers** — Free, Pro, and Enterprise plans with webhook support
- **Responsive Tailwind v4 + dark mode support** — Mobile-first design with system-level dark mode
- **PostgreSQL + Drizzle ORM for data persistence** — Type-safe schema, migrations, and query builder

## Quick Start

```bash
npm install
npm run dev
```

Copy `.env.example` to `.env.local` and fill in your environment variables:

```bash
cp .env.example .env.local
```

## Usage Example

```typescript
// Using the streaming chat API
const response = await fetch("/api/chat", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    messages: [{ role: "user", content: "Analyze this security log..." }],
  }),
});

// Stream the response
const reader = response.body?.getReader();
const decoder = new TextDecoder();
while (true) {
  const { done, value } = await reader!.read();
  if (done) break;
  console.log(decoder.decode(value));
}
```

## Project Structure

```
src/
├── app/
│   ├── (site)/               # Marketing pages
│   │   ├── page.tsx          # Landing page
│   │   ├── pricing/          # Pricing page
│   │   └── (auth)/           # Auth pages (signin, signup, reset)
│   ├── (generator)/          # AI chat interface
│   │   └── text-generator/   # Chat UI and chat-by-ID routes
│   └── api/
│       └── chat/             # Streaming chat API route
├── components/
│   ├── layout/               # Header and footer
│   ├── sections/             # Landing page sections
│   ├── generator/            # Chat UI components + sidebar
│   └── ui/                   # Shared UI primitives
├── lib/
│   ├── ai/                   # AI model config + prompts
│   └── zod/                  # Validation schemas
└── assets/                   # SVG icons and visual assets
```

## What I Learned

Building this project deepened my understanding of full-stack SaaS architecture — specifically how to compose Next.js App Router with server-side streaming, integrate NextAuth v5 for multi-provider auth flows, wire up Stripe webhooks for subscription lifecycle management, and deliver a real-time AI chat experience using the Vercel AI SDK's streaming primitives.

## Credit

Built upon **[AI SaaS Starter Kit](https://github.com/AIStarterKit/ai-saas-starter-kit-nextjs)** by [AIStarterKit](https://github.com/AIStarterKit) (MIT License).

## License

MIT — see [LICENSE](./LICENSE) for details.
