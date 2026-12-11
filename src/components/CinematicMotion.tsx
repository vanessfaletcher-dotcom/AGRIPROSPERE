"use client";

import { useEffect } from "react";

export function CinematicMotion() {
  useEffect(() => {
    const hero = document.querySelector<HTMLElement>(".hero");
    if (!hero) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let pointerX = 0;
    let pointerY = 0;

    const paint = () => {
      const scroll = window.scrollY;
      hero.style.setProperty("--hero-parallax", `${Math.min(scroll * 0.16, 110)}px`);
      hero.style.setProperty("--hero-pointer-x", `${pointerX}px`);
      hero.style.setProperty("--hero-pointer-y", `${pointerY}px`);
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      doc.style.setProperty("--page-progress", `${max > 0 ? (scroll / max) * 100 : 0}%`);
      frame = 0;
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(paint);
    };
    const move = (event: PointerEvent) => {
      if (event.pointerType === "touch" || reduced.matches) return;
      const bounds = hero.getBoundingClientRect();
      pointerX = ((event.clientX - bounds.left) / bounds.width - 0.5) * -12;
      pointerY = ((event.clientY - bounds.top) / bounds.height - 0.5) * -8;
      schedule();
    };
    const reset = () => { pointerX = 0; pointerY = 0; schedule(); };
    const onMotionPreference = () => { if (reduced.matches) reset(); };
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    hero.addEventListener("pointermove", move);
    hero.addEventListener("pointerleave", reset);
    reduced.addEventListener("change", onMotionPreference);
    schedule();
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      hero.removeEventListener("pointermove", move);
      hero.removeEventListener("pointerleave", reset);
      reduced.removeEventListener("change", onMotionPreference);
      if (frame) window.cancelAnimationFrame(frame);
      document.documentElement.style.removeProperty("--page-progress");
    };
  }, []);
  return <div className="page-progress" aria-hidden="true" />;
}
