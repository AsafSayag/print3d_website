import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* Hide the Next.js dev-tools indicator (bottom-left) so it doesn't overlap
     the Hebrew accessibility widget. Dev-only; has no effect in production. */
  devIndicators: false,

  /* Don't advertise the framework in an `X-Powered-By` response header. */
  poweredByHeader: false,

  images: {
    /* Next 16 only serves qualities on this allowlist (anything else is coerced
       to the nearest entry). 90 is for the project-page hero slider, whose
       photos are shown full-bleed and undimmed. 75 stays the default for
       everything else. */
    qualities: [75, 90],
  },

  experimental: {
    /* Inline the (small, Tailwind-atomic) CSS into <head> as <style> instead of
       a render-blocking <link>. Removes the CSS request from the critical path
       → faster FCP/LCP for first-time visitors. Production-only; no effect in
       dev. Trade-off: returning visitors re-download the ~21KB CSS with the HTML
       rather than from cache — acceptable for a marketing site where first-load
       (ads / search landings) is what's measured. */
    inlineCss: true,
  },

  /* Permanent (308) redirects from the old URL architecture to the new one.
     Kept indefinitely so existing links / indexed pages resolve cleanly.
       /blog       → /knowledge        (it's a knowledge center, not a blog)
       /blog/:slug → /knowledge/:slug  (articles live under the hub)
       /portfolio  → /projects         (listing shares its items' prefix) */
  async redirects() {
    return [
      { source: "/blog", destination: "/knowledge", permanent: true },
      { source: "/blog/:slug", destination: "/knowledge/:slug", permanent: true },
      { source: "/portfolio", destination: "/projects", permanent: true },
    ];
  },

  /* Baseline security headers — there was none of this before. `script-src`/
     `style-src` need 'unsafe-inline' because the app has no CSP-nonce plumbing:
     Next's own hydration payload and every `dangerouslySetInnerHTML` JSON-LD
     block are unnonced inline <script>s, and `experimental.inlineCss` above
     puts Tailwind's CSS inline too. That keeps this CSP from stopping inline
     script injection — it still blocks loading a stranger's script/iframe/
     object from a third-party origin, clickjacking (frame-ancestors), and
     form-hijacking (form-action). Tightening it to nonces later would close
     the remaining gap, but that's a separate, larger change (needs
     middleware.ts to mint a nonce and every JsonLd usage to receive it) — and
     a per-request nonce makes every page render on demand instead of being
     served prerendered from the CDN, which would cost load speed. With no
     user-generated content rendered anywhere, that trade isn't worth it. */
  async headers() {
    // React's development runtime uses eval() for debugging. GA4's gtag.js and
    // the campaign page's GTM container load from googletagmanager.com.
    // news.google.com serves publisher.js, which renders the "preferred
    // sources" button in the footer (see components/PreferredSource.tsx). It
    // needs script-src to load, connect-src to fetch the button's config, and
    // frame-src because the widget renders itself into an iframe.
    // Microsoft Clarity (heatmaps, loaded only with analytics consent — see
    // components/analytics/Clarity.tsx): www.clarity.ms serves the loader,
    // scripts.clarity.ms the real collector script, and recordings are sent
    // to *.clarity.ms and c.bing.com. img-src already allows any https host.
    const isDev = process.env.NODE_ENV !== "production";
    const scriptSrc = `script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://tagmanager.google.com https://www.googleadservices.com https://googleads.g.doubleclick.net https://www.google.com https://news.google.com https://www.clarity.ms https://scripts.clarity.ms${isDev ? " 'unsafe-eval'" : ""}`;
    const csp = [
      "default-src 'self'",
      scriptSrc,
      "style-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://tagmanager.google.com https://fonts.googleapis.com",
      "img-src 'self' data: https:",
      "font-src 'self' data: https://fonts.gstatic.com",
      "frame-src https://www.google.com https://news.google.com https://www.googletagmanager.com https://td.doubleclick.net",
      [
        "connect-src 'self'",
        "https://www.googletagmanager.com",
        "https://tagmanager.google.com",
        "https://*.google-analytics.com https://*.analytics.google.com",
        "https://www.googleadservices.com https://*.g.doubleclick.net https://ad.doubleclick.net https://pagead2.googlesyndication.com",
        "https://*.google.com https://*.google.co.il",
        "https://news.google.com",
        "https://*.clarity.ms https://c.bing.com",
      ].join(" "),
      "object-src 'none'",
      "base-uri 'self'",
      "form-action 'self'",
      "frame-ancestors 'self'",
    ].join("; ");

    return [
      {
        source: "/:path*",
        headers: [
          { key: "Content-Security-Policy", value: csp },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            // Two years — the same value Vercel itself sends on the www
            // redirect. No `preload`: that's a separate, hard-to-undo opt-in.
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
