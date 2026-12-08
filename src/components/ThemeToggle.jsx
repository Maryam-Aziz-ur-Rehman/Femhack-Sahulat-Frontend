import { useState } from "react";
import { Moon, Sun } from "lucide-react";

const KEY = "sahulat_theme";
// Light / dark switch. Saved in localStorage and applied before first paint (see index.html).
export const ThemeToggle = ({ variant = "light" }) => {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || "light");
  const dark = theme === "dark";
  const toggle = () => {
    const next = dark ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem(KEY, next); } catch { /* ignore */ }
    setTheme(next);
  };
  return <button
    type="button" role="switch" aria-checked={dark} aria-label={dark ? "Switch to light mode" : "Switch to dark mode"} onClick={toggle}
    className={`relative inline-flex h-9 w-[68px] shrink-0 items-center rounded-full border px-1 cursor-pointer transition-colors ${variant === "dark" ? "bg-white/10 border-white/15" : "bg-[#F3EDE3] border-[#0D3B28]/10"}`}
  >
      <Sun className="absolute start-2 h-4 w-4 text-[#F0B43A]" aria-hidden="true" />
      <Moon className="absolute end-2 h-4 w-4 text-[#9FB8AA]" aria-hidden="true" />
      <span className={`z-10 h-7 w-7 rounded-full bg-[#0D3B28] shadow-md transition-transform duration-300 ${dark ? "translate-x-[30px] rtl:-translate-x-[30px] bg-[#F0B43A]" : ""}`} />
    </button>;
};
