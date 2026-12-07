# Henok Anshiso — portfolio

Personal portfolio: a one-page site plus a case-study page per project. Next.js 16 (App Router),
React 19, Tailwind CSS 4, fully static. There are no API routes, database or env vars to set.

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint
npm run build    # static build; fails on type errors (Next 16 no longer lints during build)
```

> This repo pins Next.js 16, which differs from older Next versions. Check
> `node_modules/next/dist/docs/` before changing framework-level code (see `AGENTS.md`).

## Editing content

Almost everything lives in **`src/lib/content.ts`**:

| Export | What it drives |
| --- | --- |
| `site` | Name, role, tagline, summary, contact details, CV path |
| `stats`, `practices`, `skillGroups`, `education`, `leadership` | Home page sections |
| `experience` | Experience timeline |
| `projects` | Project cards (array order is display order; the first card is featured) and `/projects/<slug>` pages |

A project needs `slug`, `title`, `eyebrow`, `summary`, `description`, `highlights`, `stack`, `year`,
`status`, `role`, `code` and `screenshots`. Optional fields:

- `status`: `live`, `live-soon`, `in-progress` or `case-study` (the label on the card)
- `code`: `{ visibility: "public", url }` shows a Code button. `private` and `employer` show a
  label only.
- `liveUrl`: adds a "Live demo" button. Set it only when the demo URL works.
- `screenshots`: `{ src: "/media/<slug>/NN-name.png", alt }`. The first one is the card cover; with
  none, the card shows a generated title cover.
- `video`: `{ youtubeId, title }`. With an empty `youtubeId` there's no player. Once you paste an id,
  the project page shows a click-to-play YouTube embed. Nothing loads from YouTube until a visitor
  presses play.

Adding or removing a project automatically updates the home page, its case-study page, its Open Graph
image and the sitemap.

## Media

- **Screenshots** go in `public/media/<slug>/`, 1440×900 PNGs (16:10) to match the cards. `next/image`
  serves resized versions.
- **Walkthrough videos** go on YouTube, not in this repo. The recorded `.webm` files sit in
  `demo-videos/` and git ignores them. `demo-videos/README.md` (committed) has suggested titles,
  descriptions, the chapter lists to paste into YouTube, and the steps to wire the ids in.

## Deploying (Vercel Hobby, free, no card)

1. Push this folder to a GitHub repository.
2. On vercel.com, sign up with GitHub (Hobby plan), then **Add New → Project** and import the repo.
   It detects Next.js; leave the build settings at their defaults and deploy.
3. Every push to the default branch redeploys. Pull requests get preview URLs.

No environment variables are required. Canonical URLs, the sitemap and Open Graph images use Vercel's
production URL automatically. If you add a custom domain, set this in Vercel's project settings and
redeploy:

```
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

Hosting choices for the projects themselves are in `DEPLOYMENT_PLAN.md`, which stays local (git
ignores it because it lists security issues).

## Generated assets

| Route | Source |
| --- | --- |
| `/opengraph-image`, `/projects/<slug>/opengraph-image` | `src/app/**/opengraph-image.tsx` and `src/lib/og-card.tsx` |
| `/icon`, `/apple-icon` | `src/app/icon.tsx`, `src/app/apple-icon.tsx` |
| `/sitemap.xml`, `/robots.txt` | `src/app/sitemap.ts`, `src/app/robots.ts` |

## CV

The downloadable CV is `public/cv/Henok_Anshiso_CV_2026.pdf`, printed from
`cv-source/Henok_Anshiso_CV.html` with headless Microsoft Edge (PowerShell):

```powershell
$edge = "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
$src  = (Resolve-Path cv-source\Henok_Anshiso_CV.html).Path -replace '\\', '/'
& $edge --headless=new --disable-gpu --no-pdf-header-footer --virtual-time-budget=10000 `
  "--print-to-pdf=$PWD\public\cv\Henok_Anshiso_CV_2026.pdf" "file:///$src"
```

Open the PDF afterwards and check the page breaks; the HTML is styled for US Letter (`@page`). If you rename the PDF,
update `site.cvPath` in `content.ts`.
