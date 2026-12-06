import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

export const Footer: React.FC = () => {
  const { t } = useLanguage();

  return (
    <footer className="mt-20 bg-[#09291C] text-[#FAF7F2] rounded-t-[36px] overflow-hidden pb-20 lg:pb-10">
      <div className="truck-art-divider" />
      <div className="max-w-[1220px] mx-auto px-4 sm:px-6 pt-14 pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-10 border-b border-white/10">
          <div>
            <Link to="/" className="inline-flex items-center gap-2.5 text-2xl font-extrabold tracking-tight text-[#F0B43A]">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[#F26422] text-white text-sm font-extrabold">
                S
              </span>
              <span>{t.brand}</span>
            </Link>
            <p className="text-sm text-[#FAF7F2]/75 mt-3 max-w-xs leading-relaxed">
              {t.footer.tagline}
            </p>
            <p className="text-xs text-[#F0B43A]/90 mt-4">{t.footer.cities}</p>
          </div>

          <div className="flex flex-col gap-2.5 text-sm">
            <span className="text-xs font-bold text-[#F0B43A] mb-1">
              {t.footer.servicesHeading}
            </span>
            <Link to="/providers?category=cleaning" className="text-[#FAF7F2]/75 hover:text-white transition-colors">
              {t.categories.cleaning}
            </Link>
            <Link to="/providers?category=plumbing" className="text-[#FAF7F2]/75 hover:text-white transition-colors">
              {t.categories.plumbing}
            </Link>
            <Link to="/providers?category=electrical" className="text-[#FAF7F2]/75 hover:text-white transition-colors">
              {t.categories.electrical}
            </Link>
            <Link to="/providers?category=ac" className="text-[#FAF7F2]/75 hover:text-white transition-colors">
              {t.categories.ac}
            </Link>
            <Link to="/providers?category=doctor" className="text-[#FAF7F2]/75 hover:text-white transition-colors">
              {t.categories.doctor}
            </Link>
          </div>

          <div className="flex flex-col gap-2.5 text-sm">
            <span className="text-xs font-bold text-[#F0B43A] mb-1">
              {t.footer.companyHeading}
            </span>
            <Link to="/board-sahulat" className="text-[#FAF7F2]/75 hover:text-white transition-colors">
              {t.nav.boardDocs}
            </Link>
            <Link to="/become-a-pro" className="text-[#FAF7F2]/75 hover:text-white transition-colors">
              {t.nav.becomePro}
            </Link>
            <Link to="/about" className="text-[#FAF7F2]/75 hover:text-white transition-colors">
              {t.nav.about}
            </Link>
            <Link to="/dashboard/customer" className="text-[#FAF7F2]/75 hover:text-white transition-colors">
              {t.portals.customerTitle}
            </Link>
            <Link to="/dashboard/provider" className="text-[#FAF7F2]/75 hover:text-white transition-colors">
              {t.portals.providerTitle}
            </Link>
          </div>

          <div className="flex flex-col gap-2.5 text-sm">
            <span className="text-xs font-bold text-[#F0B43A] mb-1">
              {t.footer.supportHeading}
            </span>
            <Link to="/faqs" className="text-[#FAF7F2]/75 hover:text-white transition-colors">
              {t.nav.faqs}
            </Link>
            <Link to="/track/SH-2026-0001" className="text-[#FAF7F2]/75 hover:text-white transition-colors">
              {t.nav.track}
            </Link>
            <Link to="/login" className="text-[#FAF7F2]/75 hover:text-white transition-colors">
              {t.nav.login}
            </Link>
            <Link to="/register" className="text-[#FAF7F2]/75 hover:text-white transition-colors">
              {t.nav.signUp}
            </Link>
          </div>
        </div>

        <p className="pt-6 text-xs text-[#FAF7F2]/55">{t.footer.copyright}</p>
      </div>
    </footer>
  );
};
