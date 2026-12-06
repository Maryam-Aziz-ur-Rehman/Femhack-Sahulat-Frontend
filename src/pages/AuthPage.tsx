import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Briefcase, ShieldCheck, User as UserIcon } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { ASSET_IMAGES } from '../data/seedData';
import { UserRole } from '../types/sahulat';

interface AuthPageProps {
  mode: 'login' | 'register';
}

export const AuthPage: React.FC<AuthPageProps> = ({ mode }) => {
  const { login, register, quickLoginAs } = useAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();
  const location = useLocation();

  const [role, setRole] = useState<UserRole>('customer');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('+92 300 ');
  const [city, setCity] = useState('Lahore');
  const [password, setPassword] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const from = (location.state as { from?: string } | null)?.from;

  const redirectAfterAuth = (selectedRole: UserRole) => {
    if (from && from.startsWith('/book')) {
      navigate(from, { replace: true });
      return;
    }
    navigate(`/dashboard/${selectedRole}`, { replace: true });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (!email.trim() || !email.includes('@')) {
      setFormError('Please enter a valid email address.');
      return;
    }
    if (password.length < 6) {
      setFormError('Password must be at least 6 characters.');
      return;
    }
    if (mode === 'register' && !name.trim()) {
      setFormError('Please enter your full name.');
      return;
    }

    setSubmitting(true);
    try {
      const user =
        mode === 'login'
          ? await login({ email, password, role })
          : await register({ name, email, password, phone, city, role });
      redirectAfterAuth(user.role);
    } catch (err) {
      setFormError(err instanceof Error ? err.message : 'Something went wrong.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleQuickDemo = async (demoRole: UserRole) => {
    setFormError(null);
    setSubmitting(true);
    try {
      const user = await quickLoginAs(demoRole);
      redirectAfterAuth(user.role);
    } catch (err) {
      setFormError(
        err instanceof Error ? `${err.message} (Run "npm run seed" in backend first.)` : 'Demo login failed.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const roles: Array<{
    key: UserRole;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
  }> = [
    { key: 'customer', label: t.auth.customerRole, icon: UserIcon },
    { key: 'provider', label: t.auth.providerRole, icon: Briefcase },
    { key: 'admin', label: t.auth.adminRole, icon: ShieldCheck },
  ];

  return (
    <div className="min-h-screen bg-sahulat-pattern flex flex-col">
      <Navbar />

      <main className="flex-1 max-w-[1160px] w-full mx-auto px-4 sm:px-6 py-8 sm:py-12 pb-24 md:pb-12 flex items-center">
        <div className="clay-card overflow-hidden w-full grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Left Curated Visual Panel */}
          <div className="lg:col-span-5 relative min-h-[260px] lg:min-h-[620px]">
            <img
              src={ASSET_IMAGES.authSplit}
              alt="Sahulat Craftsman in Pakistani Courtyard"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover lg:absolute inset-0"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0A2E1F]/90 via-[#0A2E1F]/35 to-transparent flex flex-col justify-end p-8 text-[#FFF8EC]">
              <span className="text-xs font-semibold text-[#FFC857] mb-2">
                Sahulat Verified Network
              </span>
              <h2 className="text-2xl font-extrabold leading-snug">
                Trusted Pakistani technicians, doctors, and home specialists.
              </h2>
              <p className="text-xs text-[#FFF8EC]/80 mt-2">
                Lahore · Karachi · Islamabad · Rawalpindi · Multan
              </p>
            </div>
          </div>

          {/* Right Form Panel */}
          <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-center">
            <div className="flex items-center justify-between gap-4 mb-6">
              <div>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0A2E1F]">
                  {mode === 'login' ? t.auth.loginTitle : t.auth.registerTitle}
                </h1>
                <p className="text-sm text-[#0A2E1F]/70 mt-1">
                  {mode === 'login' ? t.auth.loginSub : t.auth.registerSub}
                </p>
              </div>
            </div>

            {/* Role Selector Pill Cards */}
            <div className="mb-6">
              <p className="text-xs font-semibold text-[#0A2E1F]/75 mb-2.5">{t.auth.roleLabel}</p>
              <div className="grid grid-cols-3 gap-2.5">
                {roles.map((r) => {
                  const Icon = r.icon;
                  const active = role === r.key;
                  return (
                    <button
                      key={r.key}
                      type="button"
                      onClick={() => setRole(r.key)}
                      className={`flex items-center justify-center gap-2 py-3 px-3 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer border ${
                        active
                          ? 'bg-[#0A2E1F] text-[#FFC857] border-[#0A2E1F] shadow-[0_10px_20px_rgba(10,46,31,0.2)]'
                          : 'bg-[#FFF9EF] text-[#0A2E1F]/75 border-[#0A2E1F]/10 hover:border-[#FF6B35]/50'
                      }`}
                    >
                      <Icon className="w-4 h-4 shrink-0" />
                      <span>{r.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {formError && (
              <div className="mb-4 px-4 py-3 rounded-2xl bg-red-50 border border-red-200 text-xs font-medium text-red-700">
                {formError}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              {mode === 'register' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#0A2E1F]/80 mb-1.5">
                      {t.auth.fullName}
                    </label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Hamza Raza"
                      className="neu-input w-full rounded-2xl px-4 py-3 text-sm text-[#0A2E1F]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#0A2E1F]/80 mb-1.5">
                      {t.auth.phone}
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="neu-input w-full rounded-2xl px-4 py-3 text-sm text-[#0A2E1F]"
                    />
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className={mode === 'login' ? 'sm:col-span-2' : ''}>
                  <label className="block text-xs font-semibold text-[#0A2E1F]/80 mb-1.5">
                    {t.auth.email}
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@sahulat.pk"
                    className="neu-input w-full rounded-2xl px-4 py-3 text-sm text-[#0A2E1F]"
                  />
                </div>

                {mode === 'register' && (
                  <div>
                    <label className="block text-xs font-semibold text-[#0A2E1F]/80 mb-1.5">
                      {t.auth.city}
                    </label>
                    <select
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="neu-input w-full rounded-2xl px-4 py-3 text-sm text-[#0A2E1F]"
                    >
                      <option value="Lahore">Lahore</option>
                      <option value="Karachi">Karachi</option>
                      <option value="Islamabad">Islamabad</option>
                      <option value="Rawalpindi">Rawalpindi</option>
                      <option value="Multan">Multan</option>
                    </select>
                  </div>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#0A2E1F]/80 mb-1.5">
                  {t.auth.password}
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="neu-input w-full rounded-2xl px-4 py-3 text-sm text-[#0A2E1F]"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="btn-saffron w-full py-3.5 rounded-full text-sm font-bold cursor-pointer"
              >
                {mode === 'login' ? t.auth.signInBtn : t.auth.createAccBtn}
              </button>
            </form>

            <div className="mt-5 text-center text-xs text-[#0A2E1F]/70">
              {mode === 'login' ? (
                <>
                  New to Sahulat?{' '}
                  <Link to="/register" className="font-bold text-[#FF6B35] hover:underline">
                    Create an account
                  </Link>
                </>
              ) : (
                <>
                  Already registered?{' '}
                  <Link to="/login" className="font-bold text-[#FF6B35] hover:underline">
                    Sign In
                  </Link>
                </>
              )}
            </div>

            {/* Instant One-Tap Role Demo Access */}
            <div className="mt-7 pt-5 border-t border-[#0A2E1F]/10">
              <p className="text-xs font-semibold text-[#0A2E1F]/65 mb-2.5">{t.auth.quickDemo}</p>
              <div className="flex flex-wrap gap-2">
                {(['customer', 'provider', 'admin'] as UserRole[]).map((demoRole) => (
                  <button
                    key={demoRole}
                    type="button"
                    onClick={() => handleQuickDemo(demoRole)}
                    className="px-4 py-2 rounded-full bg-[#F6EAD5] hover:bg-[#FFC857]/40 text-xs font-bold text-[#0A2E1F] capitalize transition-colors cursor-pointer"
                  >
                    Demo {demoRole}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};
