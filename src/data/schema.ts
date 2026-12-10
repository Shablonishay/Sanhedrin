import { SITE_URL, absolute, type Lang } from './site';
import { rulings, letters } from './documents';

function youTubeId(url: string) {
  const match = url.match(/(?:youtu\.be\/|youtube\.com\/watch\?v=)([\w-]+)/);
  return match ? match[1] : '';
}

/** Structured data (ItemList) for the rulings page, in either language. */
export function rulingsSchema(lang: Lang) {
  const en = lang === 'en';
  return {
    '@type': 'ItemList',
    name: en ? 'Rulings, calls and documents of the Sanhedrin court' : 'פסקי דין, קריאות ומסמכים של בית הדין של הסנהדרין',
    itemListOrder: 'https://schema.org/ItemListOrderDescending',
    numberOfItems: rulings.length + letters.length,
    itemListElement: [
      ...rulings.map((r, i) => {
        const summary = en ? r.en.summary : r.summary;
        const base = {
          name: en ? r.en.title : r.title,
          ...(summary ? { description: summary } : {}),
          inLanguage: r.video || r.file ? 'he' : en ? 'en' : 'he',
          author: { '@id': `${SITE_URL}#organization` },
        };
        const videoId = r.video ? youTubeId(r.video) : '';
        const item = r.video
          ? {
              '@type': 'VideoObject',
              ...base,
              uploadDate: r.isoDate,
              embedUrl: `https://www.youtube.com/embed/${videoId}`,
              thumbnailUrl: `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
              url: r.video,
            }
          : r.file
            ? { '@type': 'DigitalDocument', ...base, datePublished: r.isoDate, encodingFormat: 'application/pdf', url: absolute(r.file) }
            : { '@type': 'CreativeWork', ...base, inLanguage: 'en', datePublished: r.isoDate, url: r.link };
        return { '@type': 'ListItem', position: i + 1, item };
      }),
      ...letters.map((l, i) => ({
        '@type': 'ListItem',
        position: rulings.length + i + 1,
        item: {
          '@type': 'DigitalDocument',
          name: en ? l.en.title : l.title,
          description: en ? l.en.desc : l.desc,
          url: absolute(l.file),
          inLanguage: l.lang ?? 'he',
          encodingFormat: 'application/pdf',
          author: { '@id': `${SITE_URL}#organization` },
        },
      })),
    ],
  };
}
