# The Local Ledger

A factual record of Northern Beaches Council resolutions, votes and spending.

**Tagline:** _A factual record of resolutions, votes and spending._

Built with Next.js 14 (App Router), TypeScript, and Tailwind CSS. Statically generated at build time with daily revalidation.

---

## Quick start

### Prerequisites

- Node.js 18+ and npm

### Install and run locally

```bash
cd the-local-ledger
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Environment variables

Copy `.env.example` to `.env.local`:

```bash
cp .env.example .env.local
```

| Variable | Default | Description |
|---|---|---|
| `NEXT_PUBLIC_API_URL` | `https://nbwatchdog2.pythonanywhere.com` | Base URL of the Flask JSON API |

The site works out of the box without setting any environment variables.

---

## Build for production

```bash
npm run build
npm run start
```

The build fetches all resolutions and councillors from the API at build time and pre-renders every static page. With 338 resolutions and 15 councillors, build time is approximately 2-3 minutes.

---

## Deploy to Vercel

1. Push the repo to GitHub.
2. Import the repository in [Vercel](https://vercel.com).
3. Set the `NEXT_PUBLIC_API_URL` environment variable if needed (optional).
4. Deploy.

Pages revalidate daily (`revalidate: 86400`) without redeploying.

---

## Site structure

| Route | Description |
|---|---|
| `/` | Home page — recent resolutions and key stats |
| `/resolutions` | Searchable, filterable list of all resolutions |
| `/resolution/[id]` | Resolution detail — votes, motion text, conflicts |
| `/councillors` | All 15 councillors grouped by ward |
| `/councillor/[slug]` | Councillor profile — stats and full voting history |
| `/spending` | Tender awards and spending mentions |
| `/methodology` | How the data is collected and limitations |

### URL conventions

- Resolution URLs use the resolution number with `/` replaced by `-`: `065/26` becomes `/resolution/065-26`
- Councillor URLs use the name kebab-cased: `Sue Heins` becomes `/councillor/sue-heins`

---

## Architecture

- **Server Components** by default — all data fetching happens at build time.
- **Client Components** (`'use client'`) used only for interactive UI:
  - `ResolutionsClient` — search, filter, and paginate resolutions
  - `SpendingClient` — sort/filter spending table and CSV export
  - `VoteHistoryTable` — sortable councillor vote history
  - `MotionCollapsible` — show/hide original motion text
  - `PermalinkButton` — copy URL to clipboard
- Static Site Generation with `generateStaticParams` for all `[id]` and `[slug]` routes.
- All API calls use `fetch` with `{ next: { revalidate: 86400 } }`.

---

## API

All data comes from the Flask JSON API at `https://nbwatchdog2.pythonanywhere.com/api/`.

| Endpoint | Used for |
|---|---|
| `GET /api/health` | DB stats and table counts (home page metrics) |
| `GET /api/councillors` | Councillors index |
| `GET /api/councillor/<name>/voting-record` | Councillor profile |
| `GET /api/resolutions` | Resolution list (paginated, max 200/page) |
| `GET /api/votes?resolution_id=N` | Votes for a resolution |
| `GET /api/spending` | Tender awards and spending mentions |

---

## Features requiring future API changes

| Feature | Current state | API change needed |
|---|---|---|
| Plain-language summaries | Shows "Summary pending review" | `summary` field on resolutions |
| Source PDF links | Omitted gracefully | `pdf_url` field on resolutions |
| Resolution category | Inferred from title/motion text heuristic | `category` field on resolutions |
| Councillor party affiliation | Not shown on vote records | `party` field on councillors |
| Agreement rate on councillors index | Shows `—` | Include in `/api/councillors` response |

---

## Development notes

- TypeScript strict mode throughout.
- No external UI component libraries — all components use Tailwind CSS.
- The spending table extracts resolution numbers from tender description text (the API embeds the resolution number in the description string).
