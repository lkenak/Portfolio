import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // Le root layout vit dans le segment dynamique [lang] : le not-found de
    // segment n'y est pas composé par Next — global-not-found prend le relais.
    globalNotFound: true,
  },
};

export default nextConfig;
