import React from 'react';
import { Clock, Phone, UtensilsCrossed, Armchair } from 'lucide-react';
import { Language, RestaurantSettings } from '../types/restaurant';
import { RestaurantTranslation } from '../i18n/restaurantTranslations';
import { RESTAURANT_IMAGES } from '../data/restaurantDefaults';
import { SafeImage } from './SafeImage';

interface StorySectionProps {
  settings: RestaurantSettings;
  lang: Language;
  t: RestaurantTranslation;
}

const CULINARY_PILLARS = [
  {
    index: '01.',
    title: 'Oak-Ember Hearth',
    body: 'Prime cuts and seasonal vegetables roasted over seasoned oak embers for clean, aromatic char.',
  },
  {
    index: '02.',
    title: 'Daily Market & Coast',
    body: 'Wild Mediterranean catch, hand-pressed olive oils, and orchard produce sourced every morning.',
  },
  {
    index: '03.',
    title: 'Intimate Private Salons',
    body: 'Velvet banquettes, lantern-lit courtyard seating, and a dedicated private dining room.',
  },
];

export const StorySection: React.FC<StorySectionProps> = ({ settings, t }) => {
  const telHref = `tel:${settings.reservationPhone.replace(/[^\d+]/g, '')}`;

  return (
    <section id="story" className="py-20 sm:py-28 bg-[#FAF6F0] text-[#1B1114]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center space-y-5">
            <p className="text-xs text-[#8C5812] font-semibold tracking-wide">
              {t.story.kicker}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.18] text-[#2A1118]">
              {t.story.heading}
            </h2>
            <p className="text-base sm:text-lg text-[#524448] leading-relaxed">
              {settings.storyEn}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <a
                href={telHref}
                className="inline-flex items-center gap-3 px-5 py-3 bg-[#2A1118] text-[#FAF6F0] hover:bg-[#3B1822] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#E8B86D]" />
                <span className="text-sm">{t.story.phoneLabel}:</span>
                <span className="tabular-nums font-mono font-semibold text-[#E8B86D]">
                  {settings.reservationPhone}
                </span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="aspect-[16/10] lg:h-full w-full overflow-hidden border border-[#2A1118]/12 bg-[#F1EAE0]">
              <SafeImage
                src={RESTAURANT_IMAGES.terrace}
                alt={settings.restaurantName}
                fallbackTitle={settings.restaurantName}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Clean 4-Column Hairline Info Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-y border-[#2A1118]/15 divide-y sm:divide-y-0 sm:divide-x divide-[#2A1118]/15">
          <div className="py-6 sm:px-6 first:ps-0 space-y-1.5">
            <div className="flex items-center gap-2 text-xs text-[#8C5812] font-semibold tracking-wide">
              <Phone className="w-4 h-4" />
              <span>{t.story.phoneLabel}</span>
            </div>
            <a
              href={telHref}
              className="block font-mono text-lg font-semibold text-[#2A1118] hover:text-[#8C5812] tabular-nums"
            >
              {settings.reservationPhone}
            </a>
          </div>

          <div className="py-6 sm:px-6 space-y-1.5">
            <div className="flex items-center gap-2 text-xs text-[#8C5812] font-semibold tracking-wide">
              <Clock className="w-4 h-4" />
              <span>{t.story.hoursLabel}</span>
            </div>
            <p className="text-sm font-medium text-[#2A1118]">{settings.openingHours}</p>
          </div>

          <div className="py-6 sm:px-6 space-y-1.5">
            <div className="flex items-center gap-2 text-xs text-[#8C5812] font-semibold tracking-wide">
              <Armchair className="w-4 h-4" />
              <span>{t.story.seatingLabel}</span>
            </div>
            <p className="text-sm font-medium text-[#2A1118]">{settings.seatingCapacity}</p>
          </div>

          <div className="py-6 sm:px-6 last:pe-0 space-y-1.5">
            <div className="flex items-center gap-2 text-xs text-[#8C5812] font-semibold tracking-wide">
              <UtensilsCrossed className="w-4 h-4" />
              <span>{t.story.cuisineLabel}</span>
            </div>
            <p className="text-sm font-medium text-[#2A1118]">{settings.cuisineType}</p>
          </div>
        </div>

        {/* Three Editorial Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {CULINARY_PILLARS.map((pillar) => (
            <div key={pillar.index} className="space-y-2.5 pt-2">
              <p className="font-mono text-xs text-[#8C5812] font-semibold tabular-nums">
                {pillar.index}
              </p>
              <h3 className="font-display text-xl sm:text-2xl text-[#2A1118]">
                {pillar.title}
              </h3>
              <p className="text-sm text-[#524448] leading-relaxed">{pillar.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
