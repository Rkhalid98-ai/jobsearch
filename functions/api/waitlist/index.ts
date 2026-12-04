/**
 * POST /api/waitlist: add an email to the waitlist (Cloudflare Pages Function).
 *
 * D1 (binding DB) is the record. Each new signup is also posted to Discord when
 * DISCORD_WEBHOOK_URL is set; that happens after the response and can't fail it.
 *
 * New and existing emails get the same answer, so nobody can check whether a
 * given person is on the list (an employer, for example).
 */
import type { D1Database, EventContext } from '@cloudflare/workers-types';
import { ATTRIBUTION_KEYS, EMAIL_RE, FORM_IDS } from '../../../src/data/waitlist';
import { json, md, notifyDiscord, readBody, sameOrigin, text } from '../../../src/lib/server';

interface Env {
  DB?: D1Database;
  DISCORD_WEBHOOK_URL?: string;
}

type Context = EventContext<Env, string, unknown>;

/** Faster than any person can load the page, read it and submit. */
const MIN_HUMAN_MS = 1_000;

const thanksRedirect = (request: Request) =>
  new Response(null, { status: 303, headers: { Location: new URL('/thanks/', request.url).href } });

export const onRequestPost = async (context: Context): Promise<Response> => {
  const request = context.request as unknown as Request;
  const { env } = context;

  if (!sameOrigin(request)) return json({ ok: false, error: 'forbidden' }, 403);

  const read = await readBody(request);
  if ('error' in read) return json({ ok: false, error: read.error }, read.status);
  const { body, isForm } = read;
  const success = (token: string) => (isForm ? thanksRedirect(request) : json({ ok: true, token }));

  // Bots fill the hidden "company" field or submit instantly. Answer as if it
  // worked so they learn nothing, and store nothing.
  const elapsed = Number(body.elapsedMs);
  if (text(body.company, 100) || (Number.isFinite(elapsed) && elapsed < MIN_HUMAN_MS)) {
    return success(crypto.randomUUID());
  }

  const email = text(body.email, 254).toLowerCase();
  if (!EMAIL_RE.test(email)) {
    return isForm
      ? new Response(null, { status: 303, headers: { Location: new URL('/#hero-email', request.url).href } })
      : json({ ok: false, error: 'email' }, 422);
  }

  if (!env.DB) {
    console.error('D1 binding DB is not set; signup not stored.');
    return json({ ok: false, error: 'not_configured' }, 500);
  }

  const raw = (body.attribution && typeof body.attribution === 'object' ? body.attribution : {}) as Record<
    string,
    unknown
  >;
  const attribution = Object.fromEntries(ATTRIBUTION_KEYS.map((k) => [k, text(raw[k], 200) || null]));
  const form = (FORM_IDS as readonly string[]).includes(String(body.form)) ? String(body.form) : 'unknown';
  const referrer = text(body.referrer, 300) || null;
  const landing = text(body.landing, 300) || null;
  const cf = (context.request as unknown as { cf?: { country?: string } }).cf;
  const country = text(cf?.country, 2) || null;
  const token = crypto.randomUUID();

  // First touch is kept: a repeat signup only rotates the token and counts the visit.
  const row = await env.DB.prepare(
    `INSERT INTO waitlist
       (email, token, utm_source, utm_medium, utm_campaign, utm_content, utm_term, ref, referrer, landing, form, country)
     VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10, ?11, ?12)
     ON CONFLICT(email) DO UPDATE SET
       token = excluded.token,
       submissions = submissions + 1,
       updated_at = strftime('%Y-%m-%dT%H:%M:%fZ', 'now')
     RETURNING submissions`,
  )
    .bind(
      email,
      token,
      attribution.utm_source,
      attribution.utm_medium,
      attribution.utm_campaign,
      attribution.utm_content,
      attribution.utm_term,
      attribution.ref,
      referrer,
      landing,
      form,
      country,
    )
    .first<{ submissions: number }>();

  if (row?.submissions === 1 && env.DISCORD_WEBHOOK_URL) {
    const db = env.DB;
    context.waitUntil(
      (async () => {
        // Row ids skip numbers (a repeat signup uses one up), so count instead.
        const total = (await db.prepare('SELECT count(*) AS n FROM waitlist').first<number>('n')) ?? 0;
        await notifyDiscord(env.DISCORD_WEBHOOK_URL, signupMessage(total, email, form, attribution, referrer, country));
      })(),
    );
  }

  return success(token);
};

function signupMessage(
  total: number,
  email: string,
  form: string,
  a: Record<string, string | null>,
  referrer: string | null,
  country: string | null,
) {
  const campaign = [a.utm_source, a.utm_medium, a.utm_campaign, a.utm_content].filter(Boolean).join(' / ');
  const source = campaign || (a.ref ? `ref: ${a.ref}` : referrer ? `Referrer: ${referrer}` : 'Direct visit');
  return {
    username: 'Landed By Waitlist',
    allowed_mentions: { parse: [] },
    content: `New waitlist signup: **${md(email)}** (${total.toLocaleString('en-US')} on the list)`,
    embeds: [
      {
        color: 0x0a2a21,
        fields: [
          { name: 'Source', value: md(source).slice(0, 1000), inline: false },
          ...(a.ref && campaign ? [{ name: 'Ref', value: md(a.ref), inline: true }] : []),
          { name: 'Form', value: form, inline: true },
          { name: 'Country', value: country ?? 'Unknown', inline: true },
        ],
        timestamp: new Date().toISOString(),
      },
    ],
  };
}
