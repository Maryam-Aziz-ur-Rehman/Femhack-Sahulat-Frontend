import { useEffect, useState } from "react";
const TONE_CLASSES = {
  forest: "bg-[#0A2E1F] text-[#FFF8EC]",
  saffron: "bg-[#FF6B35] text-white",
  gold: "bg-[#FFC857] text-[#0A2E1F]",
  emerald: "bg-[#17593C] text-[#FFF8EC]"
};
const ICON_BG = {
  forest: "bg-white/12 text-[#FFC857]",
  saffron: "bg-white/20 text-white",
  gold: "bg-[#0A2E1F]/12 text-[#0A2E1F]",
  emerald: "bg-white/15 text-[#FFC857]"
};
const useCountUp = (to) => {
  const [v, setV] = useState(typeof to === "number" ? 0 : to);
  useEffect(() => {
    if (typeof to !== "number" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setV(to); return; }
    let raf, start;
    const tick = (t) => {
      start ??= t;
      const p = Math.min((t - start) / 800, 1);
      setV(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [to]);
  return v;
};
export const StatsCard = ({
  label,
  value,
  helper,
  icon: Icon,
  tone
}) => {
  const shown = useCountUp(value);
  return <div
    data-tilt
    className={`rounded-[26px] p-5 sm:p-6 shadow-[0_16px_34px_-12px_rgba(10,46,31,0.22)] flex items-start justify-between gap-4 transition-transform duration-150 hover:-translate-y-0.5 ${TONE_CLASSES[tone]}`}
  >
      <div className="min-w-0">
        <p className="text-xs font-semibold opacity-80">{label}</p>
        <p className="text-3xl font-extrabold mt-2 tabular-nums tracking-tight">{shown}</p>
        {helper && <p className="text-xs opacity-75 mt-1.5">{helper}</p>}
      </div>
      <div
    className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${ICON_BG[tone]}`}
  >
        <Icon className="w-6 h-6" />
      </div>
    </div>;
};
