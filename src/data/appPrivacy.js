/**
 * Privacy policy of the Five Fingers app (5ED), shown on /privacy#app (Hebrew)
 * and /privacy#app-en (English). The app stores and Garmin read this text, so
 * the two languages must say the same thing: change them together.
 *
 * It describes what the app ACTUALLY does. The facts were checked against the
 * app's code in December 2026 (expo-supabase-starter). A new SDK, AI provider
 * or partner in the app means a change here.
 *
 * Block shapes inside `body`:
 *   'text'                  → paragraph
 *   { lead, text }          → paragraph with a bold opening
 *   { list: [...] }         → bullets; each is 'text' or ['label', 'text']
 */
export const APP_EMAIL = 'elad@5fingers.org.il'

export const APP_PRIVACY_HE = {
  id: 'app',
  lang: 'he',
  dir: 'rtl',
  title: 'מדיניות פרטיות: אפליקציית חמש אצבעות',
  updated: 'עדכון אחרון: דצמבר 2026',
  sections: [
    {
      title: 'על מי ועל מה המדיניות חלה',
      body: [
        'חלק זה חל על אפליקציית חמש אצבעות (5ED), על אפליקציית השעון שלנו ועל השירותים שמחוברים אליהן. האפליקציה מופעלת על ידי חמש אצבעות בע"מ, ח.פ. 515785467, הצדף 2, הרצליה. רוב המשתמשים/ות הם בני ובנות נוער שמתאמנים/ות בקבוצות שלנו.',
      ],
    },
    {
      title: 'איזה מידע אנחנו אוספים',
      body: [
        {
          list: [
            ['פרטי חשבון', 'שם מלא, מספר זהות, טלפון, מגדר, תאריך לידה, בית ספר וכיתה, הקבוצה שלכם, ותמונת פרופיל אם בחרתם להעלות.'],
            ['פרטי הורה', 'שם וטלפון של הורה או אפוטרופוס, וכתובת דוא"ל אם נמסרה לנו.'],
            ['הצהרת בריאות', 'מגבלות רפואיות, פציעות מהשנה האחרונה וחתימה.'],
            ['אימונים וכושר', 'תוצאות מבדקים, נוכחות, מטרות, תוכניות אימון, אימונים שבוצעו, נקודות והישגים.'],
            ['תשובות וטקסטים', 'שאלונים, ובהם מגבלות גופניות שציינתם בבניית תוכנית אימון, דירוג הקושי של אימון ומה שכתבתם אחרי אימון.'],
            ['מידע מהצוות', 'נוכחות, תוצאות, ציונים והערות שמאמנים/ות ואנשי צוות רושמים.'],
            ['הודעות', 'הודעות, תגובות, תמונות, הודעות קוליות וקבצים שנשלחים בצ\'אט של האפליקציה, ופניות אלינו.'],
            ['מיקום', 'מיקום GPS מדויק בזמן ריצה שהתחלתם באפליקציה, גם כשהמסך כבוי או כשהאפליקציה ברקע, עד לסיום הריצה. האפליקציה מבקשת רשות מראש, ואפשר לסרב או לבטל בהגדרות המכשיר. שאר האפליקציה תמשיך לעבוד.'],
            ['שימוש ומכשיר', 'המסכים שנפתחו והפעולות באפליקציה, סוג המכשיר ומערכת ההפעלה, דיווחי תקלות ומזהה לשליחת התראות.'],
          ],
        },
        'חלק מהמידע מגיע אלינו ממערכת הניהול של התנועה (Tazman), שבה נשמרים הפרטים שמסרתם בהרשמה.',
        {
          lead: 'מצלמה, מיקרופון ותמונות.',
          text: 'האפליקציה מבקשת גישה רק כשמשתמשים בתכונה שצריכה אותה. באתגרים המצולמים ספירת החזרות נעשית במכשיר שלכם. הסרטון לא נשלח אלינו, ורק התוצאה נשמרת.',
        },
        'אין חובה חוקית למסור לנו את המידע, אבל בלי פרטי החשבון לא נוכל לפתוח חשבון באפליקציה.',
      ],
    },
    {
      title: 'Garmin ו-Strava',
      body: [
        'החיבור לשעון או לשירות חיצוני הוא בחירה שלכם, והאפליקציה עובדת גם בלעדיו.',
        {
          lead: 'Garmin.',
          text: 'כשמחברים שעון Garmin, אנחנו שולחים אליו את האימון המתוכנן. בסיום הריצה אנחנו מקבלים את מועד האימון, המרחק, הזמן, נתוני המקטעים ומסלול ה-GPS. אם נציע חיבור לחשבון Garmin Connect ותאשרו אותו במסך ההרשאה של Garmin, נוכל לשלוח אימונים לחשבון ולקבל ממנו נתוני פעילות, כמו מרחק, זמן, קצב ודופק.',
        },
        'אנחנו משתמשים בנתוני Garmin כדי להציג לכם את האימון, להשוות בין התכנון לביצוע, להתאים את תוכנית האימון ולהראות התקדמות. איננו מוכרים אותם ואיננו משתמשים בהם לפרסום.',
        {
          lead: 'Strava.',
          text: 'אם חיברתם חשבון Strava, אנחנו מקבלים ממנו פרטי אימונים, כמו שם האימון, מועד, מרחק, זמן, קלוריות, דופק וטיפוס מצטבר.',
        },
        {
          lead: 'ניתוק Garmin.',
          text: 'אפשר לנתק את Garmin בכל עת בפנייה אלינו. אחרי הניתוק לא נקבל נתונים חדשים, ונמחק את נתוני Garmin שקיבלנו תוך 30 יום.',
        },
        {
          lead: 'ניתוק Strava.',
          text: 'אפשר לנתק את Strava באפליקציה. אחרי הניתוק לא נקבל נתונים חדשים. אימונים שכבר התקבלו נשארים בחשבון שלכם, ונמחק אותם אם תבקשו.',
        },
      ],
    },
    {
      title: 'למה אנחנו משתמשים במידע',
      body: [
        {
          list: [
            'לבנות ולהתאים תוכניות אימון, אתגרים ומשוב.',
            'להציג התקדמות אישית וקבוצתית, טבלאות ותחרויות.',
            'לאפשר למאמנים/ות ולצוות ללוות את המתאמנים/ות ולשמור על בטיחותם/ן.',
            'לשלוח הודעות והתראות ולתת תמיכה.',
            'להבין איך משתמשים באפליקציה, לאתר תקלות ולשפר אותה.',
          ],
        },
      ],
    },
    {
      title: 'בינה מלאכותית',
      body: [
        'אנחנו משתמשים במודל Claude של חברת Anthropic. המידע נשלח אליה למטרות האלה:',
        {
          list: [
            ['תוכניות אימון ומשוב למתאמנים/ות', 'שם, גיל, מגדר, מטרות, תוצאות מבדקים, ביצועי אימונים, מגבלות גופניות או רפואיות שציינתם בבניית התוכנית ומה שכתבתם אחרי אימון.'],
            ['סיכומים אישיים אחרי סימולציות גיבוש', 'שם פרטי, גיל, ציונים, תוצאות מבדקים והערות המאמנים/ות. איש או אשת צוות בודקים ומאשרים כל סיכום לפני שהוא נשלח.'],
            ['תשובות לשאלות של מאמנים/ות ומנהלים/ות', 'פרטי מתאמנים/ות שהשואל/ת מורשה לראות, ובהם שם, קבוצה, נוכחות, וטלפונים של המתאמן/ת ושל ההורה.'],
          ],
        },
        'בצ\'אט העזרה למאמנים/ות אנחנו משתמשים במודל של חברת OpenAI. נשלח אליה מה שהמאמן/ת כותב/ת, ולפי הצורך שמות המתאמנים/ות בקבוצה, נוכחות ופרטי אימונים. OpenAI משמשת אותנו גם ליצירת תמונות לכתבות, בלי מידע על מתאמנים/ות.',
        'התוכן שה-AI יוצר עלול להיות שגוי. הוא אינו ייעוץ רפואי ואינו מחליף מאמן/ת או רופא/ה.',
        {
          lead: 'בדיקת בטיחות.',
          text: 'מערכת אוטומטית בודקת חלק מהטקסטים שמתאמנים/ות כותבים/ות כדי לזהות סימני מצוקה או סכנה. הבדיקה הזו נעשית בשרתים שלנו, בלי AI חיצוני. אם נמצא סימן כזה, אנשי צוות מורשים מקבלים התראה ויכולים לקרוא את הטקסט.',
        },
      ],
    },
    {
      title: 'מי רואה את המידע',
      body: [
        'המאמנים/ות שלכם ואנשי צוות מורשים רואים את המידע שהם צריכים לתפקידם. מתאמנים/ות אחרים/ות יכולים/ות לראות את מה שמוצג בקבוצה, בטבלאות ובצ\'אט. סיכום אישי של סימולציית גיבוש נפתח גם בקישור אישי שמיועד להורים.',
        'אנחנו נעזרים בספקים האלה:',
        {
          list: [
            ['Supabase', 'אחסון הנתונים, התחברות ושרתים.'],
            ['Anthropic ו-OpenAI', 'עיבוד בבינה מלאכותית, כמתואר למעלה.'],
            ['PostHog', 'מדידת השימוש באפליקציה: שם, תפקיד, קבוצה, המסכים שנפתחו ופעולות באפליקציה. המידע נשמר בארצות הברית.'],
            ['Sentry', 'דיווחי תקלות, ולפעמים הקלטה של מהלך השימוש שבה הטקסטים והתמונות מוסתרים. המידע נשמר בגרמניה.'],
            ['Expo', 'שליחת התראות לטלפון, דרך Apple ו-Google.'],
            ['Make', 'העברת מידע בין המערכות שלנו ושליחת מיילים.'],
            ['Garmin ו-Strava', 'העברת אימונים, רק אם חיברתם אותם.'],
          ],
        },
        'חלק מהספקים מעבדים או שומרים מידע מחוץ לישראל, ובכלל זה באיחוד האירופי ובארצות הברית.',
        {
          lead: 'הטבות משותפים.',
          text: 'אם בחרתם לחשוף באפליקציה קוד הנחה של שותף, למשל HOKA, הלחיצה היא הסכמה לקבל ממנו דואר, כפי שכתוב ליד הכפתור. אנחנו שומרים את הקוד ואת ההסכמה, ורק במקרה כזה עשויים להעביר לשותף פרטי קשר לצורך הדיוור. אפשר לבטל את ההסכמה בפנייה אלינו.',
        },
        'חוץ מהמקרה הזה, איננו מעבירים מידע אישי למפרסמים. איננו מוכרים מידע אישי. נמסור מידע לרשויות רק כשהחוק מחייב.',
      ],
    },
    {
      title: 'כמה זמן המידע נשמר',
      body: [
        {
          list: [
            ['חשבון פעיל', 'המידע נשמר כל עוד החשבון פעיל.'],
            ['אחרי מחיקת החשבון', 'המידע האישי, נתוני האימונים והמסלולים נמחקים תוך 30 יום.'],
            ['נתוני Garmin', 'נמחקים תוך 30 יום מניתוק החיבור.'],
            ['גיבויים', 'עותקים מוצפנים עשויים להישמר עד 90 יום.'],
            ['חובה חוקית', 'מידע שהחוק מחייב לשמור יישמר לתקופה הנדרשת בלבד.'],
          ],
        },
        'נתונים מצטברים שאינם מזהים אתכם עשויים להישמר ללא הגבלת זמן.',
      ],
    },
    {
      title: 'קטינים/ות והורים',
      body: [
        'רוב המשתמשים/ות באפליקציה הם קטינים/ות. הצהרת הבריאות של מתאמן/ת קטין/ה נחתמת על ידי הורה או אפוטרופוס. איננו מבקשים כיום אישור הורה נפרד לשימוש באפליקציה.',
        'הורה או אפוטרופוס יכולים לפנות אלינו כדי לעיין במידע על ילדם/ילדתם, לתקן אותו, לבקש את מחיקתו או לבקש לנתק שעון או שירות מחובר. נטפל בבקשה תוך 30 יום.',
      ],
    },
    {
      title: 'הזכויות שלכם/ן',
      body: [
        'אפשר לעיין בפרטים שלכם ולעדכן אותם באפליקציה, ולמחוק את החשבון בהגדרות האפליקציה. כדי לקבל עותק של המידע, לתקן פרט שאי אפשר לשנות באפליקציה או לבקש מחיקה, פנו אלינו. נשיב לבקשות תוך 30 יום.',
        'אם לדעתכם לא טיפלנו בבקשה כראוי, אפשר לפנות לרשות להגנת הפרטיות.',
      ],
    },
    {
      title: 'אבטחת מידע',
      body: [
        'המידע מועבר בחיבור מוצפן, והגישה אליו מוגבלת לפי תפקיד. אין מערכת בטוחה לחלוטין. אם יקרה אירוע אבטחה שפוגע במידע שלכם, נפעל כפי שהחוק מחייב.',
      ],
    },
    {
      title: 'שינויים ויצירת קשר',
      body: ['נפרסם כאן כל שינוי במדיניות ונעדכן את התאריך. על שינוי מהותי נודיע באפליקציה.'],
      contact: { before: 'לשאלות ולבקשות: ', or: ' או ' },
    },
  ],
}

export const APP_PRIVACY_EN = {
  id: 'app-en',
  lang: 'en',
  dir: 'ltr',
  title: 'Privacy Policy: Five Fingers App',
  updated: 'Last updated: December 2026',
  sections: [
    {
      title: 'Who and what this covers',
      body: [
        'This section covers the Five Fingers (5ED) app, our watch app and the services connected to them. The app is operated by Five Fingers Ltd (חמש אצבעות בע"מ), company number 515785467, 2 HaTzedef St, Herzliya, Israel. Most users are teenagers who train in our groups.',
      ],
    },
    {
      title: 'Information we collect',
      body: [
        {
          list: [
            ['Account details', 'full name, ID number, phone, gender, date of birth, school and grade, your team, and a profile photo if you choose to add one.'],
            ['Parent details', 'name and phone number of a parent or guardian, and an email address if one was given to us.'],
            ['Health declaration', 'medical limitations, injuries from the past year and a signature.'],
            ['Training and fitness', 'test results, attendance, goals, training plans, completed workouts, points and achievements.'],
            ['Answers and text', 'questionnaires, including physical limitations you mention when building a training plan, workout difficulty ratings and what you write after a workout.'],
            ['Information from staff', 'attendance, results, scores and notes recorded by coaches and staff.'],
            ['Messages', 'messages, reactions, photos, voice messages and files sent in the app’s chat, and messages you send us.'],
            ['Location', 'precise GPS location during a run you start in the app, even when the screen is off or the app is in the background, until the run ends. The app asks first. You can refuse, or withdraw permission in your device settings, and the rest of the app will keep working.'],
            ['Usage and device', 'screens opened and actions taken in the app, device type and operating system, error reports and an identifier used to send notifications.'],
          ],
        },
        'Some of this information comes from the movement’s management system (Tazman), which holds the details you gave when you registered.',
        {
          lead: 'Camera, microphone and photos.',
          text: 'The app asks for access only when you use a feature that needs it. In camera challenges, repetitions are counted on your device. The video is not sent to us, and only the result is saved.',
        },
        'You are not legally required to give us this information, but without the account details we cannot open an account in the app.',
      ],
    },
    {
      title: 'Garmin and Strava',
      body: [
        'Connecting a watch or an outside service is your choice, and the app works without it.',
        {
          lead: 'Garmin.',
          text: 'When you connect a Garmin watch, we send it your planned workout. When you finish a run, we receive its date and time, distance, duration, segment data and GPS route. If we offer a Garmin Connect account link and you approve it on Garmin’s consent screen, we may send workouts to your account and receive activity data from it, such as distance, duration, pace and heart rate.',
        },
        'We use Garmin data to show your workout, compare the plan with what you did, adjust your training plan and show progress. We do not sell it or use it for advertising.',
        {
          lead: 'Strava.',
          text: 'If you connect a Strava account, we receive workout details such as title, date, distance, duration, calories, heart rate and elevation gain.',
        },
        {
          lead: 'Disconnecting Garmin.',
          text: 'You can disconnect Garmin at any time by contacting us. We then stop receiving new data and delete the Garmin data we received within 30 days.',
        },
        {
          lead: 'Disconnecting Strava.',
          text: 'You can disconnect Strava in the app. We then stop receiving new data. Workouts we already received stay in your account, and we delete them if you ask.',
        },
      ],
    },
    {
      title: 'How we use information',
      body: [
        {
          list: [
            'To build and adjust training plans, challenges and feedback.',
            'To show personal and team progress, leaderboards and competitions.',
            'To let coaches and staff support trainees and keep them safe.',
            'To send messages and notifications and provide support.',
            'To understand how the app is used, find faults and improve it.',
          ],
        },
      ],
    },
    {
      title: 'Artificial intelligence',
      body: [
        'We use the Claude model from Anthropic. Information is sent to Anthropic for these purposes:',
        {
          list: [
            ['Training plans and feedback for trainees', 'name, age, gender, goals, test results, workout performance, physical or medical limitations you mention when building the plan, and what you write after a workout.'],
            ['Personal summaries after selection-day simulations', 'first name, age, scores, test results and coaches’ notes. A staff member reviews and approves every summary before it is sent.'],
            ['Answers to questions from coaches and managers', 'details of trainees that the person asking is authorized to see, including name, team, attendance, and trainee and parent phone numbers.'],
          ],
        },
        'The help chat for coaches uses a model from OpenAI. It receives what the coach writes and, when needed, the names of trainees in the team, attendance and workout details. We also use OpenAI to create images for articles, without any trainee information.',
        'AI-generated content can be wrong. It is not medical advice and does not replace a coach or doctor.',
        {
          lead: 'Safety check.',
          text: 'An automated system checks some of the text that trainees write for signs of distress or danger. This check runs on our own servers without an outside AI. If it finds such a sign, authorized staff are alerted and can read the text.',
        },
      ],
    },
    {
      title: 'Who sees the information',
      body: [
        'Your coaches and authorized staff see the information they need for their role. Other trainees can see what appears in the team, on leaderboards and in chat. A personal summary of a selection-day simulation can also be opened through a personal link meant for parents.',
        'We use these service providers:',
        {
          list: [
            ['Supabase', 'data storage, sign-in and servers.'],
            ['Anthropic and OpenAI', 'AI processing, as described above.'],
            ['PostHog', 'measuring how the app is used: name, role, team, screens opened and actions in the app. Stored in the United States.'],
            ['Sentry', 'error reports, and sometimes a recording of the session in which text and images are hidden. Stored in Germany.'],
            ['Expo', 'phone notifications, through Apple and Google.'],
            ['Make', 'moving information between our systems and sending email.'],
            ['Garmin and Strava', 'workout transfer, only if you connect them.'],
          ],
        },
        'Some providers process or store information outside Israel, including in the European Union and the United States.',
        {
          lead: 'Partner offers.',
          text: 'If you choose to reveal a partner’s discount code in the app, for example from HOKA, tapping the button is consent to receive mail from that partner, as stated next to the button. We keep the code and the consent, and only in that case may we give the partner contact details for the mailing. You can withdraw this consent by contacting us.',
        },
        'Apart from that case, we do not pass personal information to advertisers. We do not sell personal information. We give information to authorities only when the law requires it.',
      ],
    },
    {
      title: 'How long we keep information',
      body: [
        {
          list: [
            ['Active account', 'we keep information while the account is active.'],
            ['After account deletion', 'personal information, training data and routes are deleted within 30 days.'],
            ['Garmin data', 'deleted within 30 days of disconnecting.'],
            ['Backups', 'encrypted copies may remain for up to 90 days.'],
            ['Legal duty', 'information the law requires us to keep is kept only for the required period.'],
          ],
        },
        'Aggregated data that does not identify you may be kept without a time limit.',
      ],
    },
    {
      title: 'Minors and parents',
      body: [
        'Most app users are minors. A parent or guardian signs a minor’s health declaration. We do not currently ask for separate parental consent to use the app.',
        'A parent or guardian may contact us to see, correct or delete their child’s information, or to have a connected watch or service disconnected. We will handle the request within 30 days.',
      ],
    },
    {
      title: 'Your rights',
      body: [
        'You can see and update your details in the app, and delete your account in the app settings. To get a copy of your information, correct a detail you cannot change in the app or ask for deletion, contact us. We respond to requests within 30 days.',
        'If you think we did not handle your request properly, you can contact Israel’s Privacy Protection Authority.',
      ],
    },
    {
      title: 'Security',
      body: [
        'Information travels over an encrypted connection, and access is limited by role. No system is completely secure. If a security incident affects your information, we will act as the law requires.',
      ],
    },
    {
      title: 'Changes and contact',
      body: ['We will post any change to this policy here and update the date. We will announce material changes in the app.'],
      contact: { before: 'Questions and requests: ', or: ' or ' },
    },
  ],
}
