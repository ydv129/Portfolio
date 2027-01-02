# Design Polish Audit (Batch 4/5)

> **Mode**: Audit only (no source code changes).  
> **Goal**: Preserve the existing Rosso Corsa + Matte Carbon identity, typography, 44px+ mobile touch targets, and smooth GPU animations while thinning vertical bloat, repetition, and excessive card/section padding.  
> **Evidence note**: All measurements are read directly from `src/components/organisms/*.jsx` and `src/components/molecules/ProjectCard.jsx`. Runtime visual/screenshot proportions are **code-based estimates** (Chrome DevTools MCP unavailable).

---

## Batch D1 Final — H2 Improved Hero & Navbar *(Locked & Implemented)*

- **Theme Tokens (`src/app/globals.css`)**: Dark bg `#070708`, Light bg `#FAFAF8`, Dark name `#F5F5F4`, Light name `#111113`, Coral accent `#FF5A4E` in both modes, circular `#darkMode` toggle (`40px` desktop, `44px` mobile), subtle `.particles-css` (`0.25` mobile / `0.4` desktop).
- **Navbar (`src/components/organisms/Navbar.jsx`)**: `64px` mobile / `72px` desktop, `max-w-[1280px]`, `20px` / `32px` side padding, `40px` favicon + `NEERAJ YADAV`, `Profile / Stack / Work / Contact` (`gap-8`), theme toggle + `44px` coral `Connect` pill.
- **Hero (`src/components/organisms/HeroSection.jsx`)**: `min-h-[100svh]`, `max-w-[1280px]`, split-line `<h1>` (`NEERAJ` left solid / `YADAV` right `2px` `#FF5A4E` outline, `clamp(52px,16vw,72px)` mobile / `clamp(72px,11vw,168px)` desktop), centered original `.core-breath` hexagon + `/favicon.ico` animation (`240px` mobile / `320px` desktop) with subtle coral radial glow & concentric orbit rings, 4 non-button glass node labels (`React`, `Next.js`, `Python`, `Node.js`), bottom baseline (`Full-Stack Developer` + intro + `India / Open to opportunities` | scroll indicator line | `52px` `Explore Work` + `GitHub` pills).
- **Resume Link**: `CONTENT NEEDED` (no resume file or URL found in `src/` or `public/`; omitted).

---

## Batch D1C — Locked Hero Design *(Superseded by D1 Final H2)*

- **Layout**: `max-w-[1180px]`, `px-[24px]`, `pt-[48px] pb-[48px] lg:pt-[72px] lg:pb-[56px]`, plain `#111215` background, `1.1fr 0.9fr` desktop grid (`gap-[64px]`).
- **Left Column**: `Available for projects` (`13px`, `#a1a1aa`, green dot), `NEERAJ YADAV.` H1 (`46px` mobile / `clamp(56px,6vw,76px)` desktop, coral dot), `Full-Stack Developer` (`22px`/`28px`, `#d4d4d8`), 2-line intro (`17px`, `max-w-[540px]`), and 2 `48px` pill buttons (`Explore Work` coral + `GitHub` transparent bordered).
- **Right Column**: Original `.core-breath` hexagon + `/favicon.ico` emblem moved as-is into a borderless `320px` (mobile) / `420px` (desktop) wrapper with subtle coral radial glow (`0.12` opacity). No node chips, no floating icons, no extra hexagon frames.
- **Bottom Strip**: `CORE STACK` / `React / Next.js / TypeScript / Python / Node.js / PostgreSQL` (`13px`, `#71717a`, `border-t border-[#ffffff14] pt-[20px]`).

---

## Batch D1B — Hero Correction *(Rejected / Superseded by D1C)*

### Original Logo Animation Identification (`src/components/organisms/HeroSection.jsx`)

- **Imports & Hooks**: `HeroSection` uses `React, { useState }`, `dynamic` (`HeroParticles` with `ssr: false` — to be removed per D1B), and `motion` (`framer-motion` `containerVariants` / `itemVariants`).
- **Original Core Logo Animation (`HeroSection.jsx#L225-L254`)**:
  - Wrapper: `<div className="core-breath relative flex h-28 w-28 items-center justify-center">` (`.core-breath` keyframe animation in `src/app/globals.css`).
  - Inner glow: `<div className="absolute inset-0 rounded-full bg-rosso-corsa/20 blur-xl" aria-hidden="true" />`.
  - Inner SVG: `<svg viewBox="0 0 120 120" className="h-full w-full text-light-primary dark:text-dark-primary" aria-hidden="true">` containing two `<polygon>` layers (`points="60,6 108,33 108,87 60,114 12,87 12,33"` and `points="60,16 98,38 98,82 60,104 22,82 22,38"`).
  - Core emblem: `<img src="/favicon.ico" alt="Neeraj Yadav core emblem" className="absolute h-10 w-10 object-contain" />`.
- **Original Trace Pulse Animation (`HeroSection.jsx#L155-L187`)**:
  - `<svg>` with `.trace-pulse trace-delay-1/2/3` CSS stroke-dashoffset animations in `var(--accent-fill)`.
- **D1B Rule**: Keep `.core-breath`, its inner glow, both `<polygon>`s, `/favicon.ico`, and `.trace-pulse` intact inside the right-column wrapper (`280px–320px` mobile, `360px–400px` desktop) without inventing a giant static hexagon.

---

## Batch D1 — Navbar + Hero Redesign *(D1 Failed — Superseded by D1B)*

- **Navbar (`src/components/organisms/Navbar.jsx`)**: `h-16 md:h-[68px]`, `max-w-[1180px]`, removed heavy pill box around desktop links (replaced with clean horizontal links + active underline), light backdrop blur + bottom border; mobile keeps logo, theme toggle, and `44px` menu button.
- **Hero (`src/components/organisms/HeroSection.jsx`)**: Desktop `55fr / 45fr` split (`gap-14`, `max-w-[1180px]`) fitting within one screen; left side has `Available for projects` status, `NEERAJ YADAV` H1 (`42px` mobile / `60px` desktop), `Full-Stack Developer` role, 2-line intro (`max-w-[560px]`), and 2 `48px` buttons (`Explore Work` primary + `GitHub` secondary); right side has central N hexagon core (`300px–320px` mobile / `420px` desktop) with 4 orbit-connected keyboard-focusable node chips (`Frontend`, `Backend`, `Data`, `Motion`) and 1-line detail below. Removed `HeroParticles` floating icons, extra background blobs, and `Get in Touch` button.
- **Background (`src/app/globals.css`)**: Subtle `.particles-css` opacity (`0.45`) and coral glow restricted behind the logo core.

---

## Section Measurements (From Code)

| Section | Padding (Top/Bottom) | Min-Height | Heading Size | Card Padding | Card Gap | Content Blocks | Mobile & Desktop Estimate |
| --- | --- | --- | --- | --- | --- | --- | --- |
| **Navbar** (`Navbar.jsx`) | `h-16` (64px bar) | `64px` | `text-sm` brand | `p-1` nav pill | `gap-4` | Logo, 4 nav pills, Connect (`min-h-[40px]` desktop), Theme toggle (`h-11 w-11`), Mobile menu (`h-11 w-11`) | Compact & balanced; no bloat. |
| **Hero** (`HeroSection.jsx`) | `py-16 md:py-24` (64 / 96px) | `min-h-[calc(100vh-4rem)]` | `text-4xl sm:text-6xl lg:text-7xl` | `px-3.5 py-2` nodes | `gap-3.5` CTAs; `gap-6 md:gap-8` grid | Badge, H1, 3-line subtitle, 3 CTAs, topology diagram (`mt-14 pt-4`, `min-h-[240px]`, 6 nodes + `h-28 w-28` core) | **Tall**: exceeds 100vh on standard laptops; mobile wraps 6 nodes + core vertically. |
| **Profile** (`AboutSection.jsx`) | `py-20 md:py-24` (80 / 96px) | None | `text-3xl sm:text-4xl` (`h3`: `text-2xl sm:text-3xl`) | `p-7 sm:p-8` (28 / 32px) | `gap-6` grid; `gap-8` left; `gap-4` right | Header + location pill, bio + 3 stats + 3 CTAs (`col-span-7`), 4-tab Discipline Spec + detail box (`col-span-5`) | **Medium-tall**: `gap-8` + `p-8` + `py-24` creates generous vertical air. |
| **Stack** (`TechMarquee.jsx`) | `py-20 md:py-24` (80 / 96px) | Bento cards `min-h-[250px]` | `text-3xl sm:text-4xl` | `p-6` (24px) | `gap-5` (`mb-10` before marquee) | Header + 4 tabs, 5 Bento cards (each with `mt-6` visual), 2-row marquee (`space-y-3`) | **Heaviest section**: 5× `min-h-[250px]` cards stack to ~1,600px+ on mobile. |
| **Capabilities** (`ServicesSection.jsx`) | `py-20 md:py-24` (80 / 96px) | None | `text-3xl sm:text-4xl` (`h3`: `text-2xl`) | `p-7` (28px) | `gap-6` | Sprint/Retainer toggle, heading, 3 scope cards (tag, title, 4 bullets `mb-8`, full-width CTA), archive link (`mt-10`) | **Slightly tall**: `py-24`, `mb-12`, `my-5 pb-5`, `mb-8` add extra vertical height. |
| **Selected Work** (`ProjectsSection.jsx` + `ProjectCard.jsx`) | `py-20 md:py-24` (80 / 96px) | None | `text-3xl sm:text-4xl` (`h3`: `text-lg`) | `p-6` (24px) | `gap-6` | Header + 4 tabs, 3 cards (`aspect-video` SVG + title + 2-line desc + `pt-5` action), archive link (`mt-10`) | **Clean on desktop**, slightly tall on mobile when 3 cards stack. |
| **Project Enquiry** (`ContactSection.jsx`) | `py-20 md:py-24` (80 / 96px) | None | `text-3xl sm:text-4xl` | `p-6 sm:p-10` (24 / 40px) | `space-y-5` | Badge, H2, subtitle, 4 scope pills, 2-col Name/Email, `rows={4}` textarea, 2 buttons, privacy note | **Tall form card**: `p-10` + `mb-8` + `space-y-5` + `rows={4}` creates high vertical footprint. |
| **Footer** (`Footer.jsx`) | `py-8` (32px) | None | `text-sm` | None | `gap-4` | Brand + copyright, 2 icon links (`h-11 w-11`) | Compact & balanced; no bloat. |

---

## Content Repetition Findings

1. **Hero vs Profile**: Hero subtitle lists `"React, Next.js, TypeScript, Python, Node.js, and modern databases"`, and Profile's left card repeats `"focused on React, Next.js, TypeScript, Python, Node.js, and modern SQL/NoSQL backends"` right below it.
2. **Profile Discipline Spec vs Stack Bento**: Profile's 4 Discipline tabs (`Frontend Systems`, `Motion Choreography`, `Backend & APIs`, `Data & Tooling`) cover the exact same 4 themes as Stack's 5 Bento cards (`UI Runtime`, `Data Layer`, `Type Safety & Backend`, `60fps Pipeline`, `Workflow & Tools`), while the 2-row marquee already displays all 20 tools.
3. **Capabilities / Selected Work / Enquiry**: No problematic text repetition; vertical spacing is the main contributor to page length.

---

## Design Polish Action Table

| Section | Current problem | Thin action | Target spacing/size | Files | Risk | Priority |
| --- | --- | --- | --- | --- | --- | --- |
| **Stack** | Tallest section (`min-h-[250px]` × 5 cards + 2 marquee rows + `py-24`); repeats Profile disciplines | Compact Bento cards (lower `min-h`, tighter visual margin) and tighten section/header spacing | `py-14 md:py-16`, `mb-7`, `min-h-[185px]` cards (`p-5`), `mt-4` visuals | `src/components/organisms/TechMarquee.jsx` | Low | **P1** |
| **Hero** | `py-24` + `mt-14` + `min-h-[240px]` topology exceeds 100vh on laptops; subtitle repeats Profile stack list | Tighten vertical rhythm and trim subtitle to 1 crisp value-prop line | `py-12 md:py-16`, `mt-10` topology (`min-h-[200px]`), `h-24 w-24` core | `src/components/organisms/HeroSection.jsx` | Low | **P1** |
| **Profile** | `py-24`, `p-8`, `gap-8` create excess height; bio repeats Hero tech list | Tighten outer/card padding and focus bio on engineering approach (avoid listing full stack again) | `py-14 md:py-16`, `mb-8`, `p-6 sm:p-7`, `gap-6` | `src/components/organisms/AboutSection.jsx` | Low | **P1** |
| **Project Enquiry** | `py-24` + `p-6 sm:p-10` + `mb-8` + `rows={4}` makes card unnecessarily tall | Tighten card padding, vertical form gaps, and default textarea rows (keep `44px+` inputs/buttons) | `py-14 md:py-16`, `p-5 sm:p-8`, `mb-6`, `space-y-4`, `rows={3}` | `src/components/organisms/ContactSection.jsx` | Low | **P2** |
| **Capabilities** | `py-24`, `mb-12`, `p-7`, `mb-8` inflate mobile stack height | Trim section/card padding and list spacing while preserving readability | `py-14 md:py-16`, `mb-8`, `p-6`, `mb-6 space-y-2.5`, `mt-8` | `src/components/organisms/ServicesSection.jsx` | Low | **P2** |
| **Selected Work** | `py-24`, `mb-12`, `p-6` add extra height on mobile 3-card stack | Trim section/header/card-body padding; keep `aspect-video` cover & `44px` touch ergonomics | `py-14 md:py-16`, `mb-8`, `p-5`, `pt-4`, `mt-8` | `src/components/organisms/ProjectsSection.jsx`, `src/components/molecules/ProjectCard.jsx` | Low | **P2** |
| **Navbar** | Already `h-16` with `44px` mobile targets | **Keep as-is** (do not thin) | `h-16` | — | None | Skip |
| **Footer** | Already `py-8` single-row with `44px` icon targets | **Keep as-is** (do not thin) | `py-8` | — | None | Skip |
