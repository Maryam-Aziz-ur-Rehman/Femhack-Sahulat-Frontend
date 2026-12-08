import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Briefcase, Eye, EyeOff, ShieldCheck, User as UserIcon } from "lucide-react";
import { Navbar } from "../components/Navbar";
import { useAuth } from "../context/AuthContext";
import { useLanguage } from "../context/LanguageContext";
import { ASSET_IMAGES } from "../data/seedData";
import { ADMIN_PATH } from "../config";
export const AuthPage = ({ mode }) => {
  const { login, register, quickLoginAs } = useAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();
  const location = useLocation();
  const [role, setRole] = useState("customer");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("+92 300 ");
  const [city, setCity] = useState("Lahore");
  const [password, setPassword] = useState("");
  const [category, setCategory] = useState("plumbing");
  const [specialty, setSpecialty] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [formError, setFormError] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const from = location.state?.from;
  const redirectAfterAuth = (selectedRole) => {
    if (from && from.startsWith("/book")) {
      navigate(from, { replace: true });
      return;
    }
    navigate(`/dashboard/${selectedRole}`, { replace: true });
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError(null);
    if (!email.trim() || !email.includes("@")) {
      setFormError("Please enter a valid email address.");
      return;
    }
    if (password.length < 6) {
      setFormError("Password must be at least 6 characters.");
      return;
    }
    if (mode === "register" && !name.trim()) {
      setFormError("Please enter your full name.");
      return;
    }
    setSubmitting(true);
    try {
      const user = mode === "login" ? await login({ email, password, role }) : await register({ name, email, password, phone, city, role, category, specialty });
      redirectAfterAuth(user.role);
    } catch (err) {
      setFormError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setSubmitting(false);
    }
  };
  const handleQuickDemo = async (demoRole) => {
    setFormError(null);
    setSubmitting(true);
    try {
      const user = await quickLoginAs(demoRole);
      redirectAfterAuth(user.role);
    } catch (err) {
      setFormError(
        err instanceof Error ? `${err.message} (Run "npm run seed" in backend first.)` : "Demo login failed."
      );
    } finally {
      setSubmitting(false);
    }
  };
  const roles = [
    { key: "customer", label: t.auth.customerRole, icon: UserIcon },
    { key: "provider", label: t.auth.providerRole, icon: Briefcase }
  ];
  return <div className="min-h-screen bg-sahulat-pattern flex flex-col">
      <Navbar />

      <main className="flex-1 max-w-[1160px] w-full mx-auto px-4 sm:px-6 py-8 sm:py-12 pb-24 md:pb-12 flex items-center">
        <div className="clay-card overflow-hidden w-full grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {
    /* Left Curated Visual Panel */
  }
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

          {
    /* Right Form Panel */
  }
          <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-center">
            <div className="flex items-center justify-between gap-4 mb-6">
              <div>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0A2E1F]">
                  {mode === "login" ? t.auth.loginTitle : t.auth.registerTitle}
                </h1>
                <p className="text-sm text-[#0A2E1F]/70 mt-1">
                  {mode === "login" ? t.auth.loginSub : t.auth.registerSub}
                </p>
              </div>
            </div>

            {
    /* Role Selector Pill Cards */
  }
            <div className="mb-6">
              <p className="text-xs font-semibold text-[#0A2E1F]/75 mb-2.5">{t.auth.roleLabel}</p>
              <div className="grid grid-cols-2 gap-2.5">
                {roles.map((r) => {
    const Icon = r.icon;
    const active = role === r.key;
    return <button
      key={r.key}
      type="button"
      onClick={() => setRole(r.key)}
      className={`flex items-center justify-center gap-2 py-3 px-3 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer border ${active ? "bg-[#0A2E1F] text-[#FFC857] border-[#0A2E1F] shadow-[0_10px_20px_rgba(10,46,31,0.2)]" : "bg-[#FFF9EF] text-[#0A2E1F]/75 border-[#0A2E1F]/10 hover:border-[#FF6B35]/50"}`}
    >
                      <Icon className="w-4 h-4 shrink-0" />
                      <span>{r.label}</span>
                    </button>;
  })}
              </div>
            </div>

            {formError && <div className="mb-4 px-4 py-3 rounded-2xl bg-red-50 border border-red-200 text-xs font-medium text-red-700">
                {formError}
              </div>}

            <form onSubmit={handleSubmit} className="space-y-4">
              {mode === "register" && <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
                </div>}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className={mode === "login" ? "sm:col-span-2" : ""}>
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

                {mode === "register" && <div>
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
                  </div>}
              </div>

              {mode === "register" && role === "provider" && <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-2xl bg-[#FFC857]/15 border border-[#FFC857]/50">
                  <div>
                    <label className="block text-xs font-semibold text-[#0A2E1F]/80 mb-1.5">
                      Your service (role)
                    </label>
                    <select
    value={category}
    onChange={(e) => setCategory(e.target.value)}
    className="neu-input w-full rounded-2xl px-4 py-3 text-sm text-[#0A2E1F]"
  >
                      {[["plumbing", "Plumber"], ["electrical", "Electrician"], ["ac", "AC Technician"], ["cleaning", "Cleaning"], ["doctor", "Doctor"], ["tutoring", "Tutor"]].map(([v, l]) => <option key={v} value={v}>{l}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#0A2E1F]/80 mb-1.5">
                      Speciality
                    </label>
                    <input
    type="text"
    value={specialty}
    onChange={(e) => setSpecialty(e.target.value)}
    placeholder="e.g. Geyser & pipeline expert"
    className="neu-input w-full rounded-2xl px-4 py-3 text-sm text-[#0A2E1F]"
  />
                  </div>
                  <p className="sm:col-span-2 text-[11px] text-[#0A2E1F]/65">
                    Your profile goes live after the Sahulat team verifies it.
                  </p>
                </div>}

              <div>
                <label className="block text-xs font-semibold text-[#0A2E1F]/80 mb-1.5">
                  {t.auth.password}
                </label>
                <div className="relative">
                  <input
    type={showPw ? "text" : "password"}
    value={password}
    onChange={(e) => setPassword(e.target.value)}
    placeholder="••••••••"
    autoComplete={mode === "login" ? "current-password" : "new-password"}
    className="neu-input w-full rounded-2xl ps-4 pe-12 py-3 text-sm text-[#0A2E1F]"
  />
                  <button
    type="button"
    onClick={() => setShowPw((v) => !v)}
    aria-label={showPw ? "Hide password" : "Show password"}
    aria-pressed={showPw}
    className="absolute inset-y-0 end-3 my-auto h-8 w-8 grid place-items-center rounded-full text-[#0A2E1F]/60 hover:text-[#F26422] cursor-pointer"
  >
                    {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <button
    type="submit"
    disabled={submitting}
    className="btn-saffron w-full py-3.5 rounded-full text-sm font-bold cursor-pointer"
  >
                {mode === "login" ? t.auth.signInBtn : t.auth.createAccBtn}
              </button>
            </form>

            <div className="mt-5 text-center text-xs text-[#0A2E1F]/70">
              {mode === "login" ? <>
                  New to Sahulat?{" "}
                  <Link to="/register" className="font-bold text-[#FF6B35] hover:underline">
                    Create an account
                  </Link>
                </> : <>
                  Already registered?{" "}
                  <Link to="/login" className="font-bold text-[#FF6B35] hover:underline">
                    Sign In
                  </Link>
                </>}
            </div>

            <div className="mt-3 text-center text-xs">
              <Link
    to={`/${ADMIN_PATH}`}
    className="inline-flex items-center gap-1.5 font-semibold text-[#0A2E1F]/80 hover:text-[#F26422] transition-colors"
  >
                <ShieldCheck className="w-3.5 h-3.5" />
                Platform Owner? Open Private Admin Portal
              </Link>
            </div>

            {
    /* Instant One-Tap Role Demo Access */
  }
            <div className="mt-7 pt-5 border-t border-[#0A2E1F]/10">
              <p className="text-xs font-semibold text-[#0A2E1F]/65 mb-2.5">{t.auth.quickDemo}</p>
              <div className="flex flex-wrap gap-2">
                {["customer", "provider"].map((demoRole) => <button
    key={demoRole}
    type="button"
    onClick={() => handleQuickDemo(demoRole)}
    className="px-4 py-2 rounded-full bg-[#F6EAD5] hover:bg-[#FFC857]/40 text-xs font-bold text-[#0A2E1F] capitalize transition-colors cursor-pointer"
  >
                    Demo {demoRole}
                  </button>)}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>;
};
