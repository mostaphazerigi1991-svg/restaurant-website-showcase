import React, { useState } from 'react';
import {
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useApiIsLoaded,
} from '@vis.gl/react-google-maps';
import { Clock, ExternalLink, Mail, MapPin, Phone, Send } from 'lucide-react';
import { RestaurantSettings } from '../types/restaurant';
import { RestaurantTranslation } from '../i18n/restaurantTranslations';
import { submitRestaurantInquiry } from '../lib/restaurantService';

interface LocationContactSectionProps {
  settings: RestaurantSettings;
  t: RestaurantTranslation;
  quotaExceeded: boolean;
}

export const LocationContactSection: React.FC<LocationContactSectionProps> = ({
  settings,
  t,
  quotaExceeded,
}) => {
  const apiLoaded = useApiIsLoaded();
  const [infoOpen, setInfoOpen] = useState(true);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);
  const [sentSuccess, setSentSuccess] = useState(false);
  const [sendError, setSendError] = useState('');

  const position = {
    lat: Number(settings.lat) || 40.73061,
    lng: Number(settings.lng) || -74.00338,
  };

  const telHref = `tel:${settings.reservationPhone.replace(/[^\d+]/g, '')}`;
  const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${position.lat},${position.lng}`;

  const handleInquiry = async (e: React.FormEvent) => {
    e.preventDefault();
    setSendError('');
    if (!name.trim() || !message.trim()) return;
    setSending(true);
    try {
      await submitRestaurantInquiry({ name, email, phone, subject, message });
      setSentSuccess(true);
      setName('');
      setEmail('');
      setPhone('');
      setSubject('');
      setMessage('');
    } catch (err) {
      setSendError(err instanceof Error ? err.message : 'Unable to send message.');
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="location" className="py-20 sm:py-28 bg-[#F1EAE0] text-[#1B1114]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
        <div className="space-y-3 max-w-2xl">
          <p className="text-xs text-[#8C5812] font-semibold tracking-wide">
            {t.contact.kicker}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-[#2A1118]">
            {t.contact.heading}
          </h2>
          <p className="text-sm sm:text-base text-[#524448] leading-relaxed">
            {t.contact.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Interactive Google Map + Contact Details */}
          <div className="lg:col-span-7 flex flex-col justify-between bg-[#FAF6F0] border border-[#2A1118]/15">
            <div className="h-[340px] sm:h-[400px] w-full relative bg-[#2A1118]">
              {!quotaExceeded && apiLoaded ? (
                <GoogleMap
                  defaultCenter={position}
                  center={position}
                  defaultZoom={15}
                  mapId="DEMO_MAP_ID"
                  internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
                  gestureHandling="cooperative"
                  disableDefaultUI={false}
                  className="w-full h-full"
                >
                  <AdvancedMarker
                    position={position}
                    title={settings.restaurantName}
                    onClick={() => setInfoOpen(true)}
                  >
                    <Pin
                      background="#2A1118"
                      borderColor="#D49B4B"
                      glyphColor="#E8B86D"
                    />
                  </AdvancedMarker>

                  {infoOpen && (
                    <InfoWindow
                      position={position}
                      onCloseClick={() => setInfoOpen(false)}
                    >
                      <div className="text-[#1B1114] p-1 space-y-1 max-w-[220px]">
                        <p className="font-semibold text-sm text-[#2A1118]">
                          {settings.restaurantName}
                        </p>
                        <p className="text-xs text-[#524448]">{settings.address}</p>
                        <p className="text-xs font-mono font-semibold text-[#8C5812] tabular-nums">
                          {settings.reservationPhone}
                        </p>
                      </div>
                    </InfoWindow>
                  )}
                </GoogleMap>
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center text-[#FAF6F0] space-y-3">
                  <MapPin className="w-8 h-8 text-[#E8B86D]" />
                  <p className="font-display text-xl">{settings.restaurantName}</p>
                  <p className="text-xs text-[#FAF6F0]/75">{settings.address}</p>
                  <a
                    href={directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 bg-[#D49B4B] text-[#1B1114] text-xs font-semibold"
                  >
                    <span>{t.contact.directions}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              )}
            </div>

            <div className="p-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-1">
                <p className="text-xs text-[#8C5812] font-semibold flex items-center gap-1.5 tracking-wide">
                  <Phone className="w-3.5 h-3.5" />
                  <span>{t.contact.phoneLabel}</span>
                </p>
                <a
                  href={telHref}
                  className="inline-block font-mono text-base font-semibold text-[#2A1118] hover:text-[#8C5812] tabular-nums"
                >
                  {settings.reservationPhone}
                </a>
              </div>

              <div className="space-y-1">
                <p className="text-xs text-[#8C5812] font-semibold flex items-center gap-1.5 tracking-wide">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{t.contact.hoursLabel}</span>
                </p>
                <p className="text-sm text-[#2A1118]">{settings.openingHours}</p>
              </div>

              <div className="space-y-1">
                <p className="text-xs text-[#8C5812] font-semibold flex items-center gap-1.5 tracking-wide">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{t.contact.addressLabel}</span>
                </p>
                <p className="text-sm text-[#2A1118]">{settings.address}</p>
                <a
                  href={directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2A1118] hover:text-[#8C5812] underline underline-offset-4 pt-1"
                >
                  <span>{t.contact.directions}</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>

              <div className="space-y-1">
                <p className="text-xs text-[#8C5812] font-semibold flex items-center gap-1.5 tracking-wide">
                  <Mail className="w-3.5 h-3.5" />
                  <span>{t.contact.emailLabel}</span>
                </p>
                <a
                  href={`mailto:${settings.email}`}
                  className="text-sm text-[#2A1118] hover:text-[#8C5812] break-all"
                >
                  {settings.email}
                </a>
              </div>
            </div>
          </div>

          {/* Private Dining & General Inquiry Form */}
          <div className="lg:col-span-5 bg-[#FAF6F0] border border-[#2A1118]/15 p-6 sm:p-8 flex flex-col justify-between">
            <div className="space-y-6">
              <h3 className="font-display text-2xl text-[#2A1118]">
                {t.contact.formTitle}
              </h3>

              {sentSuccess && (
                <div className="bg-[#2A1118] text-[#FAF6F0] px-4 py-3 text-sm">
                  {t.contact.formSuccess}
                </div>
              )}

              {sendError && (
                <div className="bg-[#7A2438]/10 border border-[#7A2438] text-[#7A2438] px-4 py-3 text-sm">
                  {sendError}
                </div>
              )}

              <form onSubmit={handleInquiry} className="space-y-4">
                <label className="flex flex-col gap-1 text-xs font-semibold text-[#2A1118]">
                  <span>{t.contact.formName} *</span>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="border border-[#2A1118]/20 bg-white px-3.5 py-2.5 text-sm font-normal"
                  />
                </label>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="flex flex-col gap-1 text-xs font-semibold text-[#2A1118]">
                    <span>{t.contact.formPhone}</span>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+1 (212) 555-0100"
                      className="border border-[#2A1118]/20 bg-white px-3.5 py-2.5 text-sm font-normal tabular-nums"
                    />
                  </label>
                  <label className="flex flex-col gap-1 text-xs font-semibold text-[#2A1118]">
                    <span>{t.contact.formEmail}</span>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="border border-[#2A1118]/20 bg-white px-3.5 py-2.5 text-sm font-normal"
                    />
                  </label>
                </div>

                <label className="flex flex-col gap-1 text-xs font-semibold text-[#2A1118]">
                  <span>{t.contact.formSubject}</span>
                  <input
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="border border-[#2A1118]/20 bg-white px-3.5 py-2.5 text-sm font-normal"
                  />
                </label>

                <label className="flex flex-col gap-1 text-xs font-semibold text-[#2A1118]">
                  <span>{t.contact.formMessage} *</span>
                  <textarea
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="border border-[#2A1118]/20 bg-white px-3.5 py-2.5 text-sm font-normal resize-none"
                  />
                </label>

                <button
                  type="submit"
                  disabled={sending}
                  className="w-full py-3 bg-[#2A1118] hover:bg-[#3B1822] disabled:opacity-60 text-[#FAF6F0] text-sm font-semibold inline-flex items-center justify-center gap-2 cursor-pointer transition-colors"
                >
                  <Send className="w-4 h-4 text-[#E8B86D]" />
                  <span>{t.contact.formSubmit}</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
