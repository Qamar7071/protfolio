# Qamar Abbas — Portfolio

Personal portfolio of **Qamar Abbas**, an AI/ML engineer and Python developer in Islamabad, Pakistan, studying BS Artificial Intelligence at Shifa Tameer-e-Millat University.

**Live:** https://protfolio-4wo9.vercel.app · **Resume:** [/resume](https://protfolio-4wo9.vercel.app/resume) ([PDF](https://protfolio-4wo9.vercel.app/resume.pdf))

## What's on the site

- **Projects** with dataset, method, results and live/code links: CropDoc GB (AI plant-disease scanner with live camera detection), Raahi (multi-agent trip planner), Explore GB (OWL-ontology tourism knowledge system), The Travel Agency (Claude tool-use travel agent with a Flask backend), KKH Road Status (calibrated road-risk model), Diabetes Risk Assessment, USWA AI Assistant, GPA and loan predictors, UniPredict, Rang-o-Dastakari (handmade crochet shop with a customisation studio), Rizvi Rice (shop website with an owner dashboard), Glacier Lake Watch (final-year project, in progress), and more.
- **Certifications**: eleven verifiable Coursera certificates (IBM, DeepLearning.AI, Stanford Online, University of Michigan, Vanderbilt, Microsoft, UC Irvine), a Corvit Academy machine-learning course, plus school courses and awards.
- **Resume** at `/resume`: a one-page A4 CV rendered from the same data as the site, printable and exported to `public/resume.pdf`.
- Services, experience, a WhatsApp-based project inquiry form and a small rule-based chatbot.

## Stack

Next.js 14 (App Router) · TypeScript · Tailwind CSS · Framer Motion · Lenis (smooth scroll) · deployed on Vercel.

### Motion & interaction

Dark, editorial design with award-site style motion, all of it switched off or simplified for people who prefer reduced motion:

- Preloader with a 0 → 100 counter and a curtain reveal
- Inertia smooth scrolling (Lenis) and a reading-progress bar
- Custom cursor that grows over links and turns into a "View / Open" disc over projects
- Hero with an interactive neural-network canvas, masked letter reveals, a text-scramble line, a 3D-tilt portrait and magnetic buttons
- Crossed marquee tapes that speed up and flip direction with the scroll
- Scroll-linked word highlighting, split-word section titles and count-up stats
- Projects pinned in a horizontal-scroll gallery on desktop (stacked list on phones)
- Service rows that fill with colour on hover, with a preview of related work following the mouse
- Timeline rail that draws itself as you scroll

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm run start
```

## Where things live

| Path | What it holds |
| --- | --- |
| `lib/constants.ts` | All portfolio content: profile, skills, projects, certificates, services, experience |
| `lib/resume.ts` | Content of the `/resume` web page, kept in sync with `public/resume.pdf` |
| `lib/logos.ts` | Name → logo map for tool and organisation logos in `public/logos` |
| `app/resume/` | The printable resume page |
| `components/sections/` | One component per section of the home page |
| `components/fx/` | Motion building blocks: smooth scroll, cursor, reveals, marquee, neural canvas, tilt, magnetic |
| `public/projects`, `public/certificates` | Screenshots and certificates (WebP) |

## Updating the resume PDF

`public/resume.pdf` is Qamar's own resume file (the "Download résumé" buttons serve it). The `/resume` web page shows the same content from `lib/resume.ts`, so when the PDF changes, update that file to match.

## Site URL

Canonical links, the sitemap and social previews use `https://protfolio-4wo9.vercel.app`. If the domain changes, set `NEXT_PUBLIC_SITE_URL` in the Vercel project settings.

## Credits

Tech logos from [Devicon](https://devicon.dev) (MIT) and [Simple Icons](https://simpleicons.org) (CC0); university and issuer logos belong to their owners and are used only to identify them.
