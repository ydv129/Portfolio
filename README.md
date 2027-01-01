# NEERAJ YADAV — Developer Portfolio

Full-stack developer portfolio built with **Next.js 15 (App Router)**, **Tailwind CSS**, **GSAP**, **Framer Motion**, and **tsParticles**, structured with **Atomic Design** and configured for static edge deployment on **Cloudflare Workers**.

## Architecture

- **Framework**: Next.js 15 App Router (`output: "export"` static generation into `out/`)
- **Design System**: Hexagonal Precision Bento (Dark & Light mode parity, `Space Grotesk` + `Plus Jakarta Sans` via `next/font/google`, Google Material Symbols Outlined)
- **Motion & Canvas**: GSAP `ScrollTrigger`, Framer Motion `AnimatePresence` / `layoutId`, lazy-loaded `tsParticles` hexagonal backdrop (`prefers-reduced-motion` aware)
- **Folder Structure**:
  - `src/app/` — App Router pages (`/`, `/about`, `/service`, `/project`, `/project/app`, `/project/game`)
  - `src/components/atoms/` — `Badge`, `Button`, `MaterialIcon`, `ProjectSvgCover`
  - `src/components/molecules/` — `AccordionItem`, `PillarRow`, `ProjectCard`, `SkillCard`
  - `src/components/organisms/` — `Navbar`, `HeroSection`, `HeroParticles`, `AboutSection`, `TechMarquee`, `ServicesSection`, `ProjectsSection`, `ProjectGalleryPage`, `ContactSection`, `ProjectModal`, `HexagonBg`, `DarkModeToggle`, `ScrollToTop`, `Footer`
  - `src/components/templates/` — `PageShell`, `MotionRoot`
  - `src/constants/` & `src/data/` — Profile configuration, particle config, skills, services, and project catalog

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Production Build & Cloudflare Workers Deployment

1. Build the static export (`out/`):

```bash
npm run build
```

2. Deploy to **Cloudflare Workers** (Static Assets via `wrangler.jsonc`):

```bash
npx wrangler login
npm run deploy
```

Security and immutable asset caching headers are configured in `public/_headers` and `wrangler.jsonc`.
