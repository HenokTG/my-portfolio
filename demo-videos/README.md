# Demo videos for YouTube

These walkthroughs were recorded from local runs with demo data only (local databases, demo users,
fictional operators and clubs). They are **not deployed**: the `.webm` files are git-ignored. Upload
them to YouTube, then paste each video id into `src/lib/content.ts`.

## How to wire a video in

1. Upload the file. **Unlisted** works for embedding and keeps it off your channel page; **Public**
   also lets people find it on YouTube. Either way leave "Allow embedding" on (the default) and set
   "Made for kids" to No.
2. For the three long walkthroughs, paste the matching `*.chapters.txt` at the end of the
   description. YouTube turns the timestamps into chapters (each list starts at 0:00 and every
   chapter is at least 10 seconds, which YouTube requires).
3. Copy the id from the video URL: `https://youtu.be/<id>` or `https://www.youtube.com/watch?v=<id>`.
4. In `src/lib/content.ts`, find the project and fill in `video.youtubeId`:

   ```ts
   video: { youtubeId: "<your-video-id>", title: "IFRS 9 Credit Impairment: from upload to approved ECL" },
   ```

   While `youtubeId` is empty the project page simply has no player, so it is safe to deploy first and
   add ids later. Once an id is set, the card button changes to "Case study & demo".

The page shows the project's first screenshot with a play button; YouTube loads only when someone
presses play.

## Files

| File | Length | Project slug | Suggested YouTube title |
|---|---|---|---|
| `ifrs-9.webm` + `ifrs-9.chapters.txt` | 7:20 | `ifrs-9` | IFRS 9 Credit Impairment: from upload to approved ECL |
| `trading-app.webm` + `trading-app.chapters.txt` | 7:14 | `trading-app` | Trade Recommendation Engine: admin panel tour |
| `multi-language-news.webm` + `multi-language-news.chapters.txt` | 5:44 | `multi-language-news` | Multilingual news: translation review workflow |
| `ethionest.webm` | 0:21 | `ethionest` | EthioNest Expense Manager walkthrough |
| `revenue-dashboard.webm` | 0:24 | `revenue-dashboard` | Revenue & Operations Reporter walkthrough (demo data) |
| `sales-csv-grpc.webm` | 0:49 | `sales-csv-grpc` | Streaming a 5-million-row CSV through FastAPI and gRPC |

All are 1440×900, silent, WebM (YouTube accepts WebM directly). The long ones show a cursor with
click ripples and a short caption at the start of each chapter.

## Suggested descriptions

**ifrs-9**: Expected-credit-loss workbench for banks, built with Django REST, Celery, Channels,
PostgreSQL, pandas and React. The full monthly flow for June 2026: upload the macro workbook and run
FLI-CCF, append PD history, upload the loan book and run the ECL analysis with live progress, then
remark on and approve both results. After approval the dashboard and the five reports (term-loan
ECL, other assets, cure rates, collections LGD, macro projections) show the month. Also shown:
inviting a user and changing their privilege, institution settings and analysis configurations.
Demo data.

**trading-app**: Admin panel of a self-hosted Go engine that grades trade setups for crypto, FX and
gold and never places orders. Shown: the decision inbox, signal history with the "why no
recommendation?" detail, a manual analysis run, shadow performance with calibration and skip
analysis, queuing a 90-day replay and comparing it with an earlier run, a recommendation's levels,
rationale, gates and outcome, recording a trade in the journal, system health and job status,
versioned strategy settings, and the data pages (providers, instruments, canonical bars, news,
economic calendar, FX quotes).

**multi-language-news**: Django back office that machine-translates English football news into
Amharic and Afaan Oromo and routes every translation through human review. As the Amharic
reviewer: claim from the queue, review side by side with glossary hints, re-translate one paragraph
with an instruction, approve, and reject another with a reason. As the editor: publish the English
original and then the approved translation, read its history, re-check a paragraph whose English
changed, retry a failed translation job, create an article and machine-translate it, then the
glossary, translation memory and sources. Fictional clubs and players; the free fake translator.

**ethionest**: Multi-user expense manager (Next.js App Router, Prisma, Auth.js). Shown: sign-in,
90-day dashboard with previous-period comparison, switching display currency to USD, the Amharic
interface, the expense list and the add-expense form. Demo account.

**revenue-dashboard**: Reporting and admin platform for gaming operators (Next.js, Refine, MongoDB,
NextAuth). Shown: monthly and daily revenue reports with totals, operators and role-scoped users.
Fictional operators and generated figures.

**sales-csv-grpc**: A React uploader streams a 142 MB, 5-million-row CSV to a FastAPI gateway, and a
Python gRPC service aggregates it in 1 MB chunks with live progress. Memory grows with the number of
departments, not the file size.

## Check before uploading publicly

- **revenue-dashboard** shows your employer's name and logo (sidebar, the "Convex Revenue" card,
  sign-in page). Get your employer's OK first, or keep the video unlisted and the case study
  text-only.
- **ifrs-9** shows the institution logo used in the app's branding. Confirm you may show it.
