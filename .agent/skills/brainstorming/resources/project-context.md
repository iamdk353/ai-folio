# Project Context

## Project Name

**Portfolio Builder SaaS** (working title; logo references `v0-logo.png`)

## Project Type

AI-powered SaaS landing page — a portfolio builder for digital artists and creative professionals.

## Current State

The project currently implements a **hero section only**. A full site is intended but not yet built. The hero page (`app/page.tsx`) is a single `"use client"` page with:

- Animated SVG background (30+ neon orange threads with animating particles)
- Fixed dark (black) background
- Header nav with logo, nav links, and a shimmer CTA button
- Hero copy: "Build a Portfolio in Minutes"
- Sub-copy: "Join a Community of Digital Artists Sharing Breathtaking Landscapes."
- CTA buttons: "Deploy Now" (ShimmerButton) and "Get Started" (gradient orange button)
- Trial badge: "Try 14 days trial free"

## Core Value Proposition

Build a stunning, professional portfolio in minutes using AI assistance.

## Target Audience

- Digital artists
- Landscape photographers
- Creative professionals who want a beautiful online presence quickly

## Aesthetic / Mood

- **Dark, cinematic, premium** — deep black backgrounds, orange neon accents
- **High energy** — animated SVG threads give a sense of motion and electricity
- **Minimalist hero** — left-aligned copy, clean hierarchy, no clutter

## Key Design Patterns Established

- Hero uses a custom `LineShadowText` component for italic, glowing emphasis text
- CTAs use `ShimmerButton` (animated shimmer + spin) from custom components
- Glassmorphism badges: `bg-white/10 backdrop-blur-sm border border-white/20`
- Orange brand color: `#f97316` (Tailwind `orange-500`)
- All text on dark: `text-white` or `text-white/70`

## Navigation Structure (planned)

- Features
- Pricing
- About us
- Contact

## Dev Notes

- No `/Demo` folder exists
- `npm run dev` starts the Next.js dev server
- `ignoreBuildErrors: true` in next config for flexibility during prototyping
- Components live in `/components` (shadcn/ui + custom)
