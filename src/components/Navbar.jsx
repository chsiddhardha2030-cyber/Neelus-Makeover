import { useEffect, useRef, useState } from 'react';
import { List, X } from '@phosphor-icons/react';

export const LEFT_NAV_ITEMS = [
  { label: 'Home', href: '#top', built: true },
  { label: 'About Me', href: '#about-me', built: true },
  { label: 'Services', href: '#services', built: true },
];

export const RIGHT_NAV_ITEMS = [
  { label: 'Instagram', href: '#instagram', built: true },
  { label: 'Reviews', href: '#reviews', built: true },
  { label: 'Contact Us', href: '#contact-us', built: true },
];

export const NAV_ITEMS = [...LEFT_NAV_ITEMS, ...RIGHT_NAV_ITEMS];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeHref, setActiveHref] = useState('#top');
  const activeHrefRef = useRef('#top');

  const updateActiveHref = (nextHref) => {
    if (activeHrefRef.current !== nextHref) {
      activeHrefRef.current = nextHref;
      setActiveHref(nextHref);
    }
  };

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  useEffect(() => {
    const sectionIds = [
      'about-me',
      'services',
      'instagram',
      'reviews',
      'contact-us',
    ];
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        if (window.scrollY < 160) {
          updateActiveHref('#top');
          return;
        }
        const visibleEntry = entries.find((entry) => entry.isIntersecting);
        if (visibleEntry) {
          updateActiveHref(`#${visibleEntry.target.id}`);
        }
      },
      { rootMargin: '-35% 0px -45% 0px', threshold: 0.05 }
    );

    sections.forEach((section) => observer.observe(section));

    let rafId = 0;
    const handleTopReset = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        if (window.scrollY < 160) {
          updateActiveHref('#top');
        }
      });
    };
    window.addEventListener('scroll', handleTopReset, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleTopReset);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const handleNavClick = (item) => {
    updateActiveHref(item.href);
    setMenuOpen(false);
  };

  const renderDesktopNavItems = (items) =>
    items.map((item) => {
      const isActive = activeHref === item.href;
      return (
        <li key={item.label}>
          <a
            href={item.href}
            aria-current={isActive ? 'page' : undefined}
            onClick={() => handleNavClick(item)}
            className={`title-4 inline-flex items-center rounded-full px-2.5 py-1.5 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7A425B] whitespace-nowrap lg:px-3.5 ${
              isActive
                ? 'bg-[#7A425B] text-[#FAF6FC] shadow-sm'
                : 'text-[#2A1B24]/80 hover:bg-[#7A425B]/10 hover:text-[#7A425B] active:scale-[0.98]'
            }`}
          >
            {item.label}
          </a>
        </li>
      );
    });

  return (
    <>
      <header className="fixed inset-x-0 top-4 z-50 px-4 sm:top-6 sm:px-6 lg:px-10">
        <nav
          aria-label="Primary navigation"
          className="silk-glass mx-auto flex w-full max-w-[1440px] items-center justify-between gap-4 rounded-full px-5 py-2.5 md:grid md:grid-cols-[1fr_auto_1fr] md:gap-3 md:px-5 lg:gap-4 lg:px-8"
        >
          {/* Left Desktop Navigation */}
          <ul className="hidden items-center justify-self-start gap-0.5 md:flex lg:gap-1.5">
            {renderDesktopNavItems(LEFT_NAV_ITEMS)}
          </ul>

          {/* Brand Name (Centered on Desktop/Laptop) */}
          <a
            href="#top"
            onClick={() => handleNavClick({ href: '#top' })}
            className="font-serif text-lg font-medium tracking-tight text-[#2A1B24] transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-[#7A425B] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7A425B] whitespace-nowrap md:justify-self-center lg:text-xl"
          >
            Neelu&apos;s Makeover
          </a>

          {/* Right Desktop Navigation */}
          <ul className="hidden items-center justify-self-end gap-0.5 md:flex lg:gap-1.5">
            {renderDesktopNavItems(RIGHT_NAV_ITEMS)}
          </ul>

          {/* Mobile Toggle */}
          <button
            type="button"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation-drawer"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full text-[#2A1B24] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#7A425B]/10 hover:text-[#7A425B] active:scale-[0.96] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7A425B] md:hidden"
          >
            <span className="relative flex h-5 w-5 items-center justify-center">
              <List
                size={20}
                weight="regular"
                className={`absolute transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  menuOpen ? 'rotate-45 scale-75 opacity-0' : 'rotate-0 scale-100 opacity-100'
                }`}
              />
              <X
                size={20}
                weight="regular"
                className={`absolute transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  menuOpen ? 'rotate-0 scale-100 opacity-100' : '-rotate-45 scale-75 opacity-0'
                }`}
              />
            </span>
          </button>
        </nav>
      </header>

      {/* Full-Height Mobile Drawer */}
      <div
        id="mobile-navigation-drawer"
        aria-hidden={!menuOpen}
        className={`fixed inset-0 z-40 flex flex-col justify-center bg-[#EFE8F6]/95 px-8 transition-[opacity,visibility] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:hidden ${
          menuOpen
            ? 'pointer-events-auto visible opacity-100 backdrop-blur-2xl'
            : 'pointer-events-none invisible opacity-0'
        }`}
      >
        <ul className="flex flex-col gap-4">
          {NAV_ITEMS.map((item, idx) => {
            const isActive = activeHref === item.href;
            const delayMs = Math.min(idx * 60, 300);
            return (
              <li
                key={item.label}
                style={{ transitionDelay: menuOpen ? `${delayMs}ms` : '0ms' }}
                className={`transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  menuOpen ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
                }`}
              >
                <a
                  href={item.href}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={() => handleNavClick(item)}
                  className={`heading-3 inline-flex items-center gap-3 rounded-2xl px-4 py-2 transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7A425B] ${
                    isActive
                      ? 'text-[#7A425B]'
                      : 'text-[#2A1B24]/85 hover:text-[#7A425B]'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="caption-3 rounded-full bg-[#7A425B]/12 px-2.5 py-1 text-[#7A425B]">
                      Active
                    </span>
                  )}
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </>
  );
}
