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
      {
        protocol: "https",
        hostname: "img.trustoo.io",
      },
    ],
  },
  async headers() {
    return [
      {
        source: "/video_open.webm",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/video_open_phone.webm",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/clean_oil_landscape.webm",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/clean_oil_potrait.webm",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/clean_oil_use.webm",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/wd.webm",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/assets/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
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
