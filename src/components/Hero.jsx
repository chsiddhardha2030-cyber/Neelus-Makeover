import { Sparkle } from '@phosphor-icons/react';

export default function Hero() {
  return (
    <section
      className="relative mx-auto flex max-w-5xl flex-col items-center px-6 pt-10 pb-8 text-center sm:pt-14 sm:pb-10"
    >
      <div className="silk-glass mb-6 inline-flex items-center gap-2 rounded-full px-4 py-1.5">
        <Sparkle size={14} weight="fill" className="text-[#7A425B]" aria-hidden="true" />
        <span className="caption-3 text-[#7A425B]">
          On Location Bridal &amp; Event Artistry
        </span>
      </div>

      <h1 className="heading-1 max-w-[680px] text-[#2A1B24]">
        Timeless bridal beauty
        <span className="block bg-gradient-to-r from-[#2A1B24] via-[#6B3750] to-[#7A425B] bg-clip-text text-transparent">
          crafted at your venue
        </span>
      </h1>

      <p className="body-3 mt-6 max-w-[680px] text-[#5C4954] sm:text-lg sm:leading-7">
        Neelu&apos;s Makeover travels directly to your home or celebration venue for
        weddings, engagements, birthdays, and cherished family milestones.
      </p>
    </section>
  );
}
