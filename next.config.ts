import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // The pack landing page used to live at /pack — it is now the homepage.
      { source: "/pack", destination: "/", permanent: false },
    ];
  },
};

export default nextConfig;
