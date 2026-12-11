"use client";

import { useEffect, useState } from "react";

type JourneyStep = { title: string; description: string };

const scenes = [
  "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1400&q=85",
  "https://images.unsplash.com/photo-1560493676-04071c5f467b?auto=format&fit=crop&w=1400&q=85",
  "https://images.unsplash.com/photo-1567789884554-0b844b597180?auto=format&fit=crop&w=1400&q=85",
  "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1400&q=85",
];

export function StoryJourney({ steps }: { steps: JourneyStep[] }) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll<HTMLElement>("[data-journey-step]"));
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver((entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActive(Number((visible.target as HTMLElement).dataset.journeyStep));
    }, { threshold: [0.25, 0.55, 0.8], rootMargin: "-12% 0px -22% 0px" });
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="journey-experience">
      <div className="journey-visual" style={{ backgroundImage: `linear-gradient(180deg,rgba(10,37,27,.04),rgba(10,37,27,.48)),url("${scenes[active]}")` }} aria-hidden="true">
        <span className="journey-visual-index">0{active + 1} / 04</span>
        <span className="journey-visual-caption">{steps[active]?.title}</span>
      </div>
      <div className="journey-track" aria-label="Four stages from soil to investment">
        <div className="journey-track-fill" style={{ width: `${((active + 1) / steps.length) * 100}%` }} />
      </div>
      <div className="story-steps">
        {steps.map((step, index) => (
          <article key={step.title} data-journey-step={index} className={`story-step journey-step ${active === index ? "is-active" : ""}`}>
            <span>0{index + 1}</span>
            <strong>{step.title}</strong>
            <small>{step.description}</small>
          </article>
        ))}
      </div>
    </div>
  );
}
