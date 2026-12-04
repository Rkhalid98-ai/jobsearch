/**
 * POST /api/waitlist/profile: save the optional answers given after joining.
 * The token returned at signup proves the answers belong to that signup.
 */
import type { D1Database, EventContext } from '@cloudflare/workers-types';
import { SENIORITY, URGENCY, labelFor, type Option } from '../../../src/data/waitlist';
import { json, md, notifyDiscord, readBody, sameOrigin, text } from '../../../src/lib/server';

interface Env {
  DB?: D1Database;
  DISCORD_WEBHOOK_URL?: string;
}

type Context = EventContext<Env, string, unknown>;

const TOKEN_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

const oneOf = (value: unknown, options: Option[]) =>
  typeof value === 'string' && options.some((o) => o.value === value) ? value : null;

export const onRequestPost = async (context: Context): Promise<Response> => {
  const request = context.request as unknown as Request;
  const { env } = context;

  if (!sameOrigin(request)) return json({ ok: false, error: 'forbidden' }, 403);

  const read = await readBody(request);
  if ('error' in read) return json({ ok: false, error: read.error }, read.status);
  const { body } = read;

  const token = text(body.token, 36);
  if (!TOKEN_RE.test(token)) return json({ ok: false, error: 'token' }, 422);

  const role = text(body.role, 80) || null;
  const seniority = oneOf(body.seniority, SENIORITY);
  const urgency = oneOf(body.urgency, URGENCY);
  if (!role && !seniority && !urgency) return json({ ok: true });

  if (!env.DB) {
    console.error('D1 binding DB is not set; profile not stored.');
    return json({ ok: false, error: 'not_configured' }, 500);
  }

  const row = await env.DB.prepare(
    `UPDATE waitlist
        SET target_role = coalesce(?1, target_role),
            seniority = coalesce(?2, seniority),
            urgency = coalesce(?3, urgency),
            updated_at = strftime('%Y-%m-%dT%H:%M:%fZ', 'now')
      WHERE token = ?4
      RETURNING email`,
  )
    .bind(role, seniority, urgency, token)
    .first<{ email: string }>();

  if (!row) return json({ ok: false, error: 'not_found' }, 404);

  const answers = [
    role && `Role: ${md(role)}`,
    seniority && `Level: ${labelFor(SENIORITY, seniority)}`,
    urgency && `Timing: ${labelFor(URGENCY, urgency)}`,
  ].filter(Boolean);
  context.waitUntil(
    notifyDiscord(env.DISCORD_WEBHOOK_URL, {
      username: 'Landed By Waitlist',
      allowed_mentions: { parse: [] },
      content: `${md(row.email)} added: ${answers.join(', ')}`,
    }),
  );

  return json({ ok: true });
};
