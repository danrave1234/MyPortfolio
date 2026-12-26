import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  agentRules: false,
  devIndicators: false,
  experimental: {
    // The saved build cache kept an old globals.css after it changed, so new
    // pages went live without their styles. Builds take seconds without it.
    turbopackFileSystemCacheForBuild: false,
  },
  async redirects() {
    return [
      {
        source: "/Resume%20with%20QR%20with%20picture.pdf",
        destination: "/danrave-keh-resume.pdf",
        permanent: true,
      },
      {
        source: "/work/jpmorada-photography",
        destination: "/work/jp-morada-photography",
        permanent: true,
      },
    ];
  },
  images: {
    // Serve AVIF where the browser accepts it, WebP otherwise. Source files are
    // already WebP; this lets Next go smaller still on modern clients.
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
