import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Calendar, CheckCircle2, Clock, MapPin } from 'lucide-react';
import { Footer } from '../components/Footer';
import { Navbar } from '../components/Navbar';
import { ProviderAvatar } from '../components/ProviderCard';
import { EmptyState, ErrorState } from '../components/StateFeedback';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { sahulatApi } from '../services/api';
import { Booking, Provider } from '../types/sahulat';

const TIME_SLOTS: Booking['timeSlot'][] = ['9:00 AM', '11:00 AM', '2:00 PM', '5:00 PM'];

export const BookingPage: React.FC = () => {
  const { providerId } = useParams<{ providerId: string }>();
  const { user } = useAuth();
  const { t, isUrdu } = useLanguage();
  const navigate = useNavigate();

  const [provider, setProvider] = useState<Provider | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [date, setDate] = useState(() => {
    const tomorrow = new Date(Date.now() + 86400000);
    return tomorrow.toISOString().split('T')[0];
  });
  const [timeSlot, setTimeSlot] = useState<Booking['timeSlot']>('11:00 AM');
  const [area, setArea] = useState('DHA Phase 5');
  const [address, setAddress] = useState('');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [createdBooking, setCreatedBooking] = useState<Booking | null>(null);

  useEffect(() => {
    const load = async () => {
      if (!providerId) return;
      try {
        setLoading(true);
        const data = await sahulatApi.getProviderById(providerId);
        setProvider(data);
        if (data) {
          setArea(data.area.split('&')[0].trim());
        }
      } catch {
        setError('Unable to load booking details.');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [providerId]);

  const handleConfirm = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!provider) return;

    if (!address.trim() || address.trim().length < 8) {
      setFormError('Please enter your complete street/house address.');
      return;
    }

    setFormError(null);
    setSubmitting(true);

    try {
      if (!user) {
        navigate('/login', { state: { from: `/book/${providerId}` } });
        return;
      }
      const activeUser = user;
      const created = await sahulatApi.createBooking({
        customerId: activeUser.id,
        customerName: activeUser.name,
        customerPhone: activeUser.phone,
        provider,
        area: area.trim() || provider.area,
        address: address.trim(),
        date,
        timeSlot,
        notes: notes.trim() || 'Standard service inspection and work.',
      });
      setCreatedBooking(created);
    } catch (err) {
      setFormError(err instanceof Error ? err.message : 'Could not confirm booking. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-sahulat-pattern flex flex-col">
      <Navbar />

      <main className="flex-1 max-w-[1100px] w-full mx-auto px-4 sm:px-6 py-10 pb-24 md:pb-12">
        {loading ? (
          <div className="clay-card p-10 animate-pulse h-96" />
        ) : error ? (
          <ErrorState message={error} />
        ) : !provider ? (
          <EmptyState
            title="Provider Not Found"
            description="Please choose an available verified specialist first."
            actionLabel={t.providers.viewAll}
            onAction={() => navigate('/providers')}
          />
        ) : createdBooking ? (
          <div className="clay-card p-8 sm:p-12 max-w-2xl mx-auto text-center space-y-6">
            <div className="w-16 h-16 rounded-full bg-[#0A2E1F] text-[#FFC857] flex items-center justify-center mx-auto shadow-lg">
              <CheckCircle2 className="w-9 h-9" />
            </div>
            <div>
              <h1 className="text-3xl font-extrabold text-[#0A2E1F]">{t.booking.successTitle}</h1>
              <p className="text-sm sm:text-base text-[#0A2E1F]/75 mt-2">{t.booking.successDesc}</p>
            </div>

            <div className="p-5 rounded-3xl bg-[#FFF9EF] border border-[#0A2E1F]/10 inline-block min-w-[260px]">
              <p className="text-xs font-semibold text-[#0A2E1F]/60">{t.booking.trackingLabel}</p>
              <p className="text-2xl font-mono font-extrabold text-[#FF6B35] mt-1 tracking-wider">
                {createdBooking.trackingNumber}
              </p>
              <p className="text-xs text-[#0A2E1F]/70 mt-2">
                {createdBooking.date} · {createdBooking.timeSlot}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <Link
                to={`/track/${createdBooking.trackingNumber}`}
                className="btn-saffron px-6 py-3 rounded-full text-sm font-bold"
              >
                {t.booking.trackOrderBtn}
              </Link>
              <Link
                to="/dashboard/customer"
                className="px-6 py-3 rounded-full bg-[#0A2E1F] text-[#FFF8EC] text-sm font-bold hover:bg-[#134631] transition-colors"
              >
                {t.booking.goDashboardBtn}
              </Link>
            </div>
          </div>
        ) : (
          <div>
            <div className="mb-8">
              <h1 className="text-3xl font-extrabold text-[#0A2E1F] tracking-tight">
                {t.booking.title}
              </h1>
              <p className="text-sm sm:text-base text-[#0A2E1F]/70 mt-1">{t.booking.subtitle}</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Booking Form */}
              <form onSubmit={handleConfirm} className="lg:col-span-7 clay-card p-6 sm:p-8 space-y-6">
                {formError && (
                  <div className="px-4 py-3 rounded-2xl bg-red-50 border border-red-200 text-xs font-semibold text-red-700">
                    {formError}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="flex items-center gap-2 text-xs font-bold text-[#0A2E1F] mb-2">
                      <Calendar className="w-4 h-4 text-[#FF6B35]" />
                      <span>{t.booking.selectDate}</span>
                    </label>
                    <input
                      type="date"
                      value={date}
                      min={new Date().toISOString().split('T')[0]}
                      onChange={(e) => setDate(e.target.value)}
                      className="neu-input w-full rounded-2xl px-4 py-3 text-sm text-[#0A2E1F]"
                    />
                  </div>

                  <div>
                    <label className="flex items-center gap-2 text-xs font-bold text-[#0A2E1F] mb-2">
                      <MapPin className="w-4 h-4 text-[#FF6B35]" />
                      <span>{t.booking.areaLabel}</span>
                    </label>
                    <input
                      type="text"
                      value={area}
                      onChange={(e) => setArea(e.target.value)}
                      placeholder="DHA Phase 5 / F-10"
                      className="neu-input w-full rounded-2xl px-4 py-3 text-sm text-[#0A2E1F]"
                    />
                  </div>
                </div>

                {/* Time Slot Pills */}
                <div>
                  <label className="flex items-center gap-2 text-xs font-bold text-[#0A2E1F] mb-2.5">
                    <Clock className="w-4 h-4 text-[#FF6B35]" />
                    <span>{t.booking.selectTime}</span>
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    {TIME_SLOTS.map((slot) => {
                      const active = timeSlot === slot;
                      return (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setTimeSlot(slot)}
                          className={`py-3 px-3 rounded-full text-xs font-bold transition-all cursor-pointer tabular-nums ${
                            active
                              ? 'bg-[#0A2E1F] text-[#FFC857] shadow-[0_8px_18px_rgba(10,46,31,0.2)]'
                              : 'bg-[#FFF9EF] text-[#0A2E1F]/80 border border-[#0A2E1F]/10 hover:border-[#FF6B35]'
                          }`}
                        >
                          {slot}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#0A2E1F] mb-2">
                    {t.booking.addressLabel}
                  </label>
                  <input
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder={`House 14-A, Street 7, ${area}, ${provider.city}`}
                    className="neu-input w-full rounded-2xl px-4 py-3 text-sm text-[#0A2E1F]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#0A2E1F] mb-2">
                    {t.booking.notesLabel}
                  </label>
                  <textarea
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Describe the issue, floor/apartment access, or preferred instructions..."
                    className="neu-input w-full rounded-2xl px-4 py-3 text-sm text-[#0A2E1F]"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="btn-saffron w-full py-4 rounded-full text-sm font-bold cursor-pointer disabled:opacity-60"
                >
                  {submitting ? 'Confirming...' : t.booking.confirmBtn}
                </button>
              </form>

              {/* Price Summary Card */}
              <aside className="lg:col-span-5 clay-forest p-6 sm:p-8 text-[#FFF8EC] space-y-6">
                <h2 className="text-lg font-extrabold text-[#FFC857]">{t.booking.summaryTitle}</h2>

                <div className="flex items-center gap-4 pb-5 border-b border-white/12">
                  <ProviderAvatar provider={provider} sizeClass="w-16 h-16" />
                  <div className="min-w-0">
                    <p className="font-bold text-white truncate">
                      {isUrdu ? provider.nameUr : provider.name}
                    </p>
                    <p className="text-xs text-[#FFF8EC]/70 truncate">
                      {isUrdu ? provider.specialtyUr : provider.specialty}
                    </p>
                    <p className="text-xs text-[#FFC857] mt-1">{provider.city}</p>
                  </div>
                </div>

                <div className="space-y-3 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-[#FFF8EC]/75">{t.booking.serviceCharge}</span>
                    <span className="font-bold tabular-nums">
                      PKR {provider.pricePkr.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[#FFF8EC]/75">{t.booking.visitFee}</span>
                    <span className="font-bold tabular-nums">
                      PKR {provider.visitFeePkr.toLocaleString()}
                    </span>
                  </div>
                  <div className="pt-3 border-t border-white/15 flex items-center justify-between text-base">
                    <span className="font-bold">{t.booking.totalEstimate}</span>
                    <span className="text-2xl font-extrabold text-[#FFC857] tabular-nums">
                      PKR {(provider.pricePkr + provider.visitFeePkr).toLocaleString()}
                    </span>
                  </div>
                </div>

                <p className="text-xs text-[#FFF8EC]/70 leading-relaxed bg-white/8 p-4 rounded-2xl border border-white/10">
                  {t.booking.payNote}
                </p>
              </aside>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
};
