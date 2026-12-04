/**
 * POST /api/visit: count one landing on the site (Cloudflare Pages Function).
 *
 * The page sends this once per browser session with the tags from the link it
 * was opened with. D1 keeps a count per day and per combination of tags, not a
 * row per visitor, so nothing here identifies anyone. Signups per link divided
 * by visits per link gives the conversion rate (see the README for the query).
 *
 * Always answers 204: counting must never affect the page.
 */
import type { D1Database, EventContext } from '@cloudflare/workers-types';
import { attributionFrom, readBody, sameOrigin, text } from '../../src/lib/server';

interface Env {
  DB?: D1Database;
}

type Context = EventContext<Env, string, unknown>;

/** Crawlers that run JavaScript (Googlebot, Bingbot, link previewers) would inflate counts. */
const BOT_RE = /bot|crawl|spider|slurp|preview|lighthouse/i;
const HOST_RE = /^[a-z0-9.-]{1,100}$/;

const noContent = () => new Response(null, { status: 204, headers: { 'Cache-Control': 'no-store' } });

export const onRequestPost = async (context: Context): Promise<Response> => {
  const request = context.request as unknown as Request;
  const { env } = context;

  if (!sameOrigin(request) || BOT_RE.test(request.headers.get('User-Agent') ?? '')) return noContent();
  if (!env.DB) {
    console.error('D1 binding DB is not set; visit not counted.');
    return noContent();
  }

  const read = await readBody(request);
  if ('error' in read) return noContent();
  const { body } = read;

  const a = attributionFrom(body.attribution);
  const host = text(body.referrer, 100).toLowerCase();
  const referrerHost = HOST_RE.test(host) ? host : '';
  const cf = (context.request as unknown as { cf?: { country?: string } }).cf;
  const country = text(cf?.country, 2);

  await env.DB.prepare(
    `INSERT INTO visits
       (day, utm_source, utm_medium, utm_campaign, utm_content, utm_term, ref, referrer_host, country, visits)
     VALUES (strftime('%Y-%m-%d', 'now'), ?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, 1)
     ON CONFLICT (day, utm_source, utm_medium, utm_campaign, utm_content, utm_term, ref, referrer_host, country)
     DO UPDATE SET visits = visits + 1`,
  )
    .bind(
      a.utm_source ?? '',
      a.utm_medium ?? '',
      a.utm_campaign ?? '',
      a.utm_content ?? '',
      a.utm_term ?? '',
      a.ref ?? '',
      referrerHost,
      country,
    )
    .run()
    .catch((err) => console.error('Visit not counted', err));

  return noContent();
};
