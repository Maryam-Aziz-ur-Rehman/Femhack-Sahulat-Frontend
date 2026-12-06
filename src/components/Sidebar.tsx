import React from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  Briefcase,
  CalendarCheck,
  Compass,
  Home,
  LogOut,
  Search,
  ShieldCheck,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { LanguageToggle } from './LanguageToggle';

export const Sidebar: React.FC = () => {
  const { user, logout } = useAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const roleItems =
    user?.role === 'provider'
      ? [
          { to: '/dashboard/provider', label: t.dashboards.providerTitle, icon: Briefcase },
          { to: '/providers', label: t.nav.providers, icon: Search },
          { to: '/track/SH-2026-0001', label: t.nav.track, icon: Compass },
        ]
      : user?.role === 'admin'
      ? [
          { to: '/dashboard/admin', label: t.dashboards.adminTitle, icon: ShieldCheck },
          { to: '/providers', label: t.nav.providers, icon: Search },
          { to: '/track/SH-2026-0001', label: t.nav.track, icon: Compass },
        ]
      : [
          { to: '/dashboard/customer', label: t.dashboards.customerTitle, icon: CalendarCheck },
          { to: '/providers', label: t.nav.providers, icon: Search },
          { to: '/track/SH-2026-0001', label: t.nav.track, icon: Compass },
        ];

  return (
    <aside className="w-full lg:w-[270px] shrink-0 bg-[#0A2E1F] text-[#FFF8EC] lg:min-h-screen flex flex-col justify-between p-5 lg:p-6 rounded-b-[28px] lg:rounded-none lg:rounded-e-[32px] shadow-[10px_0_32px_rgba(10,46,31,0.18)]">
      <div>
        <div className="flex items-center justify-between gap-3 mb-8">
          <Link to="/" className="flex items-center gap-2.5 text-xl font-extrabold tracking-tight">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFC857] text-[#0A2E1F] font-extrabold">
              S
            </span>
            <span>{t.brand}</span>
          </Link>
          <LanguageToggle variant="dark" />
        </div>

        {user && (
          <div className="mb-7 p-4 rounded-[22px] bg-white/8 border border-white/10">
            <p className="text-xs text-[#FFC857] font-semibold capitalize">{user.role}</p>
            <p className="text-base font-bold text-white mt-0.5 truncate">{user.name}</p>
            <p className="text-xs text-[#FFF8EC]/65 mt-0.5 truncate">{user.city}</p>
          </div>
        )}

        <nav className="flex lg:flex-col gap-2 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0">
          {roleItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-medium transition-all whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-[#FF6B35] text-white shadow-[0_8px_20px_rgba(255,107,53,0.35)]'
                      : 'text-[#FFF8EC]/80 hover:bg-white/10 hover:text-white'
                  }`
                }
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
          <Link
            to="/"
            className="flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-medium text-[#FFF8EC]/75 hover:bg-white/10 hover:text-white transition-all whitespace-nowrap shrink-0"
          >
            <Home className="w-4 h-4 shrink-0" />
            <span>{t.nav.home}</span>
          </Link>
        </nav>
      </div>

      <div className="hidden lg:block pt-6 border-t border-white/10">
        <button
          type="button"
          onClick={handleLogout}
          className="w-full flex items-center justify-center gap-2.5 px-4 py-3 rounded-2xl bg-white/8 hover:bg-white/15 text-sm font-semibold text-[#FFF8EC] transition-colors cursor-pointer"
        >
          <LogOut className="w-4 h-4 text-[#FFC857]" />
          <span>{t.nav.logout}</span>
        </button>
      </div>
    </aside>
  );
};
