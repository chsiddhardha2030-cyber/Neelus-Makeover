import {
  ArrowUpRight,
  CalendarBlank,
  HouseLine,
  InstagramLogo,
  Phone,
} from '@phosphor-icons/react';
import ScrollReveal from './ScrollReveal';

const INSTAGRAM_URL = 'https://www.instagram.com/neelus_makeover/';
const PHONE_HREF = 'tel:7989879384';
const PHONE_DISPLAY = '7989879384';

export default function ContactUs() {
  return (
    <section
      id="contact-us"
      aria-labelledby="contact-heading"
      className="relative mx-auto max-w-6xl scroll-mt-24 px-6 pt-16 pb-20 sm:pt-24 sm:pb-28"
    >
      <ScrollReveal>
        <div className="mx-auto max-w-2xl text-center">
          <span className="caption-3 text-[#7A425B]">Contact Us</span>
          <h2 id="contact-heading" className="heading-2 mt-3 text-[#2A1B24]">
            Book your occasion look
          </h2>
          <p className="body-3 mt-4 text-[#5C4954] sm:text-lg sm:leading-7">
            Reach out to Neela Kumari for bridal makeup bookings and special
            occasion enquiries at your home or venue.
          </p>
        </div>
      </ScrollReveal>

      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
        {/* Direct Instagram Booking */}
        <ScrollReveal className="h-full min-w-0">
          <div className="silk-glass flex h-full min-w-0 flex-col justify-between rounded-3xl p-7 sm:p-9 lg:p-10">
            <div>
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#7A425B]/12 text-[#7A425B]">
                <InstagramLogo size={24} weight="duotone" aria-hidden="true" />
              </div>

              <h3 className="heading-5 mt-6 text-[#2A1B24]">
                Direct Instagram Booking
              </h3>

              <p className="body-3 mt-3 text-[#5C4954]">
                Send a direct message to{' '}
                <span className="font-medium text-[#7A425B]">
                  @neelus_makeover
                </span>{' '}
                with your event date, occasion, and venue location to check
                availability.
              </p>
            </div>

            <div className="mt-8 min-w-0 pt-2">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full max-w-full min-w-0 items-center justify-center gap-2 rounded-full bg-[#7A425B] px-4 py-2.5 text-center font-sans text-sm leading-5 font-semibold text-[#FAF6FC] shadow-sm transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#5E2F44] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7A425B] sm:inline-flex sm:w-auto sm:gap-2.5 sm:px-6 sm:py-3 sm:text-base sm:leading-6"
              >
                <InstagramLogo
                  size={20}
                  weight="bold"
                  aria-hidden="true"
                  className="shrink-0"
                />
                <span className="min-w-0 break-words">
                  Message @neelus_makeover
                </span>
                <ArrowUpRight
                  size={18}
                  weight="bold"
                  aria-hidden="true"
                  className="shrink-0"
                />
              </a>
            </div>
          </div>
        </ScrollReveal>

        {/* On Location Service & Direct Call */}
        <ScrollReveal delayMs={90} className="h-full">
          <div className="silk-glass flex h-full flex-col justify-between rounded-3xl p-7 sm:p-9 lg:p-10">
            <div>
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#7A425B]/12 text-[#7A425B]">
                <HouseLine size={24} weight="duotone" aria-hidden="true" />
              </div>

              <h3 className="heading-5 mt-6 text-[#2A1B24]">
                On Location Service
              </h3>

              <p className="body-3 mt-3 text-[#5C4954]">
                Neela Kumari is a freelance travelling artist who comes directly
                to your residence or celebration venue for a calm, unhurried
                getting-ready experience.
              </p>

              <div className="mt-5 flex items-center gap-2.5 text-[#7A425B]">
                <CalendarBlank
                  size={18}
                  weight="duotone"
                  className="shrink-0"
                  aria-hidden="true"
                />
                <span className="title-4 text-[#2A1B24]">
                  Early date enquiries recommended for wedding seasons
                </span>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4 pt-2">
              <a
                href={PHONE_HREF}
                aria-label={`Call Now at ${PHONE_DISPLAY}`}
                className="button-md inline-flex items-center gap-2.5 rounded-full bg-[#7A425B] px-6 py-3 text-[#FAF6FC] shadow-sm transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#5E2F44] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7A425B]"
              >
                <Phone size={20} weight="bold" aria-hidden="true" />
                <span>Call Now</span>
              </a>

              <span className="caption-4 text-[#5C4954]">{PHONE_DISPLAY}</span>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
