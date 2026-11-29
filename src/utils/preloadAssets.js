const CRITICAL_TIMEOUT_MS = 1400;
const MIN_CURTAIN_MS = 380;

const CRITICAL_IMAGES = ['/images/optimized/full/hero-poster.webp'];

function withTimeout(promise, ms) {
  return Promise.race([
    promise,
    new Promise((resolve) => {
      setTimeout(() => resolve({ timedOut: true }), ms);
    }),
  ]);
}

function preloadImage(src) {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve({ ok: true, src });
    img.onerror = () => resolve({ ok: false, src });
    img.src = src;
  });
}

function preloadFonts() {
  if (typeof document === 'undefined' || !document.fonts) {
    return Promise.resolve({ ok: true });
  }
  return withTimeout(document.fonts.ready.then(() => ({ ok: true })), CRITICAL_TIMEOUT_MS);
}

/**
 * Lightweight critical-path preloader: only warms above-the-fold hero poster & fonts
 * so offscreen media & videos lazy-load naturally without hurting LCP or mobile data.
 */
export async function preloadCriticalAssets(onProgress) {
  const tasks = [
    ...CRITICAL_IMAGES.map((src) => () => withTimeout(preloadImage(src), CRITICAL_TIMEOUT_MS)),
    () => preloadFonts(),
  ];

  const startedAt = Date.now();
  let completed = 0;
  onProgress?.(20);

  await Promise.all(
    tasks.map(async (run) => {
      await run();
      completed += 1;
      const pct = Math.min(95, Math.round(20 + (completed / tasks.length) * 75));
      onProgress?.(pct);
    }),
  );

  const elapsed = Date.now() - startedAt;
  if (elapsed < MIN_CURTAIN_MS) {
    await new Promise((r) => setTimeout(r, MIN_CURTAIN_MS - elapsed));
  }

  onProgress?.(100);
}

export { preloadCriticalAssets as preloadAppAssets };
