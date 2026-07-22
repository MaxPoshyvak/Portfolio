/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
        domains: ['avatars.githubusercontent.com'],
        remotePatterns: [new URL('https://avatars.githubusercontent.com')],
    },
};

export default nextConfig;
