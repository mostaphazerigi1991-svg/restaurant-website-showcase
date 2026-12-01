import React, { useState } from 'react';
import { Calendar, Clock, Phone, Users, MapPin } from 'lucide-react';
import { Language, RestaurantSettings, SeatingArea } from '../types/restaurant';
import { RestaurantTranslation } from '../i18n/restaurantTranslations';
import { RESTAURANT_IMAGES } from '../data/restaurantDefaults';

interface HeroSectionProps {
  settings: RestaurantSettings;
  lang: Language;
  t: RestaurantTranslation;
  onQuickReserve: (prefill: {
    date: string;
    timeSlot: string;
    guests: number;
    seatingArea: SeatingArea;
  }) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  settings,
  t,
  onQuickReserve,
}) => {
  const today = new Date().toISOString().split('T')[0];
  const [date, setDate] = useState(today);
  const [timeSlot, setTimeSlot] = useState('20:00');
  const [guests, setGuests] = useState(2);
  const [seatingArea, setSeatingArea] = useState<SeatingArea>('indoor');

  const telHref = `tel:${settings.reservationPhone.replace(/[^\d+]/g, '')}`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onQuickReserve({ date, timeSlot, guests, seatingArea });
    document.getElementById('reserve')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="top"
      className="relative min-h-[90vh] flex flex-col justify-between bg-[#2A1118] text-[#FAF6F0] overflow-hidden pt-24 pb-10"
    >
      {/* Background Photography with Measured Bordeaux Noir Scrim */}
      <img
        src={RESTAURANT_IMAGES.hero}
        alt={settings.restaurantName}
        referrerPolicy="no-referrer"
        className="absolute inset-0 w-full h-full object-cover object-center"
      />
      <div
        className="absolute inset-0 bg-gradient-to-b from-[#2A1118]/92 via-[#2A1118]/60 to-[#1B1114]/95"
        aria-hidden="true"
      />

      {/* Secondary Hero Sub-Bar: Direct Reservation Hotline & Service Hours */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8 flex flex-wrap items-center justify-between gap-4 pt-2">
        <a
          href={telHref}
          className="inline-flex items-center gap-3 bg-[#2A1118]/85 border border-[#D49B4B]/55 px-4 py-2 backdrop-blur-sm hover:border-[#E8B86D] transition-colors"
        >
          <Phone className="w-4 h-4 text-[#E8B86D] shrink-0" />
          <span className="text-xs text-[#FAF6F0]/85">{t.hero.reservationLabel}:</span>
          <span className="tabular-nums font-mono text-sm font-semibold text-[#E8B86D]">
            {settings.reservationPhone}
          </span>
        </a>

        <div className="inline-flex items-center gap-2 bg-[#2A1118]/75 border border-white/15 px-4 py-2 backdrop-blur-sm text-xs text-[#FAF6F0]/85">
          <Clock className="w-3.5 h-3.5 text-[#E8B86D]" />
          <span>{settings.openingHours}</span>
        </div>
      </div>

      {/* Main Hero Display Lockup */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8 my-auto py-12">
        <div className="max-w-3xl space-y-6">
          <p className="text-xs sm:text-sm text-[#E8B86D] font-medium tracking-wide">
            {settings.cuisineType} · {settings.address}
          </p>
          <h1 className="font-display text-5xl sm:text-6xl lg:text-[4.5rem] leading-[1.08] text-[#FAF6F0] tracking-tight">
            {settings.restaurantName}
          </h1>
          <p className="text-lg sm:text-xl text-[#FAF6F0]/90 leading-relaxed max-w-2xl">
            {settings.taglineEn}
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href="#reserve"
              className="px-7 py-3.5 bg-[#D49B4B] hover:bg-[#E8B86D] text-[#1B1114] font-semibold text-sm sm:text-base whitespace-nowrap shrink-0 transition-colors"
            >
              {t.hero.ctaBook}
            </a>
            <a
              href={telHref}
              className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#3B1822]/90 border border-[#D49B4B]/55 hover:border-[#E8B86D] text-[#FAF6F0] text-sm sm:text-base whitespace-nowrap shrink-0 transition-colors"
            >
              <Phone className="w-4 h-4 text-[#E8B86D]" />
              <span>{t.hero.callToReserve}:</span>
              <span className="tabular-nums font-mono font-semibold text-[#E8B86D]">
                {settings.reservationPhone}
              </span>
            </a>
            <a
              href="#menu"
              className="px-6 py-3.5 border border-white/30 hover:border-[#E8B86D] text-[#FAF6F0] hover:text-[#E8B86D] text-sm sm:text-base whitespace-nowrap shrink-0 transition-colors"
            >
              {t.hero.ctaMenu}
            </a>
          </div>
        </div>
      </div>

      {/* Quick Table Reservation Strip */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8">
        <form
          onSubmit={handleSubmit}
          className="bg-[#FAF6F0] text-[#1B1114] border-t-2 border-[#D49B4B] p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 shadow-xl"
        >
          <label className="flex flex-col gap-1.5 text-xs font-medium text-[#524448]">
            <span className="flex items-center gap-1.5 text-[#2A1118]">
              <Calendar className="w-3.5 h-3.5 text-[#8C5812]" />
              {t.hero.date}
            </span>
            <input
              type="date"
              min={today}
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="border border-[#2A1118]/20 bg-white px-3 py-2 text-sm text-[#1B1114] tabular-nums"
            />
          </label>

          <label className="flex flex-col gap-1.5 text-xs font-medium text-[#524448]">
            <span className="flex items-center gap-1.5 text-[#2A1118]">
              <Clock className="w-3.5 h-3.5 text-[#8C5812]" />
              {t.hero.time}
            </span>
            <select
              value={timeSlot}
              onChange={(e) => setTimeSlot(e.target.value)}
              className="border border-[#2A1118]/20 bg-white px-3 py-2 text-sm text-[#1B1114] tabular-nums"
            >
              {['12:30', '13:30', '19:00', '20:00', '21:00', '22:00'].map((slot) => (
                <option key={slot} value={slot}>
                  {slot}
                </option>
              ))}
            </select>
          </label>

          <label className="flex flex-col gap-1.5 text-xs font-medium text-[#524448]">
            <span className="flex items-center gap-1.5 text-[#2A1118]">
              <Users className="w-3.5 h-3.5 text-[#8C5812]" />
              {t.hero.guests}
            </span>
            <select
              value={guests}
              onChange={(e) => setGuests(Number(e.target.value))}
              className="border border-[#2A1118]/20 bg-white px-3 py-2 text-sm text-[#1B1114] tabular-nums"
            >
              {[1, 2, 3, 4, 5, 6, 8, 10, 12].map((n) => (
                <option key={n} value={n}>
                  {n} {n === 1 ? 'Guest' : 'Guests'}
                </option>
              ))}
            </select>
          </label>

          <label className="flex flex-col gap-1.5 text-xs font-medium text-[#524448]">
            <span className="flex items-center gap-1.5 text-[#2A1118]">
              <MapPin className="w-3.5 h-3.5 text-[#8C5812]" />
              {t.hero.area}
            </span>
            <select
              value={seatingArea}
              onChange={(e) => setSeatingArea(e.target.value as SeatingArea)}
              className="border border-[#2A1118]/20 bg-white px-3 py-2 text-sm text-[#1B1114]"
            >
              <option value="indoor">{t.reservation.areas.indoor}</option>
              <option value="terrace">{t.reservation.areas.terrace}</option>
              <option value="vip">{t.reservation.areas.vip}</option>
            </select>
          </label>

          <div className="flex items-end">
            <button
              type="submit"
              className="w-full py-2.5 px-4 bg-[#2A1118] hover:bg-[#3B1822] text-[#FAF6F0] text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer"
            >
              {t.hero.quickSubmit}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};
