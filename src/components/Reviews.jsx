import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, InstagramLogo } from '@phosphor-icons/react';
import ScrollReveal from './ScrollReveal';
import { SAMPLE_REVIEWS } from '../data/reviews';

const INSTAGRAM_URL = 'https://www.instagram.com/neelus_makeover/';

function ReviewCard({ review, ariaHidden = false }) {
  return (
    <article className="silk-glass flex h-full w-[285px] shrink-0 flex-col rounded-3xl p-6 sm:w-[340px] sm:p-7">
      <header className="flex items-center gap-3.5 border-b border-[#7A425B]/12 pb-4">
        <div className="h-14 w-14 shrink-0 overflow-hidden rounded-full border border-[#7A425B]/20 bg-[#E4D8F0] shadow-sm">
          <img
            src={review.image}
            alt={
              ariaHidden
                ? ''
                : `${review.occasion} makeup look styled by Neelu's Makeover`
            }
            loading="lazy"
            decoding="async"
            draggable="false"
            width={56}
            height={56}
            style={{
              objectPosition: review.imagePosition,
              transform: review.imageScale
                ? `scale(${review.imageScale})`
                : undefined,
              transformOrigin: review.imageOrigin,
            }}
            className="h-full w-full object-cover"
          />
        </div>

        <div className="min-w-0">
          <p className="title-3 truncate text-[#2A1B24]">{review.clientName}</p>
          <p className="body-6 truncate font-medium text-[#7A425B]">
            {review.occasion}
          </p>
        </div>
      </header>

      <p className="body-3 mt-4 text-[#2A1B24]/90">{review.reviewText}</p>
    </article>
  );
}

function ReviewsTrack({ ariaHidden = false }) {
  return (
    <div
      aria-hidden={ariaHidden}
      className="flex shrink-0 items-stretch gap-5 pr-5 sm:gap-6 sm:pr-6"
    >
      {SAMPLE_REVIEWS.map((review) => (
        <ReviewCard
          key={`${ariaHidden ? 'dup-' : ''}${review.id}`}
          review={review}
          ariaHidden={ariaHidden}
        />
      ))}
    </div>
  );
}

export default function Reviews() {
  const marqueeRef = useRef(null);
  const [isInView, setIsInView] = useState(false);
  const [isTabVisible, setIsTabVisible] = useState(() =>
    typeof document === 'undefined' ? true : !document.hidden
  );

  useEffect(() => {
    const node = marqueeRef.current;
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
      id="reviews"
      aria-labelledby="reviews-heading"
      className="relative scroll-mt-24 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        <ScrollReveal>
          <div className="mx-auto max-w-2xl text-center">
            <span className="caption-3 text-[#7A425B]">Reviews</span>
            <h2 id="reviews-heading" className="heading-2 mt-3 text-[#2A1B24]">
              Client Reviews
            </h2>
            <p className="body-3 mt-4 text-[#5C4954] sm:text-lg sm:leading-7">
              Sample review previews paired with our signature looks are shown
              below until verified client feedback is added.
            </p>
          </div>
        </ScrollReveal>
      </div>

      <div
        ref={marqueeRef}
        role="region"
        aria-label="Sample client reviews carousel"
        className="marquee-viewport mt-12 w-full py-2"
      >
        <div
          className={`reviews-marquee-track ${isAnimating ? '' : 'marquee-paused'}`}
        >
          <ReviewsTrack />
          <ReviewsTrack ariaHidden />
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-6">
        <ScrollReveal delayMs={180}>
          <div className="mt-10 flex justify-center">
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="button-sm inline-flex items-center gap-2 rounded-full border border-[#7A425B]/25 bg-white/80 px-5 py-2.5 text-[#7A425B] shadow-sm transition-[background-color,color,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#7A425B] hover:text-[#FAF6FC] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7A425B]"
            >
              <InstagramLogo size={18} weight="bold" aria-hidden="true" />
              <span>Share your experience on @neelus_makeover</span>
              <ArrowUpRight size={15} weight="bold" aria-hidden="true" />
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
