/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [{ source: '/protocolos/contrastes', destination: '/protocolos', permanent: false }]
  },
}

module.exports = nextConfig
