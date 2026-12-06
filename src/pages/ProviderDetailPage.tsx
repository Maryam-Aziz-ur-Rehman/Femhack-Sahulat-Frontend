import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, BadgeCheck, CheckCircle2, MapPin, Shield, Star } from 'lucide-react';
import { Footer } from '../components/Footer';
import { Navbar } from '../components/Navbar';
import { ProviderAvatar } from '../components/ProviderCard';
import { EmptyState, ErrorState } from '../components/StateFeedback';
import { useLanguage } from '../context/LanguageContext';
import { sahulatApi } from '../services/api';
import { Provider } from '../types/sahulat';

export const ProviderDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { isUrdu, t } = useLanguage();

  const [provider, setProvider] = useState<Provider | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadProvider = async () => {
    if (!id) return;
    try {
      setLoading(true);
      setError(null);
      const data = await sahulatApi.getProviderById(id);
      setProvider(data);
    } catch {
      setError('Could not load specialist profile.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProvider();
  }, [id]);

  return (
    <div className="min-h-screen bg-sahulat-pattern flex flex-col">
      <Navbar />

      <main className="flex-1 max-w-[1120px] w-full mx-auto px-4 sm:px-6 py-8">
        <Link
          to="/providers"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#0A2E1F]/75 hover:text-[#0A2E1F] mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{t.nav.providers}</span>
        </Link>

        {loading ? (
          <div className="clay-card p-8 animate-pulse space-y-6">
            <div className="flex items-center gap-6">
              <div className="w-28 h-28 rounded-full bg-[#0A2E1F]/10" />
              <div className="space-y-3 flex-1">
                <div className="h-6 bg-[#0A2E1F]/12 rounded-full w-1/3" />
                <div className="h-4 bg-[#0A2E1F]/8 rounded-full w-1/2" />
              </div>
            </div>
            <div className="h-64 rounded-3xl bg-[#0A2E1F]/8" />
          </div>
        ) : error ? (
          <ErrorState message={error} onRetry={loadProvider} />
        ) : !provider ? (
          <EmptyState
            title="Specialist Not Found"
            description="This provider profile is unavailable or has been removed."
          />
        ) : (
          <div className="space-y-8">
            {/* Profile Header Card */}
            <section className="clay-card p-6 sm:p-10">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="flex flex-col sm:flex-row sm:items-center gap-6">
                  <div className="relative self-start">
                    <ProviderAvatar provider={provider} sizeClass="w-28 h-28" />
                    {provider.verified && (
                      <span className="absolute bottom-0 end-0 w-9 h-9 rounded-full bg-[#0A2E1F] text-[#FFC857] flex items-center justify-center border-2 border-[#FFF8EC] shadow-md">
                        <BadgeCheck className="w-5 h-5 fill-[#FFC857] text-[#0A2E1F]" />
                      </span>
                    )}
                  </div>

                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#17593C]">
                      <span>{t.categories[provider.category]}</span>
                      <span aria-hidden="true">·</span>
                      <span>
                        {provider.verified ? t.providers.verified : t.providers.pending}
                      </span>
                    </div>
                    <h1 className="text-2xl sm:text-4xl font-extrabold text-[#0A2E1F] tracking-tight">
                      {isUrdu ? provider.nameUr : provider.name}
                    </h1>
                    <p className="text-base text-[#0A2E1F]/75">
                      {isUrdu ? provider.specialtyUr : provider.specialty}
                    </p>

                    <div className="flex flex-wrap items-center gap-4 pt-1 text-sm text-[#0A2E1F]/75">
                      <span className="inline-flex items-center gap-1.5 font-bold text-[#0A2E1F]">
                        <Star className="w-4 h-4 fill-[#FFC857] text-[#FFC857]" />
                        <span className="tabular-nums">{provider.rating.toFixed(1)}</span>
                        <span className="font-normal text-[#0A2E1F]/60">
                          ({provider.reviewCount} reviews)
                        </span>
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="w-4 h-4 text-[#FF6B35]" />
                        {provider.area}, {provider.city}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums font-medium">
                        {provider.completedJobs} {t.providers.jobsDone}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Pricing & Book CTA */}
                <div className="p-5 rounded-[24px] bg-[#0A2E1F] text-[#FFF8EC] flex flex-col gap-3 min-w-[230px]">
                  <div>
                    <span className="text-xs text-[#FFC857]">{t.providers.perVisit}</span>
                    <p className="text-3xl font-extrabold tabular-nums mt-0.5">
                      PKR {provider.pricePkr.toLocaleString()}
                    </p>
                    <p className="text-xs text-[#FFF8EC]/70 mt-0.5 tabular-nums">
                      + PKR {provider.visitFeePkr.toLocaleString()} visit fee
                    </p>
                  </div>

                  <Link
                    to={`/book/${provider.id}`}
                    className="btn-saffron w-full py-3 px-5 rounded-full text-center text-sm font-bold"
                  >
                    {t.providers.bookNow}
                  </Link>
                </div>
              </div>
            </section>

            {/* Bio, Highlights & Showcase Image */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              <div className="lg:col-span-7 clay-card p-6 sm:p-8 space-y-6">
                <div>
                  <h2 className="text-xl font-extrabold text-[#0A2E1F] mb-2">About Specialist</h2>
                  <p className="text-sm sm:text-base text-[#0A2E1F]/80 leading-relaxed">
                    {isUrdu ? provider.bioUr : provider.bio}
                  </p>
                </div>

                <div>
                  <h3 className="text-sm font-bold text-[#0A2E1F] mb-3">
                    Verification & Guarantees
                  </h3>
                  <ul className="space-y-2.5">
                    {(isUrdu ? provider.highlightsUr : provider.highlights).map((item, idx) => (
                      <li key={idx} className="flex items-center gap-2.5 text-sm text-[#0A2E1F]/85">
                        <CheckCircle2 className="w-4 h-4 text-[#17593C] shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-[#0A2E1F]/10 flex items-center gap-3 text-xs text-[#0A2E1F]/70">
                  <Shield className="w-4 h-4 text-[#FF6B35]" />
                  <span>CNIC On File: {provider.cnicMasked} · Experience: {provider.experienceYears} years</span>
                </div>
              </div>

              <div className="lg:col-span-5 clay-card overflow-hidden p-3">
                <img
                  src={provider.showcaseImageUrl}
                  alt={`${provider.name} Home Service Environment`}
                  referrerPolicy="no-referrer"
                  className="w-full h-64 lg:h-full object-cover rounded-[22px]"
                />
              </div>
            </div>

            {/* Verified Customer Reviews */}
            <section className="clay-card p-6 sm:p-8">
              <h2 className="text-xl font-extrabold text-[#0A2E1F] mb-5">
                Verified Customer Reviews ({provider.reviews.length})
              </h2>

              {provider.reviews.length === 0 ? (
                <p className="text-sm text-[#0A2E1F]/65">
                  No reviews yet for this specialist. Be the first household to share feedback after booking.
                </p>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {provider.reviews.map((rev) => (
                    <div
                      key={rev.id}
                      className="p-5 rounded-[22px] bg-[#FFF9EF] border border-[#0A2E1F]/8 space-y-2.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-1 text-[#FFC857]">
                          {Array.from({ length: rev.rating }).map((_, idx) => (
                            <Star key={idx} className="w-3.5 h-3.5 fill-[#FFC857]" />
                          ))}
                        </div>
                        <span className="text-xs text-[#0A2E1F]/55">{rev.date}</span>
                      </div>
                      <p className="text-sm text-[#0A2E1F]/85 leading-relaxed">
                        {isUrdu ? rev.commentUr : rev.comment}
                      </p>
                      <div className="text-xs text-[#0A2E1F]/65 pt-1">
                        <span className="font-bold text-[#0A2E1F]">{rev.authorName}</span>
                        <span> · {rev.authorArea} · {rev.serviceTitle}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
};
