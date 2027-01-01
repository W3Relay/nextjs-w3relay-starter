import type { NextConfig } from 'next';

// Static export works too: the form posts from the browser straight to W3Relay.
// STATIC_EXPORT=true builds a plain static site in `out/` (used for GitHub Pages).
// BASE_PATH is only needed when the site lives in a sub-folder, like /nextjs-w3relay-starter.
const nextConfig: NextConfig = {
  ...(process.env.STATIC_EXPORT === 'true' ? { output: 'export' as const, trailingSlash: true } : {}),
  basePath: process.env.BASE_PATH || '',
};

export default nextConfig;
