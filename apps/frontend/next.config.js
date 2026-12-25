import createNextIntlPlugin from 'next-intl/plugin';

/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
        domains: ['avatars.githubusercontent.com', 'res.cloudinary.com'],
        remotePatterns: [new URL('https://avatars.githubusercontent.com')],
    },
};

export default createNextIntlPlugin()(nextConfig);
