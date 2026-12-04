/**
 * Options for the optional "help us prepare" step after someone joins.
 * Shared by the browser form and the Pages Function, so the server accepts
 * exactly the values the form can send.
 */
export interface Option {
  value: string;
  label: string;
}

export const SENIORITY: Option[] = [
  { value: 'entry', label: 'Entry level or new grad' },
  { value: 'mid', label: 'Mid level' },
  { value: 'senior', label: 'Senior' },
  { value: 'lead', label: 'Lead or manager' },
  { value: 'exec', label: 'Director or above' },
];

export const URGENCY: Option[] = [
  { value: 'now', label: 'As soon as possible' },
  { value: 'quarter', label: 'In the next 3 months' },
  { value: 'exploring', label: 'Just looking around' },
];

export const labelFor = (options: Option[], value: string) =>
  options.find((o) => o.value === value)?.label ?? value;

/** URL parameters saved with each signup so revenue can be traced to each video (plan §10.2). */
export const ATTRIBUTION_KEYS = [
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_content',
  'utm_term',
  'ref',
] as const;

/** Where the signup came from on the page, for comparing form placements. */
export const FORM_IDS = ['hero', 'closing'] as const;
export type FormId = (typeof FORM_IDS)[number];

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
