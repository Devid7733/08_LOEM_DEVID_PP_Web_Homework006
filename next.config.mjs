/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "kfourgroup.com.kh",
      },
      {
        protocol: "https",
        hostname: "laptopmedia.com",
      },
      {
        protocol: "https",
        hostname: "photos5.appleinsider.com",
      },
      
      
    ],
  },
};

export default nextConfig;
