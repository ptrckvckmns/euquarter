import { useEffect, useRef, useState } from 'react';

/*
 * A panorama in a small box. object-cover crops a 1912 × 371 photo hard, so
 * once the picture scrolls into view we pan it left → right → left, one time.
 *
 * The pan only starts when the frame is actually on screen — otherwise the
 * animation would already be over by the time you scroll down to it.
 */
export function PanImage({
  src,
  srcSet,
  sizes,
  alt,
  width,
  height,
  className = '',
}: {
  src: string;
  srcSet?: string;
  sizes?: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
}) {
  const frameRef = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const node = frameRef.current;
    if (!node) return;

    // One-way latch: once it has played, we leave it alone.
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setPlaying(true);
          observer.disconnect();
        }
      },
      { threshold: 0.35 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={frameRef} className={className}>
      <img
        src={src}
        srcSet={srcSet}
        sizes={sizes}
        alt={alt}
        width={width}
        height={height}
        loading="lazy"
        decoding="async"
        className={`h-full w-full object-cover ${playing ? 'pan-once' : 'object-left'}`}
      />
    </div>
  );
}
