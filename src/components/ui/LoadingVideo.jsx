import { useState, forwardRef } from 'react';
import { ShimmerBlock } from './SkeletonShimmer';

/**
 * Video with motion shimmer skeleton until media is ready, then fade-in.
 */
const LoadingVideo = forwardRef(function LoadingVideo(
  {
    shimmerDuration = 1.5,
    wrapperClassName = '',
    skeletonClassName = '',
    className = '',
    variant = 'dark',
    poster,
    posterClassName = '',
    onCanPlay,
    onLoadedData,
    onError,
    children,
    ...rest
  },
  ref,
) {
  const [status, setStatus] = useState('loading');

  const markReady = (event) => {
    setStatus('ready');
    onCanPlay?.(event);
  };

  const handleLoadedData = (event) => {
    if (event.currentTarget.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) {
      setStatus('ready');
    }
    onLoadedData?.(event);
  };

  return (
    <div className={`relative overflow-hidden bg-slate-950 ${wrapperClassName}`}>
      {poster && status !== 'ready' && (
        <img
          src={poster}
          alt=""
          aria-hidden="true"
          className={`absolute inset-0 z-0 h-full w-full object-cover transition-opacity duration-500 ${posterClassName}`}
          decoding="async"
        />
      )}

      {status === 'loading' && (
        <ShimmerBlock
          shimmerDuration={shimmerDuration}
          variant={variant}
          className={`absolute inset-0 z-[1] rounded-none opacity-30 ${skeletonClassName}`}
        />
      )}

      {status === 'error' && (
        <div className="absolute inset-0 z-[1] flex items-center justify-center bg-slate-950 px-4 text-center text-xs text-slate-400">
          Video tidak tersedia
        </div>
      )}

      <video
        ref={ref}
        {...rest}
        poster={poster}
        onCanPlay={markReady}
        onLoadedData={handleLoadedData}
        onError={(event) => {
          setStatus('error');
          onError?.(event);
        }}
        className={`absolute inset-0 z-[2] h-full w-full ${className} transition-opacity duration-500 ease-out ${
          status === 'ready' ? 'opacity-100' : 'opacity-0'
        }`}
      >
        {children}
      </video>
    </div>
  );
});

export default LoadingVideo;
