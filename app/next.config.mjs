import path from "path";
import { fileURLToPath } from "url";

const root = path.dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "standalone",
  trailingSlash: true,
  images: { unoptimized: true },
  outputFileTracingRoot: root,
  eslint: { ignoreDuringBuilds: true },
};

export default nextConfig;
