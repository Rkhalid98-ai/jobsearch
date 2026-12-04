# Landed By

Phase 0 of [Landed By](docs/product-plan.md): the landing page and waitlist at **landedby.com**.
Its one job is to turn visitors from the first videos into waitlist signups, with the source of
each signup recorded (plan §14, Phase 0).

- **Site:** static [Astro](https://astro.build) build, served by Cloudflare Pages.
- **Waitlist API:** Pages Functions that store signups and daily visit counts in Cloudflare D1. An optional Discord
  webhook posts each new signup.
- **No tracking scripts.** No pixels, no third-party analytics. Attribution (UTM and `ref`) is
  captured first-party and saved with each signup, and visits are counted per day and per link in
  D1, so each link's conversion rate is one query.

Deploying for the first time? Work through [`checklist/01-launch-cloudflare.md`](checklist/01-launch-cloudflare.md).

## Run it locally

Requires Node 22.23.4 or newer (`.nvmrc` pins 22.23.5).

```bash
npm install

# Page only (fast reload). The form "succeeds" without saving anything.
npm run dev                      # http://localhost:4321

# Page + Functions + a local D1 database, as in production.
cp .dev.vars.example .dev.vars   # optional: add a Discord webhook to test notifications
npm run db:migrate:local
npm run cf:dev                   # http://localhost:8788
```

## Checks

| Command | What it checks |
|---|---|
| `npm run check` | TypeScript and Astro templates |
| `npm run build` | Production build into `dist/` |
| `npm run test:e2e` | Runs against `npm run cf:dev`. Covers phone layout, the example dashboard, the sticky bar, validation, the email typo hint, the visit count, signup, profile answers, reduced motion and console errors. Needs Playwright with Chromium. `BASE=https://… npm run test:e2e` points it elsewhere. |

Last measured (local build, Lighthouse mobile): Performance, Accessibility, Best Practices and SEO
all 100; LCP 1.7 s, CLS 0, TBT 40 ms. axe-core finds 0 WCAG 2.2 AA violations on every page,
including the after-signup state. First load is about 118 KB gzipped, of which 93 KB is fonts.

## Where to change things

| To change | Edit |
|---|---|
| Founding offer (percent off, form note) | `src/data/site.ts` → `OFFER` |
| Title, meta description, contact email | `src/data/site.ts` → `SITE` |
| Plans and prices | `src/data/plans.ts` |
| FAQ (also feeds the FAQPage structured data) | `src/data/faq.ts` |
| Example dashboard and example application | `src/data/demo.ts` |
| Profile questions after signup | `src/data/waitlist.ts` (also update `functions/api/waitlist/profile.ts`) |
| Section copy and layout | `src/components/*.astro`, in page order in `src/pages/index.astro` |
| Colors, type, spacing, radius | `src/styles/global.css` (see [`docs/design.md`](docs/design.md)) |
| Share image and iOS icon | `scripts/og/og.html` and `icon.html`, then `npm run og` |
| Privacy policy | `src/pages/privacy.astro`. Update it whenever data collection changes. |

Anything that states a fact about the service (prices, policies, the rules list) must match
`docs/product-plan.md`. Never add testimonials, signup counts or results that aren't real.

## How the waitlist works

```
Browser                         Pages Function                    D1 / Discord
───────                         ──────────────                    ────────────
email + first-touch UTM/ref ──▶ POST /api/waitlist
                                 1. Origin check (403)
                                 2. Body ≤ 8 KB, JSON or form (400/413)
                                 3. Honeypot or < 1 s on page → fake success
                                 4. Email format (422)
                                 5. Upsert by email, new token ───▶ waitlist row
                                 6. First signup only ────────────▶ Discord (waitUntil)
◀── { ok, token } ─────────────
role / level / timing ────────▶ POST /api/waitlist/profile
                                 token → UPDATE that row ─────────▶ Discord

on landing, once per session:
this link's UTM/ref + referrer host ─▶ POST /api/visit
                                 bots skipped, +1 for (day, tags) ▶ visits row
```

Design decisions, and why:

- **Same response for new and existing emails.** Otherwise the form would reveal whether someone
  has signed up, and an employer could test whether an employee is job hunting. A repeat signup
  rotates the token and counts `submissions`; first-touch attribution is never overwritten.
- **Bots get a fake success**, so they have no signal to adapt to. Rate limiting is a Cloudflare
  WAF rule, not code (see the launch checklist).
- **Works without JavaScript.** A plain form post saves the email and redirects to `/thanks/`.
- **Profile questions come after the email is saved**, so the extra questions can't cost a signup.
- **Attribution is first-touch**, kept in `localStorage` for 30 days, so a visitor who arrives from a
  video and signs up a week later is still credited to that video.
- **Tags are lowercased on the server**, so `Instagram` and `instagram` count as one source.
- **Visits are counts, not records.** `visits` holds one row per day per combination of tags,
  referring site and country, with a counter. No cookie, IP or ID, so it needs no consent banner.
  A visit is counted once per browser session, for the link that session was opened with.

## Export signups

```bash
# All signups as JSON
npx wrangler d1 execute landedby-waitlist --remote --json --command \
  "SELECT email, created_at, target_role, seniority, urgency, utm_source, utm_medium, utm_campaign, utm_content, ref, country FROM waitlist ORDER BY created_at"

# Signups by source
npx wrangler d1 execute landedby-waitlist --remote --command \
  "SELECT coalesce(utm_source, ref, '(direct)') AS source, utm_campaign, count(*) AS n FROM waitlist GROUP BY 1, 2 ORDER BY n DESC"

# Visits, signups and conversion rate per link (all time; add WHERE day >= '2026-12-01' to narrow)
npx wrangler d1 execute landedby-waitlist --remote --command \
  "WITH v AS (SELECT utm_source AS src, utm_medium AS med, utm_campaign AS camp, utm_content AS cont, sum(visits) AS visits FROM visits GROUP BY 1, 2, 3, 4), s AS (SELECT lower(coalesce(utm_source, '')) AS src, lower(coalesce(utm_medium, '')) AS med, lower(coalesce(utm_campaign, '')) AS camp, lower(coalesce(utm_content, '')) AS cont, count(*) AS signups FROM waitlist GROUP BY 1, 2, 3, 4) SELECT v.*, coalesce(s.signups, 0) AS signups, round(100.0 * coalesce(s.signups, 0) / v.visits, 1) AS pct FROM v LEFT JOIN s USING (src, med, camp, cont) ORDER BY v.visits DESC"

# Untagged visits by referring site
npx wrangler d1 execute landedby-waitlist --remote --command \
  "SELECT coalesce(nullif(referrer_host, ''), '(none)') AS site, sum(visits) AS visits FROM visits WHERE utm_source = '' AND ref = '' GROUP BY 1 ORDER BY 2 DESC"
```

A row with every tag empty is untagged traffic. A visit is credited to the link that session was
opened with, while a signup keeps its first touch for 30 days, so someone who comes back later
through a different link counts as a visit to both links but a signup for the first.

The table schemas are in `migrations/`. Add schema changes as new numbered files and
run `npm run db:migrate:remote`.

## Project layout

```
src/
  components/      one file per page section, plus Logo, Icon, WaitlistForm
  data/            all copy that is likely to change: offer, plans, FAQ, demo content
  layouts/         Base (meta, fonts, structured data) and Simple (legal pages)
  pages/           index, privacy, thanks, 404, sitemap.xml
  scripts/         waitlist.ts (form, attribution, sticky bar), feed.ts (example dashboard)
  styles/          global.css: design tokens and base styles
  lib/server.ts    shared helpers for the Functions
functions/api/     visit.ts (daily visit counts); waitlist/index.ts (signup) and profile.ts (answers)
migrations/        D1 schema
public/            _headers, robots.txt, favicon, share image
scripts/og/        source for the share image and iOS icon
tests/e2e/         Playwright end-to-end check
checklist/         launch steps and what comes next
docs/              product plan and design notes
```
