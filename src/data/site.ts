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
  whatsappEn: 'https://wa.me/972543987273?text=' + encodeURIComponent('Hello, I found you through the Sanhedrin LeIsrael website'),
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

/* ───────────── English version ───────────── */

export type Lang = 'he' | 'en';

/** Internal link in the given language: English pages live under en/. */
export const hrefL = (lang: Lang, path = '') => href(lang === 'en' ? `en/${path}` : path);

/** Pages that exist in both languages (the key is the Hebrew path). */
export const TRANSLATED = ['', 'sanhedrin', 'relevance', 'smicha', 'small-bet-din', 'parshiot', 'tzochek', 'rulings', 'articles', 'faq', 'about', 'contact', 'accessibility'];

/** Language of a URL path. */
export const langOf = (pathname: string): Lang => (pathname.replace(BASE, '/').startsWith('/en/') || pathname.replace(BASE, '/') === '/en' ? 'en' : 'he');

/** The same page in both languages, or null when the page has no counterpart. */
export function alternates(pathname: string): { he: string; en: string } | null {
  const key = pathname.replace(BASE, '').replace(/^en(\/|$)/, '').replace(/\/+$/, '');
  if (!TRANSLATED.includes(key)) return null;
  return { he: hrefL('he', key), en: hrefL('en', key) };
}

export const SITE_EN = {
  name: 'Sanhedrin LeIsrael',
  tagline: 'Zion shall be redeemed with justice',
  description:
    'Sanhedrin LeIsrael: an initiative for the renewal of the Sanhedrin in our generation, the Great Court of seventy-one sages, to unite halachic ruling and restore the institutions of the Jewish people in its land.',
};

export const learnLinksEn: NavLink[] = [
  { href: hrefL('en', 'sanhedrin'), label: 'The Sanhedrin and Its Meaning', desc: 'What the Sanhedrin is and what it does' },
  { href: hrefL('en', 'relevance'), label: 'Why Now', desc: 'Why its renewal is urgent in our generation' },
  { href: hrefL('en', 'smicha'), label: 'The Renewal of Semicha', desc: 'How ordination was renewed, following the Rambam' },
  { href: hrefL('en', 'small-bet-din'), label: 'A Court of 23 in Every City', desc: 'A Sanhedrei Ketana for every community' },
];

export const studyLinksEn: NavLink[] = [
  { href: hrefL('en', 'parshiot'), label: 'The Sanhedrin in the Weekly Parasha', desc: 'A Torah thought for every parasha' },
  { href: hrefL('en', 'tzochek'), label: 'He Who Laughs Last', desc: 'A lesson from those who opposed the return to Zion' },
];

export const mainLinksEn: NavLink[] = [
  { href: hrefL('en', 'rulings'), label: 'Rulings & Documents' },
  { href: hrefL('en', 'articles'), label: 'Supporting Rabbis' },
  { href: hrefL('en', 'faq'), label: 'FAQ' },
  { href: hrefL('en', 'about'), label: 'About' },
];

export const linksFor = (lang: Lang) =>
  lang === 'en'
    ? { learn: learnLinksEn, study: studyLinksEn, main: mainLinksEn }
    : { learn: learnLinks, study: studyLinks, main: mainLinks };

/** Interface wording shared by the layout, menu, footer and page header. */
export const UI = {
  he: {
    name: SITE.name,
    tagline: SITE.tagline,
    home: 'ראשי',
    toHome: 'לעמוד הראשי',
    skip: 'דילוג לתוכן',
    mainNav: 'ניווט ראשי',
    menu: 'תפריט',
    aboutSanhedrin: 'על הסנהדרין',
    groupLearn: 'יסודות',
    groupStudy: 'עיון ודבר תורה',
    join: 'הצטרפו אלינו',
    joinContact: 'הצטרפו אלינו / צור קשר',
    contact: 'צור קשר',
    breadcrumb: 'פירורי לחם',
    switchLabel: 'English',
    switchTitle: 'This page in English',
    footerAbout: 'מיזם הסברה לקידום חידוש הסנהדרין בדורנו, בית הדין הגדול של שבעים ואחד חכמים, לאיחוד פסיקת ההלכה בעם ישראל.',
    footerNavLearn: 'על הסנהדרין',
    footerNavSite: 'באתר',
    officialSite: 'האתר הרשמי של הסנהדרין',
    whatsappMsg: 'הודעה בווטסאפ',
    updatesGroup: 'קבוצת העדכונים',
    facebook: 'פייסבוק',
    youtube: 'יוטיוב',
    support: 'תמיכה במיזם',
    rights: 'כל הזכויות שמורות.',
    accessibility: 'הצהרת נגישות',
    verse: '"וְאָשִׁיבָה שֹׁפְטַיִךְ כְּבָרִאשֹׁנָה"',
    verseRef: '(ישעיהו א, כו)',
    joinTitle: 'רוצים להיות שותפים?',
    joinText: 'הצטרפו לקבוצת העדכונים, שתפו את הדברים, או סייעו בקידום המיזם. כל עזרה מקרבת את חידוש הסנהדרין.',
    joinBtn: 'לקבוצת העדכונים',
    joinHelp: 'דרכי סיוע',
    imageAlt: 'ישיבת בית הדין של הסנהדרין',
  },
  en: {
    name: SITE_EN.name,
    tagline: SITE_EN.tagline,
    home: 'Home',
    toHome: 'home page',
    skip: 'Skip to content',
    mainNav: 'Main navigation',
    menu: 'Menu',
    aboutSanhedrin: 'The Sanhedrin',
    groupLearn: 'Foundations',
    groupStudy: 'Study and Torah',
    join: 'Join Us',
    joinContact: 'Join Us / Contact',
    contact: 'Contact',
    breadcrumb: 'Breadcrumb',
    switchLabel: 'עברית',
    switchTitle: 'עמוד זה בעברית',
    footerAbout: 'An initiative to advance the renewal of the Sanhedrin in our generation, the Great Court of seventy-one sages, to unite halachic ruling among the Jewish people.',
    footerNavLearn: 'The Sanhedrin',
    footerNavSite: 'On this site',
    officialSite: 'The official Sanhedrin website',
    whatsappMsg: 'WhatsApp message',
    updatesGroup: 'Updates group',
    facebook: 'Facebook',
    youtube: 'YouTube',
    support: 'Support the initiative',
    rights: 'All rights reserved.',
    accessibility: 'Accessibility statement',
    verse: '"I will restore your judges as at the first"',
    verseRef: '(Isaiah 1:26)',
    joinTitle: 'Want to take part?',
    joinText: 'Join the updates group, share what you read here, or help advance the initiative. Every bit of help brings the renewal of the Sanhedrin closer.',
    joinBtn: 'Join the updates group',
    joinHelp: 'Ways to help',
    imageAlt: 'A session of the Sanhedrin court',
  },
} as const;
