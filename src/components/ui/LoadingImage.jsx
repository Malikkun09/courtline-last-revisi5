import { useState, useEffect, useRef } from 'react';
import { ShimmerBlock } from './SkeletonShimmer';

/**
 * High-performance image loader with optional IntersectionObserver viewport-gated
 * lazy download (`deferUntilVisible`), CSS GPU shimmer skeleton, and smooth scale/opacity settle.
 */
export default function LoadingImage({
  src,
  alt,
  className = '',
  wrapperClassName = '',
  skeletonClassName = '',
  loading = 'lazy',
  bare = false,
  deferUntilVisible = false,
  rootMargin = '220px 0px',
  showLoadingBadge = false,
  onLoaded,
  ...rest
}) {
  const wrapperRef = useRef(null);
  const imgRef = useRef(null);
  const [shouldLoad, setShouldLoad] = useState(!deferUntilVisible);
  const [status, setStatus] = useState('loading');
  const variant = skeletonClassName.includes('on-dark') ? 'dark' : 'default';

  // Gate network download strictly until card approaches viewport when `deferUntilVisible` is set
  useEffect(() => {
    if (!deferUntilVisible) {
      setShouldLoad(true);
      return undefined;
    }

    const node = wrapperRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setShouldLoad(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin, threshold: 0.01 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [deferUntilVisible, rootMargin, src]);

  useEffect(() => {
    if (!shouldLoad) {
      setStatus('loading');
      return;
    }
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      setStatus('loaded');
      onLoaded?.();
    } else {
      setStatus('loading');
    }
  }, [src, shouldLoad]); // eslint-disable-line react-hooks/exhaustive-deps

  if (bare) {
    return (
      <img
        src={src}
        alt={alt}
        loading={loading}
        decoding="async"
        className={className}
        {...rest}
      />
    );
  }

  return (
    <div
      ref={wrapperRef}
      className={`relative overflow-hidden ${wrapperClassName}`}
      style={{ contain: 'layout paint' }}
    >
      {status === 'loading' && (
        <>
          <ShimmerBlock
            variant={variant}
            className={`absolute inset-0 rounded-none ${skeletonClassName}`}
          />
          {showLoadingBadge && (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-4 top-4 z-10 inline-flex items-center gap-2 rounded-full border border-white/10 bg-obsidian-950/75 px-3 py-1 font-mono text-[10px] tracking-wider text-ivory-100/70"
            >
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-court-400" />
              {shouldLoad ? 'Memuat foto...' : 'Menunggu gulir...'}
            </span>
          )}
        </>
      )}

      {status === 'error' && (
        <div className="absolute inset-0 flex items-center justify-center bg-obsidian-900/15 px-4 text-center text-xs text-ink-subtle">
          Gambar tidak tersedia
        </div>
      )}

      {shouldLoad && (
        <img
          ref={imgRef}
          src={src}
          alt={alt}
          loading={loading}
          decoding="async"
          fetchpriority={loading === 'eager' ? 'high' : 'low'}
          onLoad={() => {
            setStatus('loaded');
            onLoaded?.();
          }}
          onError={() => setStatus('error')}
          className={`${className} transition-[opacity,transform] duration-700 ease-out motion-reduce:transition-none ${
            status === 'loaded'
              ? 'scale-100 opacity-100'
              : 'scale-[1.04] opacity-0 will-change-[opacity,transform] motion-reduce:scale-100'
          }`}
          {...rest}
        />
      )}
    </div>
  );
}
