/** @type {import('next').NextConfig} */
const nextConfig = {
  allowedDevOrigins: ['192.168.1.191'],
  images: {
    unoptimized: false,
    remotePatterns: [
      { protocol: 'https', hostname: '2.imimg.com' },
      { protocol: 'https', hostname: '3.imimg.com' },
      { protocol: 'https', hostname: '5.imimg.com' },
      { protocol: 'https', hostname: 'img.youtube.com' },
    ],
  },
};

export default nextConfig;
