# Audit

## Project Summary

| Item | Value | Evidence |
| --- | --- | --- |
| Mode | RESCUE (Codebase + Live) | Repo `d:\Program (x86)\Portfolio` + `https://neeraj.inovates.workers.dev/` |
| Business | Personal Full-Stack Developer Portfolio (`NEERAJ YADAV`) | `src/constants/profile.js`, `src/app/layout.js` |
| Hosting | Cloudflare Workers Static Assets (NOT Pages) | `wrangler.jsonc` (`assets.directory: "./out"`, `not_found_handling: "404-page"`), `package.json` (`npx wrangler deploy`), live `Server: cloudflare` |
| Main conversion | Project Enquiry form (`#contactos`) & GitHub profile click-through | `src/components/organisms/ContactSection.jsx`, `src/components/organisms/HeroSection.jsx` |
| Recommendation | **fix** (Targeted functional, link, SEO, and accessibility fixes; no rewrite/rebuild needed) | Clean Next.js 15 static export, live HTML matches local `out/index.html`, build passes (`npm run build` exit 0) |

---

## Memory Map

### Routes

| Route or URL | Purpose | Priority | Evidence |
| --- | --- | --- | --- |
| `/` | Home landing page (Hero, Profile, Stack, Capabilities, Selected Work, Project Enquiry) | P0 | `src/app/page.jsx`, live HTTP `200` |
| `/about` | Full profile, engineering pillars, and 20 technical skill cards | P1 | `src/app/about/page.jsx`, live HTTP `200` |
| `/service` | 6 engineering services index + 4 FAQs | P1 | `src/app/service/page.jsx`, live HTTP `200` |
| `/project` | Websites project gallery (`Avishkar`, `MobicureHactober`) | P1 | `src/app/project/page.jsx`, live HTTP `200` |
| `/project/app` | Apps project gallery (`ChronoGraph`, `SMS-Spam-Detection-System`) | P1 | `src/app/project/app/page.jsx`, live HTTP `200` |
| `/project/game` | Games project gallery (currently empty, renders Coming Soon card) | P2 | `src/app/project/game/page.jsx`, live HTTP `200` |
| `/_not-found` | Custom 404 page served by Cloudflare Workers `404-page` handling | P1 | `src/app/not-found.jsx`, live `/nonexistent-404-test` HTTP `404` |
| `/robots.txt` | Crawler directives (`User-agent: *`, `Disallow:`) | P2 | `public/robots.txt`, live HTTP `200` |
| `/sitemap.xml` | XML sitemap (missing) | P1 | Absent in `src/app/` & `public/`, live HTTP `404` |

### Components

| Component | Used where | Condition | Action |
| --- | --- | --- | --- |
| `PageShell`, `MotionRoot` | All pages (`src/app/**`) | Clean, respects `reducedMotion="user"` | Keep |
| `Navbar`, `Footer`, `DarkModeToggle`, `ScrollToTop` | `PageShell.jsx` | Functional; dark mode default | Keep |
| `HeroSection` + `HeroParticles` | `/` (`src/app/page.jsx`) | Dynamic `ssr: false` tsparticles image canvas; 3 CTAs + interactive node diagram | Keep; verify runtime FPS |
| `AboutSection` | `/` | GSAP ScrollTrigger cards, stats (`4`, `20`, `60fps`), 4-tab Discipline Spec | Keep |
| `TechMarquee` | `/` | 5 Bento cards with category tabs + 2-row CSS marquee (20 external devicon SVGs) | Keep |
| `ServicesSection` | `/` | Sprint/Retainer toggle, 3 scope cards dispatching `select-enquiry-scope` event | Keep |
| `ProjectsSection` + `ProjectCard` + `ProjectModal` + `ProjectSvgCover` | `/`, `/project*` | Category tabs; `ProjectCard` is clickable `<article>` (not `<button>`/`<a>`) opening `ProjectModal` | Fix keyboard a11y + broken `Avishkar` `demoUrl` |
| `ContactSection` | `/#contactos` | Client validation works, **no email draft (`mailto:`) or backend submit** | **Fix (P0)** |
| `HexagonBg` | `PageShell.jsx` (all pages) | Fixed tsparticles polygon canvas (`z-0`, `fpsLimit: 60`) | Keep; verify runtime FPS |

### API Calls

| Method | Endpoint | Caller | Payload | Response use | Auth | Error handling |
| --- | --- | --- | --- | --- | --- | --- |
| None | No internal/backend API calls | — | — | Pure static export (`output: "export"` in `next.config.mjs`) | N/A | N/A |
| External GET | `cdn.jsdelivr.net/gh/devicons/devicon/...`, `raw.githubusercontent.com/devicons/...` | `src/data/skills.js`, `src/data/projects.js` | — | Tech stack & project modal SVG icons | None | None |
| External GET | `fonts.googleapis.com/css2?family=Material+Symbols+Outlined...` | `src/app/layout.js` | — | Material Symbols icon font | None | `display=block` |

### Forms

| Form | Fields | Validation | Submit target | Risk |
| --- | --- | --- | --- | --- |
| Project Enquiry (`#contactos`) | `enquiryType` (4 scope buttons), `name`, `email`, `message`, `website` (honeypot) | Client-side only: `NAME_REGEX`, `EMAIL_REGEX`, `message` 10–1000 chars, no `<>`, max 2 `http(s)://` links, 3s load-time guard, honeypot | **None** — `handleSubmit` only calls `setStatus("submitted")` and shows placeholder text (`"Mailing service hook can be connected here."`) | **P0**: Copy promises `"Your email draft opens automatically"`, but no `mailto:` or API runs; enquiries are silently lost. |

---

## Live vs Repo Sync & Verification

| Area | Codebase | Live (`https://neeraj.inovates.workers.dev/`) | Status / Risk |
| --- | --- | --- | --- |
| HTML & Content | `out/index.html` (85,745 B) | `index.html` (86,315 B) | **Synced**: Stripped visible HTML text is an exact match (`True`). |
| Sections on `/` | `01 / PROFILE`, `02 / STACK`, `03 / CAPABILITIES`, `04 / SELECTED WORK`, `05 / PROJECT ENQUIRY` | All 5 headings present in live HTML | **Synced** |
| Stats claims | `4` (`webProjects` 2 + `appProjects` 2 + `gameProjects` 0), `20` (`SKILL_GROUPS` total items), `60fps` (`fpsLimit: 60` target) | `4 Shipped Builds`, `20 Core Tools`, `60fps Motion Target` | `4` & `20` verified against `projects.js` & `skills.js`; runtime `60fps` **UNKNOWN** |
| Hero CTA & GitHub | `Explore Work` (`#proyectos`), `GitHub` (`https://github.com/ydv129`), `Get in Touch` (`#contactos`) | Present in live HTML; `https://github.com/ydv129` returns HTTP `200` | **Synced** |
| Project claims & links | `ChronoGraph`, `Avishkar`, `SMS-Spam-Detection-System` (`homeFeaturedProjects`) + `MobicureHactober` | All 4 GitHub repos return HTTP `200`; **`https://avishkar-two.vercel.app` returns HTTP `404`** | **P0/P1 Drift**: `Avishkar` claims `"deployed live on Vercel"` with broken `demoUrl` (`404`). |
| Cloudflare config | `wrangler.jsonc`, `public/_headers`, no `_redirects`, no `functions/`, no `.env*` | `Server: cloudflare`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy` | **Synced** (Cloudflare Workers Static Assets) |
| Build & Repo hygiene | `npm run build` passes (`next build` -> `out/`, 9/9 static pages); `dist/` leftover folder in root (gitignored) | Live serves `out/` | **Low**: Leftover `dist/` (old Vite build) in workspace root; no `lint`/`typecheck` scripts. |

---

## Scores

| Area | Score | Evidence | Main issue |
| --- | --- | --- | --- |
| Design and trust | 8/10 | `globals.css`, `tailwind.config.js`, `ProjectSvgCover.jsx` | Cohesive Rosso Corsa + Carbon system; broken `Avishkar` live demo link hurts trust |
| Conversion | 3/10 | `ContactSection.jsx` lines 138–167, 214, 403 | Enquiry form does not open email draft or submit anywhere; enquiries are lost |
| Content | 7/10 | `projects.js`, `services.js`, `skills.js` | Real GitHub repos & accurate tool counts; `Games` tab is empty (`Coming Soon`) |
| Responsive | UNKNOWN (Code: 8/10) | Tailwind `sm:/md:/lg:` grids, `overflow-x: hidden` | Live viewport check blocked (Chrome DevTools MCP `DevToolsActivePort` unavailable) |
| Speed | 7/10 (Runtime: UNKNOWN) | `next build` First Load JS `216 kB` on `/`, `160 kB` subpages; 2 tsparticles canvases | Dual tsparticles canvases + external CDN devicons + Google Material Symbols font |
| SEO | 5/10 | `layout.js`, `robots.txt`, live `/sitemap.xml` (`404`) | Missing `sitemap.xml`, `rel="canonical"`, `og:image`, `og:url`, and JSON-LD schema |
| Code health | 8/10 | `src/` atomic structure, `npm run build` exit 0 | No `lint`/`typecheck` scripts; leftover `dist/` directory; `next/font/google` needs network at build |
| Backend and API | N/A (Static) | `next.config.mjs` (`output: "export"`), no `functions/` | No backend; form needs `mailto:` fallback or Worker/Form endpoint |
| Security | 8/10 | `public/_headers`, live headers, no secrets/env in `src/` | Good security headers (`DENY`, `nosniff`, `Referrer-Policy`); no CSP header |

---

## Issue Backlog

| Issue | Evidence | Impact | Effort | Risk | Priority |
| --- | --- | --- | --- | --- | --- |
| Enquiry form does not open email draft or submit to any service | `src/components/organisms/ContactSection.jsx#L138-L167`, `#L214`, `#L403` | Visitors submitting enquiries get a fake `"Enquiry validated"` message and nothing is sent | Low (`mailto:` / Worker API) | Low | **P0** |
| `Avishkar` `demoUrl` (`https://avishkar-two.vercel.app`) returns HTTP `404` | `src/data/projects.js#L26-L34`, live curl `404` | Broken Live Demo button in modal & inaccurate `"deployed live on Vercel"` copy | Low | Low | **P0** |
| Missing `/sitemap.xml` and `Sitemap:` entry in `robots.txt` | Live `/sitemap.xml` HTTP `404`; `public/robots.txt` | Reduced search engine discovery of `/about`, `/service`, `/project*` | Low | Low | **P1** |
| Missing `canonical`, `og:image`, `og:url`, and JSON-LD `Person`/`WebSite` schema | `src/app/layout.js#L19-L29`, live HTML check (`False`) | Weak social share previews and incomplete structured SEO | Low | Low | **P1** |
| `ProjectCard` uses clickable `<motion.article onClick>` instead of semantic `<button>` / `<a>` | `src/components/molecules/ProjectCard.jsx#L18-L25` | Keyboard users cannot Tab-focus or press Enter to open `ProjectModal` | Low | Low | **P1** |
| `ProjectModal` lacks focus trap / focus restoration on close | `src/components/organisms/ProjectModal.jsx#L6-L15` | Keyboard focus can escape behind modal backdrop | Low | Low | **P1** |
| Missing `lint` and `typecheck` scripts in `package.json`; `next/font/google` blocks offline builds | `package.json#L7-L13`, sandbox `npm run build` failure | No automated lint gate; offline CI/sandbox builds fail | Low | Low | **P2** |
| Leftover `dist/` folder from older build in workspace root; empty `/project/game` tab | `dist/` (`index.html` 1,626 B), `src/data/projects.js#L93` | Minor repo clutter and empty Games tab | Low | Low | **P2** |

---

## Unknowns

| Item | Why unknown | Needed from |
| --- | --- | --- |
| Live visual layout, mobile overflow (390/768/1024/1440), computed contrast, runtime console errors, and actual canvas/GSAP FPS | Chrome DevTools MCP failed (`DevToolsActivePort` not found at `C:\Users\NEERAJ\AppData\Local\Google\Chrome\User Data\DevToolsActivePort`) | User to enable Chrome remote debugging (`chrome://inspect/#remote-debugging`) if full live browser QA is needed before Stage 6 |
| Preferred enquiry delivery mechanism (`mailto:` draft vs Cloudflare Worker email API) | `ContactSection.jsx` copy says email draft opens automatically, while success banner mentions mailing service hook | User confirmation in Stage 2 |
| Updated live URL for `Avishkar` (or whether to remove `demoUrl` and keep GitHub repo only) | `https://avishkar-two.vercel.app` returns HTTP `404` | User confirmation in Stage 2 |

---

## Decision

| Decision | Reason | Preserve | Risk |
| --- | --- | --- | --- |
| **fix** | Codebase is a clean, synced Next.js 15 static export on Cloudflare Workers (`out/`). Only targeted P0/P1 fixes (enquiry submission, broken `Avishkar` demo link, SEO metadata/sitemap, card/modal keyboard accessibility) are needed—not a UI rewrite or rebuild. | All existing routes (`/`, `/about`, `/service`, `/project`, `/project/app`, `/project/game`), Rosso Corsa + Carbon design tokens, `wrangler.jsonc` & `public/_headers`, and verified GitHub links. | Low if changes are scoped to `ContactSection.jsx`, `projects.js`, `layout.js`, `ProjectCard.jsx`, `ProjectModal.jsx`, and `sitemap`/`robots`. |
