import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

const REVEAL_SELECTOR = "main section > *, main .clay-card, main .clay-forest, main article, [data-reveal]";
const TILT_SELECTOR = ".clay-card-hover, [data-tilt]";

// One shared layer: ambient aurora, scroll progress, parallax variable,
// pointer tilt (delegated) and scroll-reveal (IntersectionObserver). No per-page wiring needed.
export const MotionLayer = () => {
  const { pathname } = useLocation();
  const bar = useRef(null);

  // scroll progress + parallax offset (single rAF-throttled listener)
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? h.scrollTop / max : 0})`;
      h.style.setProperty("--sy", String(Math.round(h.scrollTop)));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); cancelAnimationFrame(raf); };
  }, [pathname]);

  // pointer tilt + cursor glow (desktop pointers only, never with reduced motion)
  useEffect(() => {
    if (window.matchMedia("(hover: none), (prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const move = (e) => {
      const el = e.target.closest?.(TILT_SELECTOR);
      if (!el) return;
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        el.style.setProperty("--rx", `${(-y * 5).toFixed(2)}deg`);
        el.style.setProperty("--ry", `${(x * 7).toFixed(2)}deg`);
        el.style.setProperty("--mx", `${((x + 0.5) * 100).toFixed(1)}%`);
        el.style.setProperty("--my", `${((y + 0.5) * 100).toFixed(1)}%`);
      });
    };
    const out = (e) => {
      const el = e.target.closest?.(TILT_SELECTOR);
      if (el && !el.contains(e.relatedTarget)) { el.style.setProperty("--rx", "0deg"); el.style.setProperty("--ry", "0deg"); }
    };
    document.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerout", out, { passive: true });
    return () => { document.removeEventListener("pointermove", move); document.removeEventListener("pointerout", out); cancelAnimationFrame(raf); };
  }, []);

  // scroll reveal: once per element, staggered among siblings, content stays visible if anything fails
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    const timers = new Set();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        const el = en.target;
        io.unobserve(el);
        el.classList.add("is-visible");
        const t = setTimeout(() => { el.classList.remove("reveal", "is-visible"); el.style.removeProperty("--d"); timers.delete(t); }, 1100);
        timers.add(t);
      });
    }, { threshold: 0.1, rootMargin: "0px 0px -5% 0px" });

    const scan = () => {
      document.querySelectorAll(REVEAL_SELECTOR).forEach((el) => {
        if (el.dataset.rv || el.parentElement?.closest(".reveal")) return;
        el.dataset.rv = "1";
        const idx = [...el.parentElement.children].filter((c) => c.dataset.rv).length - 1;
        el.style.setProperty("--d", `${Math.min(Math.max(idx, 0), 6) * 70}ms`);
        el.classList.add("reveal");
        io.observe(el);
      });
    };
    let raf = 0;
    const schedule = () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; scan(); }); };
    schedule();
    const mo = new MutationObserver(schedule);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => { mo.disconnect(); io.disconnect(); cancelAnimationFrame(raf); timers.forEach(clearTimeout); };
  }, [pathname]);

  return <>
      <div className="scroll-progress" ref={bar} aria-hidden="true" />
      <div className="aurora" aria-hidden="true"><i /><i /><i /></div>
    </>;
};
