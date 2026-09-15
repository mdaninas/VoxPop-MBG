/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      // The Brief is the default screen; /dashboard was its predecessor.
      { source: "/", destination: "/brief", permanent: false },
      { source: "/dashboard", destination: "/brief", permanent: false },
    ];
  },
};

export default nextConfig;
