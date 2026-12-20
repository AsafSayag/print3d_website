"use client";

import { useEffect } from "react";

const REDUCED_QUERY = "(prefers-reduced-motion: reduce)";
// Decorative background loops only: hidden from assistive tech, muted and
// looping. `muted` is checked as a property: React sets it without the attribute.
const HIDDEN_VIDEO = "video[aria-hidden='true']";
const isAmbientVideo = (v: HTMLVideoElement) => v.muted && v.loop && v.matches(HIDDEN_VIDEO);

/**
 * Pauses every decorative background video while motion is switched off
 * (WCAG 2.2.2): by the system's "reduce motion" setting or by the "stop
 * animations" switch in the accessibility widget (html.a11y-motion). Clips it
 * paused resume when motion is switched back on. A capture-phase `play`
 * listener catches clips that start later (lazy heroes, carousel slides).
 */
export function AmbientVideoGuard() {
  useEffect(() => {
    const mq = window.matchMedia(REDUCED_QUERY);
    const root = document.documentElement;
    const stopped = () => mq.matches || root.classList.contains("a11y-motion");
    const isAmbient = (el: EventTarget | null): el is HTMLVideoElement =>
      el instanceof HTMLVideoElement && isAmbientVideo(el);

    const apply = () => {
      const stop = stopped();
      document.querySelectorAll<HTMLVideoElement>(HIDDEN_VIDEO).forEach((v) => {
        if (!isAmbientVideo(v)) return;
        if (stop && !v.paused) {
          v.dataset.motionPaused = "1";
          v.pause();
        } else if (!stop && v.dataset.motionPaused) {
          delete v.dataset.motionPaused;
          v.play().catch(() => {});
        }
      });
    };

    const onPlay = (e: Event) => {
      if (isAmbient(e.target) && stopped()) {
        e.target.dataset.motionPaused = "1";
        e.target.pause();
      }
    };

    apply();
    mq.addEventListener("change", apply);
    const mo = new MutationObserver(apply);
    mo.observe(root, { attributes: true, attributeFilter: ["class"] });
    document.addEventListener("play", onPlay, true);
    return () => {
      mq.removeEventListener("change", apply);
      mo.disconnect();
      document.removeEventListener("play", onPlay, true);
    };
  }, []);

  return null;
}
