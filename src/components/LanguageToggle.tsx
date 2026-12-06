import React from 'react';
import { useLanguage } from '../context/LanguageContext';

interface LanguageToggleProps {
  variant?: 'light' | 'dark';
}

export const LanguageToggle: React.FC<LanguageToggleProps> = ({ variant = 'light' }) => {
  const { lang, setLang } = useLanguage();

  return (
    <div
      role="group"
      aria-label="Language Selector"
      className={`inline-flex items-center rounded-full p-0.5 text-xs font-semibold shrink-0 border ${
        variant === 'dark'
          ? 'bg-white/10 border-white/15 text-[#FAF7F2]'
          : 'bg-[#F3EDE3] border-[#0D3B28]/10 text-[#0D2B1D]'
      }`}
    >
      <button
        type="button"
        onClick={() => setLang('en')}
        className={`px-2.5 py-1 rounded-full transition-colors cursor-pointer whitespace-nowrap ${
          lang === 'en'
            ? variant === 'dark'
              ? 'bg-[#F0B43A] text-[#0D3B28]'
              : 'bg-[#0D3B28] text-white'
            : 'opacity-70 hover:opacity-100'
        }`}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLang('ur')}
        className={`px-2.5 py-1 rounded-full transition-colors cursor-pointer whitespace-nowrap ${
          lang === 'ur'
            ? variant === 'dark'
              ? 'bg-[#F0B43A] text-[#0D3B28]'
              : 'bg-[#0D3B28] text-white'
            : 'opacity-70 hover:opacity-100'
        }`}
      >
        اردو
      </button>
    </div>
  );
};
