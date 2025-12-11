const path = require("path");

/** @type {import('next').NextConfig} */
const nextConfig = {
  sassOptions: {
    includePaths: [path.join(__dirname, "src")],
  },

  // Giữ webpack alias
  webpack: (config) => {
    config.resolve.alias["@"] = path.join(__dirname, "src");
    return config;
  },

  // Thêm turbopack config để tránh lỗi
  turbopack: {
  },
};

module.exports = nextConfig;
