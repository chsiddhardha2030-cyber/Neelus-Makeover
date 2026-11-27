import Navbar from './components/Navbar';
import MarqueeGallery from './components/MarqueeGallery';
import Hero from './components/Hero';
import AboutMe from './components/AboutMe';
import Services from './components/Services';
import InstagramSection from './components/InstagramSection';
import Reviews from './components/Reviews';
import ContactUs from './components/ContactUs';
import FloatingSocials from './components/FloatingSocials';

export default function App() {
  return (
    <div id="top" className="lavender-silk-surface relative min-h-screen overflow-x-hidden">
      {/* Skip to content link for keyboard navigation */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-[#7A425B] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#FAF6FC]"
      >
        Skip to content
      </a>

      {/* Decorative flowing pearlescent lavender satin folds */}
      <div
        aria-hidden="true"
        className="satin-gloss-backdrop pointer-events-none fixed inset-0 z-0 overflow-hidden contain-strict"
      >
        <div className="silk-drape-fold-one absolute -left-1/4 -top-24 h-[620px] w-[140%] -rotate-6 opacity-85" />
        <div className="silk-drape-fold-two absolute -right-1/4 top-1/3 h-[560px] w-[140%] rotate-6 opacity-80" />
        <svg
          className="absolute inset-0 h-full w-full opacity-45"
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
        >
          <path
            d="M-120 180 C 260 60, 560 320, 960 190 C 1220 105, 1380 180, 1560 120"
            stroke="url(#silkSheenA)"
            strokeWidth="120"
            strokeLinecap="round"
          />
          <path
            d="M-120 168 C 260 48, 560 308, 960 178 C 1220 93, 1380 168, 1560 108"
            stroke="url(#silkHighlightA)"
            strokeWidth="28"
            strokeLinecap="round"
          />
          <path
            d="M-80 620 C 340 500, 740 760, 1180 590 C 1340 530, 1460 560, 1580 520"
            stroke="url(#silkSheenB)"
            strokeWidth="140"
            strokeLinecap="round"
          />
          <path
            d="M-80 606 C 340 486, 740 746, 1180 576 C 1340 516, 1460 546, 1580 506"
            stroke="url(#silkHighlightB)"
            strokeWidth="30"
            strokeLinecap="round"
          />
          <defs>
            <linearGradient id="silkSheenA" x1="0" y1="0" x2="1440" y2="300" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
              <stop offset="45%" stopColor="#FFFFFF" stopOpacity="0.62" />
              <stop offset="100%" stopColor="#D7C4EA" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="silkHighlightA" x1="0" y1="0" x2="1440" y2="300" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
              <stop offset="35%" stopColor="#FFFFFF" stopOpacity="0.72" />
              <stop offset="70%" stopColor="#FAF2FC" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="silkSheenB" x1="0" y1="500" x2="1440" y2="700" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#D9C7EC" stopOpacity="0" />
              <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="silkHighlightB" x1="0" y1="500" x2="1440" y2="700" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
              <stop offset="42%" stopColor="#FFFFFF" stopOpacity="0.75" />
              <stop offset="75%" stopColor="#F8ECFA" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <Navbar />

      <main id="main-content" className="relative z-10">
        <MarqueeGallery />
        <Hero />
        <AboutMe />
        <Services />
        <InstagramSection />
        <Reviews />
        <ContactUs />
      </main>

      <FloatingSocials />
    </div>
  );
}
