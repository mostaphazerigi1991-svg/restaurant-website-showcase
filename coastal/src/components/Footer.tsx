import React from 'react';
import { Phone } from 'lucide-react';
import { RestaurantSettings } from '../types/restaurant';
import { RestaurantTranslation } from '../i18n/restaurantTranslations';

interface FooterProps {
  settings: RestaurantSettings;
  t: RestaurantTranslation;
  onOpenAdmin: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  settings,
  t,
  onOpenAdmin,
}) => {
  const telHref = `tel:${settings.reservationPhone.replace(/[^\d+]/g, '')}`;

  return (
    <footer className="bg-[#1B1114] text-[#FAF6F0] border-t border-[#D49B4B]/25">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 space-y-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div className="space-y-3">
            <h3 className="font-display text-2xl text-[#FAF6F0]">{settings.restaurantName}</h3>
            <p className="text-sm text-[#FAF6F0]/75">{settings.address}</p>
            <p className="text-xs text-[#FAF6F0]/60">{settings.openingHours}</p>
          </div>

          <div className="space-y-3">
            <p className="text-xs text-[#E8B86D] font-semibold tracking-wide">
              {t.footer.reservationNumber}
            </p>
            <a
              href={telHref}
              className="inline-flex items-center gap-2.5 text-lg font-mono font-semibold text-[#FAF6F0] hover:text-[#E8B86D] transition-colors"
            >
              <Phone className="w-4 h-4 text-[#E8B86D]" />
              <span className="tabular-nums">{settings.reservationPhone}</span>
            </a>
            <div className="flex flex-wrap gap-4 text-xs text-[#FAF6F0]/75 pt-1">
              {settings.instagramUrl && (
                <a
                  href={settings.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#E8B86D]"
                >
                  Instagram
                </a>
              )}
              {settings.facebookUrl && (
                <a
                  href={settings.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#E8B86D]"
                >
                  Facebook
                </a>
              )}
              {settings.tiktokUrl && (
                <a
                  href={settings.tiktokUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#E8B86D]"
                >
                  TikTok
                </a>
              )}
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex flex-wrap gap-5 text-sm text-[#FAF6F0]/85">
              <a href="#menu" className="hover:text-[#E8B86D] whitespace-nowrap shrink-0">
                {t.nav.menu}
              </a>
              <a href="#story" className="hover:text-[#E8B86D] whitespace-nowrap shrink-0">
                {t.nav.story}
              </a>
              <a href="#gallery" className="hover:text-[#E8B86D] whitespace-nowrap shrink-0">
                {t.nav.gallery}
              </a>
              <a href="#reserve" className="hover:text-[#E8B86D] whitespace-nowrap shrink-0">
                {t.nav.reserve}
              </a>
              <button
                type="button"
                onClick={onOpenAdmin}
                className="text-[#E8B86D] hover:underline cursor-pointer whitespace-nowrap shrink-0"
              >
                {t.footer.staffPortal}
              </button>
            </div>
            <p className="text-xs text-[#FAF6F0]/60">{settings.seatingCapacity}</p>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#FAF6F0]/60">
          <p>
            © {new Date().getFullYear()} {settings.restaurantName} — {t.footer.rights}
          </p>
          <p>{t.footer.mapsNote}</p>
        </div>
      </div>
    </footer>
  );
};
