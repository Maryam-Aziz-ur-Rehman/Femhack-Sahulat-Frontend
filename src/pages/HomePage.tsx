import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  ArrowRight,
  BadgeCheck,
  BookOpen,
  Briefcase,
  Calendar,
  CheckCircle2,
  Clock,
  Droplets,
  FileCheck2,
  Headphones,
  LayoutDashboard,
  MapPin,
  Search,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  UserCheck,
  Users,
  Wind,
  Zap,
} from 'lucide-react';
import { Footer } from '../components/Footer';
import { Navbar } from '../components/Navbar';
import { ProviderCard } from '../components/ProviderCard';
import { ErrorState, ProviderGridSkeleton } from '../components/StateFeedback';
import { useLanguage } from '../context/LanguageContext';
import { ASSET_IMAGES } from '../data/seedData';
import { sahulatApi } from '../services/api';
import { Provider, ServiceCategory } from '../types/sahulat';

const CATEGORY_ITEMS: Array<{
  key: ServiceCategory;
  icon: React.ComponentType<{ className?: string }>;
  iconBg: string;
}> = [
  { key: 'cleaning', icon: Sparkles, iconBg: 'bg-[#F0B43A]/20 text-[#0D3B28]' },
  { key: 'plumbing', icon: Droplets, iconBg: 'bg-[#F26422]/15 text-[#F26422]' },
  { key: 'electrical', icon: Zap, iconBg: 'bg-[#F0B43A]/25 text-[#9A5B00]' },
  { key: 'ac', icon: Wind, iconBg: 'bg-[#0D3B28]/10 text-[#0D3B28]' },
  { key: 'doctor', icon: Stethoscope, iconBg: 'bg-[#17593C]/12 text-[#17593C]' },
  { key: 'tutoring', icon: BookOpen, iconBg: 'bg-[#F26422]/12 text-[#0D3B28]' },
];

export const HomePage: React.FC = () => {
  const { t, isUrdu } = useLanguage();
  const navigate = useNavigate();

  const [selectedService, setSelectedService] = useState('');
  const [selectedCity, setSelectedCity] = useState('');
  const [providers, setProviders] = useState<Provider[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadProviders = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await sahulatApi.getProviders();
      setProviders(data.filter((p) => p.verified));
    } catch {
      setError('Could not load verified specialists.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProviders();
  }, []);

  const handleHeroSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (selectedService) params.set('category', selectedService);
    if (selectedCity) params.set('city', selectedCity);
    navigate(`/providers${params.toString() ? `?${params.toString()}` : ''}`);
  };

  return (
    <div className="min-h-screen bg-sahulat-pattern flex flex-col relative overflow-x-clip">
      <Navbar />

      <main className="flex-1">
        {/* HERO SPLIT SECTION */}
        <section className="relative max-w-[1220px] mx-auto px-4 sm:px-6 pt-10 pb-14 lg:pt-14 lg:pb-20">
          {/* Delicate botanical side motif */}
          <svg
            aria-hidden="true"
            viewBox="0 0 120 260"
            className="hidden xl:block pointer-events-none absolute -start-14 top-12 w-24 h-52 opacity-25 text-[#0D3B28]"
          >
            <path
              d="M20 240 C35 190, 15 140, 45 95 C60 72, 42 35, 70 15"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            />
            <circle cx="48" cy="92" r="14" fill="#F26422" fillOpacity="0.45" />
            <circle cx="72" cy="48" r="10" fill="#F0B43A" fillOpacity="0.55" />
            <ellipse cx="26" cy="145" rx="16" ry="7" transform="rotate(-30 26 145)" fill="currentColor" fillOpacity="0.35" />
          </svg>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-center">
            {/* Left Copy & Structured Search Bar */}
            <div className="lg:col-span-7 space-y-6">
              <p className="text-xs sm:text-sm font-bold text-[#0D3B28]/75 tracking-wide">
                {t.hero.badge}
              </p>

              <h1
                className="text-4xl sm:text-5xl lg:text-[56px] font-extrabold text-[#0D2B1D] leading-[1.12] tracking-tight"
                style={{ textWrap: 'balance' }}
              >
                {t.hero.headlineLine1}{' '}
                <span className="text-[#F26422] block sm:inline">{t.hero.headlineAccent}</span>
              </h1>

              <p className="text-base sm:text-lg text-[#53685E] max-w-xl leading-relaxed">
                {t.hero.subtitle}
              </p>

              {/* Elevated White Search Capsule */}
              <form
                onSubmit={handleHeroSearch}
                className="clay-card p-2.5 rounded-[28px] sm:rounded-full flex flex-col sm:flex-row items-stretch sm:items-center gap-2 max-w-2xl"
              >
                <div className="flex items-center gap-2.5 px-4 py-2 flex-1 min-w-0">
                  <Search className="w-4 h-4 text-[#F26422] shrink-0" />
                  <select
                    value={selectedService}
                    onChange={(e) => setSelectedService(e.target.value)}
                    aria-label={t.hero.servicePlaceholder}
                    className="w-full bg-transparent text-sm font-medium text-[#0D2B1D] focus:outline-none cursor-pointer"
                  >
                    <option value="">{t.hero.servicePlaceholder}</option>
                    <option value="cleaning">{t.categories.cleaning}</option>
                    <option value="plumbing">{t.categories.plumbing}</option>
                    <option value="electrical">{t.categories.electrical}</option>
                    <option value="ac">{t.categories.ac}</option>
                    <option value="doctor">{t.categories.doctor}</option>
                    <option value="tutoring">{t.categories.tutoring}</option>
                  </select>
                </div>

                <div className="hidden sm:block h-7 w-px bg-[#0D3B28]/12" />

                <div className="flex items-center gap-2 px-4 py-2 sm:w-44">
                  <MapPin className="w-4 h-4 text-[#0D3B28]/60 shrink-0" />
                  <select
                    value={selectedCity}
                    onChange={(e) => setSelectedCity(e.target.value)}
                    aria-label={t.hero.cityPlaceholder}
                    className="w-full bg-transparent text-sm font-medium text-[#0D2B1D] focus:outline-none cursor-pointer"
                  >
                    <option value="">{t.hero.cityPlaceholder}</option>
                    <option value="Lahore">Lahore</option>
                    <option value="Karachi">Karachi</option>
                    <option value="Islamabad">Islamabad</option>
                    <option value="Rawalpindi">Rawalpindi</option>
                    <option value="Multan">Multan</option>
                  </select>
                </div>

                <button
                  type="submit"
                  className="btn-saffron px-7 py-3.5 rounded-full text-sm font-bold whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {t.hero.searchBtn}
                </button>
              </form>

              {/* Clean 4-item Trust Strip */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 text-xs font-semibold text-[#0D2B1D]/80">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#0D3B28] shrink-0" />
                  <span className="truncate">{t.hero.trust1}</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#F26422] shrink-0" />
                  <span className="truncate">{t.hero.trust2}</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-[#0D3B28] shrink-0" />
                  <span className="truncate">{t.hero.trust3}</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Headphones className="w-4 h-4 text-[#F26422] shrink-0" />
                  <span className="truncate">{t.hero.trust4}</span>
                </span>
              </div>
            </div>

            {/* Right Deep Emerald Technician Visual + Verified Seal + 3 Easy Steps Floating Card */}
            <div className="lg:col-span-5 relative">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }}
                className="relative rounded-[32px] bg-[#0D3B28] overflow-hidden shadow-[0_28px_56px_-16px_rgba(13,59,40,0.38)] min-h-[410px] sm:min-h-[450px]"
              >
                <img
                  src={ASSET_IMAGES.electrician}
                  alt="Verified Sahulat Technician"
                  referrerPolicy="no-referrer"
                  className="w-full h-[450px] object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#09291C]/85 via-transparent to-[#09291C]/15" />

                {/* Circular Gold Verified Stamp */}
                <div className="absolute top-5 end-5 w-24 h-24 rounded-full bg-[#09291C]/90 border-2 border-[#F0B43A] text-[#F0B43A] flex flex-col items-center justify-center text-center p-2 shadow-xl">
                  <BadgeCheck className="w-6 h-6 mb-0.5" />
                  <span className="text-[10px] font-extrabold tracking-wider">
                    {t.hero.verifiedSeal}
                  </span>
                </div>

                {/* Floating Book in 3 Easy Steps Card */}
                <div className="absolute bottom-5 start-5 end-5 sm:end-auto sm:w-64 rounded-[22px] bg-[#09291C]/95 backdrop-blur-md border border-white/15 p-5 text-[#FAF7F2] shadow-2xl">
                  <p className="text-sm font-extrabold text-white mb-3">{t.hero.stepsBoxTitle}</p>
                  <ol className="space-y-2.5 text-xs">
                    {[t.hero.stepBox1, t.hero.stepBox2, t.hero.stepBox3].map((stepLabel, idx) => (
                      <li key={idx} className="flex items-center gap-2.5">
                        <span className="w-5 h-5 rounded-full bg-[#F0B43A] text-[#0D2B1D] font-extrabold text-[11px] flex items-center justify-center shrink-0 tabular-nums">
                          {idx + 1}
                        </span>
                        <span className="font-medium text-[#FAF7F2]/90">{stepLabel}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* POPULAR SERVICES */}
        <section className="max-w-[1220px] mx-auto px-4 sm:px-6 py-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0D2B1D] tracking-tight">
                {t.categories.title}
              </h2>
              <p className="text-sm sm:text-base text-[#53685E] mt-1">{t.categories.subtitle}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-5">
            {CATEGORY_ITEMS.map(({ key, icon: Icon, iconBg }) => (
              <button
                key={key}
                type="button"
                onClick={() => navigate(`/providers?category=${key}`)}
                className="group clay-card clay-card-hover p-5 flex flex-col items-center text-center gap-3.5 cursor-pointer"
              >
                <div
                  className={`w-16 h-16 rounded-2xl flex items-center justify-center transition-transform duration-200 group-hover:scale-105 ${iconBg}`}
                >
                  <Icon className="w-8 h-8" />
                </div>
                <span className="text-sm font-bold text-[#0D2B1D] whitespace-nowrap">
                  {t.categories[key]}
                </span>
              </button>
            ))}
          </div>

          <div className="mt-8 flex justify-center">
            <Link
              to="/providers"
              className="px-7 py-3 rounded-full bg-[#0D3B28] hover:bg-[#09291C] text-white text-xs sm:text-sm font-bold transition-colors shadow-md"
            >
              {t.categories.viewAllBtn}
            </Link>
          </div>
        </section>

        {/* HOW SAHULAT WORKS (4 Clean Steps) */}
        <section className="max-w-[1220px] mx-auto px-4 sm:px-6 py-12">
          <div className="mb-8">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0D2B1D] tracking-tight">
              {t.howItWorks.title}
            </h2>
            <p className="text-sm sm:text-base text-[#53685E] mt-1">{t.howItWorks.subtitle}</p>
          </div>

          <div className="clay-card p-6 sm:p-10">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 relative">
              {[
                { title: t.howItWorks.step1Title, desc: t.howItWorks.step1Desc, icon: Search },
                { title: t.howItWorks.step2Title, desc: t.howItWorks.step2Desc, icon: UserCheck },
                { title: t.howItWorks.step3Title, desc: t.howItWorks.step3Desc, icon: Calendar },
                { title: t.howItWorks.step4Title, desc: t.howItWorks.step4Desc, icon: CheckCircle2 },
              ].map((step, idx) => {
                const Icon = step.icon;
                return (
                  <div key={idx} className="flex flex-col items-center text-center gap-3 relative">
                    <div className="relative">
                      <div className="w-16 h-16 rounded-full bg-[#FAF7F2] border border-[#0D3B28]/12 flex items-center justify-center text-[#0D3B28]">
                        <Icon className="w-7 h-7" />
                      </div>
                      <span className="absolute -top-1 -start-1 w-6 h-6 rounded-full bg-[#0D3B28] text-[#F0B43A] text-xs font-extrabold flex items-center justify-center tabular-nums">
                        {idx + 1}
                      </span>
                    </div>
                    <h3 className="text-base font-extrabold text-[#0D2B1D] mt-1">{step.title}</h3>
                    <p className="text-xs sm:text-sm text-[#53685E] leading-relaxed max-w-[220px]">
                      {step.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* TOP PROFESSIONALS */}
        <section className="max-w-[1220px] mx-auto px-4 sm:px-6 py-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0D2B1D] tracking-tight">
                {t.providers.topTitle}
              </h2>
              <p className="text-sm sm:text-base text-[#53685E] mt-1">{t.providers.topSubtitle}</p>
            </div>

            <Link
              to="/providers"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#F26422] hover:text-[#0D3B28] transition-colors whitespace-nowrap shrink-0"
            >
              <span>{t.providers.viewAll}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {loading ? (
            <ProviderGridSkeleton count={6} />
          ) : error ? (
            <ErrorState message={error} onRetry={loadProviders} />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {providers.slice(0, 6).map((provider) => (
                <ProviderCard key={provider.id} provider={provider} />
              ))}
            </div>
          )}
        </section>

        {/* BOARD & EDUCATIONAL DOCUMENT SAHULAT HIGHLIGHT */}
        <section className="max-w-[1220px] mx-auto px-4 sm:px-6 py-10">
          <div className="clay-card p-7 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-bold text-[#F26422]">
                <FileCheck2 className="w-4 h-4" />
                <span>{t.boardSection.eyebrow}</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0D2B1D] tracking-tight">
                {t.boardSection.title}
              </h2>
              <p className="text-sm sm:text-base text-[#53685E] leading-relaxed">
                {t.boardSection.subtitle}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                to="/board-sahulat"
                className="btn-saffron px-6 py-3.5 rounded-full text-sm font-bold whitespace-nowrap"
              >
                {t.boardSection.ctaPrimary}
              </Link>
              <Link
                to="/faqs"
                className="px-6 py-3.5 rounded-full bg-[#FAF7F2] border border-[#0D3B28]/15 text-sm font-bold text-[#0D2B1D] hover:bg-[#F3EDE3] transition-colors whitespace-nowrap"
              >
                {t.boardSection.ctaSecondary}
              </Link>
            </div>
          </div>
        </section>

        {/* READY TO BOOK BANNER */}
        <section className="max-w-[1220px] mx-auto px-4 sm:px-6 py-10">
          <div className="clay-forest overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-7 p-8 sm:p-12 flex flex-col justify-center space-y-4">
              <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
                {t.banner.title}
              </h2>
              <p className="text-sm sm:text-base text-[#FAF7F2]/80 max-w-lg leading-relaxed">
                {t.banner.subtitle}
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  to="/providers"
                  className="btn-saffron px-7 py-3.5 rounded-full text-sm font-bold inline-flex items-center gap-2"
                >
                  <span>{t.banner.cta}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/faqs"
                  className="px-6 py-3.5 rounded-full bg-white/10 hover:bg-white/20 text-[#FAF7F2] text-sm font-semibold transition-colors"
                >
                  {t.banner.askFaq}
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 relative min-h-[220px]">
              <img
                src={ASSET_IMAGES.homeShowcase}
                alt="Modern Pakistani Home Interior"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover lg:absolute inset-0"
              />
              <div
                className={`absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-[#09291C] via-[#09291C]/40 to-transparent ${
                  isUrdu ? 'lg:bg-gradient-to-l' : ''
                }`}
              />
            </div>
          </div>
        </section>

        {/* MANAGE EVERYTHING IN ONE PLACE (3 Role Portals) */}
        <section className="max-w-[1220px] mx-auto px-4 sm:px-6 py-12">
          <div className="mb-8">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0D2B1D] tracking-tight">
              {t.portals.title}
            </h2>
            <p className="text-sm sm:text-base text-[#53685E] mt-1">{t.portals.subtitle}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                to: '/dashboard/customer',
                icon: LayoutDashboard,
                title: t.portals.customerTitle,
                desc: t.portals.customerDesc,
              },
              {
                to: '/dashboard/provider',
                icon: Briefcase,
                title: t.portals.providerTitle,
                desc: t.portals.providerDesc,
              },
              {
                to: '/dashboard/admin',
                icon: Users,
                title: t.portals.adminTitle,
                desc: t.portals.adminDesc,
              },
            ].map((portal) => {
              const Icon = portal.icon;
              return (
                <Link
                  key={portal.to}
                  to={portal.to}
                  className="clay-card clay-card-hover p-6 sm:p-7 flex flex-col justify-between gap-5"
                >
                  <div className="space-y-3">
                    <div className="w-11 h-11 rounded-2xl bg-[#0D3B28] text-[#F0B43A] flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-lg font-extrabold text-[#0D2B1D]">{portal.title}</h3>
                    <p className="text-sm text-[#53685E] leading-relaxed">{portal.desc}</p>
                  </div>

                  <span className="inline-flex items-center gap-2 text-xs font-bold text-[#F26422]">
                    <span>{t.portals.explore}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </Link>
              );
            })}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};
