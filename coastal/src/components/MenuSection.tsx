import React, { useState } from 'react';
import { X } from 'lucide-react';
import { Language, MenuCategory, MenuItem } from '../types/restaurant';
import { RestaurantTranslation } from '../i18n/restaurantTranslations';
import { SafeImage } from './SafeImage';

interface MenuSectionProps {
  items: MenuItem[];
  lang: Language;
  t: RestaurantTranslation;
  onReserveDish: (dishName: string) => void;
}

const CATEGORIES: Array<'all' | MenuCategory> = [
  'all',
  'starters',
  'mains',
  'grill',
  'desserts',
  'beverages',
];

export const MenuSection: React.FC<MenuSectionProps> = ({
  items,
  t,
  onReserveDish,
}) => {
  const [activeCategory, setActiveCategory] = useState<'all' | MenuCategory>('all');
  const [featuredOnly, setFeaturedOnly] = useState(false);
  const [selectedDish, setSelectedDish] = useState<MenuItem | null>(null);

  const filtered = items.filter((d) => {
    if (activeCategory !== 'all' && d.category !== activeCategory) return false;
    if (featuredOnly && !d.featured) return false;
    return true;
  });

  const formatPrice = (dish: MenuItem) => {
    if (!dish.price || dish.price <= 0) return t.menu.priceOnRequest;
    if (dish.currency === 'USD') return `$${dish.price.toLocaleString('en-US')}`;
    if (dish.currency === 'EUR') return `€${dish.price.toLocaleString('en-US')}`;
    return `${dish.price.toLocaleString('en-US')} ${dish.currency}`;
  };

  return (
    <section id="menu" className="py-20 sm:py-28 bg-[#F1EAE0] text-[#1B1114]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
        {/* Header & Category Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-[#2A1118]/15 pb-8">
          <div className="space-y-3 max-w-2xl">
            <p className="text-xs text-[#8C5812] font-semibold tracking-wide">
              {t.menu.kicker}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-[#2A1118]">
              {t.menu.heading}
            </h2>
            <p className="text-sm sm:text-base text-[#524448] leading-relaxed">
              {t.menu.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label={t.menu.heading}>
            {CATEGORIES.map((cat) => {
              const label = cat === 'all' ? t.menu.all : t.menu.categories[cat];
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 text-xs sm:text-sm whitespace-nowrap shrink-0 transition-colors cursor-pointer border ${
                    isActive
                      ? 'bg-[#2A1118] text-[#FAF6F0] border-[#2A1118] font-medium'
                      : 'bg-[#FAF6F0] text-[#2A1118] border-[#2A1118]/15 hover:border-[#D49B4B]'
                  }`}
                >
                  {label}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => setFeaturedOnly(!featuredOnly)}
              aria-pressed={featuredOnly}
              className={`px-4 py-2 text-xs sm:text-sm whitespace-nowrap shrink-0 transition-colors cursor-pointer border ${
                featuredOnly
                  ? 'bg-[#D49B4B] text-[#1B1114] border-[#D49B4B] font-semibold'
                  : 'bg-transparent text-[#2A1118] border-[#2A1118]/25 hover:border-[#D49B4B]'
              }`}
            >
              Chef’s Selection
            </button>
          </div>
        </div>

        {/* Dish Cards Grid */}
        {filtered.length === 0 ? (
          <div className="py-16 text-center text-sm text-[#524448] bg-[#FAF6F0] border border-[#2A1118]/12">
            No dishes match the selected category right now.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filtered.map((dish) => {
              const name = dish.nameEn || dish.nameFr || dish.nameAr;
              const desc = dish.descriptionEn || dish.descriptionFr || dish.descriptionAr;
              const metaLine = [t.menu.categories[dish.category], ...dish.dietary]
                .filter(Boolean)
                .join(' · ');

              return (
                <article
                  key={dish.id}
                  className="bg-[#FAF6F0] border border-[#2A1118]/12 flex flex-col justify-between group"
                >
                  <div>
                    <button
                      type="button"
                      onClick={() => setSelectedDish(dish)}
                      className="block w-full aspect-[4/3] overflow-hidden bg-[#2A1118] cursor-pointer text-start"
                    >
                      <SafeImage
                        src={dish.imageUrl}
                        alt={name}
                        fallbackTitle={name}
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                      />
                    </button>

                    <div className="p-6 space-y-3">
                      <p className="text-xs text-[#8C5812] font-medium tracking-wide">
                        {metaLine}
                      </p>
                      <div className="flex items-start justify-between gap-4">
                        <h3 className="font-display text-xl sm:text-2xl text-[#2A1118] leading-snug">
                          {name}
                        </h3>
                        <span className="tabular-nums font-mono text-base font-semibold text-[#2A1118] shrink-0 pt-0.5">
                          {formatPrice(dish)}
                        </span>
                      </div>
                      <p className="text-sm text-[#524448] leading-relaxed line-clamp-3">
                        {desc}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-3 border-t border-[#2A1118]/10 flex items-center justify-between gap-3">
                    {dish.available ? (
                      <button
                        type="button"
                        onClick={() => {
                          onReserveDish(name);
                          document.getElementById('reserve')?.scrollIntoView({ behavior: 'smooth' });
                        }}
                        className="text-xs sm:text-sm font-semibold text-[#2A1118] hover:text-[#8C5812] transition-colors cursor-pointer"
                      >
                        {t.menu.orderReserve} →
                      </button>
                    ) : (
                      <span className="text-xs font-medium text-[#7A2438]">
                        {t.menu.unavailable}
                      </span>
                    )}
                    <button
                      type="button"
                      onClick={() => setSelectedDish(dish)}
                      className="text-xs text-[#524448] hover:text-[#2A1118] underline underline-offset-4 cursor-pointer"
                    >
                      Details
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {/* Dish Detail Modal */}
      {selectedDish && (
        <div
          className="fixed inset-0 z-50 bg-[#1B1114]/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedDish(null)}
        >
          <div
            className="bg-[#FAF6F0] text-[#1B1114] max-w-xl w-full border border-[#D49B4B]/45 overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/10] bg-[#2A1118]">
              <SafeImage
                src={selectedDish.imageUrl}
                alt={selectedDish.nameEn}
                fallbackTitle={selectedDish.nameEn}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setSelectedDish(null)}
                className="absolute top-3 end-3 p-2 bg-[#2A1118]/90 text-[#FAF6F0] hover:text-[#E8B86D] cursor-pointer"
                aria-label="Close dish preview"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-7 space-y-4">
              <p className="text-xs text-[#8C5812] font-semibold">
                {[t.menu.categories[selectedDish.category], ...selectedDish.dietary].join(' · ')}
              </p>
              <div className="flex items-start justify-between gap-4">
                <h3 className="font-display text-2xl sm:text-3xl text-[#2A1118]">
                  {selectedDish.nameEn}
                </h3>
                <span className="tabular-nums font-mono text-lg font-semibold text-[#2A1118] shrink-0">
                  {formatPrice(selectedDish)}
                </span>
              </div>
              <p className="text-sm sm:text-base text-[#524448] leading-relaxed">
                {selectedDish.descriptionEn}
              </p>
              <div className="pt-3 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => {
                    onReserveDish(selectedDish.nameEn);
                    setSelectedDish(null);
                    document.getElementById('reserve')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="px-6 py-3 bg-[#2A1118] hover:bg-[#3B1822] text-[#FAF6F0] text-sm font-semibold cursor-pointer transition-colors"
                >
                  {t.menu.orderReserve}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
