import type { NextConfig } from "next";
const config: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  // Allow Next's development client to work through a Cloudflare Quick Tunnel.
  allowedDevOrigins: ["*.trycloudflare.com"],
};
export default config;
