// All copy for the הזנק instructor-recruitment page (/hazanek-team).
// Wording is taken as is from the team's brief ("בריף עמוד נחיתה - לגיוס
// מדריכים להזנק"); don't reword or add details here without their OK.

// One of the exact values Make's website scenario (9424367) routes. An unknown
// value is accepted by the webhook and then silently dropped.
export const PRODUCT_TYPE = 'הדרכה בהזנק'

export const TAL = { name: 'טל ליבשטיין', phone: '050-205-0242', href: 'tel:+972502050242' }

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
  text: 'ההכשרה מתחילה ב־24 בינואר. השאירו פרטים, וטל ליבשטיין יחזור אליכם לשיחה.',
  submit: 'השאירו פרטים לשיחה',
  directLabel: 'לשיחה ישירה עם טל ליבשטיין:',
  success: 'תודה, קיבלנו את הפרטים. טל ליבשטיין יחזור אליכם בהקדם.',
  error: 'השליחה לא הצליחה. נסו שוב, או התקשרו לטל:',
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
