/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ['localhost'],
  },
  output: 'export',
  trailingSlash: true,
  distDir: 'out',
  assetPrefix: '',
}

module.exports = nextConfig
