import { ArrowUpRight, InstagramLogo } from '@phosphor-icons/react';
import profilePhoto from '../assets/optimized/site/neelu-profile.webp';
import instaProfileScreenshot from '../assets/optimized/site/insta-profile-screenshot.webp';
import marketingScreenshot from '../assets/optimized/site/marketing-screenshot.webp';
import ScrollReveal from './ScrollReveal';

const INSTAGRAM_URL = 'https://www.instagram.com/neelus_makeover/';

export default function InstagramSection() {
  return (
    <section
      id="instagram"
      aria-labelledby="instagram-heading"
      className="relative mx-auto max-w-6xl scroll-mt-24 px-6 py-16 sm:py-24"
    >
      <ScrollReveal>
        <div className="silk-glass relative overflow-hidden rounded-3xl p-6 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Instagram Account Info */}
            <div className="text-center lg:col-span-5 lg:text-left">
              <div className="mx-auto h-14 w-14 overflow-hidden rounded-2xl border border-[#7A425B]/20 bg-white/80 p-0.5 shadow-sm lg:mx-0">
                <div className="h-full w-full overflow-hidden rounded-[13px] bg-[#E4D8F0]">
                  <img
                    src={profilePhoto}
                    alt="Neela Kumari profile photo for @neelus_makeover on Instagram"
                    loading="lazy"
                    decoding="async"
                    width={56}
                    height={56}
                    style={{ objectPosition: '50% 15%' }}
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>

              <p className="caption-3 mt-5 text-[#7A425B]">
                Instagram Community
              </p>

              <h2
                id="instagram-heading"
                className="heading-3 mt-2 text-[#2A1B24]"
              >
                @neelus_makeover
              </h2>

              <p className="mt-5 font-serif text-4xl font-medium tracking-tight text-[#7A425B] sm:text-5xl">
                11,000+{' '}
                <span className="title-3 block pt-1 text-[#2A1B24] sm:inline sm:pt-0 sm:text-xl">
                  Followers
                </span>
              </p>

              <p className="body-3 mx-auto mt-4 max-w-md text-[#5C4954] lg:mx-0">
                Explore real brides, traditional South and North Indian looks,
                and celebration transformations shared regularly on Instagram.
              </p>

              <div className="mt-8 flex justify-center lg:justify-start">
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="button-md inline-flex items-center gap-2.5 rounded-full bg-[#7A425B] px-6 py-3 text-[#FAF6FC] shadow-sm transition-[transform,background-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#5E2F44] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7A425B]"
                >
                  <InstagramLogo size={20} weight="bold" aria-hidden="true" />
                  <span>Visit @neelus_makeover</span>
                  <ArrowUpRight size={18} weight="bold" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Instagram Profile & Marketing Showcase */}
            <div className="lg:col-span-7">
              <div className="grid grid-cols-1 items-center gap-5 sm:grid-cols-12 sm:gap-6">
                <div className="mx-auto w-full max-w-[240px] sm:col-span-5 sm:max-w-none">
                  <div className="rounded-2xl border border-[#7A425B]/15 bg-white/75 p-2 shadow-sm">
                    <div className="overflow-hidden rounded-xl bg-[#F6F1FB]">
                      <img
                        src={instaProfileScreenshot}
                        alt="Neelu's Makeover Instagram profile screenshot for @neelus_makeover"
                        loading="lazy"
                        decoding="async"
                        width={560}
                        height={1152}
                        className="h-auto w-full object-contain"
                      />
                    </div>
                  </div>
                </div>

                <div className="mx-auto w-full max-w-sm sm:col-span-7 sm:max-w-none">
                  <div className="rounded-2xl border border-[#7A425B]/15 bg-white/75 p-2 shadow-sm">
                    <div className="overflow-hidden rounded-xl bg-[#F6F1FB]">
                      <img
                        src={marketingScreenshot}
                        alt="Neelu's Makeover services and bookings open showcase"
                        loading="lazy"
                        decoding="async"
                        width={760}
                        height={760}
                        className="h-auto w-full object-contain"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
