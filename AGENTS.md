# AGENTS.md — raykester-portfolio

Repository-specific guidance supplementing global `AGENTS.md`. Do not duplicate global engineering or security rules here.

## Stack & Constraints

- **Framework:** Angular 22 (standalone components, zoneless change detection, Signals, Angular Router, SSG via `@angular/ssr` with `"outputMode": "static"`).
- **Language & Runtime:** TypeScript 6.0 (`strict: true`, `strictTemplates: true`), Node.js `^24.15.0` LTS, npm (`package-lock.json` committed).
- **Styling & Icons:** Tailwind CSS 4 (`@import 'tailwindcss';` + `@theme` tokens in `src/styles.css`, `.postcssrc.json`) and `@lucide/angular` (never deprecated `lucide-angular`).
- **Testing:** Vitest (`@angular/build:unit-test`) and local Playwright Test (`@playwright/test`).
- **Hosting & Base URL:** Static deployment on Vercel (`dist/raykester-portfolio/browser`), initial base URL `https://raykester.vercel.app` kept configurable in one site-config constant. No backend or database.

## Architecture & Conventions

- Follow Angular's official 2025 feature-oriented style guide (concise file names such as `app.ts`, `app.html`, `app.css`, `app.spec.ts`).
- Planned source layout: `src/app/core/`, `src/app/data/`, `src/app/shared/ui/`, and `src/app/features/` (`home`, `about`, `experience`, `projects`, `contact`, `not-found`). Avoid speculative abstraction layers.
- Keep portfolio content strictly typed in `src/app/data/`; clearly label synthetic placeholder entries until replaced with verified personal content.
- Contact flow is static only (`mailto:`, Copy Email button with accessible status announcement, GitHub, LinkedIn).

## Design Direction & Continuous Quality Bar

- **Aesthetic:** Editorial Technical Minimal — light-first default, optional dark mode toggle, restrained emerald accent meeting WCAG 2.2 AA contrast in both themes, self-hosted fonts.
- **Accessibility Reflow:** Verify layouts, focus order, and zero page-level horizontal overflow at **320**, **375**, **768**, and **1440** CSS pixels.
- **Security, SEO & Performance (Continuous):** Maintain OWASP ASVS 5.0.0 frontend controls (`V1`, `V3`, `V13`, `V14`, `V15`), static-compatible HTTP security headers without redundant Vercel configuration, prerendered per-route metadata, and Core Web Vitals budgets throughout every phase.

## Project Commands

- `npm start` — Local dev server (`ng serve`)
- `npm run build` — Production static SSG build (`dist/raykester-portfolio/browser`)
- `npm run typecheck` — Strict TypeScript check (`tsconfig.app.json` and `tsconfig.spec.json`)
- `npm run test` — Vitest watch mode
- `npm run test:ci` — Single-run Vitest (`ng test --no-watch`)
- `npm run test:e2e` — Playwright Test suite (`e2e/`)
