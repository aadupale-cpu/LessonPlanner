# Spec Plan: 2026-12-17-agents-md-prismdeck-rules-produc

## Goal
# AGENTS.md: PrismDeck Rules

## Product Goal
Build PrismDeck, an offline-first web presentation and interactive lesson builder for educators teaching ages 2 to adult (kindergarten STEAM, primary English, secondary science/math, and adult tutoring).

## Tech Stack
- React 19, TypeScript (strict), Vite, Tailwind CSS
- Framer Motion (transitions), Zustand (state), Zod (schema validation)
- Dexie.js + vite-plugin-pwa (offline storage), PeerJS (mobile remote), pptxgenjs (exports)

## Visual Design System (@dawn_prism)
- STRICT LIGHT MODE ONLY. Never add dark mode toggles or dark themes.
- Allowed Palette:
  - Canvas: #FFFFFF (Pure White)
  - Secondary Surface: #EFF6F2 (Ethereal Sage Mist)
  - Soft Gradients: #DCEEFF (Pastel Sky) to #EAE4FF (Soft Lavender)
  - Accents & Badges: #D9B97A (Champagne Gold)
  - Body Ink: #1E293B (Slate Ink) for high back-of-room legibility
- FORBIDDEN: Dark themes, warm beige or ivory backgrounds, silver metallic accents, neon colors.
- Surfaces: Translucent glass cards (`backdrop-filter: blur(12px)`, crisp 1px translucent white borders), soft diffused shadows, generous whitespace.

## Copy & Code Rules
- Never use em dashes in UI text or sample lessons; use commas or semicolons instead.
- Keep components modular under `src/components/`.
- Validate all generated or imported deck JSON through Zod before rendering.
- Run `npm run build` at the end of every milestone and fix all TypeScript errors before finishing.

## Target Files
- (Identify exact target file from repo tree)

## Execution Checklist (For Baiken)
- [ ] 1. Inspect relevant files for: # AGENTS.md: PrismDeck Rules

## Product Goal
Build PrismDeck, an offline-first web presentation and interactive lesson builder for educators teaching ages 2 to adult (kindergarten STEAM, primary English, secondary science/math, and adult tutoring).

## Tech Stack
- React 19, TypeScript (strict), Vite, Tailwind CSS
- Framer Motion (transitions), Zustand (state), Zod (schema validation)
- Dexie.js + vite-plugin-pwa (offline storage), PeerJS (mobile remote), pptxgenjs (exports)

## Visual Design System (@dawn_prism)
- STRICT LIGHT MODE ONLY. Never add dark mode toggles or dark themes.
- Allowed Palette:
  - Canvas: #FFFFFF (Pure White)
  - Secondary Surface: #EFF6F2 (Ethereal Sage Mist)
  - Soft Gradients: #DCEEFF (Pastel Sky) to #EAE4FF (Soft Lavender)
  - Accents & Badges: #D9B97A (Champagne Gold)
  - Body Ink: #1E293B (Slate Ink) for high back-of-room legibility
- FORBIDDEN: Dark themes, warm beige or ivory backgrounds, silver metallic accents, neon colors.
- Surfaces: Translucent glass cards (`backdrop-filter: blur(12px)`, crisp 1px translucent white borders), soft diffused shadows, generous whitespace.

## Copy & Code Rules
- Never use em dashes in UI text or sample lessons; use commas or semicolons instead.
- Keep components modular under `src/components/`.
- Validate all generated or imported deck JSON through Zod before rendering.
- Run `npm run build` at the end of every milestone and fix all TypeScript errors before finishing.
- [ ] 2. Implement the requested changes cleanly
- [ ] 3. Verify changes with syntax/build check

## Verification Gate (For Yuzuriha)
- Command: `auto-detect syntax/build gate`

## Active Standards
- standards/accessibility.md
- standards/components.md
- standards/typescript.md
