import { useEffect, useState } from 'react';
import { APIProvider } from '@vis.gl/react-google-maps';
import { MotionConfig } from 'motion/react';
import {
  DEFAULT_MENU_ITEMS,
  DEFAULT_RESTAURANT_GALLERY,
  DEFAULT_RESTAURANT_SETTINGS,
} from './data/restaurantDefaults';
import { RESTAURANT_TRANSLATIONS } from './i18n/restaurantTranslations';
import {
  subscribeMenuItems,
  subscribeRestaurantGallery,
  subscribeRestaurantSettings,
} from './lib/restaurantService';
import {
  GalleryItem,
  Language,
  MenuItem,
  RestaurantSettings,
  SeatingArea,
} from './types/restaurant';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { StorySection } from './components/StorySection';
import { MenuSection } from './components/MenuSection';
import { GallerySection } from './components/GallerySection';
import { ReservationSection } from './components/ReservationSection';
import { LocationContactSection } from './components/LocationContactSection';
import { Footer } from './components/Footer';
import { AdminDashboardModal } from './components/AdminDashboardModal';

const GOOGLE_MAPS_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY ?? '';

export default function App() {
  const lang: Language = 'en';
  const [settings, setSettings] = useState<RestaurantSettings>(DEFAULT_RESTAURANT_SETTINGS);
  const [menuItems, setMenuItems] = useState<MenuItem[]>(DEFAULT_MENU_ITEMS);
  const [gallery, setGallery] = useState<GalleryItem[]>(DEFAULT_RESTAURANT_GALLERY);
  const [adminOpen, setAdminOpen] = useState(false);
  const [quotaExceeded, setQuotaExceeded] = useState(false);
  const [reservationPrefill, setReservationPrefill] = useState<{
    date?: string;
    timeSlot?: string;
    guests?: number;
    seatingArea?: SeatingArea;
    notes?: string;
  } | null>(null);

  const t = RESTAURANT_TRANSLATIONS[lang];

  useEffect(() => {
    document.documentElement.lang = 'en';
    document.documentElement.dir = 'ltr';
  }, []);

  useEffect(() => {
    const onQuotaExceeded = () => setQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', onQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', onQuotaExceeded);
  }, []);

  useEffect(() => {
    const unsubSettings = subscribeRestaurantSettings(setSettings);
    const unsubMenu = subscribeMenuItems(setMenuItems);
    const unsubGallery = subscribeRestaurantGallery(setGallery);
    return () => {
      unsubSettings();
      unsubMenu();
      unsubGallery();
    };
  }, []);

  return (
    <ErrorBoundary>
      <MotionConfig reducedMotion="user">
        <APIProvider
          apiKey={GOOGLE_MAPS_API_KEY}
          libraries={['marker', 'places']}
          language="en"
          region="US"
        >
          <div dir="ltr" className="min-h-screen bg-[#FAF6F0] text-[#1B1114] selection:bg-[#D49B4B] selection:text-[#1B1114]">
            {quotaExceeded && (
              <div className="sticky top-0 z-50 bg-amber-100 border-b border-amber-300 text-amber-950 px-4 py-2.5 text-xs sm:text-sm text-center">
                Maps preview quota exceeded. To ensure uninterrupted service, you can switch to your own Google Cloud billing key or continue using the reservation hotline and contact details below.
              </div>
            )}

            <Header
              settings={settings}
              t={t}
              onOpenAdmin={() => setAdminOpen(true)}
            />

            <main>
              <HeroSection
                settings={settings}
                lang={lang}
                t={t}
                onQuickReserve={(prefill) => setReservationPrefill(prefill)}
              />

              <StorySection settings={settings} lang={lang} t={t} />

              <MenuSection
                items={menuItems}
                lang={lang}
                t={t}
                onReserveDish={(dishName) =>
                  setReservationPrefill((prev) => ({
                    ...prev,
                    notes: dishName,
                  }))
                }
              />

              <GallerySection items={gallery} lang={lang} t={t} />

              <ReservationSection
                settings={settings}
                t={t}
                prefill={reservationPrefill}
              />

              <LocationContactSection
                settings={settings}
                t={t}
                quotaExceeded={quotaExceeded}
              />
            </main>

            <Footer
              settings={settings}
              t={t}
              onOpenAdmin={() => setAdminOpen(true)}
            />

            <AdminDashboardModal
              isOpen={adminOpen}
              onClose={() => setAdminOpen(false)}
              settings={settings}
              menuItems={menuItems}
              gallery={gallery}
              t={t}
            />
          </div>
        </APIProvider>
      </MotionConfig>
    </ErrorBoundary>
  );
}
