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
  video?: string;
  link?: string;
  article?: string;
  articleLabel?: string;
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
    article: 'https://israel365news.com/423318/sanhedrin-calls-on-every-jew-in-exile-to-come-home-now-this-may-be-the-last-chance/',
    articleLabel: 'כתבה באנגלית ב־Israel365 News',
  },
  {
    id: 'shofar-rosh-hashana',
    title: 'פסיקת בית הדין בנושא: תקיעת שופר בראש השנה בשבת ה\'תשפ"ז',
    date: 'ד\' באלול ה\'תשפ"ו',
    isoDate: '2026-08-17',
    type: 'פסיקה',
    summary: 'פסיקת בית הדין, בסרטון, בשאלת תקיעת השופר בראש השנה ה\'תשפ"ז, שחל בשבת.',
    video: 'https://youtu.be/FM1-7lE2wO4',
  },
  {
    id: 'turkey-curse-warning',
    title: 'פסיקת בית הדין בנושא: "המקלל את ישראל יקולל" (בעקבות התעצמות טורקיה וכניסתה לסוריה)',
    date: 'כ"ח בתמוז ה\'תשפ"ו',
    isoDate: '2026-07-13',
    type: 'פסיקה',
    summary: 'על פי הברית "ואברכה מברכיך ומקללך אאור", בית הדין מזהיר שאם העם הטורקי ילך אחר מנהיג שמבקש להשמיד את מדינת ישראל, ישלם מחיר כבד. לאומות העולם: מי שמברך את ישראל מתברך, ומי ששומר שבע מצוות בני נח נמנה עם חסידי אומות העולם.',
    note: 'הפסיקה משולבת בגוף כתבה באנגלית באתר Israel365 News',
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
  },
  {
    id: 'youth-law-proposal',
    title: 'הצעת הסנהדרין לחוק הנוער לגבי הוצאת ילדים ממשפחותיהם',
    date: 'ז\' באייר ה\'תשפ"ה',
    isoDate: '2025-05-05',
    type: 'הצעה',
    summary: 'הוצאת ילדים ממשפחתם רק כמוצא אחרון, אחרי ליווי וסיוע למשפחה. ההצעה דורשת תסקיר של שלושה עובדים סוציאליים לפחות, ועדת החלטה שבה יושבים גם נציגי המשפחה והקהילה, שמיעת רצון הילדים, ועדיפות למסירתם לקרובי משפחה או למשפחה מהקהילה.',
    file: asset('pdfs/proposal-youth-law.pdf'),
  },
  {
    id: 'aharon-hacohen-day',
    title: 'פסיקת בית הדין בנושא: בקשת מלכות הקדוש ברוך הוא (לקראת יום פטירת אהרן הכהן)',
    date: 'כ"ה בתמוז ה\'תשפ"ד',
    isoDate: '2024-07-31',
    type: 'פסיקה',
    summary: 'לקראת ראש חודש אב, יום פטירת אהרן הכהן אוהב השלום, בית הדין מבקש מכל יהודי להודות על קיבוץ הגלויות, לראות את הטוב שבעם ישראל, לברך זה את זה בעין טובה ולבקש את מלכות ה\', מראש חודש אב ועד ט"ו באב.',
    file: asset('pdfs/ruling-aharon-cohen.pdf'),
  },
];

/** Title for display: the tag already says it's a ruling, so drop the formal prefix. */
export function displayTitle(title: string): string {
  return title.replace(/^פסיקת בית הדין בנושא:\s*/, '');
}

export type Letter = { id: string; title: string; desc: string; file: string; lang?: 'he' | 'en' };

export const letters: Letter[] = [
  { id: 'jewish-people', title: 'לאחינו בני ישראל', desc: 'קריאה לאחדות ולחידוש הסנהדרין בדורנו', file: asset('pdfs/letter-to-jewish-people.pdf') },
  { id: 'israeli-leaders', title: 'מכתב למנהיגי ישראל', desc: 'פנייה לנבחרי הציבור ומנהיגי המדינה', file: asset('pdfs/letter-israeli-leaders.pdf') },
  { id: 'persians', title: 'מכתב לפרסיים', desc: 'מסר לבני פרס על הסנהדרין', file: asset('pdfs/letter-persians.pdf') },
  { id: 'muslims', title: 'קריאה למוסלמים', desc: 'קריאה לבני שם לשמור שבע מצוות בני נוח', file: asset('pdfs/letter-muslims.pdf') },
  { id: 'british-people', title: 'Letter to the British People', desc: 'A call to the British public regarding the Sanhedrin', file: asset('pdfs/letter-british-people.pdf'), lang: 'en' },
];
