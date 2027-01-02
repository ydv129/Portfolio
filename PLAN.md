# Plan (UPDATE/FIX Mode)

> **Mode**: `UPDATE/FIX` (Audit recommendation: **fix**).  
> **Stitch / Redesign**: Skipped (reason: audit recommendation is `fix`, not UI rewrite or rebuild).  
> **Scope**: Targeted P0 trust/conversion fixes, P1 SEO & accessibility fixes, and visual/performance QA verification. No new features, no redesign, no mock data.

---

## Positioning & Salvage Summary

| Item | Value |
| --- | --- |
| Business | Personal Full-Stack Developer Portfolio (`NEERAJ YADAV`) |
| Audience | Engineering leads, founders, and freelance/product clients |
| Main conversion | Project Enquiry (`#contactos`) and GitHub profile (`https://github.com/ydv129`) |
| Salvage decision | **Keep** existing Next.js 15 App Router static export, Rosso Corsa + Carbon design system, routes (`/`, `/about`, `/service`, `/project`, `/project/app`, `/project/game`), and Cloudflare Workers config (`wrangler.jsonc`, `public/_headers`). **Fix** broken enquiry delivery, 404 demo link, missing SEO metadata/sitemap, and card/modal keyboard accessibility. |

---

## Batch 1 — P0 Trust & Conversion Fixes (Split into 1A & 1B)

### Batch 1A — Avishkar Demo Link Fix *(Approved & Implemented)*

| Issue | Evidence | Exact change | Allowed files | Risk | Test method | Rollback |
| --- | --- | --- | --- | --- | --- | --- |
| `Avishkar` `demoUrl` (`https://avishkar-two.vercel.app`) returns HTTP `404` | `src/data/projects.js#L26-L34`, live curl `404` | Remove `demoUrl` field completely from `avishkar`, remove `"deployed live on Vercel"` claims from `description`/`body`, and keep GitHub link `https://github.com/ydv129/Avishkar` only | `src/data/projects.js`, `PLAN.md`, `STATUS.md` | Low | Confirm `ProjectCard`/`ProjectModal` hide demo button when `demoUrl` is absent; grep repo for stale Vercel URLs; run `npm run build` | `git checkout -- src/data/projects.js` |

### Batch 1B — Enquiry Form Fix *(Approved: Option C — Formspree)*

- **Selected Option**: **Option C — Formspree** (`https://formspree.io/f/myejakqk`).
- **Post-deploy action**: Configure Formspree domain restriction (`neeraj.inovates.workers.dev`) after live deploy.

#### Enquiry Form Delivery Options (`ContactSection.jsx`)

| Option | Privacy / Personal Email Exposed? | Access or Env Needed | Reliability | Maintenance | Truthful Copy Alignment |
| --- | --- | --- | --- | --- | --- |
| **A. `mailto:` draft** | **Exposes personal email** in frontend bundle & `mailto:` URI | `ACCESS NEEDED`: owner receiving email (or `NEXT_PUBLIC_CONTACT_EMAIL`) | Medium (fails if visitor has no default mail client) | Very low | Must remove `"without exposing personal contact details"` claim; keep `"Your email draft opens..."` |
| **B. Cloudflare Worker endpoint + email service** *(Recommended)* | **Private** — personal email stays server-side in Worker secrets | `ACCESS NEEDED`: Worker route/entry in `wrangler.jsonc` + email API key secret (e.g., `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`) | High (works across all browsers, server-side validation) | Medium (Worker + email provider) | Fully matches `"without exposing personal contact details"` & `"Protected against spam"`; update subtitle from `"email draft opens"` to `"sent securely"` |
| **C. Third-party form endpoint** (e.g. Formspree / Web3Forms) | **Private** — personal email hidden behind provider form ID | `ACCESS NEEDED`: third-party account + form endpoint URL / public key | High (within free-tier limits) | Low | Update subtitle from `"email draft opens"` to `"sent directly"` |
| **D. Copy-brief fallback** | **Private** if directing to GitHub; exposes email if shown | None | High for clipboard copy, **low conversion** (manual paste required) | Very low | Must state `"Copies your brief to clipboard"` instead of `"email draft opens"` |

**Recommendation**: **Option B (Cloudflare Worker endpoint + email service)** because the site already deploys on Cloudflare Workers (`wrangler.jsonc`) and current copy promises privacy (`"without exposing personal contact details"`). If email provider credentials are not available yet, **Option C** or **Option A** (with updated truthful copy) can be used immediately.

#### Batch 1B Execution Table

| Issue | Evidence | Exact change | Allowed files | Risk | Test method | Rollback |
| --- | --- | --- | --- | --- | --- | --- |
| Enquiry form validates locally and stops without sending or opening a draft | `src/components/organisms/ContactSection.jsx#L138-L167`, `#L214`, `#L403` | Wire `handleSubmit` to chosen delivery option (Option B Worker `POST /api/enquiry` with loading/error/success states, or Option A/C/D per user choice) and update subtitle + status copy to match actual behavior | `src/components/organisms/ContactSection.jsx`, and (if Option B) `wrangler.jsonc` + Worker handler | Medium (if Option B adds Worker runtime; Low if Option A/C) | Submit empty/invalid (check errors), submit valid test payload, verify HTTP 200/error handling or `mailto:` URI | `git checkout -- src/components/organisms/ContactSection.jsx` |

---

## Batch 2 — P1 SEO Fixes *(Implemented)*

### 2.1 OG Image & JSON-LD Verification

- **OG Image**: `public/og-image.jpg` (`1200×630` landscape banner) added to `openGraph.images` and `twitter.images` in `src/app/layout.js`.
- **JSON-LD verified facts only**: `@type: "Person"`, `name: "Neeraj Yadav"`, `url: "https://neeraj.inovates.workers.dev"`, `jobTitle: "Full-Stack Developer"`, `sameAs: ["https://github.com/ydv129"]`.

### 2.2 Batch 2 Execution Table

| Issue | Evidence | Exact change | Allowed files | Risk | Test method | Rollback |
| --- | --- | --- | --- | --- | --- | --- |
| Missing `/sitemap.xml` (live `404`) and `Sitemap:` in `robots.txt` | Live `/sitemap.xml` HTTP `404`; `public/robots.txt` | Add Next.js App Router `src/app/sitemap.js` (`export const dynamic = "force-static"`) listing only real routes (`/`, `/about`, `/service`, `/project`, `/project/app`, `/project/game`); add `Sitemap: https://neeraj.inovates.workers.dev/sitemap.xml` to `public/robots.txt` | `src/app/sitemap.js`, `public/robots.txt` | Low | `npm run build`; verify `out/sitemap.xml` contains all 6 real routes and valid XML | Remove `src/app/sitemap.js`; `git checkout -- public/robots.txt` |
| Missing `canonical`, `og:url`, `og:image`, `icons`, and JSON-LD schema | `src/app/layout.js#L19-L29`, live HTML check (`False`) | Add `metadataBase`, `alternates: { canonical: "./" }`, `icons: { icon: "/favicon.ico" }`, `openGraph.url: "./"`, `openGraph.images` & `twitter.images` (`/og-image.jpg`, `1200×630`), `twitter.card: "summary_large_image"`, and `<script type="application/ld+json">` with verified `Person` schema | `src/app/layout.js` | Low | `npm run build`; verified `out/index.html` & `out/about.html` resolve self-referencing `canonical` & `og:url`, absolute `og:image`/`twitter:image`, and 1 JSON-LD script tag | `git checkout -- src/app/layout.js` |

---

## Batch 3 — P1 Accessibility Fixes *(Implemented)*

| Issue | Evidence | Exact change | Allowed files | Risk | Test method | Rollback |
| --- | --- | --- | --- | --- | --- | --- |
| `ProjectCard` is a non-focusable clickable `<motion.article>` | `src/components/molecules/ProjectCard.jsx#L18-L55` | Replace `onClick` on `<motion.article>` with a native `<button type="button">` on `"Learn More"` (`after:absolute after:inset-0` full-card hit area, `aria-haspopup="dialog"`, `aria-label="Open details for [title]"`, visible `focus-visible:ring-2` without removing outline) | `src/components/molecules/ProjectCard.jsx` | Low | Keyboard Tab to card action, verify focus ring, press `Enter` and `Space` to open modal | `git checkout -- src/components/molecules/ProjectCard.jsx` |
| `ProjectModal` lacks focus trap, initial focus, focus restoration, scroll lock, and `aria-labelledby` | `src/components/organisms/ProjectModal.jsx#L6-L50` | Add `aria-labelledby` linked to modal `h2` (`project-modal-title`), focus close button (`aria-label="Close project details"`) on open, trap `Tab`/`Shift+Tab`, keep `Escape` + backdrop close, restore trigger focus on close, and lock `body.style.overflow` while open | `src/components/organisms/ProjectModal.jsx` | Low | Open modal via keyboard, Tab/Shift+Tab cycles inside modal, press `Escape`, verify focus returns to triggering card button | `git checkout -- src/components/organisms/ProjectModal.jsx` |

---

## Batch 4 — Visual & Performance QA (Verification Plan)

| Issue | Evidence | Exact change | Allowed files | Risk | Test method | Rollback |
| --- | --- | --- | --- | --- | --- | --- |
| Chrome DevTools MCP blocked (`DevToolsActivePort` not found); responsive widths, console errors, canvas FPS, and reduced motion unverified on live | Stage 1 `browser` subagent error | Workaround: (1) Ask user to enable `chrome://inspect/#remote-debugging` for `browser` subagent, OR (2) run local Playwright/Chromium check against `out/` at widths `320`, `390`, `768`, `1024`, `1440` | None (read-only QA; no source edits) | None | Check `scrollWidth <= innerWidth` at all 5 widths, zero console/page errors, `HeroParticles` & `HexagonBg` canvas render, `prefers-reduced-motion: reduce` disables particles/GSAP; keep `"60fps Motion Target"` copy unless runtime FPS is measured | N/A |
