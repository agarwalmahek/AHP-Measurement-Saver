/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Allow local logo from public folder
    domains: [],
    remotePatterns: [],
  },
  // Suppress XLSX punycode deprecation warning
  webpack: (config) => {
    config.resolve.fallback = {
      ...config.resolve.fallback,
      fs: false,
      path: false,
    };
    return config;
  },
};

export default nextConfig;
