import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS, SECTION_ORDER } from '../data/portfolio';

interface NavbarProps {
  activeSectionId: string;
}

export function Navbar({ activeSectionId }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 28,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const currentMeta = SECTION_ORDER.find((s) => s.id === activeSectionId) ?? SECTION_ORDER[0];
  const activeNavId = currentMeta.navId;

  const handleNavClick = (sectionId: string) => {
    setMobileOpen(false);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full bg-[#431426] border-b border-[#6a3447] transition-shadow duration-300 ${
        scrolled ? 'shadow-[0_8px_24px_rgba(47,27,34,0.22)] bg-[#431426]/95 backdrop-blur-md' : ''
      }`}
    >
      <div className="mx-auto flex h-[68px] md:h-[78px] max-w-[1280px] items-center justify-between px-5 sm:px-8 lg:px-[72px]">
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="group flex items-center gap-[11px] shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f8d4d9] rounded-full pr-2"
        >
          <span className="flex size-[34px] items-center justify-center rounded-full bg-[#78344e] text-[16px] font-semibold text-white transition-transform duration-300 group-hover:scale-105">
            C
          </span>
          <span className="text-[15px] font-semibold text-[#fff3e9] whitespace-nowrap">
            Citra Dewi Lestari
          </span>
        </a>

        {/* Desktop navigation */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-[6px]">
          {NAV_ITEMS.map((item) => {
            const isActive = activeNavId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.sectionIds[0]}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.sectionIds[0]);
                }}
                className={`relative isolate rounded-[20px] px-[14px] py-[10px] text-[14px] whitespace-nowrap transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f8d4d9] ${
                  isActive
                    ? 'font-semibold text-[#fff3e9]'
                    : 'font-medium text-[#f3dfe3] hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeNavPill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-[20px] bg-[#78344e]"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </a>
            );
          })}
        </nav>

        {/* Mobile menu button + live section badge */}
        <div className="flex items-center gap-3 lg:hidden">
          <span className="rounded-full bg-[#78344e]/70 px-2.5 py-1 text-[11px] font-semibold tracking-[0.08em] text-[#fff3e9]">
            {currentMeta.index} / 11
          </span>
          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="flex size-10 items-center justify-center rounded-full bg-[#78344e]/80 text-[#fff3e9] transition-colors hover:bg-[#78344e]"
          >
            {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {/* Mobile slide-down menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            aria-label="Mobile navigation"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-[#6a3447] bg-[#431426] lg:hidden"
          >
            <div className="flex flex-col gap-1 px-5 py-4">
              {NAV_ITEMS.map((item) => {
                const isActive = activeNavId === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.sectionIds[0]}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.sectionIds[0]);
                    }}
                    className={`rounded-[14px] px-4 py-3 text-[15px] transition-colors ${
                      isActive
                        ? 'bg-[#78344e] font-semibold text-[#fff3e9]'
                        : 'font-medium text-[#f3dfe3] hover:bg-[#78344e]/40'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>

      {/* Hairline crimson scroll progress bar */}
      <motion.div
        style={{ scaleX }}
        className="h-[2.5px] w-full origin-left bg-gradient-to-r from-[#f8d4d9] via-[#e3b9c3] to-[#782340]"
      />
    </header>
  );
}
