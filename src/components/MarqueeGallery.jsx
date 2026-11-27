import { useEffect, useRef, useState } from 'react';
import { GALLERY_IMAGES } from '../data/gallery';

const EAGER_HERO_COUNT = 4;

function GalleryTrack({ ariaHidden = false }) {
  return (
    <div
      aria-hidden={ariaHidden}
      className="flex shrink-0 items-center gap-4 pr-4 sm:gap-6 sm:pr-6"
    >
      {GALLERY_IMAGES.map((item, idx) => {
        const isPriority = !ariaHidden && idx < EAGER_HERO_COUNT;
        return (
          <figure
            key={`${ariaHidden ? 'dup-' : ''}${item.id}`}
            className="silk-glass group relative w-[220px] shrink-0 overflow-hidden rounded-2xl p-2 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 sm:w-[270px] lg:w-[300px]"
          >
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-lg bg-[#E4D8F0]">
              <picture>
                <source srcSet={item.webpSrc} type="image/webp" />
                <img
                  src={item.src}
                  alt={ariaHidden ? '' : item.alt}
                  loading={isPriority ? 'eager' : 'lazy'}
                  fetchPriority={isPriority ? 'high' : undefined}
                  decoding="async"
                  draggable="false"
                  width={600}
                  height={750}
                  style={{ objectPosition: item.objectPosition }}
                  className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                />
              </picture>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-lg ring-1 ring-inset ring-white/35"
              />
            </div>
          </figure>
        );
      })}
    </div>
  );
}

export default function MarqueeGallery() {
  const viewportRef = useRef(null);
  const [isInView, setIsInView] = useState(true);
  const [isTabVisible, setIsTabVisible] = useState(() =>
    typeof document === 'undefined' ? true : !document.hidden
  );

  useEffect(() => {
    const node = viewportRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { rootMargin: '120px 0px' }
    );
    observer.observe(node);

    const handleVisibility = () => {
      setIsTabVisible(!document.hidden);
    };
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, []);

  const isAnimating = isInView && isTabVisible;

  return (
    <section
      id="portfolio-gallery"
      aria-label="Signature bridal and celebration makeup showcase"
      className="relative w-full pt-24 pb-6 sm:pt-28 sm:pb-10"
    >
      <div ref={viewportRef} className="marquee-viewport w-full">
        <div
          className={`marquee-track ${isAnimating ? '' : 'marquee-paused'}`}
        >
          <GalleryTrack />
          <GalleryTrack ariaHidden />
        </div>
      </div>
    </section>
  );
}
