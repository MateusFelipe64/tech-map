/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: [
    '@techmap/types',
    '@techmap/ui',
    '@techmap/api-client',
    '@techmap/classifier',
    '@techmap/funnel',
  ],
};

module.exports = nextConfig;
