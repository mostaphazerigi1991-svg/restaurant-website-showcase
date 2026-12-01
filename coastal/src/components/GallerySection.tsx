import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GalleryCategory, GalleryItem, Language } from '../types/restaurant';
import { RestaurantTranslation } from '../i18n/restaurantTranslations';
import { SafeImage } from './SafeImage';

interface GallerySectionProps {
  items: GalleryItem[];
  lang: Language;
  t: RestaurantTranslation;
}

const CATEGORIES: Array<'all' | GalleryCategory> = [
  'all',
  'dining_room',
  'dishes',
  'terrace',
  'desserts',
  'kitchen',
];

export const GallerySection: React.FC<GallerySectionProps> = ({ items, t }) => {
  const [filter, setFilter] = useState<'all' | GalleryCategory>('all');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const getTitle = (item: GalleryItem) => item.titleEn || item.titleFr || item.titleAr;
  const getCaption = (item: GalleryItem) => item.captionEn || item.captionFr || item.captionAr;

  const filtered = filter === 'all' ? items : items.filter((g) => g.category === filter);
  const activeItem = activeIndex !== null ? filtered[activeIndex] ?? null : null;

  const showPrev = () => {
    if (activeIndex === null || filtered.length === 0) return;
    setActiveIndex((activeIndex - 1 + filtered.length) % filtered.length);
  };

  const showNext = () => {
    if (activeIndex === null || filtered.length === 0) return;
    setActiveIndex((activeIndex + 1) % filtered.length);
  };

  return (
    <section id="gallery" className="py-20 sm:py-28 bg-[#FAF6F0] text-[#1B1114]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-[#2A1118]/15 pb-8">
          <div className="space-y-3 max-w-2xl">
            <p className="text-xs text-[#8C5812] font-semibold tracking-wide">
              {t.gallery.kicker}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-[#2A1118]">
              {t.gallery.heading}
            </h2>
            <p className="text-sm sm:text-base text-[#524448] leading-relaxed">
              {t.gallery.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => {
              const label = cat === 'all' ? t.gallery.all : t.gallery.categories[cat];
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setFilter(cat);
                    setActiveIndex(null);
                  }}
                  className={`px-4 py-2 text-xs sm:text-sm whitespace-nowrap shrink-0 border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#2A1118] text-[#FAF6F0] border-[#2A1118] font-medium'
                      : 'bg-white text-[#2A1118] border-[#2A1118]/15 hover:border-[#D49B4B]'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Editorial Photo Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item, idx) => {
            const title = getTitle(item);
            const caption = getCaption(item);
            const spanClass =
              idx === 0 && filtered.length >= 3 ? 'md:col-span-2 aspect-[16/9]' : 'aspect-[4/3]';
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`group relative overflow-hidden bg-[#2A1118] text-start cursor-pointer ${spanClass}`}
              >
                <SafeImage
                  src={item.imageUrl}
                  alt={title}
                  fallbackTitle={title}
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1B1114]/92 via-[#1B1114]/45 to-transparent p-5 text-[#FAF6F0]">
                  <p className="text-xs text-[#E8B86D] font-medium">
                    {t.gallery.categories[item.category]}
                  </p>
                  <h3 className="font-display text-lg sm:text-xl mt-0.5">{title}</h3>
                  <p className="text-xs text-[#FAF6F0]/80 line-clamp-1 mt-1">{caption}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Lightbox with Previous / Next Controls */}
      {activeItem && (
        <div
          className="fixed inset-0 z-50 bg-[#1B1114]/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="max-w-4xl w-full bg-[#2A1118] text-[#FAF6F0] border border-[#D49B4B]/45 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/10] bg-black">
              <SafeImage
                src={activeItem.imageUrl}
                alt={getTitle(activeItem)}
                fallbackTitle={getTitle(activeItem)}
                className="w-full h-full object-contain"
              />
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                className="absolute top-3 end-3 p-2 bg-[#1B1114]/80 text-[#FAF6F0] hover:text-[#E8B86D] cursor-pointer"
                aria-label="Close photo"
              >
                <X className="w-5 h-5" />
              </button>
              {filtered.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={showPrev}
                    className="absolute start-3 top-1/2 -translate-y-1/2 p-2.5 bg-[#1B1114]/75 text-[#FAF6F0] hover:text-[#E8B86D] cursor-pointer"
                    aria-label="Previous photo"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    className="absolute end-3 top-1/2 -translate-y-1/2 p-2.5 bg-[#1B1114]/75 text-[#FAF6F0] hover:text-[#E8B86D] cursor-pointer"
                    aria-label="Next photo"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>
            <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-xs text-[#E8B86D] font-medium">
                  {t.gallery.categories[activeItem.category]}
                </p>
                <h3 className="font-display text-2xl mt-1">{getTitle(activeItem)}</h3>
                <p className="text-sm text-[#FAF6F0]/80 mt-1">{getCaption(activeItem)}</p>
              </div>
              <span className="font-mono text-xs text-[#FAF6F0]/60 tabular-nums">
                {(activeIndex ?? 0) + 1} / {filtered.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
