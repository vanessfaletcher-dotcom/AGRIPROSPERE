"use client";

import { useEffect, useState } from "react";

type JourneyStep = { title: string; description: string };

const scenes = [
  "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1600&q=85",
  "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=1600&q=85",
  "https://images.unsplash.com/photo-1560493676-04071c5f467b?auto=format&fit=crop&w=1600&q=85",
  "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1600&q=85",
  "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&w=1600&q=85",
  "https://images.unsplash.com/photo-1567789884554-0b844b597180?auto=format&fit=crop&w=1600&q=85",
  "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=85",
];

function GrowthIllustration({ active }: { active: number }) {
  return (
    <div className={`growth-art growth-stage-${active}`} aria-hidden="true">
      <div className="growth-sun" />
      <div className="growth-horizon" />
      <div className="growth-soil"><span /><span /><span /></div>
      <svg className="growth-plant" viewBox="0 0 520 430" role="presentation">
        <path className="growth-root root-main" d="M260 270 C260 315 248 336 252 390 M260 300 C226 325 220 350 205 372 M258 320 C286 340 294 361 305 385 M250 338 C235 350 232 369 229 391 M276 335 C300 345 316 360 325 380" />
        <path className="growth-stem" d="M260 278 C258 230 262 175 260 95" />
        <path className="growth-leaf leaf-left" d="M258 180 C210 174 176 140 171 105 C215 104 253 128 258 180Z" />
        <path className="growth-leaf leaf-right" d="M261 145 C305 139 339 107 345 72 C302 71 266 95 261 145Z" />
        <path className="growth-leaf leaf-upper-left" d="M260 112 C224 105 208 79 210 51 C243 55 260 77 260 112Z" />
        <path className="growth-leaf leaf-upper-right" d="M261 94 C291 83 306 58 301 32 C272 42 259 63 261 94Z" />
        <path className="growth-fruit" d="M260 78 C244 56 247 33 260 19 C278 37 278 57 260 78Z" />
        <ellipse className="growth-seed" cx="260" cy="272" rx="13" ry="8" />
      </svg>
      <span className="growth-art-label">FROM A SEED · A SHARED FUTURE</span>
    </div>
  );
}

export function StoryJourney({ steps }: { steps: JourneyStep[] }) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll<HTMLElement>("[data-journey-step]"));
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActive(Number((visible.target as HTMLElement).dataset.journeyStep));
    }, { threshold: [0.25, 0.5, 0.75], rootMargin: "-18% 0px -28% 0px" });
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="journey-experience">
      <div className="journey-visual" role="img" aria-label={`Growth journey: ${steps[active]?.title ?? ""}`}>
        <div className="journey-scene-stack" aria-hidden="true">
          {scenes.map((scene, index) => <div key={scene + index} className={`journey-scene ${active === index ? "is-visible" : ""}`} style={{ backgroundImage: `linear-gradient(180deg,rgba(10,37,27,.04),rgba(10,37,27,.58)),url("${scene}")` }} />)}
        </div>
        <GrowthIllustration active={active} />
        <span className="journey-visual-index">0{active + 1} / 0{steps.length}</span>
        <span className="journey-visual-caption">{steps[active]?.title}</span>
      </div>
      <div className="journey-track" aria-hidden="true"><div className="journey-track-fill" style={{ width: `${((active + 1) / steps.length) * 100}%` }} /></div>
      <div className="story-steps" role="list" aria-label="The journey from seed to shared value">
        {steps.map((step, index) => (
          <article key={step.title} role="listitem" aria-current={active === index ? "step" : undefined} data-journey-step={index} className={`story-step journey-step ${active === index ? "is-active" : ""}`}>
            <span>0{index + 1}</span><strong>{step.title}</strong><small>{step.description}</small>
          </article>
        ))}
      </div>
    </div>
  );
}
