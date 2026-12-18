# AGENTS.md — raykester-portfolio

Repository-specific guidance supplementing global `AGENTS.md`. Do not duplicate global engineering or security rules here.

## Stack & Constraints

- **Framework:** Angular 22 (standalone components, zoneless change detection, Signals, Angular Router, SSG via `@angular/ssr` with `"outputMode": "static"`).
- **Language & Runtime:** TypeScript 6.0 (`strict: true`, `strictTemplates: true`), Node.js `^24.15.0` LTS, npm (`package-lock.json` committed).
- **Styling & Icons:** Tailwind CSS 4 (`@import 'tailwindcss';` + `@theme inline` tokens in `src/styles.css`, `.postcssrc.json`), system serif/sans/mono font stacks, and `@lucide/angular` (never deprecated `lucide-angular`).
- **Testing:** Vitest (`@angular/build:unit-test`) for unit/component tests; interactive browser verification via Antigravity's built-in browser automation.
- **Hosting & Base URL:** Static deployment on Vercel (`dist/raykester-portfolio/browser`), initial base URL `https://raykester.vercel.app` kept configurable in `SITE_CONFIG`. No backend or database.

## Architecture & Conventions

- Follow Angular's official 2025 feature-oriented style guide (concise file names such as `app.ts`, `app.html`, `app.css`, `app.spec.ts`).
- **Single-Page Navigation:** Scrollable homepage on `/` (`features/home/`) in order: standalone unnumbered Hero (`#hero`, `min-block-size: calc(100svh - var(--app-header-height))`) → `01 / About` (`#about`) → `02 / Experience` (`#experience`) → `03 / Projects` (`#projects`) → `04 / Contact` (`#contact`) as semantic `<section id="..." tabindex="-1" aria-labelledby="...">` regions expanding naturally without scroll snapping, navigated via a static non-persistent top header (`RK.` + numbered `01`–`04` `/#<section>` fragments + Resume PDF link), a single-band footer, a scroll-revealed responsive `↑ Top` button, native CSS smooth scroll (opt-in under `prefers-reduced-motion: no-preference`), and lightweight signal-based scrollspy (`ActiveSectionService`).
- **Static Route Architecture:** Prerender `/` (`RenderMode.Prerender` in `app.routes.server.ts`) with SEO metadata, canonical URL, Open Graph, and JSON-LD `Person` structured data, plus `/**` Not Found (`RenderMode.Client`, `noindex, nofollow`).
- **Experience, Projects, Resume & Contact Conventions:** Experience entries (`features/experience/experience.data.ts`) display month/year durations (`April 2025 – Present`), HTTPS-validated clickable company links (`target="_blank" rel="noopener noreferrer"`), and neutral pill technology badges (`<app-badge tone="neutral" shape="pill">`). Projects (`features/projects/projects.data.ts`) use a responsive 1/2/3-column CSS Subgrid (`xl:grid-cols-3`), 4-skill cap with expandable `+N` toggle, and native `<dialog>` image lightbox; keep synthetic placeholder entries clearly labeled until replaced. Resume is accessed via `/resume/ray-kester-resume.pdf` opening in a new tab. Contact (`features/contact/contact.data.ts`) provides visible `mailto:` + Copy Email (`role="status"` live region) + HTTPS-validated GitHub and LinkedIn links.

## Design Direction & Continuous Quality Bar

- **Aesthetic:** Editorial Technical Minimal with understated Modern SaaS Clean polish — Slate Navy + Cobalt Blue palette across Light, Dark, and System themes (`<meta name="color-scheme">` + CSP-safe `public/theme-init.js`), meeting WCAG 2.2 AA contrast in both themes.
- **Accessibility Reflow:** Verify layouts, focus order, and zero page-level horizontal overflow at **320**, **375**, **768**, and **1440** CSS pixels.
- **Security, SEO & Performance (Continuous):** Maintain OWASP ASVS 5.0.0 frontend controls (`V1`, `V3`, `V13`, `V14`, `V15`), static-compatible HTTP security headers without redundant Vercel configuration, `robots.txt`, `sitemap.xml`, `/.well-known/security.txt`, and Core Web Vitals budgets throughout every phase.

## Project Commands

- `npm start` — Local dev server (`ng serve`)
- `npm run build` — Production static SSG build (`dist/raykester-portfolio/browser`)
- `npm run typecheck` — Strict TypeScript check (`tsconfig.app.json` and `tsconfig.spec.json`)
- `npm run test` — Vitest watch mode
- `npm run test:ci` — Single-run Vitest (`ng test --no-watch`)
