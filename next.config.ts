import type { NextConfig } from "next";

const dev = process.env.NODE_ENV !== "production";
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${dev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self' data:",
  `connect-src 'self'${dev ? " ws:" : ""}`,
  "object-src 'none'",
  "base-uri 'self'",
  "frame-ancestors 'none'",
].join("; ");

const config: NextConfig = {
  poweredByHeader: false,
  turbopack: { root: import.meta.dirname },
  // Links from the first version of PaperTrail. Temporary (307) on purpose, so
  // browsers don't remember them if the first version is ever restored.
  async redirects() {
    const moved: Record<string, string> = {
      "/dashboard": "/progress",
      "/history": "/progress",
      "/assignments/:path*": "/practice",
      "/teacher/:path*": "/",
      "/admin": "/",
      "/bookmarks": "/study",
      "/profile": "/account",
      "/onboarding": "/practice",
      "/practice/setup": "/practice",
      "/practice/custom": "/mark",
      "/practice/p1-quad-01": "/study/mathematics-9709/quadratics/practice",
      "/practice/p1-diff-01": "/study/mathematics-9709/differentiation/practice",
      "/practice/p1-int-01": "/study/mathematics-9709/integration/practice",
      "/practice/p1-seq-01": "/study/mathematics-9709/series/practice",
      "/practice/p1-binom-01": "/study/mathematics-9709/series/practice",
      "/practice/p1-trig-01": "/study/mathematics-9709/trigonometry/practice",
      "/practice/p1-coord-01": "/study/mathematics-9709/coordinate-geometry/practice",
      "/practice/p1-func-01": "/study/mathematics-9709/functions/practice",
    };
    return Object.entries(moved).map(([source, destination]) => ({ source, destination, permanent: false }));
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "Content-Security-Policy", value: csp },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(self), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

export default config;
