/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // monorepo workspace 패키지 트랜스파일
  transpilePackages: ["@chapter/ui", "@chapter/tokens", "@chapter/api-client"],
  experimental: {
    typedRoutes: true,
  },
};

export default nextConfig;
