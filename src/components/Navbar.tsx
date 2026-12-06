import React from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { Compass, FileCheck2, HelpCircle, Home, LayoutDashboard, Search, UserCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { LanguageToggle } from './LanguageToggle';

export const Navbar: React.FC = () => {
  const { user, isAuthenticated } = useAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();
  const location = useLocation();

  const dashboardPath = user ? `/dashboard/${user.role}` : '/login';

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `text-sm font-medium transition-colors whitespace-nowrap shrink-0 py-1 ${
      isActive
        ? 'text-[#F26422] font-semibold'
        : 'text-[#0D2B1D]/75 hover:text-[#0D3B28]'
    }`;

  return (
    <>
      <header className="sticky top-0 z-40 bg-[#FAF7F2]/92 backdrop-blur-md border-b border-[#0D3B28]/8">
        <div className="max-w-[1220px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Brand Wordmark */}
          <Link
            to="/"
            className="text-xl font-extrabold tracking-tight text-[#0D3B28] whitespace-nowrap shrink-0 flex items-center gap-2.5"
          >
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[#0D3B28] text-[#F0B43A] text-sm font-extrabold shadow-sm">
              S
            </span>
            <span>{t.brand}</span>
          </Link>

          {/* Zone 2: Clean Single-Line Navigation Links */}
          <nav className="hidden lg:flex items-center gap-7" aria-label="Main Navigation">
            <NavLink to="/" end className={linkClass}>
              {t.nav.home}
            </NavLink>
            <NavLink to="/providers" className={linkClass}>
              {t.nav.providers}
            </NavLink>
            <NavLink to="/board-sahulat" className={linkClass}>
              {t.nav.boardDocs}
            </NavLink>
            <NavLink to="/faqs" className={linkClass}>
              {t.nav.faqs}
            </NavLink>
            <NavLink to="/track/SH-2026-0001" className={linkClass}>
              {t.nav.track}
            </NavLink>
          </nav>

          {/* Zone 3: Language Switcher + Primary Action */}
          <div className="flex items-center gap-3 shrink-0">
            <LanguageToggle />
            {isAuthenticated ? (
              <button
                type="button"
                onClick={() => navigate(dashboardPath)}
                className="btn-saffron px-4 py-2 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer"
              >
                {t.nav.dashboard}
              </button>
            ) : (
              <Link
                to="/login"
                state={{ from: location.pathname }}
                className="btn-saffron px-5 py-2 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0"
              >
                {t.nav.login}
              </Link>
            )}
          </div>
        </div>
      </header>

      {/* Mobile Bottom Navigation */}
      <nav
        aria-label="Mobile Navigation"
        className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-[#0D3B28] text-[#FAF7F2] border-t border-white/10 px-2 py-1.5 flex items-center justify-around shadow-[0_-8px_24px_rgba(13,59,40,0.2)]"
      >
        <NavLink
          to="/"
          end
          className={({ isActive }) =>
            `flex flex-col items-center gap-0.5 px-2.5 py-1 rounded-xl text-[11px] font-medium min-h-[44px] justify-center ${
              isActive ? 'text-[#F0B43A]' : 'text-[#FAF7F2]/75'
            }`
          }
        >
          <Home className="w-4 h-4" />
          <span>{t.nav.home}</span>
        </NavLink>
        <NavLink
          to="/providers"
          className={({ isActive }) =>
            `flex flex-col items-center gap-0.5 px-2.5 py-1 rounded-xl text-[11px] font-medium min-h-[44px] justify-center ${
              isActive ? 'text-[#F0B43A]' : 'text-[#FAF7F2]/75'
            }`
          }
        >
          <Search className="w-4 h-4" />
          <span>{t.nav.providers}</span>
        </NavLink>
        <NavLink
          to="/board-sahulat"
          className={({ isActive }) =>
            `flex flex-col items-center gap-0.5 px-2.5 py-1 rounded-xl text-[11px] font-medium min-h-[44px] justify-center ${
              isActive ? 'text-[#F0B43A]' : 'text-[#FAF7F2]/75'
            }`
          }
        >
          <FileCheck2 className="w-4 h-4" />
          <span>{t.nav.boardDocs}</span>
        </NavLink>
        <NavLink
          to="/faqs"
          className={({ isActive }) =>
            `flex flex-col items-center gap-0.5 px-2.5 py-1 rounded-xl text-[11px] font-medium min-h-[44px] justify-center ${
              isActive ? 'text-[#F0B43A]' : 'text-[#FAF7F2]/75'
            }`
          }
        >
          <HelpCircle className="w-4 h-4" />
          <span>{t.nav.faqs}</span>
        </NavLink>
        <NavLink
          to={isAuthenticated ? dashboardPath : '/track/SH-2026-0001'}
          className={({ isActive }) =>
            `flex flex-col items-center gap-0.5 px-2.5 py-1 rounded-xl text-[11px] font-medium min-h-[44px] justify-center ${
              isActive ? 'text-[#F0B43A]' : 'text-[#FAF7F2]/75'
            }`
          }
        >
          {isAuthenticated ? (
            <LayoutDashboard className="w-4 h-4" />
          ) : (
            <Compass className="w-4 h-4" />
          )}
          <span>{isAuthenticated ? t.nav.dashboard : t.nav.track}</span>
        </NavLink>
        {!isAuthenticated && (
          <NavLink
            to="/login"
            className={({ isActive }) =>
              `hidden sm:flex flex-col items-center gap-0.5 px-2.5 py-1 rounded-xl text-[11px] font-medium min-h-[44px] justify-center ${
                isActive ? 'text-[#F0B43A]' : 'text-[#FAF7F2]/75'
              }`
            }
          >
            <UserCheck className="w-4 h-4" />
            <span>{t.nav.login}</span>
          </NavLink>
        )}
      </nav>
    </>
  );
};
