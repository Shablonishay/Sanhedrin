import { asset } from './site';

export type Ruling = {
  /** unique; used for the #ruling-<id> share links */
  id: string;
  title: string;
  date: string;
  /** ISO date (Gregorian), for structured data and sorting */
  isoDate: string;
  type: 'פסיקה' | 'הצעה' | 'קריאה';
  summary?: string;
  note?: string;
  file?: string;
  /** English automatic translation of a Hebrew PDF (public/pdfs/en/), shown on the English site */
  fileEn?: string;
  video?: string;
  link?: string;
  article?: string;
  articleLabel?: string;
  /** English wording for the English site */
  en: { title: string; summary?: string; note?: string; articleLabel?: string };
};

// Newest first. Every entry needs a unique id.
export const rulings: Ruling[] = [
  {
    id: 'aliyah-call-5787',
    title: 'קריאת הסנהדרין לעלות מיידית לארץ ישראל',
    date: 'כ"ז בכסליו ה\'תשפ"ז',
    isoDate: '2026-12-07',
    type: 'קריאה',
    summary: 'בית הדין קורא לכל היהודים בארצות הגלות לעלות מיד לארץ ישראל, ולהתארגן לעלות יחד כקהילה, כל עוד הדבר אפשרי.',
    file: asset('pdfs/call-aliyah-5787.pdf'),
    fileEn: asset('pdfs/en/call-aliyah-5787.pdf'),
    article: 'https://israel365news.com/423318/sanhedrin-calls-on-every-jew-in-exile-to-come-home-now-this-may-be-the-last-chance/',
    articleLabel: 'כתבה באנגלית ב־Israel365 News',
    en: {
      title: "The Sanhedrin's Call to Make Aliyah to the Land of Israel Now",
      summary: 'The court calls on every Jew in the lands of exile to move to the Land of Israel at once, and to organize so as to come together as a community, while it is still possible.',
      articleLabel: 'Article in Israel365 News',
    },
  },
  {
    id: 'shofar-rosh-hashana',
    title: 'פסיקת בית הדין בנושא: תקיעת שופר בראש השנה בשבת ה\'תשפ"ז',
    date: 'ד\' באלול ה\'תשפ"ו',
    isoDate: '2026-08-17',
    type: 'פסיקה',
    summary: 'פסיקת בית הדין, בסרטון, בשאלת תקיעת השופר בראש השנה ה\'תשפ"ז, שחל בשבת.',
    video: 'https://youtu.be/FM1-7lE2wO4',
    en: {
      title: 'Blowing the Shofar on Rosh Hashana 5787, Which Falls on Shabbat',
      summary: "The court's ruling, on video and in Hebrew, on blowing the shofar on Rosh Hashana 5787, which falls on Shabbat.",
    },
  },
  {
    id: 'turkey-curse-warning',
    title: 'פסיקת בית הדין בנושא: "המקלל את ישראל יקולל" (בעקבות התעצמות טורקיה וכניסתה לסוריה)',
    date: 'כ"ח בתמוז ה\'תשפ"ו',
    isoDate: '2026-07-13',
    type: 'פסיקה',
    summary: 'על פי הברית "ואברכה מברכיך ומקללך אאור", בית הדין מזהיר שאם העם הטורקי ילך אחר מנהיג שמבקש להשמיד את מדינת ישראל, ישלם מחיר כבד. לאומות העולם: מי שמברך את ישראל מתברך, ומי ששומר שבע מצוות בני נח נמנה עם חסידי אומות העולם.',
    note: 'הפסיקה משולבת בגוף כתבה באנגלית באתר Israel365 News',
    en: {
      title: '"Whoever Curses Israel Will Be Cursed" (Following Turkey\'s Military Buildup and Its Entry into Syria)',
      summary: 'Based on the covenant "I will bless those who bless you, and curse him who curses you," the court warns that if the Turkish people follow a leader who seeks to destroy the State of Israel, they will pay a heavy price. To the nations: whoever blesses Israel is blessed, and whoever keeps the seven Noahide laws is counted among the righteous of the nations.',
      note: 'The full ruling appears within an English article on Israel365 News.',
    },
    link: 'https://israel365news.com/419611/turkeys-f-35-push-its-march-into-syria-and-the-sanhedrins-warning-whoever-curses-israel-will-be-cursed/#:~:text=The%20full%20ruling%2C%20issued%20by%20the%20Sanhedrin%E2%80%99s%20sitting%20court%2C%20reads%20as%20follows%3A',
  },
  {
    id: 'hostages-return',
    title: 'החלטת והכרזת בית הדין בנושא חזרת החטופים',
    date: 'ה\' במרחשוון ה\'תשפ"ו',
    isoDate: '2025-10-27',
    type: 'פסיקה',
    summary: 'בית הדין רואה בשחרור החטופים התגשמות נבואה, וקורא לעצרות שמחה עם החטופים ולעלייה לירושלים בשמחה עם עניים, יתומים ואלמנות. עוד מורה בית הדין לממשלה להחיל ריבונות ישראלית על חבל עזה, ולמערכות השלטון להוציא להורג מחבלים רוצחים.',
    file: asset('pdfs/ruling-hostages.pdf'),
    fileEn: asset('pdfs/en/ruling-hostages.pdf'),
    en: {
      title: "The Court's Decision and Declaration on the Return of the Hostages",
      summary: 'The court sees the release of the hostages as the fulfillment of prophecy, and calls for gatherings of rejoicing with the hostages and for going up to Jerusalem in joy together with the poor, orphans and widows. The court also instructs the government to apply Israeli sovereignty to the Gaza region, and the authorities to carry out the death penalty for murderous terrorists.',
    },
  },
  {
    id: 'youth-law-proposal',
    title: 'הצעת הסנהדרין לחוק הנוער לגבי הוצאת ילדים ממשפחותיהם',
    date: 'ז\' באייר ה\'תשפ"ה',
    isoDate: '2025-05-05',
    type: 'הצעה',
    summary: 'הוצאת ילדים ממשפחתם רק כמוצא אחרון, אחרי ליווי וסיוע למשפחה. ההצעה דורשת תסקיר של שלושה עובדים סוציאליים לפחות, ועדת החלטה שבה יושבים גם נציגי המשפחה והקהילה, שמיעת רצון הילדים, ועדיפות למסירתם לקרובי משפחה או למשפחה מהקהילה.',
    file: asset('pdfs/proposal-youth-law.pdf'),
    fileEn: asset('pdfs/en/proposal-youth-law.pdf'),
    en: {
      title: "The Sanhedrin's Proposal for the Youth Law on Removing Children from Their Families",
      summary: "Children should be removed from their family only as a last resort, after the family has been accompanied and helped. The proposal requires an assessment by at least three social workers, a decision committee that includes representatives of the family and the community, a hearing of the children's own wishes, and priority to placing them with relatives or with a family from their community.",
    },
  },
  {
    id: 'aharon-hacohen-day',
    title: 'פסיקת בית הדין בנושא: בקשת מלכות הקדוש ברוך הוא (לקראת יום פטירת אהרן הכהן)',
    date: 'כ"ה בתמוז ה\'תשפ"ד',
    isoDate: '2024-07-31',
    type: 'פסיקה',
    summary: 'לקראת ראש חודש אב, יום פטירת אהרן הכהן אוהב השלום, בית הדין מבקש מכל יהודי להודות על קיבוץ הגלויות, לראות את הטוב שבעם ישראל, לברך זה את זה בעין טובה ולבקש את מלכות ה\', מראש חודש אב ועד ט"ו באב.',
    file: asset('pdfs/ruling-aharon-cohen.pdf'),
    fileEn: asset('pdfs/en/ruling-aharon-cohen.pdf'),
    en: {
      title: "Seeking the Kingship of the Holy One, Blessed Be He (Ahead of the Anniversary of Aaron the Priest's Passing)",
      summary: "Ahead of Rosh Chodesh Av, the day Aaron the Priest, lover of peace, passed away, the court asks every Jew to give thanks for the ingathering of the exiles, to see the good in the people of Israel, to bless one another with a generous eye, and to seek the kingship of God, from Rosh Chodesh Av until Tu B'Av.",
    },
  },
];

/** Title for display: the tag already says it's a ruling, so drop the formal prefix. */
export function displayTitle(title: string): string {
  return title.replace(/^פסיקת בית הדין בנושא:\s*/, '');
}

export type Letter = { id: string; title: string; desc: string; file: string; fileEn?: string; lang?: 'he' | 'en'; en: { title: string; desc: string } };

export const letters: Letter[] = [
  { id: 'jewish-people', title: 'לאחינו בני ישראל', desc: 'קריאה לאחדות ולחידוש הסנהדרין בדורנו', file: asset('pdfs/letter-to-jewish-people.pdf'), fileEn: asset('pdfs/en/letter-to-jewish-people.pdf'), en: { title: 'To Our Brethren, the Children of Israel', desc: 'A call for unity and for renewing the Sanhedrin in our generation' } },
  { id: 'israeli-leaders', title: 'מכתב למנהיגי ישראל', desc: 'פנייה לנבחרי הציבור ומנהיגי המדינה', file: asset('pdfs/letter-israeli-leaders.pdf'), fileEn: asset('pdfs/en/letter-israeli-leaders.pdf'), en: { title: 'Letter to the Leaders of Israel', desc: "An appeal to the country's elected officials and leaders" } },
  { id: 'persians', title: 'מכתב לפרסיים', desc: 'מסר לבני פרס על הסנהדרין', file: asset('pdfs/letter-persians.pdf'), fileEn: asset('pdfs/en/letter-persians.pdf'), en: { title: 'Letter to the Persians', desc: 'A message to the people of Persia about the Sanhedrin' } },
  { id: 'muslims', title: 'קריאה למוסלמים', desc: 'קריאה לבני שם לשמור שבע מצוות בני נוח', file: asset('pdfs/letter-muslims.pdf'), fileEn: asset('pdfs/en/letter-muslims.pdf'), en: { title: 'A Call to the Muslims', desc: 'A call to the descendants of Shem to keep the seven Noahide laws' } },
  { id: 'british-people', title: 'Letter to the British People', desc: 'A call to the British public regarding the Sanhedrin', file: asset('pdfs/letter-british-people.pdf'), lang: 'en', en: { title: 'Letter to the British People', desc: 'A call to the British public regarding the Sanhedrin' } },
];

export const typeEn: Record<Ruling['type'], string> = { 'פסיקה': 'Ruling', 'הצעה': 'Proposal', 'קריאה': 'Call' };

/** English dates: the Hebrew calendar date ("27 Kislev 5787") and the civil date. */
export const hebrewDateEn = (iso: string) =>
  new Intl.DateTimeFormat('en-u-ca-hebrew', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
    .format(new Date(iso))
    .replace('Tamuz', 'Tammuz')
    .replace('Heshvan', 'Cheshvan');
export const civilDateEn = (iso: string) =>
  new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(iso));
