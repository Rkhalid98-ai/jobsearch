/**
 * Brand, contact and offer settings used across the site.
 * Change the founding-member offer here and every mention on the page follows.
 */
export const SITE = {
  name: 'Landed By',
  url: 'https://landedby.com',
  /** Shown in the footer and the privacy policy. Must be a mailbox someone reads. */
  contactEmail: 'hello@landedby.com',
  title: 'Landed By: a real expert applies to jobs for you',
  description:
    'A real expert applies to 10 to 20 jobs for you every business day, each with a tailored resume and cover letter. Join the waitlist: first month 50% off.',
} as const;

/** Founding-member offer (plan §10.2). Keep this honest: no invented caps or deadlines. */
export const OFFER = {
  /** Percent off the first month for people on the waitlist before launch. */
  firstMonthDiscount: 50,
  short: 'First month 50% off',
  /** One line under every waitlist form. */
  formNote: 'Founding members get their first month at 50% off. Nothing to pay today.',
} as const;

/** Hostnames where the site is live. Analytics, if added later, should load only here. */
export const LIVE_HOSTS = ['landedby.com', 'www.landedby.com'];
