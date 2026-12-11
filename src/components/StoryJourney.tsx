"use client";

import { useEffect, useRef } from "react";

type JourneyStep = { title: string; description: string };

const growthVideo = "https://videos.pexels.com/video-files/8522207/8522207-hd_1920_1080_30fps.mp4";
const growthPoster = "https://images.pexels.com/videos/8522207/grow-growth-lapse-plant-8522207.jpeg?auto=compress&dpr=1&h=1200&w=2000";

export function StoryJourney({ steps }: { steps: JourneyStep[] }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    const video = videoRef.current;
    if (!stage || !video) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotion.matches) return;

    let raf = 0;
    let duration = 0;
    let lastTime = -1;

    const updateFromScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const rect = stage.getBoundingClientRect();
        const viewport = window.innerHeight;
        // Map the video’s ordinary passage through the viewport to its timeline.
        // No sticky positioning, scroll snapping, wheel interception or forced wait.
        const progress = Math.min(1, Math.max(0, (viewport - rect.top) / (viewport + rect.height)));
        if (duration > 0 && video.readyState >= 2) {
          const time = Math.min(duration - 0.05, Math.max(0, progress * duration));
          if (Math.abs(time - lastTime) >= 0.025) {
            video.currentTime = time;
            lastTime = time;
          }
        }
        stage.style.setProperty("--journey-progress", String(progress));
        const active = Math.min(steps.length - 1, Math.floor(progress * steps.length));
        stage.querySelectorAll<HTMLElement>("[data-journey-step]").forEach((node, index) => {
          node.dataset.active = String(index === active);
        });
      });
    };

    const onMetadata = () => {
      duration = Number.isFinite(video.duration) ? video.duration : 0;
      updateFromScroll();
    };

    video.addEventListener("loadedmetadata", onMetadata);
    window.addEventListener("scroll", updateFromScroll, { passive: true });
    window.addEventListener("resize", updateFromScroll);
    if (video.readyState >= 1) onMetadata();
    else updateFromScroll();

    return () => {
      cancelAnimationFrame(raf);
      video.removeEventListener("loadedmetadata", onMetadata);
      window.removeEventListener("scroll", updateFromScroll);
      window.removeEventListener("resize", updateFromScroll);
    };
  }, [steps.length]);

  return (
    <div className="journey-experience journey-video-scrub" ref={stageRef}>
      <div className="journey-visual journey-visual-real journey-video-stage">
        <video
          ref={videoRef}
          className="journey-growth-video"
          src={growthVideo}
          poster={growthPoster}
          muted
          playsInline
          preload="auto"
          disablePictureInPicture
          aria-label="Time-lapse video of a seedling sprouting and growing from soil"
        />
        <div className="journey-video-shade" aria-hidden="true" />
        <span className="journey-visual-index">01 / 07</span>
        <span className="journey-visual-caption">From the first sign of life.</span>
        <span className="journey-visual-credit">A LIVING STORY · FROM SOIL TO VALUE</span>
        <div className="journey-progress-track" aria-hidden="true"><span /></div>
      </div>
      <div className="journey-video-steps" role="list" aria-label="From seed to shared value">
        {steps.map((step, index) => (
          <div key={step.title} role="listitem" data-journey-step={index} data-active={index === 0}>
            <span>0{index + 1}</span>
            <strong>{step.title}</strong>
          </div>
        ))}
      </div>
    </div>
  );
}
