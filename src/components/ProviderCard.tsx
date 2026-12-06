import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { BadgeCheck, MapPin, Star } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { Provider } from '../types/sahulat';

interface ProviderCardProps {
  provider: Provider;
}

export const ProviderAvatar: React.FC<{
  provider: Provider;
  sizeClass?: string;
}> = ({ provider, sizeClass = 'w-20 h-20' }) => {
  const [imgError, setImgError] = useState(false);
  const initials = provider.name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase();

  if (!provider.photoUrl || imgError) {
    return (
      <div
        className={`${sizeClass} rounded-full bg-gradient-to-br from-[#0D3B28] to-[#17593C] text-[#F0B43A] flex items-center justify-center font-extrabold text-xl border-4 border-[#FAF7F2] shadow-md shrink-0`}
        aria-label={provider.name}
      >
        {initials}
      </div>
    );
  }

  return (
    <img
      src={provider.photoUrl}
      alt={provider.name}
      referrerPolicy="no-referrer"
      onError={() => setImgError(true)}
      className={`${sizeClass} rounded-full object-cover border-4 border-[#FAF7F2] shadow-md shrink-0`}
    />
  );
};

export const ProviderCard: React.FC<ProviderCardProps> = ({ provider }) => {
  const { isUrdu, t } = useLanguage();

  return (
    <article className="clay-card clay-card-hover p-6 flex flex-col justify-between gap-5">
      <div>
        <div className="flex items-start gap-4">
          <div className="relative shrink-0">
            <ProviderAvatar provider={provider} sizeClass="w-20 h-20" />
            {provider.verified && (
              <span
                title={t.providers.verified}
                className="absolute -bottom-1 -end-1 w-7 h-7 rounded-full bg-[#0D3B28] text-[#F0B43A] flex items-center justify-center border-2 border-white shadow-sm"
              >
                <BadgeCheck className="w-4 h-4 fill-[#F0B43A] text-[#0D3B28]" />
              </span>
            )}
          </div>

          <div className="min-w-0 flex-1">
            <h3 className="text-lg font-bold text-[#0D2B1D] leading-snug truncate">
              {isUrdu ? provider.nameUr : provider.name}
            </h3>
            <p className="text-sm text-[#53685E] mt-0.5 line-clamp-2">
              {isUrdu ? provider.specialtyUr : provider.specialty}
            </p>
            <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#53685E]">
              <span className="inline-flex items-center gap-1 font-semibold text-[#0D2B1D]">
                <Star className="w-3.5 h-3.5 fill-[#F0B43A] text-[#F0B43A]" />
                <span className="tabular-nums">{provider.rating.toFixed(1)}</span>
                <span className="font-normal text-[#53685E]">({provider.reviewCount})</span>
              </span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1">
                <MapPin className="w-3 h-3 text-[#F26422]" />
                {provider.city}
              </span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">
                {provider.experienceYears} {t.providers.yrsExp}
              </span>
            </div>
          </div>
        </div>

        <p className="mt-4 text-sm text-[#53685E] leading-relaxed line-clamp-2">
          {isUrdu ? provider.bioUr : provider.bio}
        </p>
      </div>

      <div className="pt-4 border-t border-[#0D3B28]/8 flex items-center justify-between gap-3">
        <div>
          <p className="text-[11px] font-medium text-[#53685E]">{t.providers.perVisit}</p>
          <p className="text-lg font-extrabold text-[#0D2B1D] tabular-nums">
            PKR {provider.pricePkr.toLocaleString()}
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <Link
            to={`/providers/${provider.id}`}
            className="px-3.5 py-2.5 rounded-full text-xs font-semibold text-[#0D3B28] bg-[#FAF7F2] border border-[#0D3B28]/12 hover:bg-[#F3EDE3] transition-colors whitespace-nowrap shrink-0"
          >
            {t.providers.viewProfile}
          </Link>
          <Link
            to={`/book/${provider.id}`}
            className="btn-saffron px-4 py-2.5 rounded-full text-xs font-semibold whitespace-nowrap shrink-0"
          >
            {t.providers.bookNow}
          </Link>
        </div>
      </div>
    </article>
  );
};
