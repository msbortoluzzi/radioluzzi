/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [{ source: '/artigos', destination: '/', permanent: false }]
  },
}

module.exports = nextConfig
