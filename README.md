# raykester-portfolio

Personal portfolio website for a Secure Development Engineer, built with Angular 22 Static Site Generation (SSG) using a single-page scrolling homepage and an accessible 404 fallback route.

## Technology Stack

- **Framework:** Angular 22 (standalone, zoneless, Signals, Angular Router, `@angular/ssr` static prerendering)
- **Language:** TypeScript 6.0 (strict mode and strict template checking)
- **Runtime:** Node.js `^24.15.0` LTS and npm
- **Styling & Icons:** Tailwind CSS 4 (`@tailwindcss/postcss`), system serif/sans/mono stacks, and `@lucide/angular`
- **Testing:** Vitest (`@angular/build:unit-test`) for unit/component tests; interactive browser verification via Antigravity browser automation
- **Hosting:** Vercel static output (`dist/raykester-portfolio/browser`), configurable base URL starting at `https://raykester.vercel.app`

## Route & Feature Architecture

- `/` (`features/home/`) — Continuously scrollable single-page portfolio in order: standalone unnumbered Hero (`#hero`, `min-block-size: calc(100svh - 4rem)`) → `01 / About` (`#about`) → `02 / Experience` (`#experience`, `features/experience/`) → `03 / Projects` (`#projects`, `features/projects/`, viewport-deferred 1/2/3-column CSS Subgrid showcase with expandable `+N` skill pills and native `<dialog>` image lightbox) → `04 / Contact` (`#contact`, `features/contact/`, visible `mailto:` + Copy Email live-region button + GitHub/LinkedIn/Resume links), navigated via a static non-persistent top header, a single-band footer, and a scroll-revealed responsive `↑ Top` button.
- `/**` (`features/not-found/`) — Accessible 404 Not Found view (`noindex, nofollow`).
- Static SEO & security endpoints: `/robots.txt`, `/sitemap.xml`, `/.well-known/security.txt`, and `/resume/ray-kester-resume.pdf`.

## Documentation

- [Architecture & Best Practices](./docs/ARCHITECTURE-AND-BEST-PRACTICES.md) — Phased implementation record (Phases 1–4) and evidence-based UI/UX, WCAG 2.2 AA, performance, and OWASP ASVS 5.0.0 practices with source references.
- [Repository Agent Guidelines](./AGENTS.md) — Stack constraints, conventions, and verification commands.

## Prerequisites

- Node.js `^24.15.0` LTS and bundled `npm`
- Git

## Setup

```bash
npm ci
```

## Scripts

| Command | Description |
| :--- | :--- |
| `npm start` | Start local development server (`http://localhost:4200`) |
| `npm run build` | Build production static SSG output to `dist/raykester-portfolio/browser` |
| `npm run typecheck` | Run TypeScript type checking across app and spec configs |
| `npm run test` | Run Vitest unit tests in watch mode |
| `npm run test:ci` | Run Vitest unit tests once (CI mode) |

## Roadmap Status

- **Phase 1 (Complete):** Workspace initialization, strict TypeScript/SSG config, Vitest, and initial local commit.
- **Phase 2 (Complete):** Design tokens, Light/Dark/System themes, system typography, static top header (`RK.`, `01–04`, Resume PDF), mobile `<dialog>` drawer, scrollspy, floating `↑ Top` button, and responsive accessibility/reflow verification (`320px`–`1440px`).
- **Phase 3 (Complete — Awaiting Final Project & Resume Assets):** Typed content modules (`features/experience/`, `features/projects/`, `features/contact/`), verified About Me / Work Experience / Contact details, synthetic project placeholders, SEO meta/canonical/Open Graph/JSON-LD structured data, `robots.txt`, `sitemap.xml`, and `/.well-known/security.txt`.
- **Phase 4 (Complete Locally — Ready for GitHub Push & Vercel Deploy):** Static-compatible strict-CSP configuration (`APP_BASE_HREF`, `withNoIncrementalHydration()`, `inlineCritical: false`), `vercel.json` HTTP security headers, least-privilege GitHub Actions CI pipeline (`.github/workflows/ci.yml`), and OWASP ASVS 5.0.0 frontend security review.
