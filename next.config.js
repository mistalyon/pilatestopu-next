/** @type {import('next').NextConfig} */
const nextConfig = {
    // Kendi sunucumuzda (Coolify / Docker) çalışır; Vercel'de de sorunsuzdur.
    output: "standalone",
    poweredByHeader: false,
    // vercel.json başlıkları yalnız Vercel'de geçerli; aynıları burada.
    async headers() {
        return [
            {
                source: "/(.*)",
                headers: [
                    { key: "X-Content-Type-Options", value: "nosniff" },
                    { key: "X-Frame-Options", value: "DENY" },
                    { key: "X-XSS-Protection", value: "1; mode=block" },
                    { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
                    { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(self)" },
                ],
            },
            ...["/sitemap.xml", "/robots.txt"].map((source) => ({
                source,
                headers: [{ key: "Cache-Control", value: "public, max-age=3600, s-maxage=3600" }],
            })),
        ];
    },
    images: {
        remotePatterns: [
            {
                protocol: "https",
                hostname: "www.pilatestopu.com",
            },
            {
                protocol: "https",
                hostname: "pilatestopu.com",
            },
            {
                protocol: "https",
                hostname: "cwcmgdfsozipuoiidmdf.supabase.co",
            },
        ],
    },
    typescript: {
        ignoreBuildErrors: true,
    },
    eslint: {
        ignoreDuringBuilds: true,
    },
    async redirects() {
        return [
            // Alan adının çıplak hali tek adrese (www) gider.
            {
                source: '/:path*',
                has: [{ type: 'host', value: 'pilatestopu.com' }],
                destination: 'https://www.pilatestopu.com/:path*',
                permanent: true,
            },
            // City redirects (old /{city}-pilates -> /p-c/{city})
            {
                source: '/p-c/istanbul-pilates',
                destination: '/p-c/istanbul',
                permanent: true,
            },
            {
                source: '/malatya-pilates',
                destination: '/p-c/malatya',
                permanent: true,
            },
            {
                source: '/bursa-pilates',
                destination: '/p-c/bursa',
                permanent: true,
            },
            // Neighborhood redirects (old /{neighborhood}-pilates -> /p-c/{city}/{neighborhood})
            {
                source: '/kadikoy-pilates',
                destination: '/p-c/istanbul/kadikoy',
                permanent: true,
            },
            {
                source: '/gorukle-pilates',
                destination: '/p-c/bursa/gorukle',
                permanent: true,
            },
            {
                source: '/nilufer-pilates',
                destination: '/p-c/bursa/nilufer',
                permanent: true,
            },
            {
                source: '/mudanya-pilates',
                destination: '/p-c/bursa/mudanya',
                permanent: true,
            },
        ];
    },
};

module.exports = nextConfig;
