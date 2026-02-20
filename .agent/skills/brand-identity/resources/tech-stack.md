# Tech Stack

## Core Frameworks

- **Next.js** 15.2.6 (App Router, `use client` pages)
- **React** 19
- **TypeScript** 5

## Build Tools

- **Next.js** built-in build (via `next build` / `next dev`)
- **PostCSS** with `@tailwindcss/postcss`
- `ignoreBuildErrors: true` in `next.config.mjs` (TS errors don't block build)
- Images are `unoptimized: true`

## Styling Engine

- **Tailwind CSS v4** — configured via `@import "tailwindcss"` in CSS (no `tailwind.config.ts` file)
- **tw-animate-css** — for animation utilities
- CSS custom properties (OKLCH color system) defined in `:root` and `.dark` blocks
- `@theme inline` block maps CSS vars → Tailwind color/font tokens
- Custom animations: `line-shadow`, `shimmer-slide`, `spin-around`

## UI Components

- **shadcn/ui** — component library (configured via `components.json`)
- **Radix UI** — full suite of primitives (accordion, dialog, dropdown, popover, tabs, toast, etc.)
- `class-variance-authority` (CVA) for variant-based component styling
- `tailwind-merge` + `clsx` for conditional class utilities

## Animation

- **`motion`** (latest) — Framer Motion v11+ package (imported as `motion`)
- SVG `<animateMotion>` for neon thread particle effects in hero background

## State Management

- **React `useState`** — local state only (no global state manager)

## Forms

- **React Hook Form** + `@hookform/resolvers` + **Zod** for schema validation

## Icons

- **Lucide React** v0.454

## Other Key Libraries

- `next-themes` — dark/light mode theming
- `@vercel/analytics` — analytics integration
- `embla-carousel-react` — carousel component
- `recharts` — chart components
- `sonner` — toast notifications
- `cmdk` — command palette
- `vaul` — drawer component
- `date-fns` + `react-day-picker` — date handling

## Path Aliases

- `@/*` maps to project root (`./`)
