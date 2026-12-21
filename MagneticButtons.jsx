import { useEffect } from "react";

// Magnetic buttons: every ".btn" gently pulls toward the cursor when it gets close.
// Uses event delegation, so buttons and links on every page (including ones rendered
// later) get the effect without touching each component. Disabled on touch devices
// and for people who prefer reduced motion.
const PULL_RADIUS = 48; // px around a button where the pull starts
const STRENGTH = 0.32; // how far the button follows the cursor (0-1)
const MAX_SHIFT = 12; // px cap so buttons never drift too far

export default function MagneticButtons() {
  useEffect(() => {
    const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!canHover || reduce) return;

    const pulled = new Set();
    let frame = 0;
    let x = 0;
    let y = 0;

    const release = (el) => {
      el.style.removeProperty("--mx");
      el.style.removeProperty("--my");
      el.classList.remove("is-magnetic");
      pulled.delete(el);
    };
    const releaseAll = () => [...pulled].forEach(release);

    const update = () => {
      frame = 0;
      document.querySelectorAll(".btn").forEach((el) => {
        const r = el.getBoundingClientRect();
        const dx = Math.max(r.left - x, 0, x - r.right);
        const dy = Math.max(r.top - y, 0, y - r.bottom);
        if (Math.hypot(dx, dy) > PULL_RADIUS) {
          if (pulled.has(el)) release(el);
          return;
        }
        const cx = r.left + r.width / 2;
        const cy = r.top + r.height / 2;
        const clamp = (v) => Math.max(-MAX_SHIFT, Math.min(MAX_SHIFT, v));
        el.style.setProperty("--mx", clamp((x - cx) * STRENGTH).toFixed(1) + "px");
        el.style.setProperty("--my", clamp((y - cy) * STRENGTH).toFixed(1) + "px");
        el.classList.add("is-magnetic");
        pulled.add(el);
      });
    };

    const onMove = (e) => {
      x = e.clientX;
      y = e.clientY;
      if (!frame) frame = requestAnimationFrame(update);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("mouseleave", releaseAll);
    window.addEventListener("blur", releaseAll);
    window.addEventListener("scroll", releaseAll, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("mouseleave", releaseAll);
      window.removeEventListener("blur", releaseAll);
      window.removeEventListener("scroll", releaseAll);
      if (frame) cancelAnimationFrame(frame);
      releaseAll();
    };
  }, []);

  return null;
}
