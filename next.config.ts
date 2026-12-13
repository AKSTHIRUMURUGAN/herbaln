import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.shopify.com",
      },
      {
        protocol: "https",
        hostname: "herbaln.com",
      },
    ],
  },
  async redirects() {
    return [
      {
        source: "/products/aloevera-shampoo-cleans-gently-and-nourishes-hair",
        destination: "/products/ortho-pain-relief-oil",
        permanent: true,
      },
      {
        source: "/collections/all",
        destination: "/products",
        permanent: true,
      },
      {
        source: "/pages/about-us",
        destination: "/about",
        permanent: true,
      },
      {
        source: "/pages/lab-reports",
        destination: "/lab-reports",
        permanent: true,
      },
      {
        source: "/pages/contact",
        destination: "/contact",
        permanent: true,
      },
      {
        source: "/policies/shipping-policy",
        destination: "/policies/shipping",
        permanent: true,
      },
      {
        source: "/policies/refund-policy",
        destination: "/policies/refund",
        permanent: true,
      },
      {
        source: "/policies/privacy-policy",
        destination: "/policies/privacy",
        permanent: true,
      },
      {
        source: "/policies/terms-of-service",
        destination: "/policies/terms",
        permanent: true,
      },
    ];
  },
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
