import type { NextConfig } from "next";

/**
 * No Content-Security-Policy here: the theme-init and JSON-LD scripts are
 * inline by necessity (the theme must be painted before first paint), so a
 * meaningful CSP needs per-request nonces and therefore a dynamic route.
 * Everything else is prerendered, so the rest of these headers are free.
 */
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), interest-cohort=()",
  },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
