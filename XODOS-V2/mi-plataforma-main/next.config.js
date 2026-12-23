/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  basePath: '/mi-plataforma',
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
};

module.exports = nextConfig;
