import React, { useEffect, useState } from 'react';
import { CheckCircle2, MessageCircle, Phone } from 'lucide-react';
import { RestaurantSettings, SeatingArea } from '../types/restaurant';
import { RestaurantTranslation } from '../i18n/restaurantTranslations';
import { submitTableReservation } from '../lib/restaurantService';

interface ReservationSectionProps {
  settings: RestaurantSettings;
  t: RestaurantTranslation;
  prefill?: {
    date?: string;
    timeSlot?: string;
    guests?: number;
    seatingArea?: SeatingArea;
    notes?: string;
  } | null;
}

export const ReservationSection: React.FC<ReservationSectionProps> = ({
  settings,
  t,
  prefill,
}) => {
  const today = new Date().toISOString().split('T')[0];

  const [date, setDate] = useState(today);
  const [timeSlot, setTimeSlot] = useState('20:00');
  const [guests, setGuests] = useState(2);
  const [seatingArea, setSeatingArea] = useState<SeatingArea>('indoor');
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [confirmedRef, setConfirmedRef] = useState<string | null>(null);

  useEffect(() => {
    if (!prefill) return;
    if (prefill.date) setDate(prefill.date);
    if (prefill.timeSlot) setTimeSlot(prefill.timeSlot);
    if (prefill.guests) setGuests(prefill.guests);
    if (prefill.seatingArea) setSeatingArea(prefill.seatingArea);
    if (prefill.notes) {
      setNotes((prev) =>
        prev.includes(prefill.notes!) ? prev : [prev, prefill.notes].filter(Boolean).join(' · ')
      );
    }
  }, [prefill]);

  const cleanPhoneHref = `tel:${settings.reservationPhone.replace(/[^\d+]/g, '')}`;
  const cleanWhatsappDigits = settings.whatsapp.replace(/[^\d]/g, '');

  const buildWhatsAppLink = (refCode?: string | null) => {
    const summary = refCode
      ? `${settings.restaurantName} | ${refCode} | ${date} ${timeSlot} | ${guests} ${t.reservation.guests} | ${customerName}`
      : `${settings.restaurantName} - ${t.hero.ctaBook}`;
    return `https://wa.me/${cleanWhatsappDigits}?text=${encodeURIComponent(summary)}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    if (!customerName.trim() || !phone.trim() || !date.trim()) {
      setErrorMsg(t.reservation.errRequired);
      return;
    }

    setSubmitting(true);
    try {
      const result = await submitTableReservation({
        date,
        timeSlot,
        guests,
        seatingArea,
        customerName,
        phone,
        email,
        notes,
      });
      setConfirmedRef(result.referenceCode);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to save reservation.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="reserve" className="py-20 sm:py-28 bg-[#2A1118] text-[#FAF6F0]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Column: Prominent Reservation Hotline Card */}
        <div className="lg:col-span-5 space-y-6">
          <p className="text-xs text-[#E8B86D] font-semibold tracking-wide">
            {t.reservation.kicker}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-[#FAF6F0] leading-tight">
            {t.reservation.heading}
          </h2>
          <p className="text-sm sm:text-base text-[#FAF6F0]/80 leading-relaxed">
            {t.reservation.subtitle}
          </p>

          {/* Direct Reservation Phone Highlight Box */}
          <div className="bg-[#3B1822] border border-[#D49B4B]/55 p-6 sm:p-7 space-y-5">
            <div className="space-y-2">
              <p className="text-xs text-[#E8B86D] font-semibold tracking-wide">
                {t.reservation.hotlineTitle}
              </p>
              <a
                href={cleanPhoneHref}
                className="block font-mono text-2xl sm:text-3xl font-bold text-[#FAF6F0] hover:text-[#E8B86D] tabular-nums transition-colors"
              >
                {settings.reservationPhone}
              </a>
              <p className="text-xs sm:text-sm text-[#FAF6F0]/75 leading-relaxed">
                {t.reservation.hotlineDesc}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={cleanPhoneHref}
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#D49B4B] hover:bg-[#E8B86D] text-[#1B1114] text-sm font-semibold whitespace-nowrap transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span>{t.reservation.callNow}</span>
              </a>
              <a
                href={buildWhatsAppLink(confirmedRef)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 border border-[#D49B4B]/55 hover:border-[#E8B86D] text-[#FAF6F0] text-sm font-medium whitespace-nowrap transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#E8B86D]" />
                <span>{t.reservation.whatsappBtn}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Right Column: Table Reservation Form or Receipt */}
        <div className="lg:col-span-7 bg-[#FAF6F0] text-[#1B1114] border-t-4 border-[#D49B4B] p-6 sm:p-10 shadow-2xl">
          {confirmedRef ? (
            <div className="space-y-6 py-4">
              <div className="flex items-start gap-4">
                <CheckCircle2 className="w-9 h-9 text-[#2A1118] shrink-0" />
                <div className="space-y-2">
                  <p className="text-xs text-[#8C5812] font-semibold tracking-wide">
                    {t.reservation.successBadge}
                  </p>
                  <h3 className="font-display text-2xl sm:text-3xl text-[#2A1118]">
                    {t.reservation.successTitle}
                  </h3>
                  <p className="text-sm text-[#524448] leading-relaxed">
                    {t.reservation.successBody}
                  </p>
                </div>
              </div>

              <div className="bg-[#F1EAE0] border border-[#2A1118]/15 p-5 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-xs text-[#524448]">{t.reservation.refLabel}</p>
                  <p className="font-mono text-2xl font-bold text-[#2A1118] tabular-nums">
                    {confirmedRef}
                  </p>
                </div>
                <div className="text-sm text-[#2A1118] tabular-nums">
                  {date} · {timeSlot} · {guests} {t.reservation.guests}
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <a
                  href={buildWhatsAppLink(confirmedRef)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#2A1118] hover:bg-[#3B1822] text-[#FAF6F0] text-sm font-semibold transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#E8B86D]" />
                  <span>{t.reservation.sendWhatsApp}</span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setConfirmedRef(null);
                    setCustomerName('');
                    setPhone('');
                    setEmail('');
                    setNotes('');
                  }}
                  className="px-6 py-3 border border-[#2A1118]/25 text-[#2A1118] text-sm font-medium hover:border-[#2A1118] cursor-pointer"
                >
                  {t.reservation.newBooking}
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              {errorMsg && (
                <div className="bg-[#7A2438]/10 border border-[#7A2438] text-[#7A2438] px-4 py-3 text-sm">
                  {errorMsg}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="flex flex-col gap-1.5 text-xs font-semibold text-[#2A1118]">
                  <span>{t.reservation.date}</span>
                  <input
                    type="date"
                    required
                    min={today}
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="border border-[#2A1118]/20 bg-white px-3.5 py-2.5 text-sm font-normal tabular-nums"
                  />
                </label>

                <label className="flex flex-col gap-1.5 text-xs font-semibold text-[#2A1118]">
                  <span>{t.reservation.timeSlot}</span>
                  <select
                    value={timeSlot}
                    onChange={(e) => setTimeSlot(e.target.value)}
                    className="border border-[#2A1118]/20 bg-white px-3.5 py-2.5 text-sm font-normal tabular-nums"
                  >
                    {['12:30', '13:30', '14:30', '19:00', '20:00', '21:00', '22:00', '23:00'].map(
                      (slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      )
                    )}
                  </select>
                </label>

                <label className="flex flex-col gap-1.5 text-xs font-semibold text-[#2A1118]">
                  <span>{t.reservation.guests}</span>
                  <input
                    type="number"
                    min={1}
                    max={30}
                    required
                    value={guests}
                    onChange={(e) => setGuests(Number(e.target.value) || 1)}
                    className="border border-[#2A1118]/20 bg-white px-3.5 py-2.5 text-sm font-normal tabular-nums"
                  />
                </label>

                <label className="flex flex-col gap-1.5 text-xs font-semibold text-[#2A1118]">
                  <span>{t.reservation.seatingArea}</span>
                  <select
                    value={seatingArea}
                    onChange={(e) => setSeatingArea(e.target.value as SeatingArea)}
                    className="border border-[#2A1118]/20 bg-white px-3.5 py-2.5 text-sm font-normal"
                  >
                    <option value="indoor">{t.reservation.areas.indoor}</option>
                    <option value="terrace">{t.reservation.areas.terrace}</option>
                    <option value="vip">{t.reservation.areas.vip}</option>
                  </select>
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="flex flex-col gap-1.5 text-xs font-semibold text-[#2A1118]">
                  <span>{t.reservation.customerName} *</span>
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="border border-[#2A1118]/20 bg-white px-3.5 py-2.5 text-sm font-normal"
                  />
                </label>

                <label className="flex flex-col gap-1.5 text-xs font-semibold text-[#2A1118]">
                  <span>{t.reservation.phone} *</span>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+1 (212) 555-0100"
                    className="border border-[#2A1118]/20 bg-white px-3.5 py-2.5 text-sm font-normal tabular-nums"
                  />
                </label>
              </div>

              <label className="flex flex-col gap-1.5 text-xs font-semibold text-[#2A1118]">
                <span>{t.reservation.email}</span>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="border border-[#2A1118]/20 bg-white px-3.5 py-2.5 text-sm font-normal"
                />
              </label>

              <label className="flex flex-col gap-1.5 text-xs font-semibold text-[#2A1118]">
                <span>{t.reservation.notes}</span>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder={t.reservation.notesPlaceholder}
                  className="border border-[#2A1118]/20 bg-white px-3.5 py-2.5 text-sm font-normal resize-none"
                />
              </label>

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3.5 bg-[#2A1118] hover:bg-[#3B1822] disabled:opacity-60 text-[#FAF6F0] text-sm font-semibold tracking-wide cursor-pointer transition-colors"
              >
                {submitting ? t.reservation.submitting : t.reservation.submit}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
