# Landed By: Product & Platform Plan

**Status:** Draft v2, December 3, 2026 (v2: new pricing, dedicated application inbox)
**Domain:** landedby.com

---

## 1. What we're building

Landed By is a subscription service. Expert human Specialists apply to jobs for our clients every business day. Each application gets a resume and cover letter tailored to that job. The client signs up and pays online, uploads a resume, and completes a short questionnaire. From then on, they watch the work happen in a live dashboard. Communication happens in the dashboard and over email, with no calls and no meetings.

**Positioning:** A real expert applies to your jobs while you sleep, and you can see every application.

The market is crowded with AI "auto-apply" bots that send the same generic resume to hundreds of jobs. Our difference has three parts:

1. **Human judgment.** A real person picks jobs that fit and writes each application with care.
2. **Tailoring.** Every application gets its own resume and cover letter.
3. **Proof.** Every application shows up in the dashboard with the exact documents sent and a confirmation.

The product has to make the human work visible and the experience feel like premium software.

---

## 2. Product principles

These settle disagreements during design and build.

1. **Humans do the work; software does the talking.** Status updates, reports and reminders are automated. Specialists spend their time applying, not answering email.
2. **Show the work.** If it happened, it's in the dashboard, with documents and proof. Transparency is the product.
3. **Everything is async.** There are no calls and no live chat. The client can make every request in the dashboard, and every update arrives in the dashboard and by email.
4. **Quality over volume.** We never pad the numbers with bad-fit applications. A slow day with a good fit beats a fast day with garbage.
5. **Premium by default.** It should be fast, calm, beautiful and mobile-first. It should never look like a spreadsheet.
6. **Never lie on a client's behalf.** We rephrase, reorder and emphasize real experience. We never invent experience.

---

## 3. The offer

### 3.1 Plans (starting hypotheses: validate before launch)

"Per day" means **per business day** (Mon–Fri, in the client's time zone). That's when recruiters are active, and it keeps the Specialists' workload predictable.

The entry price is fixed at **$299 for 10 applications per business day**. Higher plans add volume at a lower price per application, plus extras that cost us little to deliver.

| | **Starter** | **Pro** *(most popular)* | **Elite** |
|---|---|---|---|
| Tailored applications / business day | 10 | 15 | 20 |
| ≈ Applications / month | ~217 | ~325 | ~434 |
| Price per application | ~$1.38 | ~$1.23 | ~$1.15 |
| Tailored resume + cover letter per job | ✓ | ✓ | ✓ |
| Master resume rewrite (ATS-optimized) at onboarding | ✓ | ✓ | ✓ |
| Dedicated application email + Inbox (§8) | ✓ | ✓ | ✓ |
| Live dashboard + proof of every application | ✓ | ✓ | ✓ |
| Weekly performance report | ✓ | ✓ | ✓ |
| Submit your own job links (priority queue) | 5 / week | 15 / week | Unlimited (counts toward quota) |
| Review mode (approve jobs before we apply) | ✓ | ✓ | ✓ |
| LinkedIn profile rewrite (copy delivered, client pastes it in) | — | ✓ | ✓ |
| Interview prep brief per interview (AI-generated company + role dossier, checked by the Specialist) | — | — | ✓ |
| Request response time | 1 business day | 1 business day | Same business day |
| **Price / month** | **$299** | **$399** | **$499** |

**Respect market depth.** Some searches can't support 15–20 good-fit, recent postings per day, such as niche roles, senior roles or small cities. During the strategy build, the Specialist checks how many matching jobs exist. If a plan's daily count would force bad-fit applications, we recommend a smaller plan. Losing a little revenue protects the brand.

See §13 for the unit economics behind these numbers. **At these prices, the business only works if cost per application stays at or below ~$0.75.**

### 3.2 Policies

- **Monthly billing, cancel anytime.** Cancelling takes effect at the end of the billing period, with no penalty.
- **Pause, don't cancel.** Clients can pause for up to 30 days (vacation, interviewing heavily). This keeps them from churning.
- **Quota guarantee.** If we miss the daily quota, the shortfall carries forward automatically and the dashboard shows it. Clients never have to ask.
- **Refunds.** Refunds are prorated if we fail to deliver. There's no refund for applications already submitted. The proof log supports this policy and helps in chargeback disputes.
- **Optional, decide later:** an interview guarantee, such as "If you don't get an interview in 30 days, month two is half off." It's a strong marketing hook but carries real cost risk. Test it only after we have response-rate data.

### 3.3 What we don't do (state this publicly)

- We don't invent experience, degrees, titles or skills.
- We don't log into the client's LinkedIn, Indeed or other job-board accounts. We apply on employer career sites and applicant tracking systems (see §12).
- We don't attend interviews or talk to employers as the client.
- We don't apply to companies the client excluded (including their current employer).

---

## 4. Customer journey, end to end

```
Social video → Landing page → 60-sec quiz → Plan recommendation → Checkout
→ Onboarding (≈15 min) → Strategy build (≤48h) → Client approves Search Brief
→ Daily applications → Responses & interviews → "I Landed" → Offboard + referral
```

### Stage 1: Discover
- Traffic comes mostly from short-form social video. Each video or campaign links to the site with UTM tags. Creator and affiliate links carry a `ref` code.
- Mobile traffic will dominate, so the landing page must load fast and convert on a phone.

### Stage 2: Quiz and checkout
- **60-second quiz** (no account needed): target role, seniority, location or remote, industry, how many jobs they want to target, how urgent the search is.
- Output: **"Your Landed By plan."** It recommends a tier and shows an example of a tailored application for their target role (a pre-built sample per role family). This shows the value before payment.
- **Stripe Checkout.** The account is created at checkout, with sign-in by email magic link or Google. No passwords.
- **Why the quiz goes before payment:** it costs the visitor a little effort and makes the price feel personal. Full onboarding comes after payment so we don't do expensive work for people who never pay.

### Stage 3: Onboarding (target ≤15 minutes, saves progress automatically)
A multi-step form with a progress bar. It feels like a product setup, not a questionnaire.

1. **Resume upload** (PDF/DOCX). Parsed automatically into structured data the client can check and correct: experience, education, skills.
2. **Targets:** job titles (we suggest related titles), seniority, industries, company size, remote/hybrid/on-site, locations, minimum salary.
3. **Deal-breakers:** excluded companies (current employer pre-filled from the resume), excluded industries, maximum commute, roles to avoid.
4. **Application answer bank.** Forms ask the same questions everywhere, so we collect the answers once:
   - Work authorization and sponsorship needs
   - Salary expectation (a number or "prefer not to say")
   - Earliest start date, willingness to relocate, travel %
   - Links: LinkedIn, portfolio, GitHub, personal site
   - Voluntary self-identification (EEO) answers. Default: "Decline to answer." The client chooses.
   - Phone number and mailing address as they should appear on applications
5. **Voice and story** (optional, raises quality): "What are you proudest of?", "Why are you looking?", "What should employers know?" These feed the cover letters.
6. **Your application email:** we create the client's dedicated application address automatically (e.g. `jane.doe@<application-domain>`) and show it with a one-line explanation: "Every application uses this address, so you'll see every employer reply in your dashboard and your personal inbox stays clean." The client chooses how they want to be alerted on their personal email (§8.5). There's nothing for the client to set up.
7. **Authorization and truthfulness attestation:** the client confirms their information is accurate and authorizes Landed By to submit applications on their behalf.

### Stage 4: Strategy build (≤48 hours, automated status)
- A Specialist is assigned automatically by capacity and expertise. The client sees their Specialist's profile card: first name, photo, focus areas.
- The Specialist builds the **Search Brief**, a one-page strategy covering the target titles, example companies, search approach and keywords.
- The Specialist delivers the **master resume rewrite** (ATS-optimized).
- **The one approval step:** the client reviews and approves the Search Brief and master resume in the dashboard, or leaves comments. If the client hasn't responded in 48 hours, a reminder email goes out. After 72 hours, applications start on the proposed brief.

### Stage 5: Applications go live
- The daily routine is described in §6. The client sees applications appear in real time.
- They get a **daily digest email** ("Today: 10 applications submitted, including Stripe, Notion, …"), which they can turn off, and a **weekly report**.

### Stage 6: Responses and interviews
- Every employer email arrives in the client's **Application Inbox** (§8). Software classifies recruiter replies, interview invites and rejections, and updates each application's status automatically.
- Interview invites trigger an instant alert to the client's personal email ("You have an interview request from Acme") and a highlight in the dashboard.
- The client handles all employer communication, replying from the dashboard Inbox or moving to their own phone or email. Elite clients get an interview prep brief.

### Stage 7: Landed
- The client clicks **"I Landed!"**, a deliberately celebratory moment, then enters the company, role and optionally the salary increase.
- What happens next:
  - The subscription is cancelled at the end of the period, with a one-click option to keep it.
  - A shareable **"Landed by Landed By"** card is generated for LinkedIn, Instagram or TikTok, with the company logo, role and Specialist name. This feeds the social video strategy.
  - A testimonial request: a short text or video, with a consent checkbox to feature it on the **Landed Wall**.
  - A referral link: "Give a friend their first week free."

### Stage 8: Pause and cancel
- A self-serve flow in Settings with a single screen that offers the alternatives: pause, downgrade, or change targets (often the real problem).
- An exit reason is required (one-click options): landed a job, too expensive, not enough responses, quality concerns, other.
- Leaving because of "not enough responses" or "quality concerns" automatically flags the account for an ops review.

---

## 5. Client dashboard

This is the core product. It must be fast, responsive on mobile, and live: new applications appear without a page refresh.

### 5.1 Navigation
`Overview · Applications · Inbox · Upcoming · Search Brief · Documents · Requests · Settings`

### 5.2 Overview (home)
- **Today's progress ring:** "7 of 10 submitted today," with a subtle live pulse while the Specialist is working.
- **Key stats:** applications this week, all-time total, response rate, interviews.
- **Pipeline funnel:** Submitted → Viewed/Responded → Interview → Offer.
- **Specialist card:** name, photo, status ("Applying now" / "Back tomorrow at 9am ET").
- **Activity feed:** a short, live list of recent events (applied, response detected, brief updated).
- **Action items:** anything waiting on the client, such as a screening question that needs their answer, a brief to approve, an assessment invite, or an unanswered interview request.

### 5.3 Applications
- A filterable, searchable table or card list: company (with logo), role, location, salary range if posted, date, status, match score.
- **Application detail view.** This is where the product proves its value.
  - The job posting: title, description snapshot (saved in case the posting is taken down), original link
  - **Why we picked this job:** the match score and 2–3 reasons in plain language
  - **The tailored resume** (PDF preview + download), with a "what we changed" summary against the master resume
  - **The cover letter**, if one was submitted
  - **Screening answers** exactly as submitted
  - **Proof:** confirmation screenshot and/or the captured confirmation email, with a timestamp
  - **Emails:** every message for this application (confirmation, recruiter replies, rejection), pulled from the Inbox
  - **Status timeline:** Submitted → Response detected → Interview → Outcome
  - A button to **report a problem** with this application, which opens a request already linked to it

### 5.4 Upcoming (job queue)
- Jobs the Specialist has lined up for the next 1–2 business days.
- **Two modes, chosen by the client:**
  - **Autopilot** (default): the queue is for information. The client can **skip** any job, and anything not skipped proceeds.
  - **Review:** each job needs a 👍 before we apply. If the client doesn't review in time, we fill the quota with jobs they've already approved or with backups. The daily quota is never blocked; if it can't be met, the shortfall carries forward.
- Every skip asks for a one-tap reason ("wrong level," "not interested in company," "salary too low," "already applied"). Reasons go back into targeting automatically. **This is the client's main way of steering us, and it needs no human conversation.**

### 5.5 Inbox
The client's full Application Inbox (§8), designed like a clean, modern email client.
- **Smart folders:** Interviews · Recruiters · Assessments · Confirmations · Rejections · Verification · Other. Every email is visible, so the client sees everything we see.
- Each email is **linked to its application**, with a one-tap jump between email and application.
- **Reply** to recruiters directly from the Inbox, sent from the application address, so the whole conversation stays in one thread.
- An **interview tracker** at the top: upcoming interviews parsed from invites or entered by the client, plus prep briefs for Elite clients.

### 5.6 Search Brief
- The live targeting document: titles, levels, locations, salary floor, industries, exclusions, answer bank.
- Editable at any time. Changes **take effect the next business day**, and this is shown clearly.
- Version history ("Changed target title from X to Y on Dec 3").
- Significant changes, such as a new role family, automatically create a task for the Specialist to update the master resume.

### 5.7 Documents
- The master resume and its versions, every tailored resume, and every cover letter, searchable.
- The client can upload a new master resume, which creates a re-tailoring task.

### 5.8 Requests (async support, replacing live chat)
- Typed request templates, so most requests don't need free text:
  - "Apply to this job I found" (paste a link → priority queue)
  - "Exclude a company"
  - "Change my targets" (shortcut to the Search Brief)
  - "Problem with an application"
  - "Billing question"
  - "Something else" (free text)
- Each request has a status (Open → In progress → Resolved) and a promised response time shown up front.
- Replies arrive in the dashboard and by email. Replying to the email adds the reply to the request thread.

### 5.9 Settings
- Profile, time zone, notification preferences (each email type toggled individually)
- Application email: the address, plus alert preferences for the personal email (interviews only / all employer emails / daily summary / off) and an optional full copy of employer emails sent to the personal inbox
- Plan and billing through the Stripe Customer Portal: upgrade, downgrade, pause, cancel, invoices
- Data: export everything as a ZIP; delete account and data

---

## 6. Delivery: how the work gets done

### 6.1 Roles
| Role | Responsibility |
|---|---|
| **Specialist** | Owns a set of clients. Sources jobs, tailors documents, submits applications, records proof, handles that client's requests. |
| **QA Reviewer** | Spot-checks applications for accuracy, tailoring quality and truthfulness. Can be a senior Specialist. |
| **Ops lead** (you, at first) | Assigns Specialists, handles escalations, billing exceptions and quality reviews of accounts at risk. |

### 6.2 The Specialist Console (internal app)
Specialists work only in the Console, never in spreadsheets or personal email. That's how we get quality, speed, security and an audit trail.

- **My clients today:** each client's quota for the day, progress, due time, items waiting on the client and open requests.
- **Client context panel**, always visible: Search Brief, answer bank, master resume, recent skips and their reasons, exclusions.
- **Job intake:** paste a job URL. The Console fetches and saves the posting, checks for duplicates (same company and role within 90 days, or an excluded company) and calculates a match score.
- **AI tailoring workspace:** one click produces a draft tailored resume and cover letter from the master resume and job description. The Specialist edits, then approves.
- **Truthfulness guard:** a diff against the master resume flags any claim that isn't supported by the client's real experience (a new employer, title, degree, skill or certification). Flagged claims must be removed or explained before submission.
- **Submission checklist:** credential reveal (logged), the answer bank shown alongside, proof upload (drag and drop a screenshot), then mark as submitted.
- **Unknown screening question:** the Specialist sends it to the client as an action item. The answer is saved to the answer bank for next time. Meanwhile the Specialist moves on to the next job instead of waiting.
- **Throughput timer:** time per application, recorded automatically.

### 6.3 Workflow for each application
1. **Source.** Find jobs that match the Search Brief on employer career pages and job aggregators. Prefer postings less than 72 hours old; never apply to postings more than 14 days old. Fresh postings get more responses.
2. **Queue.** The job enters the client's **Upcoming** queue, where the skip or review window applies.
3. **Tailor.** AI draft, Specialist edit, truthfulness check. The resume is rendered from our templates into a clean, ATS-readable PDF.
4. **Submit.** Apply on the employer's career site or applicant tracking system (Workday, Greenhouse, Lever, iCIMS, etc.) with the client's details. Use the client's ATS credentials stored in the vault, creating them if needed (see §8.3).
5. **Prove.** Upload a confirmation screenshot. The confirmation email lands in the Application Inbox and attaches to the application automatically.
6. **QA.** Every application in a client's first 3 business days is reviewed, then a random 10%. Reviews rejected for quality count against the Specialist's score.

### 6.4 Daily routine and SLAs
- Specialists work during the client's business hours. The daily quota is due by **6:00 pm in the client's time zone**.
- **Automated quota monitor:** at 3:00 pm local time, if a client is under 50% of quota, the Ops lead is alerted. A missed quota carries forward and is shown in the dashboard automatically.
- **Response targets:** requests within 1 business day (same day for Elite). Strategy build within 48 hours.
- **Capacity planning:** at about 10 applications per hour over ~7.5 productive hours, a full-time Specialist covers ~75 applications a day: about 7 Starter clients, 5 Pro clients or 3–4 Elite clients. Use the Console's own numbers to adjust this.

### 6.5 Specialist quality scorecard (internal)
- Applications per hour
- QA pass rate
- Client skip rate on their queued jobs (a targeting-quality signal)
- **Response rate on their submitted applications**, the measure that matters most
- On-time quota rate and request response time

### 6.6 Specialist access and security
- Two-factor login to the Console, with role-based access: a Specialist sees only their assigned clients.
- Client credentials are encrypted. Each reveal is logged with who, when and which client.
- No bulk export, and no client data on personal devices outside the Console.
- Contractor agreement with NDA and data-handling terms. Access is removed the moment a contractor leaves.

---

## 7. Communication model (minimal human contact)

**Channels:** dashboard plus email, and nothing else. No phone number, no live chat, no meetings.

**First line of support:** a searchable Help Center, plus an AI help assistant inside the dashboard that answers questions about the service, the client's account and their applications ("How many applications this week?", "Why did you apply to X?"). Anything it can't resolve becomes a Request.

**Tone:** emails come from **"[Specialist first name] at Landed By."** This feels personal and premium, but they are templates triggered by events. Specialists write by hand only when replying to Requests.

### Lifecycle emails (automated)
These go to the client's **personal email** (their account email), never to the application address.

| Trigger | Email |
|---|---|
| Payment succeeded | Welcome + finish onboarding (resume link) |
| Onboarding incomplete after 24h / 72h | Nudge to finish |
| Specialist assigned | "Meet your Specialist" |
| Search Brief ready | "Your strategy is ready: approve to start" |
| First application submitted | "You're live" (first-day milestone) |
| Each business day (optional) | Daily digest |
| Every Monday | Weekly report: numbers, top companies, response rate, what we're adjusting |
| Interview invite detected | Instant alert |
| Action item waiting | Screening question / approval needed (with deadline) |
| Other employer email received | Alert with preview, according to the client's alert preferences |
| Request updated | Reply notification |
| Payment failed | Dunning sequence (Stripe Smart Retries + 3 emails) |
| Renewal in 3 days | Light reminder with last month's results |
| Milestones | 100th application, first interview, first offer |
| Landed | Celebration + share card + referral |
| Cancelled | Thanks + data export reminder + "welcome back anytime" |

---

## 8. The Application Inbox

Every client gets a **dedicated email address that we create and run**. Every application uses it. Our software owns the mailbox from end to end, and the client sees all of it in the dashboard. This is what makes the dashboard feel alive, so it's worth building well.

### 8.1 Why we run the inbox
- **Control:** applicant tracking system (ATS) accounts, verification codes and confirmations all land somewhere we control. The Specialist never waits on the client for a code.
- **Full transparency:** the client sees every email sent to their applications, the same view the Specialist has.
- **Automatic tracking:** every employer response is captured and linked to its application, so statuses, response rates and the weekly report update themselves.
- **No setup for the client:** no forwarding filters and no inbox permissions. Onboarding gets shorter.
- **A clean personal inbox:** job alerts and application noise stay out of the client's personal email.

### 8.2 Address and domain
- **Format:** `firstname.lastname@<application-domain>`. If the name is already taken, add a middle initial, then a number.
- **Use a separate, neutral domain, not landedby.com.** (Choose and buy it before launch: see §16.)
  - Recruiters should see a normal, professional personal address, not the name of an application service. Some employers screen out applications that look like they came from a third party.
  - It keeps landedby.com's sender reputation (marketing and account emails) separate from the application mailboxes.
  - Pick something short, professional and unbranded. Consider buying a second domain as a backup.
- **Phone:** applications use the client's own phone number. Recruiters who call or text reach the client directly.

### 8.3 How it's built
- We run the mail setup on the application domain: **inbound mail goes to an email API** (e.g. Postmark inbound or Amazon SES receiving), which sends it to our app by webhook. Messages and attachments are stored in our database and file storage.
- **Outbound replies** (the client replying to a recruiter from the dashboard) go out through the same provider, with SPF, DKIM and DMARC set up on the domain. Outbound volume is low (only client replies), which keeps the domain's reputation healthy.
- **Why not Gmail or Google Workspace accounts per client:** creating consumer Gmail accounts in bulk breaks Google's terms, and the accounts get locked. Workspace and Microsoft 365 charge per mailbox every month. Running our own mail setup costs cents per client and gives the software full control through an API.
- A mailbox is just data in our system: the dashboard renders it, AI classifies it, and the Console shows it to the Specialist.

### 8.4 What the software does with each email
An AI classifier labels every incoming message and acts on it. Nothing is deleted, so the client can always see everything.
| Classification | Action |
|---|---|
| ATS verification code / account confirmation | Shown live to the Specialist in the Console. Verification links are opened by the Specialist. |
| Application received confirmation | Attached as proof to the matching application |
| Interview request | Status → Interview. Instant alert to the client's personal email. Pinned in the dashboard. |
| Recruiter outreach | Status updated. Client alerted (per preferences). |
| Assessment / take-home invite | Action item for the client, with the deadline pulled from the email |
| Rejection | Status updated. Used in reporting, shown gently, never alarming. |
| Job alerts, newsletters, marketing | Filed under **Other** |
| Suspected spam / phishing | Quarantined. Links disabled. |

### 8.5 The client's experience
- **Inbox tab** in the dashboard (§5.5): smart folders, threads linked to applications, reply from the dashboard.
- **Alerts to the personal email** (the client chooses): interviews only (default) / every employer email / one daily summary / off. Alerts contain a preview and a link to the dashboard, never sensitive content.
- **Optional full copies** of employer emails sent to the personal inbox, for clients who prefer to work there.
- Later: push notifications through the installable app, and optional SMS alerts for interview invites.

### 8.6 Who can see and do what
- **Client:** reads everything and can reply to employers.
- **Specialist:** reads mail for their assigned clients only (needed for codes and confirmations), and every view is logged. **Specialists never write to employers as the client.** The only exception is mechanical ATS steps, such as clicking an email verification link. This follows the honesty principle in §3.3.
- The application address is in the client's name and for their use. The Terms say so plainly.

### 8.7 ATS accounts
Many ATS portals require an account. We register them with the client's application address and one strong password per client, stored encrypted in the vault (§6.6). Verification codes arrive straight in our Inbox, so the client never has to do anything.

### 8.8 After the client cancels or lands a job
Recruiters often reply weeks after an application. When a subscription ends:
- The address **stays active for 6 months**. The client keeps free, read-only access to the Inbox in the dashboard and can reply to employers. New mail is forwarded to their personal email.
- After 6 months the address is retired and new mail bounces. **An address is never reassigned to another person.**
- Stored mail follows the data-retention policy in §12, and the client can export it at any time.

### 8.9 Safety
- Spam and malware filtering on inbound mail. Attachments are scanned.
- Email HTML is cleaned and shown in an isolated frame. Tracking pixels are blocked by default.

---

## 9. The premium experience

### 9.1 Design direction
- Calm, confident and minimal, like Linear or Stripe, not a job board.
- Restrained palette, one accent color, generous whitespace, excellent typography, light and dark modes.
- Subtle motion: new applications slide into the feed, the progress ring fills, numbers count up.
- Designed for mobile first: most clients will arrive from a social video on their phone and check progress on their phone. The dashboard should be an installable app (PWA) with push notifications.

### 9.2 Moments that make it feel premium
- **Day zero:** a polished welcome screen and an animated "Building your strategy" status with real steps (Specialist assigned ✓, Resume analyzed ✓, Brief drafted …).
- **Live presence:** "Maya is applying for you now."
- **The weekly report** is designed and branded, something people would screenshot and share.
- **Milestones:** subtle confetti on the first interview. "100 applications sent."
- **The Landed card:** a shareable graphic people actually want to post. Every post is free marketing.
- **Speed:** every page loads in under 1 second, and nothing makes the client wait on a person to do something the software could do.

### 9.3 Trust signals
- A proof log for every application
- A Security & Privacy page in plain English
- Real client outcomes on the Landed Wall (with consent)
- A visible truthfulness policy ("We never invent experience.")

---

## 10. Public website (marketing)

### 10.1 Pages
| Page | Purpose |
|---|---|
| **Home** | Hero ("Your next job, Landed By experts"), how it works in 3 steps, dashboard preview (real UI, animated), sample tailored application, results, pricing preview, FAQ, quiz call to action |
| **How it works** | The full journey, with Specialists and proof explained |
| **Pricing** | Plans table, FAQ about billing, pause and cancel |
| **Landed Wall** | Client outcomes and testimonials (social proof, and a source of content for videos) |
| **Audience pages** | e.g. `/software-engineers`, `/nurses`, `/marketing`, `/new-grads`. One per audience a video campaign targets, so the page matches the video. |
| **Quiz** | The 60-second funnel (§4) |
| **FAQ / Help Center** | Shared with the dashboard |
| **Security & Privacy**, **Terms**, **Privacy Policy** | Trust and legal |
| **Sign in** | Magic link / Google |

### 10.2 Growth plumbing (build from day one)
- **UTM and `ref` capture** saved to the user record at signup, so revenue can be traced to each video, platform and creator.
- **"How did you hear about us?"** in onboarding, as a check on the attribution data.
- **Referral program:** give a week free, get a week free (Stripe coupons).
- **Creator/affiliate links** with commission tracking (later).
- **Waitlist / early access page** live *immediately*, so traffic from the first videos isn't wasted while the product is being built. "Founding member" pricing creates urgency.
- **Product analytics events** for every step of the funnel: landing → quiz start → quiz complete → checkout → paid → onboarding done → first application.

---

## 11. Technical architecture (recommended)

### 11.1 Stack
| Layer | Choice | Why |
|---|---|---|
| App framework | **Next.js (App Router) + TypeScript** | One codebase for the marketing site, client dashboard and Specialist Console |
| UI | **Tailwind CSS + shadcn/ui + Framer Motion** | Premium look quickly, full control |
| Database / Auth / Storage | **Supabase (Postgres)** | Auth (magic link + Google), row-level security, file storage, **Realtime** for the live dashboard |
| Payments | **Stripe Billing + Checkout + Customer Portal** | Subscriptions, pause, coupons, dunning, invoices: all self-serve |
| Transactional email | **Resend + React Email** | Well-designed, branded templates |
| Application mail | **Postmark** (inbound + outbound) or **Amazon SES**, on the separate application domain | Per-client mailboxes we own: inbound by webhook, replies by API, no per-mailbox fees |
| AI | **Claude API**: Sonnet for resume parsing, tailoring and briefs; Haiku for email classification | Quality writing; low cost for high-volume classification |
| Background jobs | **Inngest** (or Trigger.dev) | Daily digests, quota monitor, weekly reports, retries |
| PDF rendering | React-PDF or headless Chrome | Generates ATS-friendly resumes from templates |
| Credential vault | Encrypted columns with envelope encryption (KMS-managed key) + access audit table | Safe ATS credential storage |
| Hosting | **Vercel** | Previews per pull request, edge-fast marketing pages |
| Analytics | **PostHog** | Funnels, session replay, feature flags |
| Errors | **Sentry** | — |

### 11.2 App structure
A single Next.js app with route groups and role-based access:
```
/(marketing)   public site, quiz, pricing, landed wall
/(app)         client dashboard        → role: client
/(console)     Specialist Console      → role: specialist | qa | admin
/api           webhooks: stripe, inbound-email, jobs
```

### 11.3 Core data model
| Table | Key fields |
|---|---|
| `users` | id, role, email, name, timezone, utm/ref attribution |
| `clients` | user_id, plan, status (onboarding/strategy/active/paused/landed/cancelled), specialist_id, mode (autopilot/review), personal_email_alert_prefs |
| `mailboxes` | client_id, address, status (active/alumni/retired), retire_at |
| `subscriptions` | stripe ids, plan, status, period dates, pause info |
| `search_briefs` | client_id, version, targets JSON, exclusions, approved_at |
| `answer_bank` | client_id, question key, answer |
| `resumes` | client_id, type (master/tailored), structured JSON, pdf path, parent_id |
| `jobs` | company, title, url, description snapshot, location, salary, posted_at, ats_type |
| `applications` | client_id, job_id, specialist_id, status, match_score, match_reasons, resume_id, cover_letter, screening answers, submitted_at, proof paths |
| `queue_items` | client_id, job_id, state (queued/skipped/approved/applied), skip_reason |
| `mail_messages` | mailbox_id, thread_id, direction (in/out), from, to, subject, body (cleaned HTML + text), attachments, classification, application_id, read_at |
| `mail_access_log` | who viewed which mailbox / message, when |
| `requests` + `request_messages` | type, status, linked application, thread |
| `action_items` | client_id, type, payload, due_at, resolved_at |
| `credentials` | client_id, portal, username, encrypted secret |
| `credential_access_log` | who, when, client, portal |
| `daily_quotas` | client_id, date, target, delivered, carried_forward |
| `events` | activity feed + audit trail |

---

## 12. Trust, compliance and risk

> This is not legal advice. Have a lawyer review the Terms, Privacy Policy and the agent-authorization language before launch.

- **Truthfulness:** enforced in the product (§6.2). The client confirms their information is accurate. We never add claims that aren't in their real experience.
- **Authorization:** the Terms make Landed By the client's authorized agent for submitting applications. The client approves the master resume and Search Brief.
- **Job platforms:** LinkedIn, Indeed and similar platforms generally forbid automated or third-party use of user accounts, and accounts can be restricted. **We apply on employer career sites and applicant tracking systems, not inside the client's job-board accounts.** Job boards can be used for *discovery*. Don't build scrapers against platforms that forbid them; use licensed job-data sources when sourcing becomes automated.
- **Privacy:** resumes and answer banks contain personal information. Encrypt data at rest, use least-privilege access, keep retention limits (delete documents X days after cancellation unless the client keeps their account), and offer export and deletion on request. Disclose that Specialists may be located internationally if they are. Cover CCPA/GDPR basics if serving those regions.
- **Self-identification (EEO) questions:** client-controlled, default "decline to answer."
- **Application email addresses:** the Terms explain that we create and run an application address in the client's name, for their use. We never correspond with employers as the client (§8.6). Addresses are retired after 6 months and never reassigned. Mailbox contents fall under the same retention and deletion policy as other client data.
- **Disputes and chargebacks:** the proof log for each application and the Inbox records are our evidence.
- **Reputation risk:** a bad-fit or sloppy application reflects on the client. QA plus the truthfulness guard plus a skip-feedback loop are the protection.

---

## 13. Unit economics (assumptions to validate)

At $299 for 10 per day, we charge about **$1.38 per application**. That fixes the target: **all-in cost per application of $0.75 or less**.

| Assumption (target model) | Value |
|---|---|
| Specialist fully-loaded cost | ~$6 / hour |
| Throughput with Console + AI drafts | ~10 applications / hour |
| Labor cost per application | ~$0.60 |
| AI + infrastructure + application mail per application | ~$0.15 |
| **All-in cost per application** | **~$0.75** |
| One-time onboarding labor (brief + master resume) | ~$25 |
| Payment processing | ~3% |

| Plan | Price | Apps / mo | Delivery cost | Fees | **Gross margin / mo** |
|---|---|---|---|---|---|
| Starter (10/day) | $299 | ~217 | ~$163 | ~$9 | **~$127 (42%)** |
| Pro (15/day) | $399 | ~325 | ~$244 | ~$12 | **~$143 (36%)** |
| Elite (20/day) | $499 | ~434 | ~$326 | ~$15 | **~$158 (32%)** |

**How Starter's margin changes with cost per application:**
| Specialist cost | Apps / hour | Cost / app | Starter margin |
|---|---|---|---|
| $8 / hr | 8 | $1.15 | ~$40 (13%): not viable |
| $6 / hr | 8 | $0.90 | ~$95 (32%) |
| $6 / hr | 10 | $0.75 | ~$127 (42%): target |
| $5 / hr | 12 | $0.57 | ~$166 (56%) |

**What these numbers show:**
1. **Applications per hour is the most important number in the business.** At these prices it decides whether the business works at all. The Console, AI tailoring and job intake tools are where to invest in engineering first.
2. **Pay Specialists per application, not per hour.** For example, ~$0.55–0.65 per application that passes QA, plus a bonus when an application leads to an interview. This fixes labor cost per application and rewards both speed and quality. Applications that fail QA aren't paid.
3. **Bigger plans earn more dollars but a lower percentage.** That's fine as long as cost per application holds. Elite's extras (prep briefs, unlimited job links) must stay low-cost: AI-generated and checked by the Specialist.
4. **Lifetime value is modest, so customer acquisition cost must stay low.** Job searches are short (often 2–4 months), so lifetime value ≈ 2.5 × monthly margin − onboarding ≈ **$290–370 per client**. Organic social video, referrals and the Landed share card are the right channels. Paid ads only make sense if acquisition cost stays well under ~$150.

---

## 14. Phased roadmap

### Phase 0: Capture demand (week 1)
- Landing page + waitlist / early-access signup with founding-member pricing
- UTM/ref capture + analytics
- Goal: no traffic from the first videos is wasted.

### Phase 1: MVP launch (weeks 2–7)
Everything required to take money and deliver the service with a premium feel:
- Marketing site: Home, How it works, Pricing, FAQ, legal pages
- Quiz → Stripe Checkout → account creation
- Onboarding flow with resume parsing and answer bank
- Client dashboard: **Overview, Applications (with documents + proof), Search Brief, Documents, Requests, Settings/Billing**
- Specialist Console: client list, client context, job intake with duplicate check, AI tailoring + truthfulness guard, submission checklist, proof upload, credential vault
- Application Inbox: separate application domain, a mailbox created per client automatically, inbound storage, AI classification (verification codes, confirmations, interviews, rejections), Inbox tab with reply, and alerts to the personal email
- Lifecycle emails: welcome, onboarding nudges, brief ready, first application, daily digest, interview alert, dunning, cancel
- Quota tracking + 3 pm monitor

### Phase 2: Retention and growth (weeks 8–12)
- Upcoming queue with Autopilot/Review modes and skip reasons
- Weekly report email + Insights
- Interview tracker in the Inbox (dates parsed from invites, reminders)
- "I Landed" flow, share card, Landed Wall, referral program
- Pause flow and cancellation-saving screen
- QA tooling + Specialist scorecard
- In-dashboard AI help assistant

### Phase 3: Scale (after month 3)
- 6-month "alumni" mailbox access after cancellation, with forwarding to the personal email
- SMS alerts for interview invites
- Licensed job-data feed + automated sourcing suggestions per client
- Interview prep briefs (Elite), LinkedIn profile rewrite tooling
- Installable app (PWA) + push notifications
- Audience landing pages at scale; creator/affiliate program
- Team tools: Specialist hiring/onboarding, automatic capacity-based assignment, payouts

---

## 15. Metrics that matter

| Area | Metric | Target (initial) |
|---|---|---|
| Funnel | Landing → quiz start → paid conversion, by video/UTM | Track from day one |
| Activation | Payment → first application submitted | ≤ 48 hours |
| Activation | Onboarding completion rate | ≥ 85% |
| Delivery | Daily quota fulfilled on time | ≥ 97% |
| Quality | Response rate (any employer response / applications) | Baseline, then improve |
| Quality | Interview rate | Baseline, then improve |
| Quality | Client skip rate on queued jobs | Declining over time |
| Outcomes | Median time to "Landed" | Baseline |
| Retention | Monthly churn excluding "landed" exits | < 15% |
| Retention | Share of exits that are "landed" | As high as possible: this is the brand |
| Support | Requests per client per month / time to resolution | Low / ≤ 1 business day |
| Ops | Applications per Specialist-hour | ≥ 10 |
| Ops | All-in cost per application | ≤ $0.75 |
| Growth | Referral and share-card signups | Track |

---

## 16. Open decisions

1. **Pricing.** Starter at $299 for 10/day is confirmed. Still to confirm: Pro at $399 for 15/day and Elite at $499 for 20/day, and that "per day" means business days only (recommended).
2. **Application email domain:** choose and buy a short, neutral, professional domain (plus a backup) for client application addresses (§8.2). Set up its DNS (SPF/DKIM/DMARC) early so the domain has some history before launch.
3. **Specialist hiring:** where to hire, per-application pay rate and quality bonus (§13), and how many to hire for launch. This has to meet the ≤ $0.75 per-application cost target.
4. **Launch geography:** US-only at first (recommended: simpler work authorization, time zones and compliance), or US + Canada/UK?
5. **First audiences:** which 2–3 job families the first videos and audience pages target.
6. **Default mode:** Autopilot (recommended: least friction) or Review.
7. **Guarantee:** whether to offer an interview guarantee, and when.
8. **Lessons from the first run of this business:** what broke last time (churn reasons, quality complaints, ops bottlenecks), so the plan can be tested against it.
