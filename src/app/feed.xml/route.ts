import { INSIGHT_LINKS } from '@/config/links';

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://sanusi-abdulfatai.vercel.app';

const INSIGHTS = [
    {
        title: "Designing Resilient Utility Network Models",
        description: "Lessons learned from building multi-hub IBEDC distribution models, plus tips for enforcing connectivity rules in ArcGIS Enterprise.",
        link: INSIGHT_LINKS.utilityNetworks,
        pubDate: new Date('2025-12-01'),
        category: "Utilities",
    },
    {
        title: "GeoAI for Disaster Response",
        description: "A primer on leveraging deep learning and satellite imagery for rapid flood damage assessment.",
        link: INSIGHT_LINKS.geoaiDisaster,
        pubDate: new Date('2025-12-01'),
        category: "GeoAI",
    },
    {
        title: "Field Data Collection at Scale",
        description: "Best practices for configuring ArcGIS Field Maps, Survey123, and QuickCapture for offline data collection in remote areas.",
        link: INSIGHT_LINKS.fieldDataCollection,
        pubDate: new Date('2025-12-01'),
        category: "Mobile GIS",
    },
];

function escapeXml(text: string): string {
    return text
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&apos;');
}

export async function GET() {
    const rssItems = INSIGHTS.map((item) => `
    <item>
      <title>${escapeXml(item.title)}</title>
      <link>${escapeXml(item.link)}</link>
      <description>${escapeXml(item.description)}</description>
      <pubDate>${item.pubDate.toUTCString()}</pubDate>
      <category>${escapeXml(item.category)}</category>
      <guid isPermaLink="true">${escapeXml(item.link)}</guid>
    </item>`).join('');

    const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Abdulfatai Sanusi | GIS Insights</title>
    <link>${BASE_URL}</link>
    <description>Geospatial insights, GeoAI tutorials, and GIS best practices from Abdulfatai Sanusi.</description>
    <language>en-us</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    <atom:link href="${BASE_URL}/feed.xml" rel="self" type="application/rss+xml"/>
    ${rssItems}
  </channel>
</rss>`;

    return new Response(rss, {
        headers: {
            'Content-Type': 'application/xml',
            'Cache-Control': 'max-age=3600, s-maxage=3600',
        },
    });
}
