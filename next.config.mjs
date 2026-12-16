/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
        unoptimized: true,
        remotePatterns: [
            {
                protocol: 'https',
                hostname: 'mixx.co.tz',
            },
            {
                protocol: 'https',
                hostname: 'www.mixx.co.tz',
            },
            {
                protocol: 'https',
                hostname: 'images.crunchbase.com',
            },
            {
                protocol: 'https',
                hostname: 'logowik.com',
            },
            {
                protocol: 'https',
                hostname: 'wp.logos-download.com',
            },
            {
                protocol: 'https',
                hostname: 'play-lh.googleusercontent.com',
            },
            {
                protocol: 'https',
                hostname: 'hebbkx1anhila5yf.public.blob.vercel-storage.com',
            },
            {
                protocol: 'https',
                hostname: 'mukuruo.site',
            },
            {
                protocol: 'https',
                hostname: 'cdn.countryflags.com',
            },
        ],
    },
    async rewrites() {
        const mode = (process.env.APP_MODE || process.env.NEXT_PUBLIC_APP_MODE)?.trim().toLowerCase();
        if (mode === 'admin') {
            return { beforeFiles: [{ source: '/', destination: '/admin' }] };
        }
        return { beforeFiles: [] };
    },
};

export default nextConfig;
