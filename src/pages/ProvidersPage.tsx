import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, Star } from 'lucide-react';
import { Footer } from '../components/Footer';
import { Navbar } from '../components/Navbar';
import { ProviderCard } from '../components/ProviderCard';
import { EmptyState, ErrorState, ProviderGridSkeleton } from '../components/StateFeedback';
import { useLanguage } from '../context/LanguageContext';
import { sahulatApi } from '../services/api';
import { Provider, ServiceCategory } from '../types/sahulat';

const CATEGORIES: Array<{ key: ServiceCategory | 'all' }> = [
  { key: 'all' },
  { key: 'cleaning' },
  { key: 'plumbing' },
  { key: 'electrical' },
  { key: 'ac' },
  { key: 'doctor' },
  { key: 'tutoring' },
];

export const ProvidersPage: React.FC = () => {
  const { t } = useLanguage();
  const [searchParams, setSearchParams] = useSearchParams();

  const [providers, setProviders] = useState<Provider[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [category, setCategory] = useState<string>(searchParams.get('category') || 'all');
  const [city, setCity] = useState<string>(searchParams.get('city') || '');
  const [maxPrice, setMaxPrice] = useState<number>(5000);
  const [minRating, setMinRating] = useState<number>(0);

  const loadData = async () => {
    try {
      setLoading(true);
      setError(null);
      const list = await sahulatApi.getProviders();
      setProviders(list.filter((p) => p.verificationStatus !== 'rejected'));
    } catch {
      setError('Unable to fetch service providers right now.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const filteredProviders = useMemo(() => {
    return providers.filter((p) => {
      if (category !== 'all' && p.category !== category) return false;
      if (city && p.city !== city) return false;
      if (p.pricePkr > maxPrice) return false;
      if (p.rating < minRating) return false;
      if (query.trim()) {
        const q = query.trim().toLowerCase();
        const hay = `${p.name} ${p.specialty} ${p.area} ${p.city} ${p.category}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [providers, category, city, maxPrice, minRating, query]);

  const handleReset = () => {
    setQuery('');
    setCategory('all');
    setCity('');
    setMaxPrice(5000);
    setMinRating(0);
    setSearchParams({});
  };

  return (
    <div className="min-h-screen bg-sahulat-pattern flex flex-col">
      <Navbar />

      <main className="flex-1 max-w-[1200px] w-full mx-auto px-4 sm:px-6 py-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0A2E1F] tracking-tight">
              {t.nav.providers}
            </h1>
            <p className="text-sm sm:text-base text-[#0A2E1F]/70 mt-1">
              {filteredProviders.length} specialists available across Pakistan
            </p>
          </div>

          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-[#FF6B35] absolute start-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.hero.servicePlaceholder}
              className="neu-input w-full rounded-full ps-10 pe-4 py-2.5 text-sm text-[#0A2E1F]"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Filters Sidebar */}
          <aside className="lg:col-span-3 clay-card p-6 space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 font-bold text-[#0A2E1F] text-sm">
                <SlidersHorizontal className="w-4 h-4 text-[#FF6B35]" />
                <span>{t.providers.filtersTitle}</span>
              </div>
              <button
                type="button"
                onClick={handleReset}
                className="text-xs font-semibold text-[#FF6B35] hover:underline cursor-pointer"
              >
                {t.providers.resetFilters}
              </button>
            </div>

            {/* Category */}
            <div>
              <p className="text-xs font-bold text-[#0A2E1F]/70 mb-2.5">Category</p>
              <div className="flex flex-wrap lg:flex-col gap-1.5">
                {CATEGORIES.map(({ key }) => {
                  const active = category === key;
                  const label = key === 'all' ? t.providers.allCategories : t.categories[key];
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setCategory(key)}
                      className={`text-start px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#0A2E1F] text-[#FFC857]'
                          : 'bg-[#FFF9EF] text-[#0A2E1F]/75 hover:bg-[#F6EAD5]'
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Area / City */}
            <div>
              <label className="block text-xs font-bold text-[#0A2E1F]/70 mb-2">
                City / Area
              </label>
              <select
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="neu-input w-full rounded-2xl px-3.5 py-2.5 text-xs font-semibold text-[#0A2E1F]"
              >
                <option value="">{t.providers.allCities}</option>
                <option value="Lahore">Lahore</option>
                <option value="Karachi">Karachi</option>
                <option value="Islamabad">Islamabad</option>
                <option value="Rawalpindi">Rawalpindi</option>
                <option value="Multan">Multan</option>
              </select>
            </div>

            {/* Max Price */}
            <div>
              <div className="flex items-center justify-between text-xs font-bold text-[#0A2E1F]/70 mb-2">
                <span>{t.providers.maxPrice}</span>
                <span className="font-mono text-[#FF6B35] tabular-nums">
                  PKR {maxPrice.toLocaleString()}
                </span>
              </div>
              <input
                type="range"
                min={1000}
                max={5000}
                step={250}
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full accent-[#FF6B35] cursor-pointer"
              />
            </div>

            {/* Minimum Rating */}
            <div>
              <p className="text-xs font-bold text-[#0A2E1F]/70 mb-2">{t.providers.minRating}</p>
              <div className="grid grid-cols-3 gap-2">
                {[0, 4.5, 4.8].map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setMinRating(r)}
                    className={`py-2 px-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1 cursor-pointer ${
                      minRating === r
                        ? 'bg-[#FF6B35] text-white'
                        : 'bg-[#FFF9EF] text-[#0A2E1F]/75 border border-[#0A2E1F]/10'
                    }`}
                  >
                    {r === 0 ? (
                      'All'
                    ) : (
                      <>
                        <Star className="w-3 h-3 fill-current" />
                        <span>{r}+</span>
                      </>
                    )}
                  </button>
                ))}
              </div>
            </div>
          </aside>

          {/* Provider Grid */}
          <div className="lg:col-span-9">
            {loading ? (
              <ProviderGridSkeleton count={6} />
            ) : error ? (
              <ErrorState message={error} onRetry={loadData} />
            ) : filteredProviders.length === 0 ? (
              <EmptyState
                title={t.providers.noResults}
                description={t.providers.noResultsDesc}
                actionLabel={t.providers.resetFilters}
                onAction={handleReset}
              />
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredProviders.map((provider) => (
                  <ProviderCard key={provider.id} provider={provider} />
                ))}
              </div>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};
