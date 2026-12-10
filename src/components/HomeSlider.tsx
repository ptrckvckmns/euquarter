import { useEffect, useRef, useState } from 'react';

/*
 * The three panorama photos of the quarter, shot as 1912 × 371 banners.
 * They live in public/images/slider as two WebP widths so a phone never
 * downloads the full-size file.
 */
const SLIDES = [
  {
    file: 'eq-01',
    title: 'Square Marie-Louise',
    note: 'The pond at golden hour, with the Parliament rising behind the trees.',
    alt: 'The pond in Square Marie-Louise at golden hour, with classical Brussels town houses on the left and the glass front of the European Parliament behind the trees.',
  },
  {
    file: 'eq-02',
    title: 'After dark',
    note: 'The walk home, a rainbow crossing and the last lights on.',
    alt: 'A quiet street in the European Quarter at night, with a rainbow crossing, warm street lamps and two people walking away from the camera.',
  },
  {
    file: 'eq-03',
    title: 'Glass and sky',
    note: 'The curve of the institutions against a clear blue sky.',
    alt: 'A curved glass facade of a European Quarter office building seen against a clear blue sky.',
  },
] as const;

const INTERVAL = 6500;

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(query.matches);
    const onChange = (event: MediaQueryListEvent) => setReduced(event.matches);
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
  }, []);

  return reduced;
}

export function HomeSlider() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(true);
  const reduced = usePrefersReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);

  const count = SLIDES.length;

  // Only run the timer while the strip is actually on screen.
  useEffect(() => {
    const node = rootRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), {
      threshold: 0.25,
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (reduced || paused || !visible) return;
    const timer = window.setTimeout(() => setIndex((current) => (current + 1) % count), INTERVAL);
    return () => window.clearTimeout(timer);
  }, [index, paused, reduced, visible, count]);

  const go = (next: number) => setIndex((next + count) % count);

  return (
    <section
      ref={rootRef}
      className="relative overflow-hidden border-b border-line bg-dark"
      aria-roledescription="carousel"
      aria-label="The European Quarter in pictures"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div
        className="flex transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
        style={{ transform: `translate3d(-${index * 100}%, 0, 0)` }}
      >
        {SLIDES.map((slide, position) => (
          <div
            key={slide.file}
            className="relative min-w-full"
            role="group"
            aria-roledescription="slide"
            aria-label={`${position + 1} of ${count}: ${slide.title}`}
            aria-hidden={position !== index}
          >
            <img
              src={`/images/slider/${slide.file}-1912.webp`}
              srcSet={`/images/slider/${slide.file}-960.webp 960w, /images/slider/${slide.file}-1912.webp 1912w`}
              sizes="100vw"
              alt={slide.alt}
              width={1912}
              height={371}
              loading={position === 0 ? 'eager' : 'lazy'}
              fetchPriority={position === 0 ? 'high' : 'auto'}
              decoding="async"
              className="h-48 w-full object-cover object-center sm:h-64 lg:h-[19rem]"
            />
            {/* Keeps the caption readable over the bright pond and sky shots. */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgba(18,22,15,0.72)_0%,rgba(18,22,15,0.28)_38%,rgba(18,22,15,0)_68%)]"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0">
              <div className="wrap pb-5 sm:pb-6">
                <p className="text-[0.6rem] font-semibold uppercase tracking-[0.22em] text-green-light sm:text-[0.65rem]">
                  {slide.title}
                </p>
                <p className="mt-1 max-w-lg text-sm leading-snug text-paper sm:text-[0.95rem]">
                  {slide.note}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Controls sit bottom-right, clear of the caption. */}
      <div className="absolute bottom-4 right-4 flex items-center gap-2 sm:bottom-6 sm:right-6">
        <div className="flex items-center gap-1.5">
          {SLIDES.map((slide, position) => (
            <button
              key={slide.file}
              type="button"
              aria-label={`Show photo ${position + 1}: ${slide.title}`}
              aria-current={position === index}
              onClick={() => go(position)}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                position === index
                  ? 'w-6 bg-green-light'
                  : 'w-1.5 bg-paper/45 hover:bg-paper/80'
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={() => go(index - 1)}
          className="grid h-8 w-8 place-items-center rounded-full border border-paper/25 text-paper/85 transition-colors hover:border-paper/60 hover:text-paper"
        >
          <span className="sr-only">Previous photo</span>
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M14 6l-6 6 6 6" />
          </svg>
        </button>
        <button
          type="button"
          onClick={() => go(index + 1)}
          className="grid h-8 w-8 place-items-center rounded-full border border-paper/25 text-paper/85 transition-colors hover:border-paper/60 hover:text-paper"
        >
          <span className="sr-only">Next photo</span>
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M10 6l6 6-6 6" />
          </svg>
        </button>
      </div>
    </section>
  );
}
