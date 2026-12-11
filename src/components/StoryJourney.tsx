"use client";

import { useEffect, useRef } from "react";

type JourneyStep = { title: string; description: string };

const growthVideo = "https://videos.pexels.com/video-files/8522207/8522207-hd_1920_1080_30fps.mp4";
const growthPoster = "https://images.pexels.com/videos/8522207/grow-growth-lapse-plant-8522207.jpeg?auto=compress&dpr=1&h=1200&w=2000";

export function StoryJourney({ steps }: { steps: JourneyStep[] }) {
  const experienceRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const experience = experienceRef.current;
    const video = videoRef.current;
    if (!experience || !video) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotion.matches) return;

    let frame = 0;
    let duration = 0;
    let lastTime = -1;

    const syncFrame = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const rect = experience.getBoundingClientRect();
        const scrollable = Math.max(1, experience.offsetHeight - window.innerHeight);
        const progress = Math.min(1, Math.max(0, -rect.top / scrollable));
        if (duration > 0) {
          const nextTime = Math.min(duration - 0.04, Math.max(0, progress * duration));
          if (Math.abs(nextTime - lastTime) > 0.035) {
            video.currentTime = nextTime;
            lastTime = nextTime;
          }
        }
        experience.style.setProperty("--journey-progress", String(progress));
        const active = Math.min(steps.length - 1, Math.floor(progress * steps.length));
        experience.querySelectorAll<HTMLElement>("[data-journey-step]").forEach((node, index) => {
          node.dataset.active = String(index === active);
        });
      });
    };

    const onMetadata = () => {
      duration = Number.isFinite(video.duration) ? video.duration : 0;
      syncFrame();
    };

    video.addEventListener("loadedmetadata", onMetadata);
    window.addEventListener("scroll", syncFrame, { passive: true });
    window.addEventListener("resize", syncFrame);
    if (video.readyState >= 1) onMetadata();
    else syncFrame();

    return () => {
      cancelAnimationFrame(frame);
      video.removeEventListener("loadedmetadata", onMetadata);
      window.removeEventListener("scroll", syncFrame);
      window.removeEventListener("resize", syncFrame);
    };
  }, [steps.length]);

  return (
    <div className="journey-experience journey-video-scrub" ref={experienceRef}>
      <div className="journey-visual journey-visual-real journey-video-stage">
        <video
          ref={videoRef}
          className="journey-growth-video"
          src={growthVideo}
          poster={growthPoster}
          muted
          playsInline
          preload="metadata"
          aria-label="Time-lapse video of a seedling sprouting and growing from rich soil"
        />
        <div className="journey-video-shade" aria-hidden="true" />
        <span className="journey-visual-index">01 / 07</span>
        <span className="journey-visual-caption">From the first sign of life.</span>
        <span className="journey-visual-credit">SCROLL TO GROW · NATURE IN MOTION</span>
        <span className="journey-video-hint" aria-hidden="true">SCROLL TO CONTROL THE STORY ↓</span>
      </div>
      <div className="story-steps journey-video-steps" role="list" aria-label="The journey from seed to shared value">
        {steps.map((step, index) => (
          <article key={step.title} role="listitem" data-journey-step={index} data-active={index === 0} className="story-step journey-step">
            <span>0{index + 1}</span>
            <strong>{step.title}</strong>
            <small>{step.description}</small>
          </article>
        ))}
      </div>
    </div>
  );
}
