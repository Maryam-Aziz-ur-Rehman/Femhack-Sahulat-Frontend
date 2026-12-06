import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { QRCodeSVG } from 'qrcode.react';
import { Compass, Lock, Search } from 'lucide-react';
import { BookingTimeline } from '../components/BookingTimeline';
import { Footer } from '../components/Footer';
import { Navbar } from '../components/Navbar';
import { EmptyState, ErrorState } from '../components/StateFeedback';
import { useLanguage } from '../context/LanguageContext';
import { sahulatApi } from '../services/api';
import { PublicTrackingInfo } from '../types/sahulat';

const SAMPLE_CODES = ['SH-2026-0001', 'SH-2026-0002', 'SH-2026-0003', 'SH-2026-0004'];

export const TrackPage: React.FC = () => {
  const { trackingNumber } = useParams<{ trackingNumber: string }>();
  const navigate = useNavigate();
  const { t } = useLanguage();

  const [codeInput, setCodeInput] = useState(trackingNumber || 'SH-2026-0001');
  const [info, setInfo] = useState<PublicTrackingInfo | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const lookup = async (targetCode: string) => {
    try {
      setLoading(true);
      setError(null);
      const result = await sahulatApi.trackBookingPublic(targetCode);
      setInfo(result);
    } catch {
      setError('Unable to retrieve tracking record.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const activeCode = trackingNumber || 'SH-2026-0001';
    setCodeInput(activeCode);
    lookup(activeCode);
  }, [trackingNumber]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = codeInput.trim().toUpperCase();
    if (!cleaned) return;
    navigate(`/track/${cleaned}`);
  };

  const shareUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}/track/${info?.trackingNumber || codeInput}`
      : `https://sahulat.pk/track/${codeInput}`;

  return (
    <div className="min-h-screen bg-sahulat-pattern flex flex-col">
      <Navbar />

      <main className="flex-1 max-w-[980px] w-full mx-auto px-4 sm:px-6 py-10 pb-24 md:pb-12">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <div className="w-12 h-12 rounded-2xl bg-[#0A2E1F] text-[#FFC857] flex items-center justify-center mx-auto mb-4">
            <Compass className="w-6 h-6" />
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0A2E1F] tracking-tight">
            {t.tracking.title}
          </h1>
          <p className="text-sm sm:text-base text-[#0A2E1F]/70 mt-2">{t.tracking.subtitle}</p>
        </div>

        {/* Tracking Search Form */}
        <form
          onSubmit={handleSubmit}
          className="clay-card p-2 rounded-full flex items-center gap-2 max-w-xl mx-auto mb-4"
        >
          <Search className="w-5 h-5 text-[#FF6B35] ms-4 shrink-0" />
          <input
            type="text"
            value={codeInput}
            onChange={(e) => setCodeInput(e.target.value)}
            placeholder={t.tracking.placeholder}
            className="flex-1 bg-transparent px-2 py-2.5 text-sm font-mono font-semibold text-[#0A2E1F] uppercase focus:outline-none"
          />
          <button
            type="submit"
            className="btn-saffron px-6 py-3 rounded-full text-xs sm:text-sm font-bold whitespace-nowrap shrink-0 cursor-pointer"
          >
            {t.tracking.searchBtn}
          </button>
        </form>

        {/* Quick Sample Tracking Codes */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
          {SAMPLE_CODES.map((code) => (
            <button
              key={code}
              type="button"
              onClick={() => navigate(`/track/${code}`)}
              className={`px-3 py-1.5 rounded-full text-xs font-mono font-semibold transition-colors cursor-pointer ${
                codeInput.toUpperCase() === code
                  ? 'bg-[#0A2E1F] text-[#FFC857]'
                  : 'bg-[#F6EAD5] text-[#0A2E1F]/75 hover:bg-[#EDE0C6]'
              }`}
            >
              {code}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="clay-card p-10 animate-pulse h-80" />
        ) : error ? (
          <ErrorState message={error} onRetry={() => lookup(codeInput)} />
        ) : !info ? (
          <EmptyState title={t.tracking.notFoundTitle} description={t.tracking.notFoundDesc} />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
            {/* Limited Public Info + Timeline */}
            <div className="md:col-span-8 clay-card p-6 sm:p-8 space-y-6">
              <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-[#0A2E1F]/10">
                <div>
                  <span className="text-xs font-mono font-bold text-[#FF6B35]">
                    {info.trackingNumber}
                  </span>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-[#0A2E1F] mt-1">
                    {info.serviceTitle}
                  </h2>
                </div>
                <div className="text-end">
                  <span className="text-xs text-[#0A2E1F]/60 block">{t.tracking.statusLabel}</span>
                  <span className="text-base font-extrabold text-[#0A2E1F]">{info.status}</span>
                </div>
              </div>

              {/* Strictly Limited Public Info (No Phone, No Street Address) */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
                <div>
                  <p className="text-xs text-[#0A2E1F]/60">{t.tracking.providerLabel}</p>
                  <p className="font-bold text-[#0A2E1F] mt-0.5">{info.providerName}</p>
                </div>
                <div>
                  <p className="text-xs text-[#0A2E1F]/60">{t.tracking.serviceLabel}</p>
                  <p className="font-bold text-[#0A2E1F] mt-0.5 capitalize">
                    {t.categories[info.category]}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#0A2E1F]/60">{t.tracking.scheduleLabel}</p>
                  <p className="font-bold text-[#0A2E1F] mt-0.5 tabular-nums">
                    {info.scheduledDate} · {info.timeSlot}
                  </p>
                </div>
              </div>

              <div className="pt-2">
                <BookingTimeline status={info.status} timeline={info.timeline} />
              </div>

              <div className="flex items-center gap-2.5 p-3.5 rounded-2xl bg-[#F6EAD5]/70 text-xs text-[#0A2E1F]/75">
                <Lock className="w-4 h-4 text-[#0A2E1F] shrink-0" />
                <span>{t.tracking.privacyNotice}</span>
              </div>
            </div>

            {/* Scannable QR Code Card */}
            <aside className="md:col-span-4 clay-forest p-6 text-[#FFF8EC] flex flex-col items-center text-center space-y-4">
              <div className="bg-white p-4 rounded-3xl shadow-inner">
                <QRCodeSVG
                  value={shareUrl}
                  size={156}
                  bgColor="#FFFFFF"
                  fgColor="#0A2E1F"
                  level="M"
                />
              </div>
              <div>
                <h3 className="text-base font-bold text-[#FFC857]">{t.tracking.qrTitle}</h3>
                <p className="text-xs text-[#FFF8EC]/75 mt-1 leading-relaxed">{t.tracking.qrDesc}</p>
              </div>
              <p className="text-[11px] font-mono text-[#FFC857]/85">{info.trackingNumber}</p>
            </aside>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
};
