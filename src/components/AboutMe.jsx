import { HouseLine, Sparkle } from '@phosphor-icons/react';
import profilePhoto from '../assets/optimized/site/neelu-profile.webp';
import ScrollReveal from './ScrollReveal';

const ARTIST_HIGHLIGHTS = [
  {
    icon: Sparkle,
    label: 'South & North Indian Styles',
  },
  {
    icon: HouseLine,
    label: 'Home & Venue Service',
  },
];

export default function AboutMe() {
  return (
    <section
      id="about-me"
      aria-labelledby="about-me-heading"
      className="relative mx-auto max-w-6xl scroll-mt-24 px-6 py-16 sm:py-24"
    >
      <ScrollReveal>
        <div className="silk-glass overflow-hidden rounded-3xl p-6 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
            {/* Profile Photograph */}
            <div className="lg:col-span-5">
              <div className="mx-auto max-w-sm rounded-2xl border border-[#7A425B]/15 bg-white/55 p-2 shadow-sm lg:max-w-none">
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-lg bg-[#E4D8F0]">
                  <img
                    src={profilePhoto}
                    alt="Neela Kumari, founder and professional bridal makeup artist at Neelu's Makeover"
                    loading="lazy"
                    decoding="async"
                    width={559}
                    height={1280}
                    style={{ objectPosition: '50% 15%' }}
                    className="h-full w-full object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-lg ring-1 ring-inset ring-white/40"
                  />
                </div>
              </div>
            </div>

            {/* Artist Introduction */}
            <div className="lg:col-span-7">
              <span className="caption-3 inline-block text-[#7A425B]">
                About Me
              </span>

              <h2
                id="about-me-heading"
                className="heading-2 mt-3 text-[#2A1B24]"
              >
                Meet Neela Kumari
              </h2>

              <p className="body-3 mt-6 text-[#5C4954] sm:text-lg sm:leading-7">
                I&apos;m Neela Kumari, a Professional Makeup Artist driven by a deep
                passion for beauty and creativity. Trained under experienced
                artists, I specialize in crafting elegant, timeless looks inspired
                by both South Indian and North Indian bridal traditions.
              </p>

              <p className="body-3 mt-4 text-[#5C4954] sm:text-lg sm:leading-7">
                Travelling directly to your home or celebration venue, my goal is
                to enhance your natural beauty with refined artistry so every
                milestone feels calm, radiant, and truly unforgettable.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                {ARTIST_HIGHLIGHTS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.label}
                      className="inline-flex items-center gap-2 rounded-full border border-[#7A425B]/15 bg-white/60 px-4 py-2"
                    >
                      <Icon
                        size={16}
                        weight="fill"
                        className="shrink-0 text-[#7A425B]"
                        aria-hidden="true"
                      />
                      <span className="title-4 text-[#2A1B24]">
                        {item.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
