import type { NextConfig } from "next";

// NOTE: Removed `output: "export"` because we need API routes for the email sending feature.
// Deploy to Vercel or any Node.js host (Railway, Render, VPS).
// For static hosting (Netlify static, GitHub Pages), you'd need a separate email service.
const nextConfig: NextConfig = {
  images: { unoptimized: true },
  trailingSlash: false,
};

export default nextConfig;
