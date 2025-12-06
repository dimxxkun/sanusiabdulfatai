import { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
    return {
        name: 'Abdulfatai Sanusi | GIS Portfolio',
        short_name: 'GIS Portfolio',
        description: 'Geospatial & Remote Sensing Specialist portfolio showcasing GIS deployments, GeoAI projects, and web mapping solutions.',
        start_url: '/',
        display: 'standalone',
        background_color: '#0a0a0f',
        theme_color: '#00bcd4',
        orientation: 'portrait-primary',
        categories: ['portfolio', 'gis', 'technology'],
        icons: [
            {
                src: '/favicon.ico',
                sizes: 'any',
                type: 'image/x-icon',
            },
            {
                src: '/icon-192.png',
                sizes: '192x192',
                type: 'image/png',
            },
            {
                src: '/icon-512.png',
                sizes: '512x512',
                type: 'image/png',
            },
            {
                src: '/icon-512.png',
                sizes: '512x512',
                type: 'image/png',
                purpose: 'maskable',
            },
        ],
    };
}
