# Qamar Abbas — Portfolio

Personal portfolio of **Qamar Abbas**, an AI/ML engineer and Python developer in Islamabad, Pakistan, studying BS Artificial Intelligence at Shifa Tameer-e-Millat University.

**Live:** https://protfolio-4wo9.vercel.app · **Resume:** [/resume](https://protfolio-4wo9.vercel.app/resume) ([PDF](https://protfolio-4wo9.vercel.app/resume.pdf))

## What's on the site

- **Projects** with dataset, method, results and live/code links: CropDoc GB (AI plant-disease scanner with live camera detection), Raahi (multi-agent trip planner), Explore GB (OWL-ontology tourism knowledge system), The Travel Agency (Claude tool-use travel agent with a Flask backend), KKH Road Status (calibrated road-risk model), Diabetes Risk Assessment, USWA AI Assistant, GPA and loan predictors, UniPredict, Rang-o-Dastakari (handmade crochet shop with a customisation studio), Rizvi Rice (shop website with an owner dashboard), Glacier Lake Watch (final-year project, in progress), and more.
- **Certifications**: eleven verifiable Coursera certificates (IBM, DeepLearning.AI, Stanford Online, University of Michigan, Vanderbilt, Microsoft, UC Irvine), a Corvit Academy machine-learning course, plus school courses and awards.
- **Resume** at `/resume`: a one-page A4 CV rendered from the same data as the site, printable and exported to `public/resume.pdf`.
- Services, experience, a WhatsApp-based project inquiry form and a small rule-based chatbot.

## Stack

Next.js 14 (App Router) · TypeScript · Tailwind CSS · Framer Motion · deployed on Vercel.

### Design

A product-landing-page layout with a light and a dark theme (follows the system setting, with a toggle in the navbar that is remembered):

- Centered hero with the strongest project shown in a browser window, and live counters
- "Verified courses from" logo strip, an About bento and "What I build" capability cards
- Project grid with category filters, "show all" and a details dialog (dataset, method, results)
- Skills, experience timeline, certificate grid, service cards, FAQ accordion and a contact form that opens WhatsApp
- Subtle fade-in animations only; all of them respect "reduce motion"
- Colours are CSS variables in `app/globals.css` (`--bg`, `--surface`, `--fg`, `--muted`, `--brand` …), exposed to Tailwind as `bg-bg`, `text-fg`, `border-line` and so on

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
| `components/fx/` | Small motion helpers: fade-in reveal, counters, local time |
| `public/projects`, `public/certificates` | Screenshots and certificates (WebP) |

## Updating the resume PDF

`public/resume.pdf` is Qamar's own resume file (the "Download résumé" buttons serve it). The `/resume` web page shows the same content from `lib/resume.ts`, so when the PDF changes, update that file to match.

## Site URL

Canonical links, the sitemap and social previews use `https://protfolio-4wo9.vercel.app`. If the domain changes, set `NEXT_PUBLIC_SITE_URL` in the Vercel project settings.

## Credits

Tech logos from [Devicon](https://devicon.dev) (MIT) and [Simple Icons](https://simpleicons.org) (CC0); university and issuer logos belong to their owners and are used only to identify them.
