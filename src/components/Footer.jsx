import { NAV_ITEMS } from './Navbar';

export default function Footer({ onPendingNotice }) {
  const handleLinkClick = (event, item) => {
    if (!item.built) {
      event.preventDefault();
      onPendingNotice(`${item.label} section will be added next.`);
    }
  };

  return (
    <footer className="mx-auto max-w-6xl px-6 pb-12 pt-8">
      <div className="silk-glass flex flex-col items-center justify-between gap-6 rounded-2xl px-6 py-8 sm:flex-row sm:px-8">
        <div className="text-center sm:text-left">
          <p className="heading-5 text-[#2A1B24]">Neelu&apos;s Makeover</p>
          <p className="body-6 mt-1 text-[#5C4954]">
            Travelling Bridal &amp; Occasion Makeup Artist
          </p>
        </div>

        <nav aria-label="Footer navigation">
          <ul className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
            {NAV_ITEMS.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  onClick={(event) => handleLinkClick(event, item)}
                  className="title-4 text-[#2A1B24]/80 transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-[#7A425B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7A425B]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <p className="caption-4 text-[#5C4954]">
          © 2026 Neelu&apos;s Makeover
        </p>
      </div>
    </footer>
  );
}
