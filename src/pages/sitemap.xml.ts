import type { APIRoute } from 'astro';
import { execFileSync } from 'node:child_process';
import { SITE_URL, absolute, TRANSLATED } from '../data/site';
import { rulings, letters } from '../data/documents';

// Built at deploy time: every page, the share image, and every PDF (Google indexes PDFs on their own).
// lastmod is the real date of the last commit that changed the page's source (or its data),
// and is left out when git history is unavailable, rather than faking "today".
const pages: { path: string; src: string[]; priority: string; changefreq: string }[] = [
  { path: '', src: ['src/pages/index.astro', 'src/data/documents.ts'], priority: '1.0', changefreq: 'weekly' },
  { path: 'rulings/', src: ['src/pages/rulings.astro', 'src/components/RulingsView.astro', 'src/data/documents.ts'], priority: '0.9', changefreq: 'weekly' },
  { path: 'sanhedrin/', src: ['src/pages/sanhedrin.astro'], priority: '0.9', changefreq: 'monthly' },
  { path: 'relevance/', src: ['src/pages/relevance.astro'], priority: '0.8', changefreq: 'monthly' },
  { path: 'smicha/', src: ['src/pages/smicha.astro'], priority: '0.8', changefreq: 'monthly' },
  { path: 'articles/', src: ['src/pages/articles.astro'], priority: '0.8', changefreq: 'monthly' },
  { path: 'faq/', src: ['src/pages/faq.astro'], priority: '0.8', changefreq: 'monthly' },
  { path: 'parshiot/', src: ['src/pages/parshiot.astro'], priority: '0.7', changefreq: 'monthly' },
  { path: 'small-bet-din/', src: ['src/pages/small-bet-din.astro'], priority: '0.7', changefreq: 'monthly' },
  { path: 'tzochek/', src: ['src/pages/tzochek.astro'], priority: '0.6', changefreq: 'yearly' },
  { path: 'about/', src: ['src/pages/about.astro'], priority: '0.6', changefreq: 'yearly' },
  { path: 'contact/', src: ['src/pages/contact.astro'], priority: '0.6', changefreq: 'yearly' },
  { path: 'accessibility/', src: ['src/pages/accessibility.astro'], priority: '0.3', changefreq: 'yearly' },
  { path: 'letter/', src: ['src/pages/letter.astro'], priority: '0.5', changefreq: 'yearly' },
];

// Every translated page also has an English twin under en/, listed with hreflang alternates both ways.
const keyOf = (path: string) => path.replace(/\/$/, '');
const enSrc = (key: string) => [`src/pages/en/${key || 'index'}.astro`, ...(key === '' || key === 'rulings' ? ['src/data/documents.ts'] : []), ...(key === 'rulings' ? ['src/components/RulingsView.astro'] : [])];
const enPages = pages
  .filter((p) => TRANSLATED.includes(keyOf(p.path)))
  .map((p) => ({ ...p, path: `en/${p.path}`, src: enSrc(keyOf(p.path)), priority: (Number(p.priority) - 0.1).toFixed(1) }));

function alternatesXml(path: string): string {
  const key = keyOf(path.replace(/^en\//, ''));
  if (!TRANSLATED.includes(key)) return '';
  const he = `${SITE_URL}${key ? key + '/' : ''}`;
  const en = `${SITE_URL}en/${key ? key + '/' : ''}`;
  return `\n    <xhtml:link rel="alternate" hreflang="he" href="${he}"/>\n    <xhtml:link rel="alternate" hreflang="en" href="${en}"/>\n    <xhtml:link rel="alternate" hreflang="x-default" href="${he}"/>`;
}

function lastChanged(files: string[]): string | undefined {
  try {
    const out = execFileSync('git', ['log', '-1', '--format=%cs', '--', ...files], { encoding: 'utf8' }).trim();
    return /^\d{4}-\d{2}-\d{2}$/.test(out) ? out : undefined;
  } catch {
    return undefined;
  }
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

export const GET: APIRoute = () => {
  const pdfs = [...rulings.filter((r) => r.file).map((r) => ({ file: r.file!, date: r.isoDate })), ...letters.map((l) => ({ file: l.file, date: undefined })),
    // automatic English translations of the Hebrew PDFs
    ...rulings.filter((r) => r.fileEn).map((r) => ({ file: r.fileEn!, date: r.isoDate })), ...letters.filter((l) => l.fileEn).map((l) => ({ file: l.fileEn!, date: undefined }))];

  const urls = [
    ...[...pages, ...enPages].map((p) => {
      const lastmod = lastChanged(p.src);
      const image = p.path === '' ? `\n    <image:image><image:loc>${absolute('og-image.jpg')}</image:loc></image:image>` : '';
      return `  <url>\n    <loc>${SITE_URL}${p.path}</loc>${lastmod ? `\n    <lastmod>${lastmod}</lastmod>` : ''}\n    <changefreq>${p.changefreq}</changefreq>\n    <priority>${p.priority}</priority>${alternatesXml(p.path)}${image}\n  </url>`;
    }),
    ...pdfs.map((d) => `  <url>\n    <loc>${esc(absolute(d.file))}</loc>${d.date ? `\n    <lastmod>${d.date}</lastmod>` : ''}\n    <priority>0.6</priority>\n  </url>`),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
