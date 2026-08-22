# Manideep Sunkari — Portfolio

Personal portfolio for **Manideep Sunkari**, AI Engineer / final-year B.Tech CSE (AI/ML) student,
built on top of the layout, animations and interactions from
[Srikanth Nani's portfolio](https://github.com/iamsrikanthnani/srikanthnani.com) (used with attribution — see LICENSE).

## Stack
Next.js 14 (App Router) · TypeScript · Tailwind CSS · Framer Motion · GSAP · Locomotive Scroll

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Editing your content
All personal content lives in `app/data/*.ts` — no need to touch components:

- `hero.ts` — name / title on the landing section
- `about.ts` — bio, quote, GitHub username used for the contribution graph
- `experience.ts` — currently holds your education entry (Noida International University)
- `projects.ts` — your 4 projects (RAG Document Chat, Diabetes Risk Prediction, Resume/JD Matcher, Auth System)
- `skills.ts` — tech stack icons
- `contact.ts` — email + social links

## Before you deploy
- [ ] Update `SITE_URL` in `app/layout.tsx`, and the URL in `app/sitemap.ts` / `app/robots.ts` once you have your final domain (e.g. your Vercel URL).
- [ ] Replace `public/favicon.ico` and `public/site-image.png` with your own (currently the originals from the reference repo).
- [ ] Add a resume PDF to `public/` (e.g. `public/Manideep_Sunkari_Resume.pdf`) and link it from the Contact or About section if you want a resume download button.
- [ ] Double check the live-demo links in `projects.ts` are still up (Render free-tier apps can sleep/spin down).

## Deploy
Easiest path is [Vercel](https://vercel.com/new) — import this repo/folder and it deploys with zero config.

## Credit
Original design & engineering: [github.com/iamsrikanthnani/srikanthnani.com](https://github.com/iamsrikanthnani/srikanthnani.com)
