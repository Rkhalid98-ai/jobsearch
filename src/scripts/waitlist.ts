/**
 * Waitlist forms, attribution capture, visit counting, sharing and the phone sticky bar.
 *
 * API contract (functions/api/*):
 *   POST /api/visit             { attribution, referrer (host only) } → 204, once per session
 *   POST /api/waitlist          { email, form, attribution, referrer, landing, elapsedMs, company }
 *                               → 200 { ok: true, token } | 422 { ok: false, error: 'email' } | 5xx
 *   POST /api/waitlist/profile  { token, role, seniority, urgency }
 *                               → 200 { ok: true } | 404 / 422 / 5xx
 * The server answers the same way for new and existing emails, so the page
 * never reveals whether someone is already on the list.
 */
import { ATTRIBUTION_KEYS, EMAIL_RE } from '../data/waitlist';

type Attribution = Partial<Record<(typeof ATTRIBUTION_KEYS)[number], string>>;
interface FirstTouch {
  attribution: Attribution;
  referrer: string;
  landing: string;
  ts: number;
}

const ATTR_KEY = 'lb_first_touch';
const JOINED_KEY = 'lb_joined';
const VISIT_KEY = 'lb_visit_counted';
const ATTR_TTL_MS = 30 * 24 * 60 * 60 * 1000;
const loadedAt = performance.now();
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const MESSAGES = {
  email: 'Enter an email address like name@example.com.',
  network: 'We couldn’t reach our server. Check your connection and try again.',
  server: 'Something went wrong on our side. Try again in a minute.',
  rate: 'Too many tries from this connection. Wait a minute and try again.',
};

/* ---------- Storage that never throws (private modes, in-app browsers) ---------- */
const store = {
  get(area: Storage, key: string) {
    try {
      return area.getItem(key);
    } catch {
      return null;
    }
  },
  set(area: Storage, key: string, value: string) {
    try {
      area.setItem(key, value);
    } catch {
      /* storage unavailable: keep going without it */
    }
  },
};

/* ---------- Attribution: first touch wins for 30 days ---------- */
/** UTM and ref tags on the current URL. */
function tagsFromUrl(): Attribution {
  const params = new URLSearchParams(location.search);
  const attribution: Attribution = {};
  for (const key of ATTRIBUTION_KEYS) {
    const value = params.get(key)?.trim();
    if (value) attribution[key] = value.slice(0, 200);
  }
  return attribution;
}

function captureFirstTouch(): FirstTouch {
  const attribution = tagsFromUrl();
  const current: FirstTouch = {
    attribution,
    referrer: document.referrer.slice(0, 300),
    landing: (location.pathname + location.search).slice(0, 300),
    ts: Date.now(),
  };

  const saved = store.get(localStorage, ATTR_KEY);
  if (saved) {
    try {
      const parsed = JSON.parse(saved) as FirstTouch;
      const fresh = Date.now() - parsed.ts < ATTR_TTL_MS;
      // A new campaign link replaces a stale or untagged first touch.
      if (fresh && (Object.keys(parsed.attribution).length || !Object.keys(attribution).length)) return parsed;
    } catch {
      /* corrupt value: overwrite below */
    }
  }
  store.set(localStorage, ATTR_KEY, JSON.stringify(current));
  return current;
}

const firstTouch = captureFirstTouch();

/* ---------- Visit count: once per browser session, with this link's tags ---------- */
function countVisit() {
  if (store.get(sessionStorage, VISIT_KEY)) return;
  store.set(sessionStorage, VISIT_KEY, '1');

  const attribution = tagsFromUrl();
  let referrer = '';
  try {
    const from = new URL(document.referrer);
    if (from.host !== location.host) referrer = from.hostname;
  } catch {
    /* no referrer */
  }
  const payload = JSON.stringify({ attribution, referrer });

  if (import.meta.env.DEV) {
    console.info('[dev] would count visit', payload);
    return;
  }
  try {
    const sent = navigator.sendBeacon?.('/api/visit', new Blob([payload], { type: 'application/json' }));
    if (!sent) {
      fetch('/api/visit', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: payload, keepalive: true }).catch(
        () => {},
      );
    }
  } catch {
    /* counting must never break the page */
  }
}

countVisit();

/* ---------- Email typo hints ---------- */
const COMMON_DOMAINS = [
  'gmail.com',
  'yahoo.com',
  'hotmail.com',
  'outlook.com',
  'icloud.com',
  'aol.com',
  'live.com',
  'msn.com',
  'me.com',
  'proton.me',
  'protonmail.com',
  'comcast.net',
];

function distance(a: string, b: string) {
  const dp = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) dp[0][j] = j;
  for (let i = 1; i <= a.length; i++)
    for (let j = 1; j <= b.length; j++)
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return dp[a.length][b.length];
}

/** "name@gmial.com" → "name@gmail.com"; null when the domain looks fine. */
export function suggestEmail(email: string): string | null {
  const at = email.lastIndexOf('@');
  if (at < 1) return null;
  const local = email.slice(0, at);
  const domain = email.slice(at + 1).toLowerCase();
  if (!domain || COMMON_DOMAINS.includes(domain)) return null;
  let best: string | null = null;
  let bestScore = 3;
  for (const d of COMMON_DOMAINS) {
    const score = distance(domain, d);
    if (score > 0 && score < bestScore) {
      best = d;
      bestScore = score;
    }
  }
  return best ? `${local}@${best}` : null;
}

/* ---------- Network ---------- */
async function postJson(url: string, body: unknown): Promise<{ status: number; data: any }> {
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(body),
  });
  if (import.meta.env.DEV && res.status === 404) {
    // `npm run dev` has no Pages Functions. Pretend it worked so the design can be reviewed.
    console.info('[dev] would POST', url, body);
    return { status: 200, data: { ok: true, token: 'dev-token' } };
  }
  let data: any = null;
  try {
    data = await res.json();
  } catch {
    /* non-JSON error page */
  }
  return { status: res.status, data };
}

/* ---------- UI helpers ---------- */
function setBusy(button: HTMLButtonElement | null, busy: boolean) {
  if (!button) return;
  button.disabled = busy;
  button.setAttribute('aria-busy', String(busy));
}

function showError(box: HTMLElement | null, message: string | null) {
  if (!box) return;
  const text = box.querySelector<HTMLElement>('[data-error-text]');
  if (message) {
    if (text) text.textContent = message;
    box.hidden = false;
  } else {
    box.hidden = true;
  }
}

function emailInput(id: string) {
  return document.getElementById(`${id}-email`) as HTMLInputElement | null;
}

/* ---------- One waitlist block ---------- */
function setupWaitlist(root: HTMLElement) {
  const formId = root.dataset.waitlist ?? 'hero';
  const join = root.querySelector<HTMLFormElement>('[data-join]');
  const done = root.querySelector<HTMLElement>('[data-done]');
  const profile = root.querySelector<HTMLFormElement>('[data-profile]');
  const thanks = root.querySelector<HTMLElement>('[data-thanks]');
  const email = join?.querySelector<HTMLInputElement>('input[name="email"]');
  const error = root.querySelector<HTMLElement>(`#${formId}-error`);
  if (!join || !done || !email) return;

  let token: string | null = null;
  // Native validation stays on without JavaScript; with it, errors appear inline instead.
  join.noValidate = true;

  const validate = (): string | null => {
    const value = email.value.trim();
    if (!EMAIL_RE.test(value)) return MESSAGES.email;
    return null;
  };

  const renderHint = () => {
    const suggestion = suggestEmail(email.value.trim());
    if (!suggestion || !error) return false;
    const text = error.querySelector<HTMLElement>('[data-error-text]');
    if (!text) return false;
    text.textContent = '';
    text.append('Did you mean ');
    const fix = document.createElement('button');
    fix.type = 'button';
    fix.className = 'wl-fix';
    fix.textContent = suggestion;
    fix.addEventListener('click', () => {
      email.value = suggestion;
      showError(error, null);
      email.removeAttribute('aria-invalid');
      email.focus();
    });
    text.append(fix, '?');
    error.hidden = false;
    return true;
  };

  email.addEventListener('blur', () => {
    if (!email.value.trim()) return;
    const problem = validate();
    if (problem) {
      email.setAttribute('aria-invalid', 'true');
      showError(error, problem);
    } else {
      renderHint();
    }
  });

  email.addEventListener('input', () => {
    if (email.getAttribute('aria-invalid') === 'true' && !validate()) {
      email.removeAttribute('aria-invalid');
      showError(error, null);
    }
  });

  join.addEventListener('submit', async (event) => {
    event.preventDefault();
    const problem = validate();
    if (problem) {
      email.setAttribute('aria-invalid', 'true');
      showError(error, problem);
      email.focus();
      return;
    }
    email.removeAttribute('aria-invalid');
    showError(error, null);

    const button = join.querySelector<HTMLButtonElement>('button[type="submit"]');
    setBusy(button, true);
    try {
      const { status, data } = await postJson('/api/waitlist', {
        email: email.value.trim(),
        form: formId,
        attribution: firstTouch.attribution,
        referrer: firstTouch.referrer,
        landing: firstTouch.landing,
        elapsedMs: Math.round(performance.now() - loadedAt),
        company: (join.elements.namedItem('company') as HTMLInputElement | null)?.value ?? '',
      });
      if (status === 200 && data?.ok) {
        token = typeof data.token === 'string' ? data.token : null;
        showJoined(root, email.value.trim(), true);
        markJoined(formId, email.value.trim());
      } else if (status === 422 && data?.error === 'email') {
        email.setAttribute('aria-invalid', 'true');
        showError(error, MESSAGES.email);
        email.focus();
      } else if (status === 429) {
        showError(error, MESSAGES.rate);
      } else {
        showError(error, MESSAGES.server);
      }
    } catch {
      showError(error, MESSAGES.network);
    } finally {
      setBusy(button, false);
    }
  });

  /* Optional profile step */
  const finishProfile = () => {
    if (profile) profile.hidden = true;
    if (thanks) {
      thanks.hidden = false;
      thanks.focus({ preventScroll: true });
    }
  };

  profile?.querySelector('[data-skip]')?.addEventListener('click', finishProfile);

  profile?.addEventListener('submit', async (event) => {
    event.preventDefault();
    const form = new FormData(profile);
    const answers = {
      role: String(form.get('role') ?? '').trim(),
      seniority: String(form.get('seniority') ?? ''),
      urgency: String(form.get('urgency') ?? ''),
    };
    if (!answers.role && !answers.seniority && !answers.urgency) return finishProfile();
    if (!token) return finishProfile();

    const button = profile.querySelector<HTMLButtonElement>('button[type="submit"]');
    const profileError = profile.querySelector<HTMLElement>('[data-profile-error]');
    setBusy(button, true);
    try {
      const { status, data } = await postJson('/api/waitlist/profile', { token, ...answers });
      if (status === 200 && data?.ok) finishProfile();
      else showError(profileError, MESSAGES.server);
    } catch {
      showError(profileError, MESSAGES.network);
    } finally {
      setBusy(button, false);
    }
  });

  /* Share */
  const share = root.querySelector<HTMLButtonElement>('[data-share]');
  share?.addEventListener('click', async () => {
    const url = `${location.origin}/?utm_source=share&utm_medium=referral`;
    const label = share.querySelector<HTMLElement>('[data-share-text]');
    const shareData = {
      title: 'Landed By',
      text: 'A real expert applies to jobs for you, every business day. Founding members get their first month 50% off.',
      url,
    };
    try {
      if (navigator.share) {
        await navigator.share(shareData);
        return;
      }
      await navigator.clipboard.writeText(url);
      if (label) label.textContent = 'Link copied';
    } catch (err) {
      if ((err as DOMException)?.name === 'AbortError') return;
      if (label) label.textContent = location.host;
    }
  });
}

/** Swap a block to its "You're on the list" state. Only the block that was used shows the profile step. */
function showJoined(root: HTMLElement, address: string, withProfile: boolean) {
  const join = root.querySelector<HTMLFormElement>('[data-join]');
  const done = root.querySelector<HTMLElement>('[data-done]');
  const profile = root.querySelector<HTMLFormElement>('[data-profile]');
  const echo = root.querySelector<HTMLElement>('[data-email-echo]');
  if (!join || !done) return;
  if (echo) echo.textContent = address;
  if (profile && !withProfile) profile.hidden = true;
  join.hidden = true;
  done.hidden = false;
  if (withProfile) done.focus({ preventScroll: true });
}

function markJoined(fromId: string, address: string) {
  store.set(sessionStorage, JOINED_KEY, '1');
  document.querySelectorAll<HTMLElement>('[data-waitlist]').forEach((other) => {
    if (other.dataset.waitlist !== fromId) showJoined(other, address, false);
  });
  updateMobileCta();
}

/* ---------- "Join the waitlist" links focus the right email field ---------- */
document.querySelectorAll<HTMLAnchorElement>('[data-focus-email]').forEach((link) => {
  link.addEventListener('click', (event) => {
    const id = link.dataset.focusEmail ?? 'hero';
    const root = document.querySelector<HTMLElement>(`[data-waitlist="${id}"]`);
    const input = emailInput(id);
    const done = root?.querySelector<HTMLElement>('[data-done]');
    const target = done && !done.hidden ? done : input;
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
    // Focusing inside the tap opens the phone keyboard right away.
    target.focus({ preventScroll: true });
  });
});

/* ---------- Phone sticky bar ---------- */
const mobileCta = document.querySelector<HTMLElement>('[data-mobile-cta]');
const onScreen = new Set<Element>();

function updateMobileCta() {
  if (!mobileCta) return;
  const joined = store.get(sessionStorage, JOINED_KEY) === '1';
  const off = joined || onScreen.size > 0;
  mobileCta.classList.toggle('is-off', off);
  mobileCta.inert = off;
}

if (mobileCta) {
  mobileCta.hidden = false;
  mobileCta.classList.add('is-off');
  mobileCta.inert = true;
  const watched = [
    ...document.querySelectorAll('.hero, [data-waitlist], footer'),
  ];
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) onScreen.add(entry.target);
      else onScreen.delete(entry.target);
    }
    updateMobileCta();
  });
  watched.forEach((el) => observer.observe(el));
}

document.querySelectorAll<HTMLElement>('[data-waitlist]').forEach(setupWaitlist);
