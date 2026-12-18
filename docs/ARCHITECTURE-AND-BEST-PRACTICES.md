# Architecture & Best Practices Documentation

**Project:** `raykester-portfolio`  
**Owner:** Ray Kester — Secure Development Engineer  
**Production Base URL:** `https://raykester.vercel.app`  
**Architecture:** Static Angular 22 SSG single-page scrolling portfolio (zero backend, zero database, zero tracking cookies)

---

## 1. Technology Stack & Architecture Decisions

| Layer | Choice | Key Configuration / Rationale |
| :--- | :--- | :--- |
| **Framework** | Angular `22.3` | Standalone components, zoneless change detection, Signals, Angular Router, `@angular/ssr` (`"outputMode": "static"`) |
| **Language** | TypeScript `6.0` | `strict: true`, `strictTemplates: true` |
| **Runtime** | Node.js `^24.15.0` LTS + npm `11.21.3` | Reproducible installs via `npm ci` and committed `package-lock.json` |
| **Styling** | Tailwind CSS `4.3.5` + CSS Custom Properties | `@theme inline` tokens in `src/styles.css`, Light/Dark/System themes via `light-dark()` + fallbacks |
| **Typography & Icons** | System Font Stacks + `@lucide/angular` | Zero external font requests; inline SVG brand icons (`github-icon.ts`, `linkedin-icon.ts`) |
| **Testing** | Vitest `5.1` + Antigravity Browser Automation | 9 test files (`26` unit tests) + live multi-viewport DOM/visual verification (`320px`–`1440px`) |
| **Hosting & CI** | Vercel Static (`dist/raykester-portfolio/browser`) + GitHub Actions | Least-privilege CI (`permissions: contents: read`) + static security headers in `vercel.json` |

---

## 2. Phased Implementation Record

### Phase 1 — Workspace Initialization & Tooling (Commit `f770bf4`)
- Initialized `raykester-portfolio` with Angular 22 standalone/zoneless/Signals architecture and `@angular/ssr` static prerendering.
- Configured strict TypeScript (`strict`, `strictTemplates`), Vitest (`@angular/build:unit-test`), local Git author identity, and repository `AGENTS.md`.
- Verified static production output, TypeScript checks, and baseline unit tests.

### Phase 2 — Design System, Navigation & Accessible UI (Commit `45f73ed`)
- Built the **Editorial Technical Minimal** design system (Slate Navy + Cobalt Blue palette) with Light, Dark, and System theme support (`<meta name="color-scheme">` + CSP-safe `public/theme-init.js`).
- Implemented the **single-page scrolling homepage** (`#hero` → `#about` → `#experience` → `#projects` → `#contact`) with a static non-persistent top header (`RK.` monogram + numbered `01–04` fragment links + Resume PDF link), native `<dialog>` mobile navigation drawer, single-band responsive footer, and scroll-revealed responsive `↑ Top` button (`BackToTop`).
- Implemented `ActiveSectionService` for signal-based scrollspy (`aria-current="location"`) and accessible keyboard focus handoff on anchor navigation and hero return.
- Removed Playwright in favor of Vitest + Antigravity's built-in browser automation and verified responsive reflow across `320px`, `375px`, `768px`, `1024px`, and `1440px`.

### Phase 3 — Content Modules, UX Refinements & SEO/Security Metadata (Commit `45f73ed`)
- **Home (`features/home/`):** Standalone unnumbered Hero with custom theme-aware SVG illustration (`hero-illustration.ts`) + `About Me` 2-column layout with verified bio, reverse-chronological certifications (Credly verification links), and categorized technical skills.
- **Work Experience (`features/experience/`):** Data-driven, reverse-chronological 2-column timeline (`experience.data.ts`) with clickable HTTPS company links (`sitesphil.com`), restrained contribution emphasis, and neutral pill skill badges.
- **Projects (`features/projects/`):** Viewport-deferred (`@defer (on viewport)`) responsive `1 / 2 / 3`-column CSS Subgrid showcase (`xl:grid-cols-3`, `batchSize = 6`), `4`-skill card cap with accessible `+N` / `Show less` toggle, inline title hyperlinks + `GitHub ↗` links, and a shared native `<dialog>` image lightbox (`loading="lazy" decoding="async"`, `800×500` `16:10` assets). *(3 synthetic placeholders remain in `projects.data.ts` until real project details are added.)*
- **Contact (`features/contact/`):** Visible `mailto:raymartija@gmail.com` link + accessible `Copy email` button (`role="status"` live region) + HTTPS-validated GitHub (`RK258`), LinkedIn (`raymartija`), and direct new-tab Resume PDF link (`public/resume/ray-kester-resume.pdf` placeholder).
- **SEO & RFC 9116 Endpoints:** Added `<meta name="description">`, canonical URL, Open Graph/Twitter tags, Schema.org `Person` JSON-LD in `src/index.html`, `noindex, nofollow` on 404 (`not-found.ts`), `public/robots.txt`, `public/sitemap.xml`, and `public/.well-known/security.txt`.

### Phase 4 — Strict CSP, Security Headers, CI & OWASP ASVS 5.0.0 Review (Current Changes)
- Eliminated all inline executable scripts and inline `<style>` tags from the Angular SSG output by replacing `<base href="/">` with `APP_BASE_HREF`, enabling `withNoIncrementalHydration()`, and setting `"inlineCritical": false` in `angular.json`.
- Added `vercel.json` with strict `'self'` Content Security Policy (`base-uri 'none'`, `frame-ancestors 'none'`, `object-src 'none'`, scoped `object-src 'self'` on `/resume/(.*)`), HSTS, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `COOP: same-origin`, and `Permissions-Policy`.
- Added `.github/workflows/ci.yml` running `npm ci`, `typecheck`, `test:ci`, `build`, automated strict-CSP HTML & static-endpoint assertions, and `npm audit --omit=dev --audit-level=high`.
- Verified `0` vulnerabilities across both production and dev dependency trees and completed an OWASP ASVS 5.0.0 frontend/configuration review.

---

## 3. Implemented Best Practices & Evidence Base

### A. Information Architecture, Scannability & Copy
| Decision | Why / Evidence | Source |
| :--- | :--- | :--- |
| **Standard, front-loaded headings** (`About Me`, `Work Experience`, `Projects`, `Contact`) | ~79–80% of web users scan rather than read word-for-word; recruiters spend ~6–7.4 seconds on an initial resume/portfolio scan. Front-loaded literal nouns give stronger *information scent* and match header/footer navigation labels (`01–04`). | NN/g (*How Users Read on the Web*, *Information Scent*, *F-Shaped Pattern*); TheLadders Eye-Tracking Study; W3C COGA Plain Language |
| **No splash screen or intro preloader** | Full-screen intro animations frustrate goal-oriented visitors, cause bounce, and artificially delay **Largest Contentful Paint (LCP)** on an already-instant SSG page. | NN/g (*Splash Screens & Intro Animations*); Google `web.dev` (*LCP*) |
| **Single-band footer with dynamic year** | Footer copyright (`© 2026`) signals active maintenance (outdated years hurt credibility per NN/g), while merging it into the role line avoids an unnecessary bottom bar. | NN/g (*Web Page Footers 101*) |

### B. Layout, Grids, Navigation & Microinteractions
| Decision | Why / Evidence | Source |
| :--- | :--- | :--- |
| **Static 1/2/3-column grid (`xl:grid-cols-3`, `batchSize = 6`) instead of a carousel** | Reflowing to 3 columns on large viewports lets visitors compare all projects without horizontal hiding; `batchSize = 6` divides evenly by 2 and 3 to prevent orphan cards. Carousels hide off-screen items and suffer low interaction rates. | Baymard Institute (*Grid View Desktop Scannability*); NN/g (*Cards UI*) |
| **CSS Subgrid (`grid-rows-subgrid`) + 4-skill progressive disclosure (`+N`)** | Synchronizes image, body, skill row, and footer divider baselines across sibling cards (`0px` vertical spread) while capping dense pill lists on summary cards and keeping hidden skills reachable via a native `<button>`. | MDN / `web.dev` (*CSS Subgrid*); NN/g (*Progressive Disclosure*) |
| **No card-level hover lift (`motion-lift` removed)** | Lifting an entire non-clickable card creates a *false affordance* (signifier suggesting the whole box is a link). Hover/focus feedback is restricted strictly to interactive links and buttons. | NN/g (*Signifiers*) |
| **Responsive floating `↑ Top` button** | Page spans ~4.6 desktop viewports and ~6.4 mobile viewports without a sticky header, crossing NN/g's `> 4` screens threshold. Appears only after scrolling (`> 500px`), pairs `↑` + `Top` on desktop (`>= 640px`) for icon clarity while staying a compact `44×44px` `↑` circle on mobile, and moves keyboard focus back to `#hero`. | NN/g (*Back-to-Top Button Design Guidelines*, *Icon Usability*); Fitts's Law |

### C. Links, Contact Channels & Native Overlays
| Decision | Why / Evidence | Source |
| :--- | :--- | :--- |
| **Visible plain-text `mailto:` + `Copy email` button** | `mailto:` alone disrupts visitors who use webmail or have no default mail client. Showing the raw address alongside a one-click Copy button with a persistent `role="status"` live region (never disabled during feedback) eliminates friction for mouse, touch, and screen-reader users. | NN/g (*mailto: & Contact Usability*); W3C WCAG 2.2 SC 4.1.3; Modern Web Guidance (`copy-button`) |
| **Consistent link signifiers + `↗` external cues** | Active links combine Cobalt Blue (`>= 6.7:1` contrast) + underline (`WCAG 1.4.1`) + inline `↗` icon (`lucideArrowUpRight`) + `(opens in a new tab)` accessible notice so both sighted and assistive-tech users know when a link leaves the site. | NN/g (*Guidelines for Visualizing Links*, *Opening Links in New Tabs*); W3C WCAG 2.2 SC 1.4.1 & Technique G201 |
| **Native `<dialog>` drawer & image lightbox** | Opened with `showModal()` for built-in top-layer promotion, inert background, `Esc` dismissal, and automatic focus return—without `role="dialog"`/`aria-modal` redundancy, without root `overflow: hidden` layout shifts, using `closedby="any"` + Safari pointer fallback and `overscroll-behavior: contain` on `dialog:modal` and `dialog::backdrop`. | MDN (`<dialog>`); Modern Web Guidance (`dialog`, `light-dismiss-a-dialog`, `prevent-page-scroll-under-modal-dialog`); NN/g (*Lightbox Usability*) |

### D. Accessibility (WCAG 2.2 AA)
- **Contrast & Forced Colors:** Light/Dark Cobalt Blue accents meet `>= 4.5:1` text contrast (`6.7:1` Light, `6.9:1` Dark); `@media (forced-colors: active)` maps illustration and focus tokens to CSS system colors (`Canvas`, `CanvasText`, `Highlight`).
- **Reflow (SC 1.4.10):** Zero page-level horizontal overflow verified at `320px`, `375px`, `768px`, `1024px`, and `1440px`.
- **Target Size (SC 2.5.8) & Label in Name (SC 2.5.3):** All interactive controls meet `>= 24×24px` (`40–44px` on primary/mobile controls), and `aria-label` / `.visually-hidden` text preserves the exact visible button/link labels.
- **Landmarks & Motion:** Single `<h1>`, sequential `h1 → h2 → h3 → h4` outline, `aria-labelledby` on all main sections, focus-visible skip link, and `prefers-reduced-motion` support across smooth scrolling and transitions.

### E. Performance & Core Web Vitals
- **Static SSG + Lean Initial Bundle:** Prerendered HTML (`94.79 kB` initial transfer) with system serif/sans/mono stacks (zero external webfont requests).
- **Deferred Below-the-Fold Rendering:** `@defer (on viewport)` (`projects-showcase` `4.07 kB` lazy chunk) with a matching 3-card `@placeholder` + section-level `content-visibility: auto; contain-intrinsic-size: auto none auto 960px` to prevent CLS.
- **Image Optimization:** Self-hosted `800×500` (`16:10`) SVG assets with explicit `width`/`height`, `loading="lazy"`, and `decoding="async"`.

### F. Security & Privacy (OWASP ASVS 5.0.0 & RFC 9116)
- **Injection & Output Safety (`V1.2.1`, `V1.2.2`, `V1.3.2`, `V3.2.2`):** Zero `innerHTML`, `DomSanitizer.bypassSecurityTrust*`, or `eval()`; strict `isSafeHttpsUrl()` and `isSafeEmail()` allowlist validators; `rel="noopener noreferrer"` on all `target="_blank"` links.
- **HTTP Security Headers (`V3.4.1`, `V3.4.3`, `V3.4.4`, `V3.4.5`, `V3.4.6`, `V3.4.8`):** Enforced via `vercel.json` with a strict `'self'` CSP (`0` inline `<style>` / executable `<script>` tags in built `index.html`).
- **Configuration, Storage & Supply Chain (`V13.3.1`, `V13.4.1`, `V14.3.3`, `V15.2.1`, `V15.2.3`):** Zero secrets or tracking cookies; `localStorage` holds only UI theme preference; `npm audit` reports `0` vulnerabilities; RFC 9116 `/.well-known/security.txt` published.
- **Scope Note:** Static code, build artifacts, and local dev server behavior are verified; live Vercel edge headers and TLS termination remain to be verified after deployment.

---

## 4. Authoritative References
- **Nielsen Norman Group (NN/g):** *How Users Read on the Web*, *F-Shaped Pattern*, *Information Scent*, *Guidelines for Visualizing Links*, *Opening Links in New Tabs*, *Back-to-Top Button Design Guidelines*, *Web Page Footers 101*, *Icon Usability*, *Splash Screens & Motion* — https://www.nngroup.com/
- **Baymard Institute:** *Grid View & Product List Scannability* — https://baymard.com/
- **W3C WCAG 2.2:** *Use of Color (1.4.1)*, *Reflow (1.4.10)*, *Label in Name (2.5.3)*, *Target Size Minimum (2.5.8)*, *Status Messages (4.1.3)* — https://www.w3.org/TR/WCAG22/
- **OWASP ASVS 5.0.0:** *Application Security Verification Standard (`V1`, `V3`, `V13`, `V14`, `V15`)* — https://asvs.owasp.org/
- **Google `web.dev` & MDN Web Docs:** *Largest Contentful Paint (LCP)*, *CSS Subgrid*, *Native `<dialog>`*, *`content-visibility`* — https://web.dev/ · https://developer.mozilla.org/
- **Angular Official Documentation:** *Static Site Generation (SSG)*, *Zoneless*, *Signals*, *`@defer`*, *Hydration* — https://angular.dev/
- **IETF RFC 9116 (`security.txt`) & RFC 2606 (Reserved Example Domains)** — https://www.rfc-editor.org/rfc/rfc9116 · https://www.rfc-editor.org/rfc/rfc2606
