import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keep links to the original WordPress URLs working.
  async redirects() {
    return [
      { source: "/tesatimonials", destination: "/testimonials", permanent: true },
      { source: "/Country/:slug", destination: "/country-list", permanent: true },
      { source: "/service-category/:slug", destination: "/our-services", permanent: true },
      { source: "/changes-in-recent-consultancy-styles-now-a-days", destination: "/news/changes-in-recent-consultancy-styles-now-a-days", permanent: true },
      { source: "/how-consultation-is-affecting-new-ventures-in-2023", destination: "/news/how-consultation-is-affecting-new-ventures-in-2023", permanent: true },
      { source: "/we-work-more-to-help-you-makes-your-brand-unique", destination: "/news/we-work-more-to-help-you-makes-your-brand-unique", permanent: true },
      { source: "/revitalising-your-people-in-to-a-retail-downturn", destination: "/news/revitalising-your-people-in-to-a-retail-downturn", permanent: true },
    ];
  },
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
