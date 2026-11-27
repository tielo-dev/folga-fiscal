import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Allow both loopback hosts during local/cloud preview testing.
  allowedDevOrigins: ["127.0.0.1", "localhost"],
};

export default nextConfig;
