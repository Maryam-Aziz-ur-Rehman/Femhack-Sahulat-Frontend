import { useEffect, useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { Eye, EyeOff, Lock } from "lucide-react";
import { Navbar } from "../components/Navbar";
import { useAuth } from "../context/AuthContext";
import { ASSET_IMAGES } from "../data/seedData";

// Hidden owner-only login. Credentials live in backend/.env (ADMIN_EMAIL, ADMIN_PASSWORD, optional ADMIN_ACCESS_KEY).
export const AdminLoginPage = () => {
  const { user, adminLogin } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [accessKey, setAccessKey] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const m = document.createElement("meta");
    m.name = "robots";
    m.content = "noindex,nofollow";
    document.head.appendChild(m);
    return () => m.remove();
  }, []);

  if (user?.role === "admin") return <Navigate to="/dashboard/admin" replace />;

  const submit = async (e) => {
    e.preventDefault();
    setError(null);
    setBusy(true);
    try {
      await adminLogin({ email, password, accessKey });
      navigate("/dashboard/admin", { replace: true });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Access denied.");
    } finally {
      setBusy(false);
    }
  };

  const field = "neu-input w-full rounded-2xl px-4 py-3 text-sm text-[#0A2E1F]";
  return <div className="min-h-screen bg-sahulat-pattern flex flex-col">
      <Navbar />
      <main className="flex-1 max-w-[1160px] w-full mx-auto px-4 sm:px-6 py-8 sm:py-12 pb-24 md:pb-12 flex items-center">
        <div className="clay-card overflow-hidden w-full grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-5 relative min-h-[220px] lg:min-h-[560px]">
            <img src={ASSET_IMAGES.authSplit} alt="" referrerPolicy="no-referrer" className="w-full h-full object-cover lg:absolute inset-0" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0A2E1F]/95 via-[#0A2E1F]/55 to-[#0A2E1F]/20 flex flex-col justify-end p-8 text-[#FFF8EC]">
              <span className="text-xs font-semibold text-[#FFC857] mb-2">Sahulat Operations</span>
              <h2 className="text-2xl font-extrabold leading-snug">Owner console for verification and bookings.</h2>
            </div>
          </div>
          <form onSubmit={submit} className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-center space-y-4">
            <div className="h-14 w-14 rounded-full bg-[#0A2E1F] text-[#FFC857] flex items-center justify-center shadow-lg">
              <Lock className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0A2E1F]">Private Admin Portal</h1>
              <p className="text-sm text-[#0A2E1F]/70 mt-1">Only the platform owner can sign in here.</p>
            </div>
            {error && <div role="alert" className="px-4 py-3 rounded-2xl bg-red-50 border border-red-200 text-xs font-medium text-red-700">{error}</div>}
            <label className="block text-xs font-semibold text-[#0A2E1F]/80">Admin email
              <input type="email" required autoComplete="username" value={email} onChange={(e) => setEmail(e.target.value)} className={`${field} mt-1.5`} />
            </label>
            <label className="block text-xs font-semibold text-[#0A2E1F]/80">Password
              <span className="relative block mt-1.5">
                <input type={showPw ? "text" : "password"} required autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} className={`${field} pe-12`} />
                <button type="button" onClick={() => setShowPw((v) => !v)} aria-label={showPw ? "Hide password" : "Show password"} className="absolute inset-y-0 end-3 my-auto h-8 w-8 grid place-items-center rounded-full text-[#0A2E1F]/60 hover:text-[#F26422] cursor-pointer">
                  {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </span>
            </label>
            <label className="block text-xs font-semibold text-[#0A2E1F]/80">Access key <span className="font-normal text-[#0A2E1F]/55">(only if ADMIN_ACCESS_KEY is set in backend .env)</span>
              <input type="password" autoComplete="off" value={accessKey} onChange={(e) => setAccessKey(e.target.value)} className={`${field} mt-1.5`} />
            </label>
            <button type="submit" disabled={busy} className="btn-saffron w-full py-3.5 rounded-full text-sm font-bold cursor-pointer">{busy ? "Checking..." : "Open Admin Portal"}</button>
            <p className="text-center text-xs"><Link to="/login" className="font-semibold text-[#0A2E1F]/70 hover:text-[#F26422]">Back to customer / provider login</Link></p>
          </form>
        </div>
      </main>
    </div>;
};
