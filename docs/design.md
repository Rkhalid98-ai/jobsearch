# Landed By: design notes

How the Phase 0 landing page looks, and why. Tokens live in `src/styles/global.css`; this file
explains them. Change the CSS, then update this file.

## The idea

The product is a person doing careful work on your behalf, with proof. The page should feel like a
calm, competent firm: not a growth-hack SaaS page, and not a job board. Three ideas carry that:

1. **Light, with one clear action.** Pale mint bands (header, hero, closing call to action) hold the
   ask. White and mist sections hold the explanation. The visitor always knows where the form is.
   (The first version used dark evergreen bands; it was replaced on 2026-12-04 because it felt
   heavy.)
2. **Show the product, not adjectives.** The hero's right side is a working example of the client
   dashboard. The middle of the page shows a complete example application, with the resume changes
   and the proof. Both are labeled "Example", and the companies are fictional.
3. **One action color.** Brand green is the only color used for buttons, so anything solid green
   is the thing to click (or the Landed By column it's compared against). Honey is a small warm
   accent and appears only on green: the step 3 number, the rule checkmarks, the favicon's arc.

The logo is a glide path that flattens onto a runway: "landed".

## Color

| Token | Value | Use |
|---|---|---|
| `--mint` / `--mint-soft` | `#e4f3ea` / `#eef8f2` | Bands: header, hero, closing call to action |
| `--green-600` | `#1a7a52` | Every primary button, the Landed By column, the logo arc, focus rings. White text on it is 5.3:1 |
| `--green-700` | `#146343` | Button hover; links and small icons on light grounds |
| `--honey` | `#f4c463` | Small warm accent, only on green (3.3:1: large text and icons only) |
| `--paper` / `--mist` | `#ffffff` / `#f0f7f3` | Explanation sections; mist alternates so long pages have rhythm |
| `--ink` / `--body` / `--muted` | `#13251e` / `#2c3d36` / `#53645d` | Headings / body text / secondary text, all AA on paper, mist and mint |
| `--line` / `--line-strong` | `#d7e5dd` / `#bcd3c6` | Dividers and card edges |
| `--line-control` | `#64907a` | Edges that identify a control (inputs, chips, outline buttons): 3:1 on white and mint |
| `--signal` / `--signal-on-green` | `#1f9d5a` / `#5fdc97` | Status only: sent, done, live. Never decoration |
| `--on-green` | `#ffffff` | Text on brand green |

Contrast is checked with axe-core on every page, phone and desktop, before and after signup.

## Type

| Role | Family | Notes |
|---|---|---|
| Display (h1, h2, logo, big numbers) | Newsreader Variable, weight 500–600 | An editorial serif: reads as considered and human, which is the product's promise. Tight tracking at large sizes. |
| Interface and body | Hanken Grotesk Variable | Clear at small sizes, tabular figures for counts and prices (`.num`). |

Both are self-hosted (Fontsource), Latin subset preloaded, `font-display: swap`. No requests to
Google Fonts.

Scale: display `clamp(2.25rem … 4.75rem)`, h2 `clamp(2.05rem … 3.25rem)`, h3 1.25rem, lead
`clamp(1.125rem … 1.3125rem)`, body 1.0625rem (17px), small 0.9375rem, micro 0.8125rem. Inputs use
17px so iOS doesn't zoom on focus.

## Shape

Radius says what a thing is:

| Token | Value | For |
|---|---|---|
| `--radius-paper` | 4px | Documents: the example application sheet, attachments |
| `--radius-ui` | 14px | Product UI: inputs, rows, comparison cells |
| `--radius-panel` | 22px | Large product frames: the example dashboard, inbox |
| `--radius-pill` | 999px | Buttons, chips, status pills |

Spacing follows a 4/8 rhythm (`--space-1` 4px to `--space-8` 64px). Sections use
`--section-y: clamp(4.5rem … 8.5rem)`. The container is 74rem with a fluid gutter.

## Motion

- `--ease-out: cubic-bezier(0.22, 1, 0.36, 1)`, `--dur-fast` 140ms, `--dur-med` 260ms.
- The example dashboard adds a row every 2.6 s using a FLIP animation inside a fixed-height list, so
  nothing else on the page moves (CLS 0). It runs only while on screen and the tab is visible, and
  stops at the daily target ("Maya finished today's 10").
- `prefers-reduced-motion`: the dashboard shows a still state and all transitions are removed.

## Conversion decisions

| Decision | Why |
|---|---|
| Email-only form in the hero, button visible without scrolling on phones from 320px wide | The fastest path to a signup. Measured on iPhone SE, 8, 13, 15 Pro Max and Pixel 7. |
| Offer under every form ("first month 50% off, nothing to pay today") | States the reward and removes the payment worry at the moment of decision. |
| Three forms of the same ask: hero, after the example application, closing band | One goal, repeated where intent peaks. |
| Phone-only sticky bar | Appears once the hero form scrolls away; hides near the other forms, the footer, and after signup. |
| Questions after the email is saved | Role, level and timing are useful, but must not cost a signup. |
| Email typo hint (`gmial.com` → `gmail.com`) | Recovers signups that would otherwise bounce. |
| No navigation menu | Fewer exits. The header has only the logo and a "Join the waitlist" link. |
| No testimonials, counts or "most popular" badge | None exist yet. Product proof (the dashboard, the example application, the written rules) stands in until real results do. |
| Privacy line under each form | Job seekers worry about their employer finding out; the policy says plainly what is kept. |

## Accessibility

- WCAG 2.2 AA, checked with axe-core (0 violations).
- The comparison table keeps table roles on all screen sizes (CSS subgrid, not `display: contents`).
- Every form error is announced (`aria-invalid`, `aria-describedby`, live region).
- Focus is always visible (3px brand-green ring).
- Tap targets are at least 44px.
- Grid tracks use `minmax(0, 1fr)` so long words can't widen the page on small phones.
