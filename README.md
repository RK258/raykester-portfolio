# raykester-portfolio

Personal portfolio website for a Secure Development Engineer, built with Angular 22 Static Site Generation (SSG).

## Technology Stack

- **Framework:** Angular 22 (standalone, zoneless, Signals, Angular Router, `@angular/ssr` static prerendering)
- **Language:** TypeScript 6.0 (strict mode and strict template checking)
- **Runtime:** Node.js 24 LTS and npm
- **Styling & Icons:** Tailwind CSS 4 (`@tailwindcss/postcss`) and `@lucide/angular`
- **Testing:** Vitest (`@angular/build:unit-test`) and Playwright Test (`@playwright/test`)
- **Hosting:** Vercel static output (`dist/raykester-portfolio/browser`), configurable base URL starting at `https://raykester.vercel.app`

## Prerequisites

- Node.js `24.x` LTS (`>= 24.15.0`) and bundled `npm`
- Git

## Setup

```bash
npm ci
npx playwright install chromium
```

## Scripts

| Command | Description |
| :--- | :--- |
| `npm start` | Start local development server (`http://localhost:4200`) |
| `npm run build` | Build production static SSG output to `dist/raykester-portfolio/browser` |
| `npm run typecheck` | Run TypeScript type checking across app and spec configs |
| `npm run test` | Run Vitest unit tests in watch mode |
| `npm run test:ci` | Run Vitest unit tests once (CI mode) |
| `npm run test:e2e` | Run Playwright end-to-end tests |

## Project Status

Phase 1 (Workspace Initialization and Tooling) is complete. Design system, pages, content modules, security headers, CI workflow, and Vercel deployment are scheduled for Phases 2–4.
