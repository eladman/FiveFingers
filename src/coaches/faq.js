// The coaches-course FAQ. Its own module so the page (CoachesCourseApp.jsx) and
// the FAQ structured data (src/lib/structuredData.js) read the same answers.

import { ADDRESS_DISPLAY } from '../data/contact'

export const faqItems = [
  { q: 'מתי מתחיל הקורס?', a: 'מועד פתיחת המחזור הבא יפורסם בקרוב. השאירו פרטים בטופס ונעדכן אתכם ראשונים.' },
  { q: 'כמה זמן נמשך הקורס?', a: 'הקורס הינו 8 מפגשים.' },
  { q: 'באיזה ימים מתקיים הקורס?', a: 'הקורס מתקיים בימי שישי, בנוסף תקחו חלק בהתנסויות בשטח בימי ראשון/שני' },
  { q: 'האם יש תשלום על הקורס?', a: 'אתם לא משלמים, אנחנו משלמים לך :). ההשתתפות מותנית בהתחייבות לשנה.' },
  { q: 'איפה מתקיים הקורס?', a: `${ADDRESS_DISPLAY}.` },
  { q: 'האם צריך ניסיון קודם באימון?', a: 'לא. הקורס מיועד גם למי שלא אימן בעבר אך מגיע עם מוטיבציה, רקע ספורטיבי ורצון להוביל.' },
]
