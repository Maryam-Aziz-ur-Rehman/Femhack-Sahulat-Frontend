import { useEffect, useState } from "react";
import { BadgeCheck, Clock, XCircle } from "lucide-react";
import { sahulatApi } from "../services/api";

const CATS = [["plumbing", "Plumber"], ["electrical", "Electrician"], ["ac", "AC Technician"], ["cleaning", "Cleaning"], ["doctor", "Doctor"], ["tutoring", "Tutor"]];
const CITIES = ["Lahore", "Karachi", "Islamabad", "Rawalpindi", "Multan"];
const input = "neu-input w-full rounded-2xl px-4 py-2.5 text-sm text-[#0A2E1F]";

// Provider decides their own service (role), price, area and photo.
export const ProviderProfileForm = ({ providerId }) => {
  const [p, setP] = useState(null);
  const [msg, setMsg] = useState(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (providerId) sahulatApi.getProviderById(providerId).then(setP).catch(() => setMsg({ err: "Could not load your profile." }));
  }, [providerId]);

  if (!p) return <div className="clay-card p-6 text-sm">{msg?.err || "Loading profile..."}</div>;
  const set = (k) => (e) => setP({ ...p, [k]: e.target.value });

  const save = async (e) => {
    e.preventDefault();
    setBusy(true);
    setMsg(null);
    try {
      const saved = await sahulatApi.updateMyProviderProfile({
        name: p.name, category: p.category, specialty: p.specialty, city: p.city, area: p.area,
        pricePkr: Number(p.pricePkr), visitFeePkr: Number(p.visitFeePkr), experienceYears: Number(p.experienceYears),
        bio: p.bio, photoUrl: p.photoUrl,
      });
      setP(saved);
      setMsg({ ok: "Profile saved." });
    } catch (err) {
      setMsg({ err: err.message });
    } finally {
      setBusy(false);
    }
  };

  const upload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const url = await sahulatApi.uploadImage(file);
      setP({ ...p, photoUrl: url });
      setMsg({ ok: "Photo uploaded. Press Save profile to apply." });
    } catch (err) {
      setMsg({ err: err.message });
    }
  };

  const chooseRole = async (category) => {
    if (category === p.category) return;
    setP({ ...p, category });
    try {
      setP(await sahulatApi.updateMyProviderProfile({ category }));
      setMsg({ ok: "Working role updated." });
    } catch (err) {
      setMsg({ err: err.message });
    }
  };
  const st = p.verificationStatus;
  const badge = st === "approved" ? [BadgeCheck, "Verified. You are visible to customers.", "text-[#17593C]"] : st === "rejected" ? [XCircle, "Rejected by admin. Update your details and contact support.", "text-red-700"] : [Clock, "Pending verification. You will appear publicly after approval.", "text-[#B7791F]"];
  const Icon = badge[0];

  return <form onSubmit={save} className="clay-card p-6 sm:p-8 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-lg font-extrabold text-[#0A2E1F]">My profile & service</h2>
        <span className={`inline-flex items-center gap-1.5 text-xs font-bold ${badge[2]}`}><Icon className="w-4 h-4" />{badge[1]}</span>
      </div>
      <div>
        <p className="text-xs font-semibold mb-2">Choose your working role</p>
        <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Working role">
          {CATS.map(([v, l]) => <button key={v} type="button" role="radio" aria-checked={p.category === v} onClick={() => chooseRole(v)} className={`px-4 py-2 rounded-full text-xs font-bold border transition-all cursor-pointer ${p.category === v ? "bg-[#0D3B28] text-[#F0B43A] border-[#0D3B28] shadow-md" : "bg-[#FFF9EF] text-[#0D3B28] border-[#0D3B28]/15 hover:border-[#F26422]/60"}`}>{l}</button>)}
        </div>
      </div>
      <div className="flex items-center gap-4">
        {p.photoUrl ? <img src={p.photoUrl} alt="" className="h-20 w-20 rounded-full object-cover border-4 border-[#FFC857]" /> : <div className="h-20 w-20 rounded-full bg-[#F6EAD5]" />}
        <label className="text-xs font-bold text-[#FF6B35] cursor-pointer hover:underline">
          Upload photo (max 2 MB)
          <input type="file" accept="image/jpeg,image/png,image/webp" onChange={upload} className="hidden" />
        </label>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <label className="text-xs font-semibold">Display name<input className={input} value={p.name} onChange={set("name")} /></label>
        <label className="text-xs font-semibold">My service (role)
          <select className={input} value={p.category} onChange={set("category")}>{CATS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select>
        </label>
        <label className="text-xs font-semibold">Speciality<input className={input} value={p.specialty} onChange={set("specialty")} /></label>
        <label className="text-xs font-semibold">City
          <select className={input} value={p.city} onChange={set("city")}>{CITIES.map((c) => <option key={c}>{c}</option>)}</select>
        </label>
        <label className="text-xs font-semibold">Service area<input className={input} value={p.area} onChange={set("area")} placeholder="DHA Phase 5, Gulberg" /></label>
        <label className="text-xs font-semibold">Experience (years)<input type="number" min="0" className={input} value={p.experienceYears} onChange={set("experienceYears")} /></label>
        <label className="text-xs font-semibold">Service price (PKR)<input type="number" min="0" className={input} value={p.pricePkr} onChange={set("pricePkr")} /></label>
        <label className="text-xs font-semibold">Visit fee (PKR)<input type="number" min="0" className={input} value={p.visitFeePkr} onChange={set("visitFeePkr")} /></label>
      </div>
      <label className="block text-xs font-semibold">About me<textarea rows={3} className={input} value={p.bio} onChange={set("bio")} /></label>
      {msg?.err && <p className="text-xs text-red-700">{msg.err}</p>}
      {msg?.ok && <p className="text-xs text-[#17593C] font-bold">{msg.ok}</p>}
      <button disabled={busy} className="btn-saffron px-6 py-3 rounded-full text-sm font-bold cursor-pointer disabled:opacity-60">{busy ? "Saving..." : "Save profile"}</button>
    </form>;
};
