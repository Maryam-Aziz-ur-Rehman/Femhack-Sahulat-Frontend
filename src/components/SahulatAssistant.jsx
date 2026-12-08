import { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { Bot, Send, X } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { answer, greeting } from "../lib/assistant";
import { ADMIN_PATH } from "../config";

// Floating helper. Works offline from the API key point of view: no external AI service is called.
export const SahulatAssistant = () => {
  const { isUrdu } = useLanguage();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [input, setInput] = useState("");
  const [msgs, setMsgs] = useState([]);
  const end = useRef(null);
  const hidden = pathname === `/${ADMIN_PATH}` || pathname.startsWith("/dashboard/admin");

  useEffect(() => { if (open && msgs.length === 0) setMsgs([{ from: "bot", ...greeting(isUrdu) }]); }, [open]); // eslint-disable-line
  useEffect(() => { end.current?.scrollIntoView({ behavior: "smooth", block: "end" }); }, [msgs, busy]);
  useEffect(() => {
    if (!open) return;
    const esc = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [open]);

  if (hidden) return null;

  const send = async (text) => {
    const q = text.trim();
    if (!q || busy) return;
    setInput("");
    setMsgs((m) => [...m.map((x) => ({ ...x, chips: undefined })), { from: "user", text: q }]);
    setBusy(true);
    const [r] = await Promise.all([answer(q, isUrdu), new Promise((res) => setTimeout(res, 450))]);
    setMsgs((m) => [...m, { from: "bot", ...r }]);
    setBusy(false);
  };
  const go = (to) => { setOpen(false); navigate(to); };

  return <>
      <button
    type="button" aria-label="Open Sahulat AI assistant" aria-expanded={open} onClick={() => setOpen((o) => !o)}
    className="fixed z-50 bottom-20 lg:bottom-6 end-4 inline-flex items-center gap-2.5 rounded-full bg-gradient-to-br from-[#145238] to-[#09291C] ps-2 pe-5 py-2 text-[#FFF8EC] shadow-[0_18px_38px_-12px_rgba(9,41,28,.7)] border border-[#F0B43A]/30 cursor-pointer transition-transform hover:-translate-y-0.5 active:scale-95"
  >
        <span className="relative grid h-9 w-9 place-items-center rounded-full bg-[#F0B43A] text-[#0D3B28]">
          {!open && <span className="absolute inset-0 rounded-full border-2 border-[#F0B43A] [animation:ping-ring_2.2s_ease-out_infinite]" aria-hidden="true" />}
          {open ? <X className="h-4 w-4" /> : <Bot className="h-5 w-5" />}
        </span>
        <span className="text-sm font-bold">Sahulat AI</span>
      </button>

      <AnimatePresence>
        {open && <motion.section
    role="dialog" aria-label="Sahulat AI assistant"
    initial={{ opacity: 0, y: 24, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 16, scale: 0.97 }}
    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
    className="fixed z-50 bottom-36 lg:bottom-24 end-4 w-[min(92vw,380px)] h-[min(70vh,540px)] flex flex-col overflow-hidden rounded-[28px] bg-[#FFFDF8] border border-[#0D3B28]/10 shadow-[0_40px_80px_-24px_rgba(9,41,28,.55)]"
  >
            <header className="bg-gradient-to-br from-[#145238] to-[#09291C] px-5 py-4 text-[#FFF8EC] flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-[#F0B43A] text-[#0D3B28]"><Bot className="h-5 w-5" /></span>
              <div className="min-w-0">
                <p className="font-bold leading-tight">Sahulat AI</p>
                <p className="text-[11px] text-[#FFF8EC]/75">{isUrdu ? "فوری جوابات، لائیو ڈیٹا سے" : "Instant answers from live Sahulat data"}</p>
              </div>
            </header>

            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3 bg-[#FAF7F2]" aria-live="polite">
              {msgs.map((m, i) => <div key={i} className={`flex ${m.from === "user" ? "justify-end" : "justify-start"}`}>
                  <div className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed whitespace-pre-line ${m.from === "user" ? "bg-[#0D3B28] text-[#FFF8EC] rounded-ee-md" : "bg-white text-[#0D2B1D] border border-[#0D3B28]/8 rounded-es-md shadow-sm"}`}>
                    {m.text}
                    {m.links?.length > 0 && <div className="mt-2 flex flex-wrap gap-1.5">
                        {m.links.map((l) => <button key={l.to + l.label} type="button" onClick={() => go(l.to)} className="rounded-full bg-[#F26422] px-3 py-1.5 text-[11px] font-bold text-white cursor-pointer hover:brightness-105">{l.label}</button>)}
                      </div>}
                    {m.chips && i === msgs.length - 1 && <div className="mt-2 flex flex-wrap gap-1.5">
                        {m.chips.map((c) => <button key={c} type="button" onClick={() => send(c)} className="rounded-full border border-[#0D3B28]/20 bg-[#FFF9EF] px-3 py-1.5 text-[11px] font-semibold text-[#0D3B28] cursor-pointer hover:bg-[#F0B43A]/30">{c}</button>)}
                      </div>}
                  </div>
                </div>)}
              {busy && <div className="flex gap-1 ps-2" aria-label="Typing">{[0, 1, 2].map((d) => <span key={d} className="h-2 w-2 rounded-full bg-[#0D3B28]/40 animate-bounce" style={{ animationDelay: `${d * 120}ms` }} />)}</div>}
              <div ref={end} />
            </div>

            <form onSubmit={(e) => { e.preventDefault(); send(input); }} className="flex items-center gap-2 border-t border-[#0D3B28]/10 bg-white p-3">
              <label className="sr-only" htmlFor="sahulat-ai-input">Message</label>
              <input id="sahulat-ai-input" value={input} onChange={(e) => setInput(e.target.value)} maxLength={300} placeholder={isUrdu ? "اپنا سوال لکھیں…" : "Ask about services, prices, booking…"} className="neu-input min-w-0 flex-1 rounded-full px-4 py-2.5 text-sm text-[#0D2B1D]" />
              <button type="submit" disabled={busy || !input.trim()} aria-label="Send message" className="btn-saffron grid h-10 w-10 shrink-0 place-items-center rounded-full cursor-pointer"><Send className="h-4 w-4 rtl:-scale-x-100" /></button>
            </form>
          </motion.section>}
      </AnimatePresence>
    </>;
};
