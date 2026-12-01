import React, { useState, useEffect } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { RestaurantSettings } from '../types/restaurant';
import { RestaurantTranslation } from '../i18n/restaurantTranslations';

interface HeaderProps {
  settings: RestaurantSettings;
  t: RestaurantTranslation;
  onOpenAdmin: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  settings,
  t,
  onOpenAdmin,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navItems = [
    { href: '#menu', label: t.nav.menu },
    { href: '#story', label: t.nav.story },
    { href: '#gallery', label: t.nav.gallery },
    { href: '#location', label: t.nav.location },
  ];

  const telHref = `tel:${settings.reservationPhone.replace(/[^\d+]/g, '')}`;

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-[#2A1118]/95 backdrop-blur-md border-b border-[#D49B4B]/25 shadow-sm'
          : 'bg-gradient-to-b from-[#2A1118]/90 to-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Single Text Wordmark */}
        <a
          href="#top"
          className="font-display text-xl sm:text-2xl text-[#FAF6F0] tracking-wide whitespace-nowrap shrink-0 hover:text-[#E8B86D] transition-colors"
        >
          {settings.restaurantName}
        </a>

        {/* Zone 2: 5 Concise Single-Line Navigation Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-7 text-sm text-[#FAF6F0]/90"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap shrink-0 hover:text-[#E8B86D] transition-colors py-1"
            >
              {item.label}
            </a>
          ))}
          <button
            type="button"
            onClick={onOpenAdmin}
            className="whitespace-nowrap shrink-0 text-[#FAF6F0]/75 hover:text-[#E8B86D] transition-colors py-1 cursor-pointer"
          >
            {t.nav.staff}
          </button>
        </nav>

        {/* Zone 3: Single Primary CTA */}
        <div className="hidden lg:flex items-center shrink-0">
          <a
            href="#reserve"
            className="px-5 py-2.5 bg-[#D49B4B] hover:bg-[#E8B86D] text-[#1B1114] text-sm font-semibold tracking-wide whitespace-nowrap shrink-0 transition-colors"
          >
            {t.nav.reserve}
          </a>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden p-2 text-[#FAF6F0] hover:text-[#E8B86D]"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#2A1118] border-t border-[#D49B4B]/25 px-6 py-6 space-y-5 text-[#FAF6F0]">
          <div className="flex flex-col space-y-3 text-base">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="py-1.5 border-b border-white/10 hover:text-[#E8B86D]"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenAdmin();
              }}
              className="py-1.5 border-b border-white/10 text-start hover:text-[#E8B86D]"
            >
              {t.nav.staff}
            </button>
          </div>

          <a
            href={telHref}
            className="flex items-center justify-between bg-[#3B1822] border border-[#D49B4B]/40 px-4 py-3 text-sm"
          >
            <span className="text-[#E8B86D] flex items-center gap-2">
              <Phone className="w-4 h-4" />
              {t.hero.reservationLabel}
            </span>
            <span className="tabular-nums font-mono font-medium">
              {settings.reservationPhone}
            </span>
          </a>

          <div className="flex justify-end pt-1">
            <a
              href="#reserve"
              onClick={() => setMobileOpen(false)}
              className="w-full text-center px-5 py-3 bg-[#D49B4B] text-[#1B1114] text-sm font-semibold whitespace-nowrap shrink-0"
            >
              {t.nav.reserve}
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
