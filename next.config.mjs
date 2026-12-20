/** @type {import('next').NextConfig} */
const isProd = process.env.NODE_ENV === 'production';
const nextConfig = {
    // Services was retired in the 2026-12 redesign (DECISIONS.md D-12).
    async redirects() {
        return [{ source: '/services', destination: '/work', permanent: true }];
    },
    images: {
        remotePatterns: [
          {
            protocol: 'https',
            hostname: 'picsum.photos',
            port: '',
            pathname: '**',
          },
        ],
    },
};

export default nextConfig;
