export function initCountUp(): void {
  if (typeof window === 'undefined') return;
  const targets = document.querySelectorAll<HTMLElement>('[data-count-to]');
  if (!targets.length) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const settle = (el: HTMLElement): void => {
    const target = Number.parseInt(el.dataset.countTo ?? '0', 10);
    const suffix = el.dataset.countSuffix ?? '';
    el.textContent = `${target}${suffix}`;
  };

  if (prefersReduced) {
    targets.forEach(settle);
    return;
  }

  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const el = entry.target as HTMLElement;
        if (el.dataset.counted) {
          io.unobserve(el);
          continue;
        }
        el.dataset.counted = '1';
        io.unobserve(el);

        const target = Number.parseInt(el.dataset.countTo ?? '0', 10);
        const suffix = el.dataset.countSuffix ?? '';
        if (!Number.isFinite(target) || target <= 0) {
          settle(el);
          continue;
        }

        const duration = 1400;
        const start = performance.now();
        const step = (now: number): void => {
          const t = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - t, 3);
          el.textContent = `${Math.floor(target * eased)}${suffix}`;
          if (t < 1) requestAnimationFrame(step);
          else el.textContent = `${target}${suffix}`;
        };
        requestAnimationFrame(step);
      }
    },
    { rootMargin: '0px 0px -10% 0px', threshold: 0.3 }
  );

  targets.forEach((el) => io.observe(el));
}

export function initReveal(): void {
  if (typeof window === 'undefined') return;
  const targets = document.querySelectorAll<HTMLElement>('[data-reveal]');
  if (!targets.length) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) {
    targets.forEach((el) => el.classList.add('is-revealed'));
    return;
  }

  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const el = entry.target as HTMLElement;
        const delayMs = Number.parseInt(el.dataset.revealDelay ?? '0', 10);
        if (delayMs > 0) {
          window.setTimeout(() => el.classList.add('is-revealed'), delayMs);
        } else {
          el.classList.add('is-revealed');
        }
        io.unobserve(el);
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.15 }
  );

  targets.forEach((el) => io.observe(el));
}
