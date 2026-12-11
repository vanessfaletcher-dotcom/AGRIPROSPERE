"use client";

import { useEffect, useState } from "react";

type JourneyStep = { title: string; description: string };

const scenes = [
  {
    image: "https://images.pexels.com/videos/8522207/grow-growth-lapse-plant-8522207.jpeg?auto=compress&dpr=1&h=750&w=1260",
    position: "50% 55%",
    label: "Germination · seedlings emerging in rich soil",
  },
  {
    image: "https://images.pexels.com/videos/8522207/grow-growth-lapse-plant-8522207.jpeg?auto=compress&dpr=1&h=750&w=1260",
    position: "50% 68%",
    label: "Early roots and new growth",
  },
  {
    image: "https://images.unsplash.com/photo-1497250681960-ef046c08a56e?auto=format&fit=crop&w=1800&q=88",
    position: "50% 50%",
    label: "Young green leaves in natural light",
  },
  {
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1800&q=88",
    position: "50% 55%",
    label: "Cultivated fields and harvest landscape",
  },
  {
    image: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&w=1800&q=88",
    position: "50% 50%",
    label: "Agricultural production",
  },
  {
    image: "https://images.unsplash.com/photo-1567789884554-0b844b597180?auto=format&fit=crop&w=1800&q=88",
    position: "50% 50%",
    label: "Agro-industrial processing",
  },
  {
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1800&q=88",
    position: "50% 50%",
    label: "Architecture and the built future",
  },
];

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

  const current = scenes[active] ?? scenes[0];

  return (
    <div className="journey-experience">
      <div className="journey-visual journey-visual-real" role="img" aria-label={`Growth journey: ${steps[active]?.title ?? ""}. ${current.label}`}>
        <div className="journey-scene-stack" aria-hidden="true">
          {scenes.map((scene, index) => (
            <div
              key={scene.image + index}
              className={`journey-scene journey-photo journey-photo-${index} ${active === index ? "is-visible" : ""}`}
              style={{ backgroundImage: `linear-gradient(180deg,rgba(5,24,16,.02) 25%,rgba(5,24,16,.76) 100%),url("${scene.image}")`, backgroundPosition: scene.position }}
            />
          ))}
        </div>
        <div className="journey-film-grain" aria-hidden="true" />
        <span className="journey-visual-index">0{active + 1} / 0{steps.length}</span>
        <span className="journey-visual-caption">{steps[active]?.title}</span>
        <span className="journey-visual-credit">NATURE IN MOTION · FROM SOIL TO VALUE</span>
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
