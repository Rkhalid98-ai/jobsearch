/**
 * Example dashboard animation: applications arrive one at a time until the
 * daily target is met, then the Specialist signs off for the day.
 *
 * - Starts only when the dashboard is on screen and pauses when it leaves or
 *   the tab is hidden, so it never runs unseen.
 * - Under prefers-reduced-motion it does nothing: the server-rendered state is
 *   already complete and readable.
 * - New rows enter with a FLIP transform on the list (no height animation), and
 *   the list's box has a fixed height, so nothing around it shifts.
 */
const FIRST_DELAY_MS = 1400;
const INTERVAL_MS = 2600;

export function startFeed(root: HTMLElement) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const list = root.querySelector<HTMLOListElement>('[data-feed]');
  const ring = root.querySelector<SVGCircleElement>('[data-ring]');
  const count = root.querySelector<HTMLElement>('[data-count]');
  const presence = root.querySelector<HTMLElement>('[data-presence]');
  const pending = Array.from(root.querySelectorAll<HTMLTemplateElement>('template[data-pending]'));
  if (!list || !ring || !count || !presence || !pending.length) return;

  const target = Number(root.dataset.target) || 10;
  const name = root.dataset.specialist ?? 'Your Specialist';
  const circumference = Number(ring.dataset.circumference);
  let submitted = Number(count.textContent) || 0;
  let timer: number | undefined;
  let visible = false;

  const step = () => {
    const next = pending.shift();
    if (!next) return;

    const item = next.content.firstElementChild?.cloneNode(true) as HTMLLIElement | undefined;
    if (!item) return;

    // FLIP: insert, measure how far the list moved, start it there, then release.
    item.classList.add('is-new');
    list.prepend(item);
    const shift = item.getBoundingClientRect().height;
    list.style.transition = 'none';
    list.style.transform = `translateY(${-shift}px)`;
    void list.offsetHeight;
    list.style.transition = 'transform 560ms cubic-bezier(0.22, 1, 0.36, 1)';
    list.style.transform = '';
    window.setTimeout(() => item.classList.add('is-settled'), 50);

    // Keep the DOM small: rows beyond the clipped area are never seen again.
    while (list.children.length > 6) list.lastElementChild?.remove();

    submitted += 1;
    count.textContent = String(submitted);
    ring.style.strokeDashoffset = String(circumference * (1 - submitted / target));

    if (submitted >= target || !pending.length) {
      root.setAttribute('data-done', '');
      presence.textContent = `${name} finished today’s ${target}. Back tomorrow at 9 AM.`;
      stop();
    }
  };

  const run = () => {
    if (timer !== undefined || root.hasAttribute('data-done')) return;
    root.removeAttribute('data-paused');
    timer = window.setTimeout(function tick() {
      step();
      if (!root.hasAttribute('data-done')) timer = window.setTimeout(tick, INTERVAL_MS);
    }, FIRST_DELAY_MS);
  };

  const stop = () => {
    window.clearTimeout(timer);
    timer = undefined;
    if (!root.hasAttribute('data-done')) root.setAttribute('data-paused', '');
  };

  new IntersectionObserver(
    ([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !document.hidden) run();
      else stop();
    },
    { threshold: 0.35 },
  ).observe(root);

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stop();
    else if (visible) run();
  });
}
