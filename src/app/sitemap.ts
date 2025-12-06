import { MetadataRoute } from 'next';

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://sanusi-abdulfatai.vercel.app';

export default function sitemap(): MetadataRoute.Sitemap {
    const currentDate = new Date().toISOString();

    return [
        {
            url: BASE_URL,
            lastModified: currentDate,
            changeFrequency: 'monthly',
            priority: 1,
        },
        {
            url: `${BASE_URL}/case-studies`,
            lastModified: currentDate,
            changeFrequency: 'monthly',
            priority: 0.8,
        },
        {
            url: `${BASE_URL}/case-studies/ibedc-utility-network-modernization`,
            lastModified: currentDate,
            changeFrequency: 'yearly',
            priority: 0.6,
        },
        {
            url: `${BASE_URL}/case-studies/geoai-disaster-intelligence-pipeline`,
            lastModified: currentDate,
            changeFrequency: 'yearly',
            priority: 0.6,
        },
    ];
}
