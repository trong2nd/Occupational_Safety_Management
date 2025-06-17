import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    domains: [
      "res.cloudinary.com",
      "static.vecteezy.com",
      "taskium.s3.amazonaws.com",
    ],
  },
};

export default nextConfig;
