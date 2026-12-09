/** @type {import('next').NextConfig} */

const nextConfig = {
  poweredByHeader: false,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "api.carnivalcastle.com",
        pathname: "/uploads/theatreImg/**",
      },
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
        pathname: "/dklpvbfc/image/upload/**",
      },
    ],
  },
};
export default nextConfig;
