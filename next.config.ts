import type { NextConfig } from "next";
import path from "path";
import { fileURLToPath } from "url";

// Lock Turbopack root to this app. A stray package-lock.json in the parent folder
// (e.g. HRIS SYSTEM/) makes Next infer the wrong workspace root and fail to resolve tailwindcss.
const configDir = path.dirname(fileURLToPath(import.meta.url));

const nextConfig: NextConfig = {
  turbopack: {
    root: configDir,
  },
};

export default nextConfig;
