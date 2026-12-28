// All copy for the הזנק instructor-recruitment page (/hazanek-team).
// Wording is taken as is from the team's brief ("בריף עמוד נחיתה - לגיוס
// מדריכים להזנק"); don't reword or add details here without their OK.

// One of the exact values Make's website scenario (9424367) routes. An unknown
// value is accepted by the webhook and then silently dropped.
export const PRODUCT_TYPE = 'הדרכה בהזנק'

export const CONTACT = { name: 'רועי ברוק', phone: '052-802-0303', href: 'tel:+972528020303' }

export const hero = {
  title: ['השירות נגמר.', 'השליחות ממשיכה.'],
  subtitle: 'הצטרפו לצוות מכינות הזנק של חמש אצבעות, והובילו בני ובנות י״ב בתהליך משמעותי לקראת שירות משמעותי.',
  urgency: 'ההכשרה מתחילה ב־24.1.2027. אם זה מדבר אליכם, זה הזמן להשאיר פרטים.',
  cta: 'אני רוצה לשמוע פרטים',
  image: '/hazanek-team/hero-briefing.webp',
  imageMobile: '/hazanek-team/hero-briefing-m.webp',
  imageAlt: 'מדריך עומד מול קבוצת חניכים וחניכות שיושבים על החול בסוף אימון שטח',
}

export const why = {
  title: ['יש תקופות שבהן אפשר ', 'להשפיע באמת.'],
  text: 'במכינת הזנק תהיו שם בשביל צעירים וצעירות ברגע חשוב ומעצב בחיים שלהם — תובילו, תדריכו ותעזרו להם להתכונן לשירות משמעותי.',
  image: '/hazanek-team/talk-forest.webp',
  imageAlt: 'שיחה קבוצתית ביער: מדריך עומד מול צעירים וצעירות שיושבים ומקשיבים',
}

export const who = {
  title: 'למי זה מתאים',
  items: [
    { text: 'גיל 21 ומעלה' },
    { text: 'כשירות גופנית מלאה' },
    { text: 'זמינות מלאה לכל התקופה' },
    { text: 'רקע בתפקידי לוחמה או שטח בצבא' },
    { text: 'ניסיון בתפקידי פיקוד, הדרכה או חינוך', plus: true },
    { text: 'בוגרי ובוגרות חמש אצבעות', plus: true },
  ],
  plusLabel: 'יתרון',
  image: '/hazanek-team/team-planning.webp',
  imageAlt: 'שני מדריכים ומדריכה מתכננים יחד תרגיל בשטח',
}

export const role = {
  title: 'פרטי התפקיד',
  periodLabel: 'תקופת העבודה:',
  period: '24.1–18.3.2027',
  periodNote: 'מהכשרת הצוות ועד לתחקיר ולסיום.',
  payLabel: 'שכר לכל התקופה:',
  pay: '16,000 ₪',
}

export const register = {
  title: 'הצטרפו לצוות',
  text: 'ההכשרה מתחילה ב־24.1.2027. השאירו פרטים, ורועי ברוק יחזור אליכם לשיחה.',
  submit: 'השאירו פרטים לשיחה',
  directLabel: 'לשיחה ישירה עם רועי ברוק:',
  success: 'תודה, קיבלנו את הפרטים. רועי ברוק יחזור אליכם בהקדם.',
  error: 'השליחה לא הצליחה. נסו שוב, או התקשרו לרועי:',
  labels: {
    name: 'שם מלא',
    phone: 'טלפון',
    age: 'גיל',
    military: 'רקע צבאי',
    experience: 'ניסיון בפיקוד/הדרכה/חינוך',
    availability: 'זמינות מלאה לכל התקופה',
  },
  image: '/hazanek-team/run-sunset.webp',
  imageAlt: 'צעירות וצעירים רצים יחד בשטח לאור שקיעה',
}

// Order (right to left) and relative sizes follow the partners' own layout
// sheet, 1.png in their logo folder. `scale` is each logo's height against the
// tallest one. Several files have see-through white areas: white background only.
export const partners = {
  label: 'שותפים',
  logos: [
    { name: 'קרן הדור הבא', src: '/hazanek-team/partners/next-generation-fund.webp', width: 372, scale: 0.87 },
    { name: 'צבא ההגנה לישראל', src: '/hazanek-team/partners/idf.webp', width: 346, scale: 0.9 },
    { name: 'משרד הביטחון, אגף ביטחוני־חברתי', src: '/hazanek-team/partners/defense-ministry.webp', width: 253, scale: 1 },
    { name: 'אגף כוח האדם, צה״ל', src: '/hazanek-team/partners/idf-manpower.webp', width: 320, scale: 0.81 },
    { name: 'משרד החינוך', src: '/hazanek-team/partners/education-ministry.webp', width: 215, scale: 0.95 },
    { name: 'מינהל חברה ונוער, משרד החינוך', src: '/hazanek-team/partners/youth-administration.webp', width: 317, scale: 0.85 },
    { name: 'מכינות ההזנק', src: '/hazanek-team/partners/hazanek-prep.webp', width: 340, scale: 0.8 },
  ],
}
