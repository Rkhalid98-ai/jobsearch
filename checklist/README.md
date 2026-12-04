# Landed By: Phase 0 checklists

Start here. This folder is the working plan for the Phase 0 site at landedby.com: what's built and
what comes next. Each numbered file is one workstream, so a new session can open one file and work
through it. The full product plan is [`docs/product-plan.md`](../docs/product-plan.md).

Last updated: 2026-12-04 (landing page and waitlist built, not yet deployed)

## How to use this in a new session

1. Ask Claude to read `checklist/README.md` and the workstream file you want to tackle.
2. Work the unchecked items in priority order: **P0** (needed now), **P1** (next), **P2** (later).
3. Tick boxes (`- [x]`) as items ship, and write any new decision under "Decisions already made".

Tags on items: **(you)** needs your accounts, money, or a business decision. **(Claude)** can be done
in a coding session.

| File | Workstream |
|---|---|
| [`01-launch-cloudflare.md`](01-launch-cloudflare.md) | Get the site live on Cloudflare Pages with the waitlist saving to D1 |
| [`02-after-launch.md`](02-after-launch.md) | Measuring, testing and improving signups once traffic arrives |

## Phase 0 in one paragraph

Landed By is a done-for-you job application service: a human Specialist applies to 10 to 20 jobs a
day for each client, with a tailored resume and cover letter for each and proof of every submission.
Phase 0 exists so traffic from the first videos isn't wasted while the product is built: the page
collects waitlist emails, records which video or link each one came from, and offers founding
members their first month at half price.

## Decisions already made

- **Offer:** founding members get the first month 50% off. No invented caps or deadlines.
- **Mechanic:** a simple waitlist (email first, optional role, level and timing after). No referral
  queue yet.
- **Proof:** product proof only (example dashboard, example application, written rules). No
  testimonials, signup counts, results or "most popular" badges until real ones exist.
- **Tracking:** none for now. No pixels or third-party analytics. UTM and `ref` are captured
  first-party with each signup. Revisit before paid ads (see `02-after-launch.md`).
- **Prices shown:** Starter $299 (10/day), Pro $399 (15/day), Elite $499 (20/day), business days.
  Pro and Elite are still to be confirmed (plan §16.1).
- **Hosting:** Cloudflare Pages + Pages Functions + D1, same setup as clearpathcars.
- **Design:** light mint bands with one brand green for every button (changed from dark evergreen on
  2026-12-04: it felt heavy). Newsreader and Hanken Grotesk. See `docs/design.md`.
