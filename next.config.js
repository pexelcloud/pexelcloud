/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  // Deshabilitar App Router para export estático
  experimental: {
    appDir: false,
  },
}

module.exports = nextConfig