const FETCH_TIMEOUT_MS = 60000;
const MIN_CURTAIN_MS = 1200;
const CONCURRENCY = 6;

/**
 * Every media file used by the site: [url, approximate bytes].
 * Hero poster is first so it is warmed before the rest.
 * Sizes are used only to weight the progress percentage.
 */
export const MEDIA_MANIFEST = [
  ['/images/optimized/full/aturanmerokok.webp', 19370],
  ['/images/optimized/full/courtline.webp', 108302],
  ['/images/optimized/full/fasilitassholat.webp', 137888],
  ['/images/optimized/full/fasilitastoilet.webp', 78766],
  ['/images/optimized/full/halaman-belakang.webp', 214104],
  ['/images/optimized/full/hero-poster.webp', 270930],
  ['/images/optimized/full/indoor-padel-court-facility.webp', 251460],
  ['/images/optimized/full/lapangan-other-side.webp', 287216],
  ['/images/optimized/full/lapanganpadelbandeja.webp', 307952],
  ['/images/optimized/full/lapanganpadelvibora.webp', 318522],
  ['/images/optimized/full/saranamenjualmakanan.webp', 150598],
  ['/images/optimized/full/showcase-poster.webp', 83432],
  ['/images/optimized/full/showerroom.webp', 138164],
  ['/images/optimized/full/tempatnonton-otherside.webp', 175858],
  ['/images/optimized/full/tempatnonton.webp', 286330],
  ['/images/optimized/full/tempatsantaiditoilet.webp', 86478],
  ['/images/optimized/full/tempatuntuk.webp', 155914],
  ['/images/optimized/thumbs/aturanmerokok.webp', 15342],
  ['/images/optimized/thumbs/courtline.webp', 35840],
  ['/images/optimized/thumbs/fasilitassholat.webp', 37786],
  ['/images/optimized/thumbs/fasilitastoilet.webp', 23464],
  ['/images/optimized/thumbs/halaman-belakang.webp', 88870],
  ['/images/optimized/thumbs/hero-poster.webp', 81318],
  ['/images/optimized/thumbs/indoor-padel-court-facility.webp', 75698],
  ['/images/optimized/thumbs/lapangan-other-side.webp', 81918],
  ['/images/optimized/thumbs/lapanganpadelbandeja.webp', 87654],
  ['/images/optimized/thumbs/lapanganpadelvibora.webp', 79206],
  ['/images/optimized/thumbs/saranamenjualmakanan.webp', 50358],
  ['/images/optimized/thumbs/showcase-poster.webp', 25806],
  ['/images/optimized/thumbs/showerroom.webp', 43916],
  ['/images/optimized/thumbs/tempatnonton-otherside.webp', 59496],
  ['/images/optimized/thumbs/tempatnonton.webp', 77674],
  ['/images/optimized/thumbs/tempatsantaiditoilet.webp', 26776],
  ['/images/optimized/thumbs/tempatuntuk.webp', 44682],
  ['/videos/foto-per-foto.mp4', 2919243],
  ['/videos/halaman-utama.mp4', 13511807],
];

function labelOf(url) {
  return url.split('/').pop();
}

function fetchWithProgress(url, onBytes, signal) {
  return fetch(url, { cache: 'force-cache', signal })
    .then(async (res) => {
      if (!res.ok || !res.body) {
        await res.blob().catch(() => null);
        return;
      }
      const reader = res.body.getReader();
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        onBytes(value.byteLength);
      }
    })
    .catch(() => null);
}

/**
 * Downloads the ENTIRE site media set (images + videos) into the browser HTTP cache
 * while reporting byte-weighted progress. Failures never block the page.
 */
export async function preloadAllMedia(onProgress, { signal } = {}) {
  const queue = MEDIA_MANIFEST;
  const sizes = new Map(queue);
  const total = [...sizes.values()].reduce((a, b) => a + b, 0) || 1;

  let loaded = 0;
  let doneCount = 0;
  let current = labelOf(queue[0][0]);
  const startedAt = Date.now();
  const emit = () =>
    onProgress?.({
      percent: Math.min(99, Math.round((loaded / total) * 100)),
      done: doneCount,
      total: queue.length,
      current,
    });
  emit();

  let cursor = 0;
  async function worker() {
    while (cursor < queue.length) {
      const [url] = queue[cursor++];
      const expected = sizes.get(url);
      let got = 0;
      current = labelOf(url);
      const timeout = new AbortController();
      const timer = setTimeout(() => timeout.abort(), FETCH_TIMEOUT_MS);
      signal?.addEventListener('abort', () => timeout.abort(), { once: true });
      await fetchWithProgress(
        url,
        (n) => {
          got += n;
          loaded += n;
          emit();
        },
        timeout.signal,
      );
      clearTimeout(timer);
      // Re-balance so a missing/short file never leaves the bar below 100%.
      loaded += Math.max(0, expected - got);
      doneCount += 1;
      emit();
    }
  }

  await Promise.all(Array.from({ length: CONCURRENCY }, worker));

  if (document.fonts?.ready) {
    await Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 1500))]);
  }

  const elapsed = Date.now() - startedAt;
  if (elapsed < MIN_CURTAIN_MS) {
    await new Promise((r) => setTimeout(r, MIN_CURTAIN_MS - elapsed));
  }
  onProgress?.({ percent: 100, done: queue.length, total: queue.length, current: 'Selesai' });
}

export { preloadAllMedia as preloadCriticalAssets, preloadAllMedia as preloadAppAssets };
