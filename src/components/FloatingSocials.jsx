import { useEffect, useState } from 'react';
import { FaInstagram, FaWhatsapp } from 'react-icons/fa';

const INSTAGRAM_URL = 'https://www.instagram.com/neelus_makeover/';
const WHATSAPP_URL = 'https://wa.me/917989879384';
const LABEL_TOGGLE_MS = 2600;

export default function FloatingSocials() {
  const [showBookNow, setShowBookNow] = useState(false);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setShowBookNow((prev) => !prev);
    }, LABEL_TOGGLE_MS);

    return () => window.clearInterval(intervalId);
  }, []);

  return (
    <div className="fixed right-4 bottom-5 z-30 flex flex-col items-end gap-2.5 sm:right-7 sm:bottom-7 sm:gap-3">
      <a
        href={INSTAGRAM_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Follow Neelu's Makeover on Instagram"
        title="Follow @neelus_makeover on Instagram"
        className="group inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#7A425B]/20 bg-white/90 text-[#7A425B] shadow-[0_10px_26px_-8px_rgba(74,42,66,0.28)] backdrop-blur-md transition-[transform,background-color,border-color,color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-[#7A425B] hover:bg-[#7A425B] hover:text-white active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7A425B] sm:h-12 sm:w-12"
      >
        <FaInstagram
          size={21}
          aria-hidden="true"
          className="shrink-0 transition-transform duration-300 group-hover:scale-105"
        />
      </a>

      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp or book now"
        title="Chat on WhatsApp to book"
        className="group inline-flex h-12 items-center gap-2.5 rounded-full border border-[#7A425B]/20 bg-white/90 pr-4 pl-3.5 text-[#2A1B24] shadow-[0_10px_26px_-8px_rgba(74,42,66,0.28)] backdrop-blur-md transition-[transform,background-color,border-color,color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-[#1B8A4B] hover:bg-[#1B8A4B] hover:text-white active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7A425B] sm:h-13 sm:pr-5 sm:pl-4"
      >
        <FaWhatsapp
          size={23}
          aria-hidden="true"
          className="shrink-0 text-[#1B8A4B] transition-colors duration-300 group-hover:text-white"
        />

        <span className="button-sm relative grid items-center overflow-hidden text-left">
          <span
            aria-hidden={showBookNow}
            className={`col-start-1 row-start-1 whitespace-nowrap transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:translate-y-0 ${
              showBookNow
                ? '-translate-y-2 opacity-0'
                : 'translate-y-0 opacity-100'
            }`}
          >
            WhatsApp
          </span>
          <span
            aria-hidden={!showBookNow}
            className={`col-start-1 row-start-1 whitespace-nowrap transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:translate-y-0 ${
              showBookNow
                ? 'translate-y-0 opacity-100'
                : 'translate-y-2 opacity-0'
            }`}
          >
            Book Now
          </span>
        </span>
      </a>
    </div>
  );
}
