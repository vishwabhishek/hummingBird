const path = require('path');

const isStaticExport = process.env.LITESPEED_STATIC === 'true';

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false,
  ...(isStaticExport ? { output: 'export', trailingSlash: true } : {}),
  images: {
    unoptimized: true,
  },
  webpack: (config) => {
    config.resolve.alias['@'] = path.resolve(__dirname, 'src');
    return config;
  },
};

module.exports = nextConfig;
