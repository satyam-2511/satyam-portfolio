# SATYAM — Product Designer & UI/UX Portfolio

A tactile editorial portfolio built with **Next.js App Router**, **React**, **TypeScript**, **Tailwind CSS**, **GSAP + ScrollTrigger**, **Lenis**, and **Matter.js**.

---

## Key Features

- **Tactile Editorial Visual Language**: Acid chartreuse (`#B6FE00`) and deep forest green (`#034102`) paper-grain canvases, asymmetric SVG curved section boundaries, masking/kraft tape details, perforated dotted seams, and condensed display typography paired with `Inter Tight` and handwritten `Nothing You Could Do` annotations.
- **Interactive Motion Choreography**:
  - Session preloader curtain & multi-band curved page transitions
  - Top-right `PULL ME` notched hanging drawer navigation with hover thumbnail pop-outs
  - Scroll-scrubbed unrolling centerpiece ribbon & cardboard philosophy word reveal
  - Continuous curved SVG `<textPath>` wave ticker
  - **6-Project Orbital Dial Showcase** (`PawPal`, `Scoop Club`, `Finpilot`, `HabitNest`, `Booknook`, `Studio Kit`) with top-to-bottom theme palette wipes
  - Pinned horizontal **Design Process** track (`01 Research → 02 Define → 03 Design → 04 Build`) on desktop, reworked into vertical stages on mobile
  - **Matter.js** physics-driven project medallions & clickable social discs in the footer
  - Full `@media (prefers-reduced-motion: reduce)` fallbacks across all routes
- **File-Driven Content Management**:
  - All portfolio projects, categories, homepage copy, about biography/skills/experience, navigation, and SEO settings live cleanly in [`src/data/portfolio-content.ts`](src/data/portfolio-content.ts) with strict TypeScript types in [`src/types/portfolio.ts`](src/types/portfolio.ts).

---

## Editing Portfolio Content Manually

1. Open `src/data/portfolio-content.ts` to edit:
   - `siteSettings` (brand name, role, location, email, copyright, default SEO)
   - `navigationData` (drawer menu links, footer links, social links)
   - `categories` (color palettes and discipline filter categories)
   - `projects` (case study titles, slugs, metadata, imagery, and narrative `caseStudyBlocks`)
   - `homepageData` & `aboutPageData` (hero headlines, philosophy sticky notes, process stages, bio, skills, and experience)
2. Place new images inside `public/images/` and reference them with `/images/your-file.jpg`.

---

## Local Development Setup

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Verification Commands

```bash
npm run typecheck
npm run lint
npm run build
```

---

## Vercel Deployment

1. Push the repository to GitHub/GitLab/Bitbucket and import it into Vercel.
2. Optionally set `NEXT_PUBLIC_SITE_URL` and `CONTACT_WEBHOOK_URL` in **Vercel Project Settings → Environment Variables**.
3. Deploy (`vercel.json` is configured with Next.js framework defaults).
