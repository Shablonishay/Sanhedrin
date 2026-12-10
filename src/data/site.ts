// Site-wide facts and links, in one place. Pages, the layout, the footer,
// the structured data and llms.txt all read from here.

export const BASE = import.meta.env.BASE_URL.replace(/\/?$/, '/');
export const ORIGIN = 'https://shablonishay.github.io';
export const SITE_URL = `${ORIGIN}${BASE}`;

/** Internal link with a trailing slash, so GitHub Pages serves it without a redirect. */
export const href = (path = '') => {
  if (!path) return BASE;
  const [p, hash] = path.split('#');
  const clean = p.replace(/^\/+|\/+$/g, '');
  return `${BASE}${clean ? clean + '/' : ''}${hash ? '#' + hash : ''}`;
};

/** Absolute URL of a public file (image, PDF). */
export const asset = (path: string) => `${BASE}${path.replace(/^\/+/, '')}`;
export const absolute = (path: string) => `${ORIGIN}${path.startsWith('/') ? path : BASE + path}`;

export const SITE = {
  name: 'סנהדרין לישראל',
  alternateName: ['Sanhedrin LeIsrael', 'הסנהדרין המתחדשת', 'בית הדין הגדול'],
  tagline: 'ציון במשפט תפדה ושביה בצדקה',
  description:
    'סנהדרין לישראל: מיזם לחידוש הסנהדרין בדורנו, בית הדין הגדול של שבעים ואחד חכמים, לאיחוד פסיקת ההלכה ולשיקום מוסדות עם ישראל בארצו.',
  email: 'sanhedrin.leisrael@gmail.com',
  phone: '054-398-7273',
  phoneIntl: '+972543987273',
  whatsapp: 'https://wa.me/972543987273?text=' + encodeURIComponent('שלום, הגעתי דרך האתר סנהדרין לישראל'),
  whatsappGroup: 'https://chat.whatsapp.com/JO8eiPqh3eyCYtZ7GDt9Xg',
  facebook: 'https://www.facebook.com/sanhedrin.leisrael',
  messenger: 'https://m.me/sanhedrin.leisrael',
  youtube: 'https://www.youtube.com/@%D7%A1%D7%A0%D7%94%D7%93%D7%A8%D7%99%D7%9F%D7%9C%D7%99%D7%A9%D7%A8%D7%90%D7%9C',
  bit: 'https://www.bitpay.co.il/app/charge/0543987273',
  officialSite: 'https://www.thesanhedrin.org',
  /** Bing Webmaster Tools verification code (the content of the msvalidate.01 meta tag). Empty until provided. */
  bingVerification: '',
  logo: 'images/a9aaac00894460c500a267eba47c2d1b.jpg',
  ogImage: 'og-image.jpg',
};

/** Split text into sentences, so each one can start on its own line. */
export function sentences(text: string): string[] {
  return text.split(/(?<=[.!?])\s+/).filter(Boolean);
}

/** Keep a rabbi's honorific (זצ"ל, שליט"א…) on the same line as his name. */
export function glue(name: string): string {
  return name.replace(/ (?=(זצ"ל|זצוק"ל|שליט"א|זיע"א|ז"ל|הי"ד)$)/, '\u00A0');
}

export type NavLink = { href: string; label: string; desc?: string };

/** The topic pages about the Sanhedrin itself, grouped under one menu. */
export const learnLinks: NavLink[] = [
  { href: href('sanhedrin'), label: 'הסנהדרין ומשמעה', desc: 'מהי הסנהדרין ומה תפקידה' },
  { href: href('relevance'), label: 'למה דווקא היום', desc: 'מדוע חידוש הסנהדרין דחוף בדורנו' },
  { href: href('smicha'), label: 'חידוש הסמיכה', desc: 'כיצד הוחדשה הסמיכה על פי הרמב"ם' },
  { href: href('small-bet-din'), label: 'סנהדרי קטנה בכל עיר', desc: 'בית דין של 23 בכל קהילה' },
];

/** Essays and weekly Torah, grouped apart from the foundations. */
export const studyLinks: NavLink[] = [
  { href: href('parshiot'), label: 'הסנהדרין בפרשת השבוע', desc: 'דבר תורה לכל פרשה' },
  { href: href('tzochek'), label: 'צוחק מי שצוחק אחרון', desc: 'הלקח ממתנגדי שיבת ציון' },
];

export const mainLinks: NavLink[] = [
  { href: href('rulings'), label: 'פסיקות ומסמכים' },
  { href: href('articles'), label: 'רבנים תומכים' },
  { href: href('faq'), label: 'שאלות נפוצות' },
  { href: href('about'), label: 'אודות' },
];
