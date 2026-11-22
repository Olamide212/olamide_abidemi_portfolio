# Taiwo Abidemi Olamide — Portfolio

Personal portfolio built with **Next.js (App Router) + TypeScript**. Static, fast, no backend needed.

## Run it locally

```bash
npm install
npm run dev        # http://localhost:3000
```

## Edit your content

Everything (bio, projects, experience, skills, links) is in **`lib/data.ts`** — edit that one file.

- **LinkedIn:** set `linkedin` to your profile URL (`https://www.linkedin.com/in/...`). The button appears automatically.
- **CV download:** put your PDF at `public/cv.pdf`, then set `cvUrl: "/cv.pdf"`. A "Download CV" button appears.
- **Accent colour:** change `--accent` at the top of `app/globals.css`.

## Deploy (free) on Vercel

1. Push this folder to a new GitHub repo.
2. Go to vercel.com → Add New → Project → import the repo → Deploy.
3. Optional: add a custom domain in Project → Settings → Domains.

## Structure

```
app/layout.tsx   fonts, SEO metadata
app/page.tsx     the page sections
app/globals.css  design tokens and styles
app/icon.svg     favicon
lib/data.ts      all content
```
