# 02: After launch: measure and improve signups

**Goal:** know the page's conversion rate by source, and raise it with tests rather than guesses.

**Done when:** visits and signups can be compared per video or campaign, and at least one headline
test has run to a clear result.

## P1: Measure

The database records signups and their source, and `visits` counts landings per day and per link,
so conversion by link is one query (see "Export signups" in the README).

- [ ] **(you)** Decide on visit counting. Recommended first step: **Cloudflare Web Analytics** (free,
      no cookies, no consent banner in most places). Pages project → Metrics → enable. Gives visits
      by page, referrer and country. It doesn't split by UTM.
- [x] **(Claude)** First-party visit counter: `POST /api/visit` stores daily counts by UTM tags,
      `ref`, referring site and country in D1, no cookies (`migrations/0002_visits.sql`).
- [ ] **(you)** Run `npm run db:migrate:remote` once so production has the `visits` table.
- [ ] **(you)** Before paid ads: decide on ad pixels (Meta, TikTok, Google). Each one needs a consent
      approach and a privacy policy update. `LIVE_HOSTS` in `src/data/site.ts` is there so pixels
      load only on the live domain.
- [ ] **(you)** Weekly: run the "signups by source" query in the README and note which videos convert.

## P1: Confirmation email

- [ ] **(Claude)** Send a confirmation email after signup (Resend or Postmark free tier): "You're on
      the list, here's what happens next, your first month is 50% off". Needs a sending domain with
      SPF, DKIM and DMARC on landedby.com, and an unsubscribe link (the privacy policy promises one).
      Update the privacy policy to name the provider.
- [ ] **(Claude)** Optional double opt-in, if deliverability or list quality becomes a problem.

## P1: Tests to run (one at a time, once there's enough traffic)

Run each for at least 14 days or 1,000 visitors per variant, and decide at 95% confidence. Write the
result in "Results" below.

| # | Element | Control | Variant to try | Why |
|---|---|---|---|---|
| 1 | Headline | "A real expert applies to jobs for you, every business day." | Outcome-led: "Get your evenings back. A real expert applies to jobs for you." | The headline moves conversion more than anything else. |
| 2 | Offer note | "Founding members get their first month at 50% off. Nothing to pay today." | Show the dollar amount: "Starter from $149.50 your first month." | Concrete numbers often beat percentages. |
| 3 | Button text | "Join the waitlist" | "Save my 50% off" | Names the benefit, not the action. |
| 4 | Hero order on phones | Form before the example dashboard | Dashboard peek first, form second | Tests whether seeing the product first earns more signups than a faster form. |

## P2: Add real proof as it arrives

- [ ] **(you)** When the first clients get results, collect permission-based quotes with first name,
      role and outcome. Only then add a testimonials section (and replace product proof in the hero
      with a real one).
- [ ] **(you)** Once the list is large enough to be meaningful, consider showing the signup count.
      Only show a real number from D1.
- [ ] **(Claude)** Audience pages matched to each video (`/marketing`, `/software-engineers`, …),
      reusing the same sections with audience-specific examples (plan §10.1).
- [ ] **(Claude)** Referral link after signup ("move up the list" or "a week free") if the founding
      offer needs a viral loop. Decide the reward first.

## Results

Record each finished test here: dates, visitors per variant, conversion rates, winner, confidence,
and what changes as a result.
