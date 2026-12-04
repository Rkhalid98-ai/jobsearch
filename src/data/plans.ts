/**
 * Plans from docs/product-plan.md §3.1. Starter ($299 for 10/day) is confirmed;
 * Pro and Elite are still open decisions (§16.1). Change them here.
 * "Per day" means per business day: Monday to Friday in the client's time zone.
 * Don't label a plan "Most popular" until sales data says so.
 */
export interface Plan {
  id: 'starter' | 'pro' | 'elite';
  name: string;
  perDay: number;
  price: number;
  /** What this plan adds on top of the shared list. */
  extras: string[];
}

export const PLANS: Plan[] = [
  {
    id: 'starter',
    name: 'Starter',
    perDay: 10,
    price: 299,
    extras: ['Send us 5 job links a week to apply to first', 'Replies to requests within 1 business day'],
  },
  {
    id: 'pro',
    name: 'Pro',
    perDay: 15,
    price: 399,
    extras: [
      'Send us 15 job links a week to apply to first',
      'LinkedIn profile rewrite',
      'Replies to requests within 1 business day',
    ],
  },
  {
    id: 'elite',
    name: 'Elite',
    perDay: 20,
    price: 499,
    extras: [
      'Unlimited job links, applied to first',
      'LinkedIn profile rewrite',
      'Interview prep brief for every interview',
      'Same-day replies to requests',
    ],
  },
];

/** Included in every plan. */
export const EVERY_PLAN = [
  'A resume and cover letter tailored to every job',
  'Your master resume rewritten for applicant tracking systems',
  'Your own application email and inbox',
  'A live dashboard with proof of every application',
  'A weekly report',
  'Review mode: approve jobs before we apply',
];

/** Average business days in a month, used for "≈ applications / month". */
export const BUSINESS_DAYS_PER_MONTH = 21.7;

export const usd = (n: number) =>
  n.toLocaleString('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: Number.isInteger(n) ? 0 : 2,
    maximumFractionDigits: 2,
  });
