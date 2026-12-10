import type { APIRoute } from 'astro';
import { SITE_URL, absolute } from '../data/site';
import { rulings, letters } from '../data/documents';

// Built at deploy time: every page, the share image, and every PDF (Google indexes PDFs on their own).
const pages: { path: string; priority: string; changefreq: string }[] = [
  { path: '', priority: '1.0', changefreq: 'weekly' },
  { path: 'rulings/', priority: '0.9', changefreq: 'weekly' },
  { path: 'sanhedrin/', priority: '0.9', changefreq: 'monthly' },
  { path: 'relevance/', priority: '0.8', changefreq: 'monthly' },
  { path: 'smicha/', priority: '0.8', changefreq: 'monthly' },
  { path: 'articles/', priority: '0.8', changefreq: 'monthly' },
  { path: 'faq/', priority: '0.8', changefreq: 'monthly' },
  { path: 'parshiot/', priority: '0.7', changefreq: 'monthly' },
  { path: 'small-bet-din/', priority: '0.7', changefreq: 'monthly' },
  { path: 'tzochek/', priority: '0.6', changefreq: 'yearly' },
  { path: 'about/', priority: '0.6', changefreq: 'yearly' },
  { path: 'contact/', priority: '0.6', changefreq: 'yearly' },
  { path: 'letter/', priority: '0.5', changefreq: 'yearly' },
];

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

export const GET: APIRoute = () => {
  const today = new Date().toISOString().slice(0, 10);
  const latest = rulings[0]?.isoDate ?? today;
  const pdfs = [...rulings.filter((r) => r.file).map((r) => ({ file: r.file!, date: r.isoDate })), ...letters.map((l) => ({ file: l.file, date: undefined }))];

  const urls = [
    ...pages.map((p) => {
      const lastmod = p.path === '' || p.path === 'rulings/' ? latest : today;
      const image = p.path === '' ? `\n    <image:image><image:loc>${absolute('og-image.jpg')}</image:loc></image:image>` : '';
      return `  <url>\n    <loc>${SITE_URL}${p.path}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>${p.changefreq}</changefreq>\n    <priority>${p.priority}</priority>${image}\n  </url>`;
    }),
    ...pdfs.map((d) => `  <url>\n    <loc>${esc(absolute(d.file))}</loc>${d.date ? `\n    <lastmod>${d.date}</lastmod>` : ''}\n    <priority>0.6</priority>\n  </url>`),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urls.join('\n')}
</urlset>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
