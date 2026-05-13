/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    return [
      {
        source: '/api/:path*',
        destination: 'http://localhost:5000/api/:path*'
      },
      {
        source: '/landing.html',
        destination: '/'
      },
      {
        source: '/:slug.html',
        destination: '/:slug'
      }
    ];
  }
};

module.exports = nextConfig;
