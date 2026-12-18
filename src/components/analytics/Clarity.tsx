"use client";

import { useEffect } from "react";
import { analyticsAllowed, CONSENT_EVENT, type ConsentChoice } from "./consent";

/** Clarity's project ID is public: it is part of the tag URL in the browser. */
const CLARITY_PROJECT_ID = "zv2b9f5j2t";

type ClarityFn = ((...args: unknown[]) => void) & { q?: unknown[][] };

declare global {
  interface Window {
    clarity?: ClarityFn;
  }
}

let started = false;

function startClarity() {
  if (started) return;
  started = true;

  // Queue the consent signal before the remote script runs, so Clarity starts
  // with analytics storage granted and ad storage denied (nothing for ads).
  if (!window.clarity) {
    const clarity: ClarityFn = function (...args: unknown[]) {
      (clarity.q ??= []).push(args);
    };
    window.clarity = clarity;
  }
  window.clarity("consentv2", { ad_Storage: "denied", analytics_Storage: "granted" });

  const s = document.createElement("script");
  s.async = true;
  s.src = `https://www.clarity.ms/tag/${CLARITY_PROJECT_ID}`;
  document.head.appendChild(s);
}

/**
 * Microsoft Clarity (heatmaps and session recordings). Loaded only when
 * analytics measurement is allowed — the same policy as GA4's Consent Mode in
 * consent.ts — and after the page has loaded, so it never competes with the
 * first paint. Clarity masks form inputs by default; that is left as is.
 * Declining in the banner after Clarity started tells Clarity to clear its
 * cookies and reloads the page, so no recording continues.
 */
export function Clarity() {
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    // Re-checks consent when it fires, in case the visitor declined meanwhile.
    const startIfAllowed = () => {
      if (analyticsAllowed()) startClarity();
    };
    const startWhenLoaded = () => {
      if (started) return;
      if (document.readyState === "complete") {
        timer = setTimeout(startIfAllowed, 1000);
      } else {
        window.addEventListener("load", () => (timer = setTimeout(startIfAllowed, 1000)), { once: true });
      }
    };

    if (analyticsAllowed()) startWhenLoaded();

    const onConsent = (e: Event) => {
      const choice = (e as CustomEvent<ConsentChoice>).detail;
      if (choice === "granted") {
        startWhenLoaded();
      } else if (started) {
        window.clarity?.("consentv2", { ad_Storage: "denied", analytics_Storage: "denied" });
        window.location.reload();
      }
    };
    window.addEventListener(CONSENT_EVENT, onConsent);
    return () => {
      window.removeEventListener(CONSENT_EVENT, onConsent);
      if (timer) clearTimeout(timer);
    };
  }, []);

  return null;
}
