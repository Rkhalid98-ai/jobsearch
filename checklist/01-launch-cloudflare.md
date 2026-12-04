# 01: Launch on Cloudflare Pages

**Goal:** landedby.com serves the site from Cloudflare Pages, and every signup is saved in D1 with its
source. Hosting, Functions, D1 and DNS all fit in Cloudflare's free plan at Phase 0 volumes.

**Done when:** the live domain loads over HTTPS, a signup from a phone appears in D1 (and in Discord,
if set up) within seconds, a `?utm_source=test` visit is credited correctly, and the contact mailbox
receives mail.

## P0: Decisions to confirm before launch

- [ ] **(you)** Confirm Pro at $399 for 15/day and Elite at $499 for 20/day (plan §16.1). If they
      change, edit `src/data/plans.ts`. The first-month prices are calculated from these.
- [ ] **(you)** Confirm the contact address. The site shows `hello@landedby.com` in the footer and
      privacy policy (`src/data/site.ts`). It must be a mailbox someone reads.
- [ ] **(you)** Read the privacy policy (`src/pages/privacy.astro`) and have it reviewed. It promises
      that the list is used only for Landed By updates and kept until 12 months after launch (unless
      the person becomes a customer or asks for deletion sooner), and that every email has an
      unsubscribe link.

## P0: Create the database

- [ ] **(you)** Install Node 22.23.4 or newer, then `npm install` and `npx wrangler login`.
- [ ] **(you)** `npx wrangler d1 create landedby-waitlist`. Copy the `database_id` it prints.
- [ ] **(you or Claude)** Paste it into `wrangler.toml` in place of the zeros and commit. The
      placeholder ID is not a real database, so signups can't be saved until it's replaced.
- [ ] **(you)** `npm run db:migrate:remote` to create the `waitlist` table.

## P0: Create the Pages project

- [ ] **(you)** Workers & Pages → Create application → **Pages** → Connect to Git → pick
      `Rkhalid98-ai/jobsearch`, production branch `main`.
  - The Create screen defaults to Workers. A Worker project fails with "Missing entry-point" because
    its deploy command is `npx wrangler deploy`. A Pages setup form has no "Deploy command" field.
  - Framework preset: Astro (or None). Build command: `npm run build`. Output directory: `dist`.
  - `.nvmrc` pins Node 22.23.5. If the build complains about the Node version, add a `NODE_VERSION`
    variable with value `22.23.5`.
  - The D1 binding comes from `wrangler.toml`, so it doesn't need adding in the dashboard.
- [ ] **(you)** Optional: Settings → Variables and Secrets → add `DISCORD_WEBHOOK_URL` as a **Secret**
      for Production. Use a private channel: it will show email addresses.
- [ ] **(you + Claude)** Check the `*.pages.dev` address before adding the domain:
  - [ ] Sign up from a phone. The success panel shows; the row is in D1:
        `npx wrangler d1 execute landedby-waitlist --remote --command "SELECT * FROM waitlist"`.
  - [ ] Answer the follow-up questions; `target_role`, `seniority` and `urgency` fill in.
  - [ ] Open `/?utm_source=test&utm_campaign=launch`, sign up with another address; the row has both.
  - [ ] Sign up again with the first address: same success screen, `submissions` becomes 2, the
        original `utm_*` values are kept.
  - [ ] With JavaScript off, the form still saves and lands on `/thanks/`.
  - [ ] `curl -X POST https://<project>.pages.dev/api/waitlist -H 'Origin: https://evil.example'`
        returns 403.
  - [ ] Response headers include `Strict-Transport-Security` and `X-Frame-Options: DENY`.

## P0: Domain

- [ ] **(you)** If landedby.com isn't on Cloudflare yet: Add a domain → Free plan → set the
      registrar's nameservers to the two `*.ns.cloudflare.com` names. Turn off DNSSEC at the
      registrar first if it's on.
- [ ] **(you)** Pages project → Custom domains → add `landedby.com`, then `www.landedby.com`.
- [ ] **(you)** Rules → Redirect Rules → "Redirect from WWW to root" template, 301, **Preserve query
      string** on (keeps UTM). Canonical URLs use `https://landedby.com/`.

## P0: Protect the form

- [ ] **(you)** Security → WAF → Rate limiting rules → create one rule (the free plan allows one):
      URI path starts with `/api/waitlist`, same IP, 10 requests per 10 seconds → Block for 10 seconds.
      The page already shows a "too many tries, wait a minute" message for a 429.
- [ ] **(you)** Optional, if bots get through the honeypot: add Cloudflare Turnstile. Ask Claude; it
      needs a site key, a secret and about 30 lines in the form and the Function.

## P0: Contact mailbox

- [ ] **(you)** Email → Email Routing → enable for landedby.com → route `hello@` to the inbox you read.
      Cloudflare adds the MX and SPF records. Send a test message.

## P0: Verify after the switch

- [ ] `https://landedby.com` and `https://www.landedby.com` both load; `www` redirects to the root
      with the query string intact.
- [ ] A real signup from the live domain is saved (and reaches Discord, if set up).
- [ ] Share `https://landedby.com` in iMessage, Slack and LinkedIn: the preview shows the new image
      (LinkedIn caches previews; use its Post Inspector to refresh).
- [ ] PageSpeed Insights on the live URL: mobile Core Web Vitals pass. Local Lighthouse scored 100
      in all four categories.
- [ ] Google Search Console: add the domain property and submit `https://landedby.com/sitemap.xml`.
