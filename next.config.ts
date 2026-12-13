import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  webpack: (config) => {
    // exceljs pulls in unzipper, which has an optional S3 code path we never use.
    config.resolve.alias = {
      ...config.resolve.alias,
      "@aws-sdk/client-s3": false,
    };
    return config;
  },
};

export default nextConfig;
