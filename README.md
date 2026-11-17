# Dewi Ayu Safitri — Portfolio

An editorial-style portfolio for a frontend developer, built with Next.js,
TypeScript, and Tailwind CSS. The site presents selected enterprise case
studies, an experience timeline, a technical toolkit, and a contact form.

## Tech stack

- **Framework:** Next.js 16 (App Router, React 19)
- **Language:** TypeScript
- **Styling:** Tailwind CSS 4 (PostCSS)
- **Icons:** React Icons
- **Contact form:** Web3Forms
- **Deployment:** Vercel-ready

## Getting started

Requirements: **Node.js 20.9 or newer**.

```bash
npm install
cp .env.example .env.local
npm run dev
```

The dev server runs at [http://localhost:3005](http://localhost:3005).

## Environment variables

| Variable | Required | Description |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Recommended | Canonical URL used for metadata, sitemap, and robots. Falls back to `VERCEL_PROJECT_PRODUCTION_URL` on Vercel, then `http://localhost:3005`. |
| `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` | Yes, for the form | Web3Forms access key. Create one at [web3forms.com](https://web3forms.com) and restrict it to your deployed domain. |

Both variables are public and ship to the browser. Never put private secrets
in a `NEXT_PUBLIC_*` variable.

## Editing content

Site content lives in plain JSON under `data/`:

| File | Contents |
| --- | --- |
| `data/profile.json` | Name, role, location, description, about paragraphs |
| `data/experience.json` | Current role and experience milestones |
| `data/projects.json` | Project cards and case-study details |
| `data/skills.json` | Tech stack and capability groups |
| `data/contact.json` | Social links and resume |
| `data/navigation.json` | Navigation items, marquee text, CTA |

Types for these files are defined in `types/portfolio.ts`.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server on port 3005 |
| `npm run build` | Create a production build |
| `npm start` | Serve the production build |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Run the TypeScript compiler |

## Project structure

```
app/
  components/       Decorative and shared UI components
  layouts/          Home page sections (hero, about, experience, work, skills, contact)
  project/[slug]/   Case-study detail pages
  globals.css       Design tokens and component styles
data/               Editable site content
lib/                Data access and site URL helpers
public/assets/      Images, project covers, and resume
types/              TypeScript interfaces for content
```

## Deploying

1. Push the branch you want to deploy.
2. Import the repository into Vercel (or deploy with `vercel`).
3. Set `NEXT_PUBLIC_SITE_URL` and `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` in the
   project's environment variables.
4. Deploy, then verify the contact form from the production domain.

Next.js is detected automatically, so no custom build command is required.
