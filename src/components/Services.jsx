import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CaretDown,
  CaretUp,
  CheckCircle,
  Sparkle,
} from '@phosphor-icons/react';
import ScrollReveal from './ScrollReveal';
import { SERVICES_LIST } from '../data/services';

export { SERVICES_LIST };

const MOBILE_INITIAL_COUNT = 6;
const resolvedGalleryCache = new Map();

function ServiceDetailView({ service, onBack }) {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [resolvedUrls, setResolvedUrls] = useState(
    () => resolvedGalleryCache.get(service.id) ?? []
  );
  const backButtonRef = useRef(null);
  const images = service.images ?? [];
  const activeImage = images[activeImageIndex] ?? images[0];
  const activeResolvedUrl =
    resolvedUrls[activeImageIndex] ?? resolvedUrls[0] ?? null;
  const hasMultipleImages = images.length > 1;

  useEffect(() => {
    setActiveImageIndex(0);
    const cached = resolvedGalleryCache.get(service.id);
    if (cached) {
      setResolvedUrls(cached);
      return;
    }

    setResolvedUrls([]);
    let cancelled = false;

    Promise.all(
      (service.images ?? []).map((img) =>
        typeof img.load === 'function' ? img.load() : Promise.resolve(img.src)
      )
    )
      .then((urls) => {
        resolvedGalleryCache.set(service.id, urls);
        if (!cancelled) {
          setResolvedUrls(urls);
        }
      })
      .catch(() => {
        if (!cancelled && service.thumbnail?.src) {
          setResolvedUrls([service.thumbnail.src]);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [service]);

  useEffect(() => {
    backButtonRef.current?.focus({ preventScroll: true });

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onBack();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onBack]);

  return (
    <div className="mt-8">
      <div className="mb-6 flex items-center justify-between gap-4">
        <button
          ref={backButtonRef}
          type="button"
          onClick={onBack}
          className="button-sm inline-flex items-center gap-2 rounded-full border border-[#7A425B]/25 bg-white/80 px-4 py-2 text-[#7A425B] shadow-sm transition-[background-color,color,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#7A425B] hover:text-[#FAF6FC] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7A425B]"
        >
          <ArrowLeft size={16} weight="bold" aria-hidden="true" />
          <span>Back</span>
        </button>

        <span className="caption-3 text-[#7A425B]">Service Details</span>
      </div>

      <article className="silk-glass overflow-hidden rounded-3xl p-6 sm:p-8 lg:p-10">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Service Visual / Gallery */}
          <div className="lg:col-span-6">
            {activeImage && (
              <div className="rounded-2xl border border-[#7A425B]/15 bg-white/60 p-2.5 shadow-sm">
                <div className="relative flex min-h-[260px] w-full items-center justify-center overflow-hidden rounded-xl bg-[#E4D8F0]/45">
                  <img
                    src={activeResolvedUrl || service.thumbnail?.src}
                    alt={activeImage.alt || `${service.title} service look`}
                    loading="eager"
                    decoding="async"
                    className={`max-h-[500px] w-full rounded-xl object-contain transition-opacity duration-300 ${
                      activeResolvedUrl ? 'opacity-100' : 'opacity-85 blur-[2px]'
                    }`}
                  />
                </div>
              </div>
            )}

            {hasMultipleImages && (
              <div
                aria-label={`${service.title} gallery thumbnails`}
                className="mt-4 grid grid-cols-3 gap-3 sm:grid-cols-4"
              >
                {images.map((img, index) => {
                  const isActive = index === activeImageIndex;
                  const thumbUrl =
                    resolvedUrls[index] ??
                    (index === 0 ? service.thumbnail?.src : undefined);
                  return (
                    <button
                      key={`${service.id}-img-${index}`}
                      type="button"
                      onClick={() => setActiveImageIndex(index)}
                      aria-label={`View image ${index + 1} for ${service.title}`}
                      aria-pressed={isActive}
                      className={`overflow-hidden rounded-xl border p-1 transition-[border-color,background-color,opacity,box-shadow] duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7A425B] ${
                        isActive
                          ? 'border-[#7A425B] bg-white shadow-sm ring-2 ring-[#7A425B]/25'
                          : 'border-[#7A425B]/15 bg-white/55 opacity-80 hover:opacity-100'
                      }`}
                    >
                      <div className="aspect-square w-full overflow-hidden rounded-lg bg-[#E4D8F0]">
                        {thumbUrl && (
                          <img
                            src={thumbUrl}
                            alt={
                              img.alt ||
                              `${service.title} gallery preview ${index + 1}`
                            }
                            loading="lazy"
                            decoding="async"
                            className="h-full w-full object-cover"
                          />
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Service Info */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#7A425B]/15 bg-white/65 px-3.5 py-1">
                <Sparkle
                  size={13}
                  weight="fill"
                  className="text-[#7A425B]"
                  aria-hidden="true"
                />
                <span className="caption-3 text-[#7A425B]">
                  On Location Artistry
                </span>
              </div>

              <h3 className="heading-2 mt-4 text-[#2A1B24]">
                {service.title}
              </h3>

              <p className="body-3 mt-4 text-[#5C4954] sm:text-lg sm:leading-7">
                {service.detailDescription}
              </p>

              {service.highlights?.length > 0 && (
                <ul className="mt-6 space-y-3 border-t border-[#7A425B]/12 pt-6">
                  {service.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-2.5 text-[#2A1B24]"
                    >
                      <CheckCircle
                        size={18}
                        weight="duotone"
                        className="mt-0.5 shrink-0 text-[#7A425B]"
                        aria-hidden="true"
                      />
                      <span className="body-3 text-[#5C4954]">{highlight}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={onBack}
                className="button-sm inline-flex items-center gap-2 rounded-full border border-[#7A425B]/25 bg-white/75 px-5 py-2.5 text-[#7A425B] transition-[background-color,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#7A425B]/10 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7A425B]"
              >
                <ArrowLeft size={16} weight="bold" aria-hidden="true" />
                <span>Back to Services</span>
              </button>

              <a
                href="#contact-us"
                className="button-sm inline-flex items-center gap-2 rounded-full bg-[#7A425B] px-5 py-2.5 text-[#FAF6FC] shadow-sm transition-[background-color,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#5E2F44] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7A425B]"
              >
                <span>Enquire for {service.title}</span>
                <ArrowRight size={15} weight="bold" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}

export default function Services() {
  const sectionRef = useRef(null);
  const cardRefs = useRef({});
  const toggleButtonRef = useRef(null);
  const lastOpenedIdRef = useRef(null);
  const [selectedServiceId, setSelectedServiceId] = useState(null);
  const [showAllMobile, setShowAllMobile] = useState(false);

  const selectedService =
    SERVICES_LIST.find((item) => item.id === selectedServiceId) ?? null;

  const scrollToServicesSection = useCallback(() => {
    const node = sectionRef.current;
    if (!node) return;
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    node.scrollIntoView({
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
      block: 'start',
    });
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      setSelectedServiceId(null);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleOpenService = (serviceId) => {
    const targetIndex = SERVICES_LIST.findIndex((item) => item.id === serviceId);
    if (targetIndex >= MOBILE_INITIAL_COUNT) {
      setShowAllMobile(true);
    }
    lastOpenedIdRef.current = serviceId;
    setSelectedServiceId(serviceId);
    if (window.history?.pushState) {
      window.history.pushState({ serviceId }, '');
    }
    window.requestAnimationFrame(() => {
      scrollToServicesSection();
    });
  };

  const handleToggleMobileServices = () => {
    if (showAllMobile) {
      setShowAllMobile(false);
      window.requestAnimationFrame(() => {
        const target = toggleButtonRef.current ?? sectionRef.current;
        if (!target) return;
        const prefersReducedMotion = window.matchMedia(
          '(prefers-reduced-motion: reduce)'
        ).matches;
        target.scrollIntoView({
          behavior: prefersReducedMotion ? 'auto' : 'smooth',
          block: 'center',
        });
      });
      return;
    }
    setShowAllMobile(true);
  };

  const handleBackToServices = useCallback(() => {
    const previousId = lastOpenedIdRef.current;
    setSelectedServiceId(null);
    window.requestAnimationFrame(() => {
      const targetButton = previousId ? cardRefs.current[previousId] : null;
      if (targetButton) {
        const prefersReducedMotion = window.matchMedia(
          '(prefers-reduced-motion: reduce)'
        ).matches;
        targetButton.scrollIntoView({
          behavior: prefersReducedMotion ? 'auto' : 'smooth',
          block: 'center',
        });
        targetButton.focus({ preventScroll: true });
      } else {
        scrollToServicesSection();
      }
    });
  }, [scrollToServicesSection]);

  return (
    <section
      id="services"
      ref={sectionRef}
      aria-labelledby="services-heading"
      className="relative mx-auto max-w-6xl scroll-mt-24 px-6 py-16 sm:py-24"
    >
      <ScrollReveal>
        <div className="mx-auto max-w-2xl text-center">
          <span className="caption-3 text-[#7A425B]">
            On Location Artistry
          </span>
          <h2 id="services-heading" className="heading-2 mt-3 text-[#2A1B24]">
            Our Services
          </h2>
          <p className="body-3 mt-4 text-[#5C4954] sm:text-lg sm:leading-7">
            Tailored bridal and special occasion makeup delivered directly to
            your home or venue.
          </p>
        </div>
      </ScrollReveal>

      {selectedService ? (
        <ServiceDetailView
          service={selectedService}
          onBack={handleBackToServices}
        />
      ) : (
        <>
          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
            {SERVICES_LIST.map((service, idx) => {
              const thumb = service.thumbnail;
              const isExtraMobileCard = idx >= MOBILE_INITIAL_COUNT;
              const isHiddenOnMobile = !showAllMobile && isExtraMobileCard;
              return (
                <ScrollReveal
                  key={service.id}
                  forceVisible={showAllMobile && isExtraMobileCard}
                  delayMs={
                    showAllMobile && isExtraMobileCard
                      ? Math.min((idx - MOBILE_INITIAL_COUNT) * 30, 180)
                      : Math.min(idx * 35, 240)
                  }
                  className={`h-full ${isHiddenOnMobile ? 'hidden md:block' : 'block'}`}
                >
                  <button
                    ref={(el) => {
                      if (el) {
                        cardRefs.current[service.id] = el;
                      }
                    }}
                    type="button"
                    onClick={() => handleOpenService(service.id)}
                    aria-label={`View ${service.title} service details`}
                    className="silk-glass group flex h-full w-full cursor-pointer flex-col justify-between rounded-2xl p-6 text-left transition-[transform,border-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-[#7A425B]/35 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7A425B]"
                  >
                    <div>
                      <div className="flex items-center">
                        <div className="h-16 w-16 shrink-0 overflow-hidden rounded-full border-2 border-[#7A425B]/20 bg-white/80 p-0.5 shadow-sm transition-colors duration-300 group-hover:border-[#7A425B]/45">
                          <div className="h-full w-full overflow-hidden rounded-full bg-[#E4D8F0]">
                            <img
                              src={thumb.src}
                              alt={thumb.alt}
                              loading="lazy"
                              decoding="async"
                              width={64}
                              height={64}
                              style={{ objectPosition: service.thumbnailPosition }}
                              className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                            />
                          </div>
                        </div>
                      </div>

                      <h3 className="heading-5 mt-5 text-[#2A1B24] transition-colors duration-300 group-hover:text-[#7A425B]">
                        {service.title}
                      </h3>
                      <p className="body-3 mt-2 text-[#5C4954]">
                        {service.description}
                      </p>
                    </div>

                    <div className="mt-5 inline-flex items-center gap-1.5 text-[#7A425B]">
                      <span className="title-4">View details</span>
                      <ArrowRight
                        size={15}
                        weight="bold"
                        aria-hidden="true"
                        className="transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1"
                      />
                    </div>
                  </button>
                </ScrollReveal>
              );
            })}
          </div>

          {SERVICES_LIST.length > MOBILE_INITIAL_COUNT && (
            <div className="mt-8 flex justify-center md:hidden">
              <button
                ref={toggleButtonRef}
                type="button"
                onClick={handleToggleMobileServices}
                aria-expanded={showAllMobile}
                className="button-sm inline-flex items-center gap-2 rounded-full border border-[#7A425B]/25 bg-white/80 px-6 py-2.5 text-[#7A425B] shadow-sm transition-[background-color,color,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#7A425B] hover:text-[#FAF6FC] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7A425B]"
              >
                <span>{showAllMobile ? 'View Less' : 'View More'}</span>
                {showAllMobile ? (
                  <CaretUp size={16} weight="bold" aria-hidden="true" />
                ) : (
                  <CaretDown size={16} weight="bold" aria-hidden="true" />
                )}
              </button>
            </div>
          )}
        </>
      )}
    </section>
  );
}
