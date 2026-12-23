// STATIC_EXPORT=1 writes a plain static site to ./out for the nginx server.
// Without it the build is unchanged (Vercel).
const isStaticExport = process.env.STATIC_EXPORT === "1";

/** @type {import('next').NextConfig} */
const nextConfig = {
  ...(isStaticExport && { output: "export", trailingSlash: true }),
  images: {
    unoptimized: isStaticExport,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "assets.leetcode.com",
      },
      {
        protocol: "https",
        hostname: "images.chess.com",
      },
      {
        protocol: "https",
        hostname: "images.chesscomfiles.com",
      },
    ],
  },
};

module.exports = nextConfig;
