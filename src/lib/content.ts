export type ProjectStatus = "live" | "live-soon" | "in-progress" | "case-study";

export type ProjectCode =
  | { visibility: "public"; url: string }
  | { visibility: "private" }
  | { visibility: "employer" };

export type ProjectImage = {
  /** Path under /public, e.g. "/media/ifrs-9/01-dashboard.png" */
  src: string;
  alt: string;
};

export type ProjectVideo = {
  /**
   * YouTube video id: the part after "v=" in youtube.com/watch?v=<id>, or after
   * "youtu.be/". Leave it empty until the video is uploaded; the page then skips the player.
   */
  youtubeId: string;
  title: string;
};

export type Project = {
  slug: string;
  title: string;
  eyebrow: string;
  summary: string;
  description: string;
  highlights: string[];
  stack: string[];
  year: string;
  status: ProjectStatus;
  role: string;
  code: ProjectCode;
  liveUrl?: string;
  /** First image is the card cover. Leave empty to show the generated cover. */
  screenshots: ProjectImage[];
  video?: ProjectVideo;
};

export const statusLabels: Record<ProjectStatus, string> = {
  live: "Live demo",
  "live-soon": "Live demo soon",
  "in-progress": "In progress",
  "case-study": "Case study",
};

export const codeLabels: Record<ProjectCode["visibility"], string> = {
  public: "Public on GitHub",
  private: "Private repo · walkthrough on request",
  employer: "Built for an employer · code not public",
};

export const site = {
  name: "Henok Anshiso",
  shortName: "HA",
  role: "Lead Backend Developer",
  location: "Addis Ababa, Ethiopia",
  email: "hena143877tg@gmail.com",
  phone: "+251 920 80 9496",
  phoneHref: "tel:+251920809496",
  github: "https://github.com/HenokTG",
  cvPath: "/cv/Henok_Anshiso_CV_2026.pdf",
  availability: "Open to select client conversations",
  tagline:
    "I lead backend teams building B2B platforms for sports betting, online casino and finance: event-driven microservices, multi-tenant data, and reporting that holds up in production.",
  summary:
    "Lead backend developer with 6+ years building B2B platforms in sports betting, online casino, finance, public sector and enterprise. I lead the backend team on a new sportsbook and casino platform: .NET 10 and Django services in Clean Architecture, Kafka event pipelines, shared gRPC contracts, an API gateway and ClickHouse reporting. I own technical direction, design brainstorms and RFCs, ticket preparation, sprint planning, PR review, releases and on-call, and I stay hands-on in the code.",
};

export const nav = [
  { href: "#work", label: "Work" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
] as const;

export const stats = [
  { value: "6+", label: "Years shipping" },
  { value: "4", label: "Domains" },
  { value: "4", label: "Languages in prod" },
] as const;

export const projects: Project[] = [
  {
    slug: "ifrs-9",
    title: "IFRS 9 Credit Impairment",
    eyebrow: "Finance analytics",
    summary:
      "An expected-credit-loss workbench that replaces bank spreadsheet workflows, with a Python/pandas analytical core aligned to IFRS 9.",
    description:
      "Credit institutions still run impairment analysis in sprawling Excel workbooks. This platform moves that work into a structured web system: teams upload source files, run the PD, LGD, EAD and ECL modules, and review results with an approval trail. The analytical core uses pandas, NumPy and scikit-learn. The API is Django REST, with Celery for long jobs, Channels for live progress and PostgreSQL for persistence.",
    highlights: [
      "Sector transition-matrix PD with a PCA-based macroeconomic adjustment",
      "Staged, discounted EAD computed concurrently; LGD with collateral discounting and a cure-rate floor",
      "Multi-tenant, with Celery jobs and live progress over WebSockets",
      "Role-based access, result approval workflow and 70+ tests",
    ],
    stack: [
      "Django REST",
      "Celery",
      "Channels",
      "PostgreSQL",
      "Redis",
      "pandas",
      "scikit-learn",
      "React",
      "TypeScript",
    ],
    year: "2024–26",
    status: "live-soon",
    role: "Solo · Full-stack",
    code: { visibility: "private" },
    screenshots: [
      {
        src: "/media/ifrs-9/01-dashboard.png",
        alt: "Portfolio dashboard: stage 1–3 ECL, term-loan ECL by sector and other financial assets by type",
      },
      {
        src: "/media/ifrs-9/02-ecl-run.png",
        alt: "Running an ECL analysis: upload the workbook, set LGD/PD floors, CCF and the impairment start month",
      },
      {
        src: "/media/ifrs-9/03-term-loan.png",
        alt: "Term-loan ECL by sector and stage for the reporting month",
      },
      {
        src: "/media/ifrs-9/04-other-assets.png",
        alt: "ECL on other financial assets: overdrafts, guarantees, letters of credit and more",
      },
      {
        src: "/media/ifrs-9/05-cure-rates.png",
        alt: "Cure rates by sector, used as the LGD floor",
      },
      {
        src: "/media/ifrs-9/06-approval.png",
        alt: "Analysis history with inputs, results and the approval switch",
      },
    ],
    video: { youtubeId: "4KtBNU46IcU", title: "IFRS 9 Credit Impairment: from upload to approved ECL" },
  },
  {
    slug: "trading-app",
    title: "Trade Recommendation Engine",
    eyebrow: "Markets · Go",
    summary:
      "A self-hosted Go engine that turns free market data into graded trade recommendations for crypto, FX and gold. It never places orders; a human decides.",
    description:
      "The engine ingests closed 5-minute bars from several providers with failover and builds 15-minute to daily series. It also collects news and an economic calendar. It detects trend-pullback setups with higher-timeframe agreement and checks each one against explicit gates (fresh data, event blackout, risk, reward-to-risk, cost, exposure, daily budget, kill switch) before grading it and suggesting a position size. Recommendations go to Telegram, with Taken, Skip and Snooze buttons, and to a React admin panel with an inbox, charts, journal and performance views.",
    highlights: [
      "Multi-provider market data with failover (Binance, Kraken, Tiingo, Twelve Data, Finnhub)",
      "Every setup checked against 12 explicit risk gates before it is sent",
      "Shadow outcome tracking and walk-forward replay through the live engine",
      "200+ tests; CI runs the race detector and vulnerability scans",
    ],
    stack: ["Go", "PostgreSQL", "React", "Vite", "Docker", "Telegram Bot API", "WebSockets"],
    year: "2025–26",
    status: "in-progress",
    role: "Solo · Full-stack",
    code: { visibility: "private" },
    screenshots: [
      {
        src: "/media/trading-app/01-signals-history.png",
        alt: "Signals history: every analysis run with bias, quant/qual/risk scores, regime and the reason a setup was or wasn't sent",
      },
      {
        src: "/media/trading-app/02-bars.png",
        alt: "Canonical 15-minute bars built from 5-minute ingestion, with backfill and rebuild controls",
      },
      {
        src: "/media/trading-app/03-performance.png",
        alt: "Shadow performance of replayed recommendations: hit rate, expectancy in R and an equity curve",
      },
      {
        src: "/media/trading-app/04-replay-run.png",
        alt: "One replay run: every recommendation with its grade, gates and outcome",
      },
    ],
    video: { youtubeId: "211NJEqxr6g", title: "Trade Recommendation Engine: admin panel tour" },
  },
  {
    slug: "multi-language-news",
    title: "Multilingual Football News Backend",
    eyebrow: "Django · i18n · Celery",
    summary:
      "A Django 6 backend that machine-translates English football news into Amharic and Afaan Oromo, and routes every translation through human review before it is published.",
    description:
      "Editors write or collect English articles; a translator produces Amharic and Afaan Oromo drafts; reviewers for each language work through their own queue before anything is published. A translation memory and glossary keep terms consistent, and paragraph hashes detect edited text and send only that content back to review. Celery workers handle translation jobs. Everything runs in Docker with seeded demo data for an admin walkthrough.",
    highlights: [
      "Review state machine with per-language reviewer queues and role-scoped admin",
      "Translation memory and glossary; edited paragraphs go back to review by hash",
      "Celery worker and beat on Redis, PostgreSQL, fully Dockerized",
      "CI and 50+ tests",
    ],
    stack: ["Python", "Django 6", "PostgreSQL", "Celery", "Redis", "Docker"],
    year: "2025–26",
    status: "in-progress",
    role: "Solo · Backend",
    code: { visibility: "private" },
    screenshots: [
      {
        src: "/media/multi-language-news/01-review-screen.png",
        alt: "Review screen: English and Amharic side by side, one paragraph per row, with glossary hints",
      },
      {
        src: "/media/multi-language-news/02-amharic-queue.png",
        alt: "Amharic review queue, waiting for a reviewer to claim",
      },
      {
        src: "/media/multi-language-news/03-changed-paragraph.png",
        alt: "After an English edit, only the changed paragraph is marked for the reviewer to recheck",
      },
      {
        src: "/media/multi-language-news/04-glossary.png",
        alt: "Glossary terms that keep club and player names consistent across languages",
      },
    ],
    video: { youtubeId: "fqMJ5_ZduB0", title: "Multilingual news: translation review workflow" },
  },
  {
    slug: "ethionest",
    title: "EthioNest Expense Manager",
    eyebrow: "Client MVP · Next.js",
    summary:
      "Multi-user expense platform where each account only sees its own data, with multi-currency display (ETB, USD, EUR, BTC) and an English/Amharic UI.",
    description:
      "A Next.js App Router MVP built to show a client auth, ownership, CRUD and reporting in one sitting. Auth.js credentials protect the dashboard, and every Prisma query is scoped to the session user and excludes soft-deleted rows. Expenses store the amount in minor units plus the original currency; dashboard cards group by currency first, then convert to the display currency. Period chips (today, 7d, 30d, 90d, 1y) run on the server with a previous-period comparison. Theme, language and currency persist in the header.",
    highlights: [
      "Server-side authorization: users cannot read or change another account's expenses",
      "Multi-currency storage with per-currency aggregates, converted for cards and charts",
      "Server-side period filters with previous-period comparison",
      "English / Amharic labels, theme toggle and soft-delete undo",
    ],
    stack: ["Next.js", "TypeScript", "Prisma", "SQLite", "Auth.js", "Zod", "Recharts", "Tailwind"],
    year: "2026",
    status: "live-soon",
    role: "Solo · Full-stack",
    code: {
      visibility: "public",
      url: "https://github.com/HenokTG/EthioNest-multi-user-expense-management",
    },
    screenshots: [
      {
        src: "/media/ethionest/01-dashboard.png",
        alt: "Dashboard for the last 90 days: totals, change against the previous 90 days, and spending by category and over time",
      },
      {
        src: "/media/ethionest/02-amharic.png",
        alt: "The same dashboard in Amharic and US dollars, switched from the header",
      },
      {
        src: "/media/ethionest/03-expenses.png",
        alt: "Expense list with filters, original currency and pagination",
      },
      {
        src: "/media/ethionest/04-new-expense.png",
        alt: "Add expense form with validation",
      },
    ],
    video: { youtubeId: "kOwN9zOK7Ms", title: "EthioNest Expense Manager walkthrough" },
  },
  {
    slug: "revenue-dashboard",
    title: "Revenue & Operations Reporter",
    eyebrow: "Next.js · Refine · MongoDB",
    summary:
      "A reporting and admin platform for users, clients and financial metrics (GGR, payout, revenue) with role-based access and lean MongoDB aggregations.",
    description:
      "Built with Next.js App Router, Refine, Tailwind and shadcn/ui on the front, and Next.js API routes plus Mongoose on the back. NextAuth handles authentication, and a custom Refine access-control provider maps Admin, Reporter and Client roles. Client users are filtered at the data-provider layer by client. List views request only the fields they need, and aggregation pipelines compute casino and finance metrics alongside paginated tables.",
    highlights: [
      "RBAC: Admin / Reporter / Client with client-level data isolation",
      "Mongoose aggregation pipelines for GGR, payout and revenue metrics",
      "Field-selective data provider that keeps list queries lean",
      "TanStack Table, fiscal-year Excel export and a Dockerized Next.js runtime",
    ],
    stack: [
      "Next.js",
      "Refine",
      "TypeScript",
      "MongoDB",
      "Mongoose",
      "NextAuth",
      "Tailwind",
      "shadcn/ui",
    ],
    year: "2025",
    status: "case-study",
    role: "Full-stack · main developer",
    code: { visibility: "employer" },
    screenshots: [
      {
        src: "/media/revenue-dashboard/01-monthly-reports.png",
        alt: "Monthly reports: sales, payout, gross gaming revenue and platform revenue per operator, with totals across the filtered set",
      },
      {
        src: "/media/revenue-dashboard/02-daily-reports.png",
        alt: "Daily reports per operator, including negative-GGR days, with each operator's fee rate applied",
      },
      {
        src: "/media/revenue-dashboard/03-clients.png",
        alt: "Operators (clients) with their commission rates",
      },
      {
        src: "/media/revenue-dashboard/04-users.png",
        alt: "Users with admin, reporter and client roles; client users are scoped to one operator",
      },
    ],
    video: { youtubeId: "RAoiPtxCW-s", title: "Revenue & Operations Reporter walkthrough (demo data)" },
  },
  {
    slug: "sales-csv-grpc",
    title: "gRPC Streaming CSV Processor",
    eyebrow: "Systems · FastAPI + gRPC",
    summary:
      "A memory-efficient pipeline that aggregates multi-GB sales CSVs by department over chunked gRPC streams: memory grows with departments, not file size.",
    description:
      "Three services cooperate: a React/Vite uploader, a FastAPI gateway that accepts uploads and manages jobs, and a Python gRPC processor that streams 1 MB chunks, keeps department totals in a hash map and reports progress. A Go generator produces large test CSVs. The full file is never loaded into memory, so space grows with the number of departments, not rows.",
    highlights: [
      "Bidirectional gRPC streaming for chunked CSV processing",
      "FastAPI gateway with job status polling and result download",
      "O(departments) memory with live progress updates",
      "Go CSV generator for million-row stress tests",
    ],
    stack: ["Python", "gRPC", "FastAPI", "React", "Vite", "TypeScript", "Go", "pytest"],
    year: "2025",
    status: "live-soon",
    role: "Solo · Full-stack",
    code: {
      visibility: "public",
      url: "https://github.com/HenokTG/sales-data-csv-processer-grpc",
    },
    screenshots: [
      {
        src: "/media/sales-csv-grpc/01-complete-5m.png",
        alt: "Summary for a 5-million-row file: rows, malformed rows, total sales, departments and backend time",
      },
      {
        src: "/media/sales-csv-grpc/02-complete-200m.png",
        alt: "A 5.5 GB, 200-million-row file aggregated across 500 departments in about 14 minutes",
      },
    ],
    video: { youtubeId: "FG7wuB7k668", title: "Streaming a 5-million-row CSV through FastAPI and gRPC" },
  },
  {
    slug: "convex-casino",
    title: "White-Label Casino & Sportsbook Client",
    eyebrow: "iGaming frontend",
    summary:
      "The player-facing casino and sportsbook web client that runs 20+ operator brands from one codebase, with per-brand theming, payments and English/Amharic.",
    description:
      "A Vite and React single-page app with Material Tailwind, Formik/Yup auth flows, i18next localization and a themeable layout system. I was the main contributor (520+ commits): the casino lobby, betslips, a wallet with 7 payment integrations, OTP and passwordless login, English/Amharic translations and per-brand theming. Game catalogs, promotions and member accounts come from a configurable casino API.",
    highlights: [
      "One codebase serving 20+ operator brands with per-brand theming",
      "Wallet with 7 payment integrations; OTP and passwordless login",
      "Casino lobby, betslips, promotions and free-spin flows",
      "English / Amharic i18n with i18next",
    ],
    stack: ["React", "Vite", "Tailwind", "Material Tailwind", "i18next", "Formik", "Axios"],
    year: "2023–24",
    status: "case-study",
    role: "Frontend · main contributor",
    code: { visibility: "employer" },
    screenshots: [],
  },
  // Hidden until the bot flows are finished (apply / accept / mail handlers are stubs).
  // {
  //   slug: "telegram-job-bot",
  //   title: "Telegram Job Listing Bot API",
  //   eyebrow: "Django · Telegram",
  //   ...
  //   code: { visibility: "public", url: "https://github.com/HenokTG/Telegram-Job-Listing-Bot" },
  // },
];

export const experience = [
  {
    company: "Convex ICT Technology",
    role: "Lead Backend Developer",
    period: "Sep 2026 — Present",
    location: "Addis Ababa",
    bullets: [
      "Lead the backend team on a new sportsbook and online-casino platform: 12 .NET 10 and Django services behind an Apache APISIX gateway, on Kafka, gRPC, PostgreSQL, Redis and ClickHouse.",
      "Own technical direction, design brainstorms and RFCs, ticket preparation, sprint planning, PR review, releases and on-call; mentor developers.",
      "Led a security-hardening pass across identity, gateway and reporting: OTP-gated account changes, session revocation, short-lived tokens, a rewritten gateway auth plugin and cross-tenant access policies.",
      "Designed real-time affiliate commission tracking on Kafka and Redis, plus the partner-portal UI.",
      "Designing multi-tenant ClickHouse analytics for the legacy platform: CDC ingestion, 40+ materialized views and tenant isolation enforced with row policies.",
    ],
  },
  {
    company: "Convex ICT Technology",
    role: "Senior Full-Stack Developer",
    period: "Mar 2023 — Aug 2026",
    location: "Addis Ababa",
    bullets: [
      "Bootstrapped the Django gamification microservice (Clean Architecture) and wrote about 65% of it: rewards, campaigns, raffles, tournaments, cashback, VIP and streaks, with 2,200+ tests at 84% coverage.",
      "Delivered 25 report queries on a .NET 10 ClickHouse/GraphQL reporting service and maintained the shared gRPC/Avro contracts library (20 protos, 99 RPCs).",
      "Main contributor (520+ commits) to the white-label casino and sportsbook client that runs 20+ brands; shipped the sportsbook modernization 10 days early.",
      "Hardened the legacy Django platform: VIP tiers, 2FA/OTP, a role-escalation fix and idempotent payment webhooks.",
      "Built a finance reporting dashboard (Next.js, MongoDB) with client-level data isolation for finance, client and government stakeholders.",
    ],
  },
  {
    company: "BM Technology",
    role: "Full-Stack Developer · Contract",
    period: "Jul 2023 — Dec 2023",
    location: "Addis Ababa · Concurrent",
    bullets: [
      "Built features for BEFA Financial Solutions, IFRS-aligned enterprise software for HR, finance, inventory and tax/revenue reporting.",
      "Worked across a Go backend and a React/TypeScript frontend.",
      "Joined planning, daily delivery, troubleshooting and code review with senior engineers.",
    ],
  },
];

export const skillGroups = [
  {
    title: "Languages",
    items: ["Python", "C# (.NET 10)", "Go", "TypeScript", "JavaScript", "SQL"],
  },
  {
    title: "Backend",
    items: [
      "Django",
      "Django REST",
      "ASP.NET Core",
      "EF Core",
      "FastAPI",
      "Celery",
      "Go (Gin, GORM)",
      "gRPC",
      "GraphQL",
    ],
  },
  {
    title: "Architecture & security",
    items: [
      "Clean Architecture",
      "Microservices",
      "Event-driven design",
      "API gateway (APISIX)",
      "Multi-tenancy",
      "OAuth2 / OpenIddict",
      "OTP / 2FA",
      "RBAC",
    ],
  },
  {
    title: "Data & messaging",
    items: [
      "PostgreSQL",
      "MySQL",
      "ClickHouse",
      "MongoDB",
      "Redis",
      "Kafka (Avro)",
      "RabbitMQ",
      "CDC (PeerDB)",
    ],
  },
  {
    title: "Frontend",
    items: ["React", "Next.js", "Vite", "Refine", "TanStack Query", "Tailwind CSS", "shadcn/ui"],
  },
  {
    title: "Platform & tools",
    items: [
      "Docker",
      "OCI DevOps",
      "GitHub Actions",
      "GitLab CI",
      "OpenTelemetry",
      "Vercel",
      "Lovable",
      "Cursor",
      "Claude Code",
    ],
  },
] as const;

export const education = {
  school: "Addis Ababa Institute of Technology (AAU)",
  degree: "B.Sc. Mechanical Engineering",
  year: "2018",
  note: "CGPA 3.75. I moved into software engineering through structured self-study and years of production work on regulated and enterprise systems.",
};

export const leadership = [
  "Head of Communication, Class of 2018 GCC, AAIT/AAU",
  "President, student council (preparatory school)",
];

export const practices = [
  "Technical direction",
  "RFCs & design reviews",
  "Sprint planning",
  "PR review",
  "Releases & on-call",
  "Mentoring",
];

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

/** The project's walkthrough, if a YouTube id has been filled in. */
export function getVideo(project: Project): ProjectVideo | undefined {
  return project.video?.youtubeId.trim() ? project.video : undefined;
}
