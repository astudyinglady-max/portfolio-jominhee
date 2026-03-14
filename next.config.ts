import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    root: process.cwd(),
  },
  sassOptions: {
    // 글로벌 변수/믹스인 주입 시 사용
    // additionalData: `@use "@/styles/variables" as *;`,
  },
};

export default nextConfig;
