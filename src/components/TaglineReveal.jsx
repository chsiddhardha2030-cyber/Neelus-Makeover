import { useEffect, useRef, useState } from 'react';

const TAGLINE_WORDS =
  'Unhurried artistry in the comfort of your own space, crafted so every look glows from the ceremony to the final frame.'.split(
    ' '
  );

export default function TaglineReveal() {
  const containerRef = useRef(null);
  const [revealedCount, setRevealedCount] = useState(0);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) {
      setRevealedCount(TAGLINE_WORDS.length);
      return;
    }

    let timerIds = [];
    const node = containerRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            TAGLINE_WORDS.forEach((_, idx) => {
              const id = window.setTimeout(() => {
                setRevealedCount((prev) => Math.max(prev, idx + 1));
              }, idx * 55);
              timerIds.push(id);
            });
            observer.disconnect();
          }
        });
      },
      { threshold: 0.35 }
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
      timerIds.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  return (
    <section
      aria-label="Artist philosophy"
      className="mx-auto flex max-w-5xl flex-col items-center px-6 py-20 text-center sm:py-24"
    >
      <span className="caption-3 mb-4 text-[#7A425B]">The Experience</span>
      <p
        ref={containerRef}
        className="heading-2 max-w-[680px] text-[#2A1B24]"
      >
        {TAGLINE_WORDS.map((word, idx) => {
          const isRevealed = idx < revealedCount;
          return (
            <span key={`${word}-${idx}`}>
              <span
                className={`reveal-word inline transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isRevealed ? 'text-[#2A1B24]' : 'text-[#2A1B24]/25'
                }`}
              >
                {word}
              </span>
              {idx < TAGLINE_WORDS.length - 1 ? ' ' : ''}
            </span>
          );
        })}
      </p>
    </section>
  );
}
