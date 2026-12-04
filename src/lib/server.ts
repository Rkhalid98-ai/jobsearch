/**
 * Helpers shared by the Pages Functions in functions/api/. Kept in src/ so the
 * functions directory holds only routes.
 */
import { ATTRIBUTION_KEYS } from '../data/waitlist';

export const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
  });

/** Collapse whitespace, trim, cap length. Non-strings become ''. */
export const text = (value: unknown, max: number) =>
  typeof value === 'string' ? value.replace(/\s+/g, ' ').trim().slice(0, max) : '';

export type Attribution = Record<(typeof ATTRIBUTION_KEYS)[number], string | null>;

/**
 * UTM and ref values from a request body, lowercased so "Instagram" and
 * "instagram" count as one source. Missing or blank values become null.
 */
export function attributionFrom(value: unknown): Attribution {
  const raw = (value && typeof value === 'object' ? value : {}) as Record<string, unknown>;
  return Object.fromEntries(ATTRIBUTION_KEYS.map((k) => [k, text(raw[k], 200).toLowerCase() || null])) as Attribution;
}

/** Escape Discord markdown so visitor-typed text can't restyle or ping. */
export const md = (value: string) => value.replace(/[\\*_~`|>#[\]()@-]/g, '\\$&');

/** Requests from another site are refused (a browser always sends Origin on POST). */
export function sameOrigin(request: Request) {
  const origin = request.headers.get('Origin');
  if (!origin) return true;
  try {
    return new URL(origin).host === new URL(request.url).host;
  } catch {
    return false;
  }
}

export const MAX_BODY_BYTES = 8_000;

/**
 * Reads a JSON or form-encoded body. Form-encoded bodies come from the
 * no-JavaScript fallback, which expects a redirect instead of JSON.
 */
export async function readBody(
  request: Request,
): Promise<{ body: Record<string, unknown>; isForm: boolean } | { error: string; status: number }> {
  const raw = await request.text();
  if (raw.length > MAX_BODY_BYTES) return { error: 'too_large', status: 413 };
  const type = request.headers.get('Content-Type') ?? '';
  if (type.includes('application/x-www-form-urlencoded')) {
    return { body: Object.fromEntries(new URLSearchParams(raw)), isForm: true };
  }
  try {
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return { error: 'invalid_body', status: 400 };
    return { body: parsed as Record<string, unknown>, isForm: false };
  } catch {
    return { error: 'invalid_json', status: 400 };
  }
}

/** Posts to a Discord webhook. Never throws: a notification must not fail a signup. */
export async function notifyDiscord(webhookUrl: string | undefined, payload: unknown) {
  if (!webhookUrl) return;
  try {
    const res = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (!res.ok) console.error('Discord webhook failed', res.status, await res.text());
  } catch (err) {
    console.error('Discord webhook error', err);
  }
}
