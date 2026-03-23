import { useState, useEffect } from "react";

const PHONE = "02-580-XXXX";
const EMAIL = "shefi@betar-illit.muni.il";
const ADDRESS = "רח' הרב שך 12, ביתר עילית";
const HOURS = "א׳–ה׳ 08:00–16:00";

const sections = [
  { id: "home", label: "ראשי" },
  { id: "about", label: "אודות" },
  { id: "services", label: "שירותים" },
  { id: "team", label: "הצוות" },
  { id: "parents", label: "להורים" },
  { id: "teams", label: "לצוותים" },
  { id: "pricing", label: "עלויות" },
  { id: "forms", label: "טפסים" },
  { id: "faq", label: "שאלות נפוצות" },
  { id: "contact", label: "צרו קשר" },
];

const servicesData = [
  { icon: "🔍", title: "איתור, הערכה ואבחון", desc: "הערכה פסיכולוגית מקיפה לתלמידים עם צרכים מיוחדים, כמתחייב מחוק החינוך המיוחד. האבחון כולל מפגשים עם הילד, ההורים והצוות החינוכי." },
  { icon: "💬", title: "ייעוץ והדרכת הורים", desc: "מפגשי הדרכה קצרי טווח להורים, סדנאות קבוצתיות ומפגשים פרטניים. כולל תוכנית 'דלת פתוחה' — עד 5 מפגשים ללא הפניה." },
  { icon: "🏫", title: "ייעוץ למערכת החינוך", desc: "הדרכת צוותים פדגוגיים, מנהלים, גננות ויועצים. סיוע בבניית תוכניות עבודה מותאמות ובקידום אקלים חינוכי מיטבי." },
  { icon: "🚨", title: "חירום ומשבר", desc: "צוות התערבות לזמן חירום המעניק עזרה ראשונה פסיכולוגית. מענה מיידי במצבי דחק ומצוקה ברמה הקהילתית, המערכתית והפרטנית." },
  { icon: "🤝", title: "ועדות זכאות ואפיון", desc: "נציגות קבועה בוועדות השמה, ועדות זכאות לשילוב וועדות עירוניות. ליווי הורים וצוותים בתהליכי קביעת זכאות." },
  { icon: "🧩", title: "תוכניות ייחודיות", desc: "פיתוח חוסן בגיל הרך · 'שקול ובטוח' — כישורי חיים ומוגנות · מרחב בגנים — איתור והתערבות דרך משחק · התערבות טיפולית לנוער." },
  { icon: "💰", title: "שפ״מ — שירות פסיכולוגי משלים", desc: "שירותים מורחבים בתשלום מסובסד: אבחונים מקיפים, טיפול פרטני וקבוצתי, הדרכת הורים מורחבת וסדנאות מקצועיות." },
  { icon: "📋", title: "למידה רגשית-חברתית (SEL)", desc: "תוכניות לקידום מיומנויות רגשיות וחברתיות בקרב תלמידים, צוותים חינוכיים ובקהילה. בניית חוסן ורווחה נפשית." },
];

const serviceDetailsSections = [
  {
    icon: "🔍",
    title: "איתור, הערכה ואבחון",
    intro: "אנו עורכים הערכות פסיכולוגיות מקיפות במטרה להבין לעומק את צרכיו של התלמיד ולבנות עבורו תוכנית תמיכה מדויקת. תהליך ההערכה כולל מפגשים עם הילד, הוריו והצוות החינוכי, תצפיות ועוד, בהתאם לשיקול דעתו המקצועי של הפסיכולוג/ית.",
    items: [
      "אבחון פסיכו-דידקטי ואבחון דידקטי: לאיתור ומיפוי לקויות למידה.",
      "אבחון קשב וריכוז (ADHD): הערכה מקיפה של הפרעות קשב, היפראקטיביות וקשיים בתפקודים ניהוליים.",
      "הערכה רגשית: אבחון קשיים רגשיים והתנהגותיים.",
      "הערכה על הרצף האוטיסטי (ASD): הערכה לתלמידים הנמצאים על הרצף האוטיסטי.",
      "הערכת אינטליגנציה (IQ): בניית פרופיל קוגניטיבי להבנת נקודות החוזק והקושי.",
      "הערכת מסוכנות: הערכה מקצועית ורגישה במצבי סיכון אובדני.",
    ],
    referral: "הורים: הפנייה נעשית דרך הצוות החינוכי (גננת, מלמד, יועצ/ת). צוותי חינוך: הפנייה נעשית ישירות לפסיכולוג/ית המלווה את המוסד.",
  },
  {
    icon: "💬",
    title: "טיפול, ייעוץ והדרכת הורים",
    intro: "אנו מאמינים בשותפות מלאה עם ההורים ורואים בהם גורם מרכזי בקידום רווחתו של הילד. אנו מציעים מגוון רחב של התערבויות טיפוליות וייעוציות, המבוססות על גישות מוכחות מחקרית.",
    items: [
      "טיפול פרטני: טיפול פסיכודינמי, טיפול קוגניטיבי-התנהגותי (CBT) לטווח קצר או ארוך.",
      "טיפול במשחק (Play Therapy): כולל התערבויות דיאדיות (הורה-ילד).",
      "טיפול קבוצתי וטיפול משפחתי: לחיזוק מיומנויות חברתיות ושיפור הדינמיקה המשפחתית.",
      "טיפול ממוקד טראומה: שימוש בכלים מתקדמים כמו EMDR, PE, CBT-Trauma Focused.",
      "הדרכת הורים פרטנית וקבוצתית: הסמכות החדשה (פרופ' חיים עומר), מודל אייכה (ד\"ר אתי כהן), מודלים להתמודדות עם קשיי התנהגות וקשב (ראסל בארקלי, רוס גרין).",
    ],
    referral: "הורים: ניתן לפנות דרך הצוות החינוכי, או ישירות לפסיכולוג/ית המסגרת לבחינת הצורך.",
  },
  {
    icon: "🏫",
    title: "ייעוץ למערכת החינוך",
    intro: "אנו מלווים את הנהלות בתי הספר והצוותים הפדגוגיים, ומספקים להם כלים מקצועיים לקידום אקלים חינוכי מיטבי, הכלה והתמודדות עם אתגרים מורכבים.",
    items: [
      "הדרכה וליווי שוטף: סיוע בהתמודדות עם קשיים לימודיים, רגשיים, חברתיים והתנהגותיים של תלמידים.",
      "בניית תוכניות התערבות: יצירת תוכניות מותאמות אישית לתלמידים או לכיתות.",
      "פיתוח מקצועי: העברת סדנאות והכשרות לצוותי ניהול ומורים, תוך שימוש במודלים של אימון (Coaching), מודלים פסיכודינמיים והדרכות ניהוליות.",
    ],
    referral: "צוותי חינוך והנהלות: פונים ישירות למנהל/ת השפ\"ח לתיאום ייעוץ וליווי מערכתי.",
  },
  {
    icon: "🚨",
    title: "התערבות במצבי חירום ומשבר",
    intro: "לשפ\"ח צוות התערבות מיומן למתן מענה מיידי במצבי דחק וחירום ברמה הקהילתית, המערכתית והפרטנית. מטרתנו היא לסייע בהחזרת תחושת הביטחון והרציפות התפקודית.",
    items: [
      "עזרה ראשונה נפשית: סיוע לנפגעי חרדה ומתן תמיכה ראשונית בזירת האירוע.",
      "תמיכה מערכתית: מיפוי צרכים, הפעלת פרוטוקולים להתערבות בזיכרון (Memory Intervention) וייעוץ חוסן לקהילות, משפחות ויחידים.",
      "ליווי והמשך טיפול: לאחר האירוע, סיוע למערכת לחזור לשגרה והמשך טיפול באמצעות כלים מבוססי ראיות (CBT, EMDR).",
    ],
    referral: "צוות החירום מופעל על ידי הנהלת מינהל החינוך והרשות המקומית במצבי חירום מוכרזים.",
  },
  {
    icon: "🤝",
    title: "ועדות זכאות וליווי מערכתי",
    intro: "פסיכולוגי השפ\"ח מהווים נציגות מקצועית וקבועה בוועדות עירוניות שונות, במטרה להבטיח שכל תלמיד יקבל את המעטפת החינוכית והטיפולית המדויקת לו.",
    items: [
      "ועדות זכאות ואפיון (לחינוך המיוחד)",
      "ועדות שילוב בבתי הספר ובגני הילדים",
    ],
    referral: null,
  },
  {
    icon: "💰",
    title: "שפ״מ — שירות פסיכולוגי משלים",
    intro: "בנוסף לסל השירותים הציבורי, אנו מפעילים שירותים מורחבים בתשלום מסובסד, המאפשרים קבלת מענה שאינו נכלל בסל הבסיסי.",
    items: [
      "אבחונים מקיפים (פסיכו-דידקטי ועוד)",
      "טיפול פרטני או קבוצתי מורחב",
      "הדרכת הורים מורחבת",
      "סדנאות מקצועיות",
    ],
    referral: null,
  },
];

const audienceServicesData = [
  {
    icon: "🧒",
    title: "לילדים בגיל הרך והוריהם",
    intro: "השנים הראשונות הן היסודות לחיים שלמים. אנו כאן כדי ללוות אתכם, ההורים, ולחזק אתכם ואת ילדיכם באתגרים הייחודיים לגיל זה.",
    items: [
      "חיזוק הקשר בין ההורה לילד (טיפול דיאדי): עבודה משותפת עם הורה וילד לחיזוק הביטחון, הוויסות הרגשי והקשר ביניכם.",
      "הדרכה הורית ממוקדת: מתן כלים להצבת גבולות מתוך אהבה, התמודדות עם התפרצויות זעם, וליווי בתהליכי גמילה.",
      "ליווי הורים לילדים עם צרכים ייחודיים: תמיכה והכוונה להורים המתמודדים עם אתגרי קשב וריכוז (ADHD) או קשיים בתקשורת (ASD) בגיל הרך.",
      "הבנת קשיים רגשיים: סיוע בהבנת הרקע לקשיים רגשיים במשפחה ומתן כלים להתמודדות בריאה.",
    ],
  },
  {
    icon: "✏️",
    title: "לתלמידי בתי הספר והוריהם",
    intro: "גיל בית הספר מביא עמו התמודדויות חברתיות, לימודיות ורגשיות. מטרתנו היא להעניק לילדים כלים ולמנוע מקשיים קטנים להפוך לבעיות גדולות.",
    items: [
      "שירות מונע — לא צריך \"אבחנה\" כדי לקבל עזרה: ילדים רבים חווים קשיים שאינם \"הפרעה\". טיפול הוא הזדמנות לעבד רגשות, לרכוש כלים חברתיים ולמנוע התפתחות של בעיות עתידיות.",
      "מרחב בטוח לשיחה (טיפול במשחק או בשיחה): מקום בטוח לעבד חוויות כמו חרדות, דחייה חברתית, מצבי רוח, קשיים בקשרים או התמודדות עם אווירה מורכבת בבית.",
      "הדרכת הורים: ייעוץ ממוקד בנושאים כמו ניהול חרדות של הילד, ויסות התנהגות, חיזוק הביטחון העצמי והתמודדות עם אתגרי קשב וריכוז.",
    ],
  },
  {
    icon: "👤",
    title: "לנוער וצעירים (עד גיל 21 בחינוך המיוחד)",
    intro: "גיל ההתבגרות הוא תקופה של חיפוש, בירור וגיבוש זהות. אנו מציעים מרחב דיסקרטי ומכבד לשיח על האתגרים הייחודיים לגיל זה.",
    items: [
      "מרחב אישי לשיח: מקום בטוח ולא שיפוטי לדבר על כל מה שמעסיק — גיבוש זהות אישית וערכית, התמודדות עם לחצים חברתיים, ובירור שאלות פנימיות.",
      "כלים להתמודדות: טיפול פרטני המסייע בהתמודדות עם חרדה, דיכאון, קשיים חברתיים, וכן במצבי סיכון, תוך שמירה מלאה על סודיות.",
      "ליווי הורים למתבגרים: הדרכה כיצד לשמור על קשר פתוח, להציב גבולות נכונים ולתמוך במתבגר בתקופה מורכבת.",
    ],
  },
  {
    icon: "👨‍👩‍👧",
    title: "להורים ומשפחות",
    intro: "אתם העוגן של ילדיכם. אנו כאן כדי לחזק אתכם בתפקידכם המשמעותי.",
    items: [
      "הדרכת הורים (Parent Training): מפגשים ממוקדים ומעשיים להקניית כלים ושיטות להתמודדות יומיומית.",
      "טיפול הורי (Parent Therapy): תהליך עמוק יותר להבנת המקור לקשיים, חיזוק החוסן ההורי ושיפור הקשר עם הילדים.",
      "טיפול משפחתי (Family Therapy): מפגשים עם כל בני המשפחה במטרה לשפר את התקשורת, לפתור קונפליקטים ולחזק את התא המשפחתי.",
    ],
  },
  {
    icon: "🏫",
    title: "למסגרות החינוך והצוותים הפדגוגיים",
    intro: "אנו רואים בצוותי החינוך שותפים מלאים לקידום רווחתם הנפשית של התלמידים.",
    items: [
      "ייעוץ וליווי להנהלות: תמיכה בתהליכי קבלת החלטות, ניהול צוות, וטיפול בדינמיקה ארגונית ומערכתית.",
      "סדנאות והכשרות לצוותים: בנושאים כמו איתור תלמידים בסיכון, קידום אקלים כיתתי מיטבי, הטמעת תוכניות SEL ועבודה עם תלמידים מאתגרים.",
      "סיוע בבניית תוכניות התערבות: מיפוי צרכים, בניית תוכניות עבודה פרטניות וכיתתיות, ומעקב אחר התקדמותן.",
      "התערבות במצבי משבר: ליווי ותמיכה מערכתית בזמן אמת.",
    ],
  },
];

const parentArticles = [
  { title: "בשלות לכיתה א׳ — מתי הילד מוכן?", excerpt: "איך יודעים שהילד בשל? על הסימנים שכדאי לשים לב אליהם ומה ההורים יכולים לעשות כדי לתמוך בתהליך.", tag: "גיל הרך", color: "#22d3ee" },
  { title: "קשיי קשב וריכוז — מה חשוב לדעת", excerpt: "הסבר על הפרעות קשב, מתי לפנות לאבחון ואיך לתמוך בילד במסגרת הבית והלימודים.", tag: "קשב", color: "#a78bfa" },
  { title: "גיל ההתבגרות — אתגרים ואיך להתמודד", excerpt: "שינויים רגשיים וחברתיים בגיל ההתבגרות, דרכי תקשורת עם מתבגרים ומתי כדאי לפנות לעזרה מקצועית.", tag: "התבגרות", color: "#fb923c" },
  { title: "חינוך מיוחד — זכויות ותהליכים", excerpt: "מדריך להורים: מהי ועדת זכאות ואפיון, מה מגיע לילד שלכם ואיך מתנהל התהליך.", tag: "חינוך מיוחד", color: "#4ade80" },
  { title: "הורות ברשת — שימוש בטוח במסכים", excerpt: "המלצות מקצועיות לניהול זמן מסך, סכנות ברשת וכיצד לנהל שיחה פתוחה עם הילדים.", tag: "הורות", color: "#f472b6" },
  { title: "חרדה אצל ילדים — סימנים ודרכי תמיכה", excerpt: "איך מזהים חרדה, מה ההבדל בין חרדה נורמטיבית לבעייתית ומה ההורים יכולים לעשות.", tag: "רגשי", color: "#fbbf24" },
];

const teamDirector = { name: "ד\"ר ליאור סומך", role: "מנהל השירות הפסיכולוגי", dept: "" };

const teamMen = [
  { name: "אטלס משה", role: "פסיכולוג בהתמחות חינוכית", dept: "תלמודי תורה" },
  { name: "אייזנר אלי", role: "פסיכולוג חינוכי מומחה", dept: "תלמודי תורה" },
  { name: "בשארי יהודה", role: "פסיכולוג בהתמחות חינוכית ותעסוקתית", dept: "תלמודי תורה" },
  { name: "גולד איתיאל", role: "פסיכולוג חינוכי מומחה מדריך", dept: "תלמודי תורה" },
  { name: "גולדברג אליה", role: "פסיכולוג בהתמחות חינוכית", dept: "תלמודי תורה" },
  { name: "הוקמן יוסף", role: "פסיכולוג חינוכי מומחה, מנהל שפ\"מ, אחראי תחום מוגנות בנים", dept: "תלמודי תורה" },
  { name: "וינברג מיכאל", role: "פסיכולוג בהתמחות חינוכית", dept: "תלמודי תורה" },
  { name: "זרן הלל", role: "פסיכולוג חינוכי מומחה מדריך", dept: "מדריך בכיר" },
  { name: "לוין אליסף", role: "פסיכולוג חינוכי מומחה", dept: "תלמודי תורה" },
  { name: "מייזליק אבי", role: "פסיכולוג בהתמחות חינוכית", dept: "תלמודי תורה" },
  { name: "מילר יצחק", role: "פסיכולוג חינוכי מומחה, חבר צוות מוביל, אחראי תחום נוער", dept: "תלמודי תורה" },
  { name: "נווה רועי", role: "פסיכולוג חינוכי מומחה, רכז חינוך מיוחד, חבר צוות מוביל", dept: "תלמודי תורה" },
  { name: "נוימן נועם", role: "פסיכולוג חינוכי מומחה", dept: "תלמודי תורה" },
  { name: "עזריאלי ניר", role: "פסיכולוג בהתמחות חינוכית", dept: "תלמודי תורה" },
  { name: "צימרמן אפרים", role: "פסיכולוג בהתמחות חינוכית", dept: "תלמודי תורה" },
  { name: "קייטס אביחי", role: "פסיכולוג בהתמחות חינוכית", dept: "תלמודי תורה" },
  { name: "רוזנבלום מיכה", role: "פסיכולוג בהתמחות חינוכית", dept: "תלמודי תורה" },
  { name: "שועלי גד צבי", role: "פסיכולוג בהתמחות חינוכית", dept: "תלמודי תורה" },
  { name: "שטיינמץ יחזקאל", role: "פסיכולוג חינוכי מומחה, חבר צוות מוביל", dept: "תלמודי תורה" },
];

const teamWomen = [
  { name: "אוסטרובסקי אסתר אמונה", role: "פסיכולוגית בהתמחות חינוכית", dept: "בתי ספר וגנים" },
  { name: "אשקי אביבה", role: "פסיכולוגית בהתמחות חינוכית", dept: "בתי ספר וגנים" },
  { name: "ביטון בתיה", role: "פסיכולוגית בהתמחות חינוכית ותעסוקתית", dept: "בתי ספר וגנים" },
  { name: "בלן לאה", role: "פסיכולוגית בהתמחות חינוכית", dept: "בתי ספר וגנים" },
  { name: "בנישו רחל", role: "פסיכולוגית בהתמחות חינוכית", dept: "בתי ספר וגנים" },
  { name: "גבאי אהובה", role: "פסיכולוגית חינוכית מומחית", dept: "בתי ספר וגנים" },
  { name: "גולדמן אנאל", role: "פסיכולוגית בהתמחות חינוכית", dept: "בתי ספר וגנים" },
  { name: "הרק חיה רבקה", role: "פסיכולוגית בהתמחות חינוכית", dept: "בתי ספר וגנים" },
  { name: "כהן אביטל", role: "פסיכולוגית בהתמחות חינוכית", dept: "בתי ספר וגנים" },
  { name: "ד\"ר ג'ניפר מאלץ", role: "פסיכולוגית התפתחותית מומחית", dept: "גני ילדים" },
  { name: "מיינהרט רות", role: "פסיכולוגית בהתמחות חינוכית, רכזת גיל הרך", dept: "בתי ספר וגנים" },
  { name: "סעדה רחל", role: "פסיכולוגית בהתמחות חינוכית", dept: "בתי ספר וגנים" },
  { name: "פרידמן-ברג חני", role: "פסיכולוגית חינוכית מומחית מדריכה, חברת צוות מוביל, אחראית תחום הדרכה", dept: "מדריכה בכירה" },
  { name: "קירמייר אסתי", role: "פסיכולוגית בהתמחות חינוכית ותעסוקתית", dept: "בתי ספר וגנים" },
  { name: "ריז'יק תהילה", role: "פסיכולוגית בהתמחות חינוכית, רכזת תחום אובדנות", dept: "בתי ספר וגנים" },
  { name: "ד\"ר שטאובר גילה", role: "פסיכולוגית חינוכית מומחית, רכזת מוגנות, חברת צוות מוביל", dept: "בתי ספר וגנים" },
];

const collaborationsData = [
  {
    icon: "🏛️",
    title: "המחלקה לשירותים חברתיים (רווחה)",
    desc: "עבודה בשותפות הדוקה: חוות דעת מקצועיות בתהליכים הדורשים בחינה מעמיקה (כגון היעדרות ממושכת מלימודים), וטיפול משפחתי למשפחות המופנות דרך המחלקה.",
  },
  {
    icon: "💼",
    title: "השירות הפסיכולוגי התעסוקתי",
    desc: "סיוע לנוער ולצעירים בבחירת מסלול לימודים או קריירה. תהליכי הכוונה לזיהוי נקודות חוזק ונטיות טבעיות, ובניית מסלול עתידי מתאים.",
  },
  {
    icon: "🏠",
    title: "מתנ\"סים ומרכזים קהילתיים",
    desc: "הנגשת ידע פסיכולוגי בלב הקהילה: הרצאות וסדנאות להורים, לצוותי חינוך ולקהל הרחב בנושאים כמו אתגרי התבגרות, הצבת גבולות וחיזוק חוסן נפשי.",
  },
  {
    icon: "🎯",
    title: "התוכנית הלאומית 360",
    desc: "שותפות מרכזית בתוכנית הלאומית לילדים ולנוער בסיכון: איתור, ליווי, מניעה, ותמיכה פסיכולוגית מותאמת לנערים ונערות המתמודדים עם אתגרים מורכבים.",
  },
  {
    icon: "🛡️",
    title: "תוכנית מטיב\"ה",
    desc: "הטמעת כלים ושיטות לצמצום התנהגויות אלימות ופוגעניות במוסדות החינוך, ויצירת אקלים מיטבי המאפשר צמיחה והתפתחות לכל תלמיד.",
  },
];

const initiativesData = [
  {
    icon: "🎮",
    title: "סדנאות \"כח המשחק\"",
    subtitle: "חשיבות המשחק בגיל הרך בתלמודי תורה",
    desc: "סדרה של סדנאות ייעודיות למלמדים ולהורים בתלמודי תורה. המשחק אינו עומד בסתירה ללמידה, אלא מהווה כלי רב עוצמה לחיזוק יכולות הריכוז, הוויסות הרגשי, היצירתיות והמיומנויות החברתיות — ובכך תורם ישירות להצלחת הילדים בלימוד התורה ובחיי היום-יום.",
    result: "מלמדים המקבלים כלים חדשים וילדים המגיעים ללמידה מתוך רוגע, סקרנות ומוכנות גבוהה יותר.",
  },
  {
    icon: "🛡️",
    title: "\"שומרים על הילדים\"",
    subtitle: "חינוך למוגנות אישית ברגישות מרבית",
    desc: "תוכנית שנבנתה מתוך התייעצות מעמיקה ומתוך כבוד מלא לאורחות החיים והערכים של הקהילה. מלמדים מושגים כמו \"מרחב אישי\", \"סוד טוב וסוד רע\", וחשיבות הפנייה למבוגר מהימן, תוך שימוש בשפה נקייה, צנועה ומותאמת.",
    result: "ילדים שיודעים לשמור על עצמם, והורים ואנשי צוות שמקבלים ביטחון וכלים מעשיים להתמודדות עם נושא רגיש זה.",
  },
];

const formsData = [
  { name: "טופס הסכמת הורים להתערבות פסיכולוגית", type: "PDF", icon: "📄" },
  { name: "טופס הסכמת הורים לאבחון פסיכולוגי", type: "PDF", icon: "📄" },
  { name: "טופס ויתור סודיות — הרשאה למסירת מידע", type: "PDF", icon: "📄" },
  { name: "בקשה לקבלת ממצאי הערכה / אבחון", type: "PDF", icon: "📄" },
  { name: "הפניה להערכה רגשית / הערכת סיכון", type: "PDF", icon: "📄" },
  { name: "שאלון בשלות לכיתה א׳ — להורים", type: "PDF", icon: "📄" },
];

const faqData = [
  {
    q: "איך פונים לשירות הפסיכולוגי?",
    a: "ישנן שתי דרכים עיקריות: (1) דרך מסגרת החינוך — ניתן לפנות לגננת, למלמד, ליועצ/ת או להנהלת המוסד, והם יפנו אותנו אליכם בדיסקרטיות. זו הדרך המומלצת. (2) פנייה ישירה אלינו — הורים יכולים לפנות למזכירות השפ\"ח בטלפון או דרך טופס יצירת קשר באתר. בכל מקרה, פסיכולוג/ית ייצור עמכם קשר טלפוני לשיחת היכרות ראשונית וסודית.",
  },
  {
    q: "האם פנייה לשירות תיצור לילד שלי \"תווית\" או \"תיק\"?",
    a: "זו שאלה מובנת, והתשובה חד-משמעית — לא. מטרתנו הפוכה: אנחנו לא יוצרים תוויות, אלא מעניקים כלים. תפקידנו לזהות נקודות חוזק ולסייע להתגבר על קשיים. כל התיעוד נשמר במערכות מאובטחות וחסויות של השפ\"ח בלבד, בכפוף לכללי האתיקה המחמירים, ואינו נגיש לאף גורם חיצוני. התערבות מוקדמת היא הדרך הטובה ביותר למנוע מקשיים קטנים להפוך לבעיות גדולות.",
  },
  {
    q: "מה קורה עם הסודיות של המידע?",
    a: "סודיות היא ערך עליון ואבן יסוד בעבודתנו. אנו מחויבים לסודיות רפואית מלאה על פי חוק זכויות החולה וכללי האתיקה. שום מידע על ילדכם לא יימסר לאף גורם מחוץ לשפ\"ח ללא אישור מפורש בכתב מכם. בעבודה מול בית הספר, אנו משתפים אך ורק מידע הכרחי לקידום הילד — תמיד בתיאום מלא אתכם ובאישורכם.",
  },
  {
    q: "מה קורה בפגישה הראשונה?",
    a: "הפגישה הראשונה ('אינטייק') היא פגישת היכרות. מטרתה לאפשר לכם לספר על הרקע ועל הקשיים, ולנו — להקשיב, לשאול ולהבין את התמונה המלאה. זו שיחה פתוחה באווירה בטוחה ולא שיפוטית. בסיומה נחשוב יחד על הדרך להמשך. אינכם מחויבים לשום דבר.",
  },
  {
    q: "האם אני חייב/ת לתת הסכמה בכתב?",
    a: "כן. שום התערבות — מפגישת היכרות, דרך אבחון ועד טיפול — לא תתבצע ללא ידיעתכם והסכמתכם המפורשת בכתב. אנו רואים בכך חלק מהותי מהשותפות המלאה עם ההורים. אתם מכירים את ילדכם טוב מכולם, והתהליך נעשה אתכם ולמענכם.",
  },
  {
    q: "האם השירות כרוך בתשלום?",
    a: "סל השירותים הציבורי (שפ\"ח) — ללא תשלום: ייעוץ לצוותי חינוך, התערבות במצבי חירום, הערכות לצורך ועדות זכאות ואפיון. שירות פסיכולוגי משלים (שפ\"מ) — בתשלום מסובסד: אבחונים מקיפים, טיפולים רגשיים, הדרכות הורים מורחבות.",
  },
  {
    q: "מה ההבדל בין שפ\"ח לשפ\"מ?",
    a: "השפ\"ח הוא השירות הציבורי הבסיסי, והשפ\"מ הוא מסלול משלים המאפשר להרחיב את המענה. חשוב: השירות בשני המסלולים ניתן על ידי אותו צוות פסיכולוגים מקצועי, באותה רמה גבוהה, ובכפוף לאותם כללי אתיקה וסודיות.",
  },
  {
    q: "לאילו גילאים ניתן השירות?",
    a: "בחינוך הרגיל: מגיל 3 (במקרים חריגים) ועד סוף כיתה ח'. בחינוך המיוחד: מגיל 3 עד גיל 21. להורים: שירותי הדרכה וייעוץ זמינים להורים לילדים בכל הגילאים, כולל מתחת לגיל 3.",
  },
];

function useScrollSpy(ids) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-30% 0px -60% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);
  return active;
}

function AccordionItem({ title, children, defaultOpen = false, icon }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div
      style={{
        background: open ? "rgba(37,99,235,0.04)" : "#fff",
        border: "1px solid",
        borderColor: open ? "rgba(37,99,235,0.18)" : "#e8e4df",
        borderRadius: 14,
        overflow: "hidden",
        transition: "all 0.25s",
      }}
    >
      <button
        onClick={() => setOpen(!open)}
        style={{
          width: "100%",
          padding: "18px 24px",
          border: "none",
          background: "transparent",
          cursor: "pointer",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          fontFamily: "inherit",
          textAlign: "right",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          {icon && <span style={{ fontSize: 22 }}>{icon}</span>}
          <span style={{ fontSize: 15, fontWeight: 700, color: "#1e293b", lineHeight: 1.5 }}>{title}</span>
        </div>
        <span
          style={{
            fontSize: 20,
            color: "#94a3b8",
            transition: "transform 0.25s",
            transform: open ? "rotate(180deg)" : "none",
            flexShrink: 0,
            marginRight: 12,
          }}
        >
          ▾
        </span>
      </button>
      {open && (
        <div style={{ padding: "0 24px 20px", borderTop: "1px solid #e8e4df" }}>
          <div style={{ paddingTop: 16 }}>{children}</div>
        </div>
      )}
    </div>
  );
}

function FaqItem({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <div
      onClick={() => setOpen(!open)}
      style={{
        background: open ? "rgba(37,99,235,0.06)" : "#fff",
        border: "1px solid",
        borderColor: open ? "rgba(37,99,235,0.2)" : "#e8e4df",
        borderRadius: 12,
        padding: "18px 24px",
        cursor: "pointer",
        transition: "all 0.25s",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ fontSize: 15, fontWeight: 600, color: "#1e293b", lineHeight: 1.5 }}>{q}</div>
        <span style={{ fontSize: 20, color: "#94a3b8", transition: "transform 0.25s", transform: open ? "rotate(180deg)" : "none", flexShrink: 0, marginRight: 12 }}>▾</span>
      </div>
      {open && (
        <div style={{ fontSize: 14, color: "#475569", lineHeight: 1.8, marginTop: 14, paddingTop: 14, borderTop: "1px solid #e8e4df" }}>{a}</div>
      )}
    </div>
  );
}

function TeamMemberRow({ member, C }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "10px 16px", borderBottom: "1px solid #f1f0ed" }}>
      <div
        style={{
          width: 38,
          height: 38,
          borderRadius: 10,
          background: `linear-gradient(135deg, ${C.blue}12, ${C.gold}12)`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: C.blue,
          fontWeight: 700,
          fontSize: 13,
          flexShrink: 0,
        }}
      >
        {member.name.split(" ").slice(-1)[0]?.[0] || ""}
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 14, fontWeight: 600, color: C.navy }}>{member.name}</div>
        <div style={{ fontSize: 12, color: C.textMuted, lineHeight: 1.4 }}>{member.role}</div>
      </div>
      <div style={{ fontSize: 11, color: C.blue, fontWeight: 500, flexShrink: 0, background: `${C.blue}08`, padding: "3px 10px", borderRadius: 12 }}>
        {member.dept}
      </div>
    </div>
  );
}

function PricingTable({ title, headers, rows, C }) {
  return (
    <div style={{ marginBottom: 24 }}>
      <h4 style={{ fontSize: 15, fontWeight: 700, color: C.navy, margin: "0 0 12px" }}>{title}</h4>
      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
          <thead>
            <tr>
              {headers.map((h, i) => (
                <th key={i} style={{ background: C.navy, color: "#e2e8f0", padding: "10px 14px", textAlign: "right", fontWeight: 600, whiteSpace: "nowrap" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <tr key={i} style={{ background: i % 2 === 0 ? "#fff" : "#f8f7f5" }}>
                {row.map((cell, j) => (
                  <td key={j} style={{ padding: "10px 14px", borderBottom: `1px solid ${C.border}`, color: "#475569", whiteSpace: "nowrap" }}>{cell}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const activeSection = useScrollSpy(sections.map((s) => s.id));
  const [contactForm, setContactForm] = useState({ name: "", phone: "", topic: "", message: "" });
  const [formSent, setFormSent] = useState(false);
  const [teamTab, setTeamTab] = useState("all");

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  const C = {
    navy: "#0c1f3f",
    blue: "#1a56a8",
    blueLight: "#2d7dd2",
    gold: "#c8a84e",
    goldLight: "#e8d5a0",
    cream: "#faf8f4",
    warmWhite: "#f5f2ed",
    text: "#1e293b",
    textMuted: "#64748b",
    border: "#e8e4df",
  };

  return (
    <div dir="rtl" style={{ fontFamily: "'Noto Sans Hebrew', 'Segoe UI', Tahoma, sans-serif", background: C.cream, color: C.text }}>
      {/* TOP BAR */}
      <div style={{ background: C.navy, color: "#d1c9b8", fontSize: 12, padding: "8px 24px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 8 }}>
        <div style={{ display: "flex", gap: 24, flexWrap: "wrap" }}>
          <span>📞 {PHONE}</span>
          <span>✉️ {EMAIL}</span>
          <span>🕐 {HOURS}</span>
        </div>
        <span style={{ fontSize: 11, color: "#8b8070" }}>מוקד חירום רגשי: *6552 | שפ"י קול לכולם: *6552</span>
      </div>

      {/* NAVBAR */}
      <nav style={{ background: "rgba(255,255,255,0.97)", borderBottom: `1px solid ${C.border}`, padding: "0 24px", position: "sticky", top: 0, zIndex: 100, backdropFilter: "blur(12px)" }}>
        <div style={{ maxWidth: 1140, margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center", height: 64 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ width: 42, height: 42, borderRadius: 10, background: `linear-gradient(135deg, ${C.blue}, ${C.navy})`, display: "flex", alignItems: "center", justifyContent: "center", color: C.goldLight, fontWeight: 800, fontSize: 14, letterSpacing: "-0.5px" }}>שפ״ח</div>
            <div>
              <div style={{ fontSize: 16, fontWeight: 700, color: C.navy, lineHeight: 1.2 }}>השירות הפסיכולוגי החינוכי</div>
              <div style={{ fontSize: 11, color: C.textMuted }}>עיריית ביתר עילית</div>
            </div>
          </div>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            style={{ display: "none", background: "none", border: "none", fontSize: 24, cursor: "pointer", padding: 8 }}
            className="mobile-menu-btn"
          >
            {menuOpen ? "✕" : "☰"}
          </button>

          <div className="desktop-nav" style={{ display: "flex", gap: 2, alignItems: "center" }}>
            {sections.map((s) => (
              <button
                key={s.id}
                onClick={() => scrollTo(s.id)}
                style={{ padding: "8px 12px", border: "none", borderRadius: 8, color: activeSection === s.id ? C.blue : C.textMuted, fontWeight: activeSection === s.id ? 600 : 400, fontSize: 12.5, cursor: "pointer", fontFamily: "inherit", transition: "all 0.2s", background: activeSection === s.id ? "rgba(26,86,168,0.06)" : "transparent" }}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>

        {menuOpen && (
          <div className="mobile-nav" style={{ padding: "12px 0", borderTop: `1px solid ${C.border}` }}>
            {sections.map((s) => (
              <button
                key={s.id}
                onClick={() => scrollTo(s.id)}
                style={{ display: "block", width: "100%", padding: "10px 16px", border: "none", background: activeSection === s.id ? "rgba(26,86,168,0.06)" : "transparent", color: activeSection === s.id ? C.blue : C.textMuted, fontWeight: activeSection === s.id ? 600 : 400, fontSize: 14, cursor: "pointer", fontFamily: "inherit", textAlign: "right" }}
              >
                {s.label}
              </button>
            ))}
          </div>
        )}
      </nav>

      {/* HERO */}
      <section id="home" style={{ background: `linear-gradient(135deg, ${C.navy} 0%, #132e5c 50%, ${C.navy} 100%)`, color: "#fff", padding: "80px 24px 72px", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0, opacity: 0.04, backgroundImage: "radial-gradient(circle at 20% 30%, #c8a84e 1px, transparent 1px), radial-gradient(circle at 80% 70%, #c8a84e 1px, transparent 1px)", backgroundSize: "60px 60px, 80px 80px" }} />
        <div style={{ maxWidth: 800, margin: "0 auto", position: "relative", textAlign: "center" }}>
          <div style={{ display: "inline-block", padding: "6px 20px", borderRadius: 30, border: `1px solid ${C.gold}40`, background: `${C.gold}10`, color: C.goldLight, fontSize: 13, fontWeight: 500, marginBottom: 24 }}>
            השירות הפסיכולוגי החינוכי · עיריית ביתר עילית
          </div>
          <h1 style={{ fontSize: 40, fontWeight: 800, lineHeight: 1.25, margin: "0 0 18px", letterSpacing: "-0.5px" }}>
            ביחד לטובת<br /><span style={{ color: C.goldLight }}>הילדים שלנו</span>
          </h1>
          <p style={{ fontSize: 17, color: "#a8b8d0", lineHeight: 1.7, maxWidth: 600, margin: "0 auto 36px" }}>
            קידום רווחתם ובריאותם הנפשית של תלמידי ביתר עילית,<br />הוריהם וצוותי החינוך — בשגרה ובחירום
          </p>
          <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
            <button onClick={() => scrollTo("contact")} style={{ padding: "14px 32px", borderRadius: 10, background: C.gold, color: C.navy, border: "none", fontWeight: 700, fontSize: 15, cursor: "pointer", fontFamily: "inherit", transition: "all 0.2s" }}>פנו אלינו ←</button>
            <button onClick={() => scrollTo("services")} style={{ padding: "14px 32px", borderRadius: 10, background: "rgba(255,255,255,0.08)", color: "#e2e8f0", border: "1px solid rgba(255,255,255,0.15)", fontWeight: 500, fontSize: 15, cursor: "pointer", fontFamily: "inherit" }}>השירותים שלנו</button>
          </div>
        </div>
      </section>

      {/* QUICK CONTACT STRIP */}
      <div style={{ background: "#fff", borderBottom: `1px solid ${C.border}`, padding: "20px 24px" }}>
        <div style={{ maxWidth: 1140, margin: "0 auto", display: "flex", justifyContent: "center", gap: 48, flexWrap: "wrap" }}>
          {[
            { icon: "📞", label: "טלפון", value: PHONE },
            { icon: "✉️", label: "דוא״ל", value: EMAIL },
            { icon: "📍", label: "כתובת", value: ADDRESS },
            { icon: "🕐", label: "שעות פעילות", value: HOURS },
          ].map((c, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 14 }}>
              <span style={{ fontSize: 20 }}>{c.icon}</span>
              <div>
                <div style={{ fontSize: 11, color: C.textMuted, fontWeight: 500 }}>{c.label}</div>
                <div style={{ fontWeight: 600, color: C.navy }}>{c.value}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ maxWidth: 1140, margin: "0 auto", padding: "0 24px" }}>
        {/* ABOUT — Enhanced */}
        <section id="about" style={{ padding: "64px 0 56px" }}>
          <div className="grid-2col" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48, alignItems: "start" }}>
            <div>
              <div style={{ fontSize: 12, fontWeight: 600, color: C.blue, textTransform: "uppercase", letterSpacing: 1, marginBottom: 8 }}>אודות השירות</div>
              <h2 style={{ fontSize: 28, fontWeight: 800, color: C.navy, margin: "0 0 18px", lineHeight: 1.3 }}>מי אנחנו?</h2>
              <p style={{ fontSize: 15, color: "#475569", lineHeight: 1.85, marginBottom: 14 }}>
                השירות הפסיכולוגי החינוכי (שפ"ח) של עיריית ביתר עילית הוא חלק ממינהל החינוך העירוני, הפועל בכפיפות מקצועית לאגף שפ"י במשרד החינוך.
              </p>
              <p style={{ fontSize: 15, color: "#475569", lineHeight: 1.85, marginBottom: 14 }}>
                אנו מעניקים מענה פסיכולוגי מקצועי לתלמידים, הורים וצוותים חינוכיים בעיר — מתוך גישה רגישה, מערכתית ומותאמת באופן מלא למאפייני הקהילה החרדית. הצוות שלנו כולל פסיכולוגים חינוכיים מומחים, ורבים מאנשי הצוות הינם בני הקהילה בעצמם, המכירים לעומק את אורחות החיים והערכים המנחים אותה.
              </p>
              <p style={{ fontSize: 15, color: "#475569", lineHeight: 1.85, marginBottom: 14 }}>
                אנו מלווים את מוסדות החינוך בעיר, מהחינוך הרגיל (מגן חובה ועד כיתה ח') ועד לחינוך המיוחד (מגיל 3 עד 21). השירות ניתן ברמת הפרט, המשפחה, הצוות החינוכי והמערכת כולה.
              </p>
              <p style={{ fontSize: 14, color: C.blue, lineHeight: 1.85, fontStyle: "italic", background: `${C.blue}06`, padding: "12px 16px", borderRadius: 10, marginTop: 8 }}>
                פעילות השירות נעשית מתוך התייעצות והכוונה של רבני הקהילה, על מנת להבטיח התאמה מלאה לערכי התורה והחינוך.
              </p>
            </div>
            <div>
              <div style={{ background: `linear-gradient(135deg, ${C.blue}08, ${C.gold}08)`, border: `1px solid ${C.blue}15`, borderRadius: 16, padding: "32px 28px", marginBottom: 20 }}>
                <h3 style={{ fontSize: 18, fontWeight: 700, color: C.navy, margin: "0 0 14px" }}>החזון שלנו: צמיחה מתוך הקהילה</h3>
                <p style={{ fontSize: 15, color: "#475569", lineHeight: 1.8, margin: "0 0 20px" }}>
                  אנו רואים בקהילה, במערכת החינוך ובמשפחה את המערכות שעלינו לתמוך בצמיחתן. אנו מאמינים כי הכוחות והיכולות לשינוי כבר קיימים בכל צוות הוראה ובכל הורה. תפקידנו הוא לחזק אותם ולסייע לממש את הפוטנציאל הגלום בכל תלמיד.
                </p>
                <div style={{ padding: "16px 20px", background: "#fff", borderRadius: 10, borderRight: `3px solid ${C.gold}` }}>
                  <div style={{ fontSize: 13, color: C.textMuted, marginBottom: 4, fontWeight: 500 }}>🔒 התחייבות מלאה לסודיות</div>
                  <p style={{ fontSize: 14, color: "#475569", lineHeight: 1.7, margin: 0 }}>השפ"ח מחויב לשמירה קפדנית על סודיות המידע הרגיש. שום מידע לא יימסר לגורם כלשהו ללא הסכמה מפורשת ובכתב מההורים, בהתאם לתקנון האתיקה של הפסיכולוגים בישראל.</p>
                </div>
              </div>

              {/* Service adaptation highlights */}
              <div style={{ background: "#fff", border: `1px solid ${C.border}`, borderRadius: 14, padding: "22px 24px" }}>
                <h4 style={{ fontSize: 15, fontWeight: 700, color: C.navy, margin: "0 0 14px" }}>שירות מותאם ונגיש לקהילה</h4>
                <div style={{ display: "grid", gap: 12 }}>
                  <div style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                    <span style={{ fontSize: 16, flexShrink: 0 }}>👥</span>
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 600, color: C.navy }}>צוות גברים ונשים</div>
                      <div style={{ fontSize: 13, color: "#64748b", lineHeight: 1.6 }}>שירות על ידי פסיכולוגים ופסיכולוגיות, לבחירתכם.</div>
                    </div>
                  </div>
                  <div style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                    <span style={{ fontSize: 16, flexShrink: 0 }}>🌐</span>
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 600, color: C.navy }}>מגוון שפות</div>
                      <div style={{ fontSize: 13, color: "#64748b", lineHeight: 1.6 }}>עברית, יידיש, אנגלית, צרפתית, ספרדית ורוסית.</div>
                    </div>
                  </div>
                  <div style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                    <span style={{ fontSize: 16, flexShrink: 0 }}>📋</span>
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 600, color: C.navy }}>דרכי פנייה</div>
                      <div style={{ fontSize: 13, color: "#64748b", lineHeight: 1.6 }}>דרך הצוות החינוכי (גננת, מלמד, יועץ/ת) או ישירות אלינו.</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SERVICES — Overview Cards */}
        <section id="services" style={{ padding: "56px 0 40px" }}>
          <div style={{ textAlign: "center", marginBottom: 40 }}>
            <div style={{ fontSize: 12, fontWeight: 600, color: C.blue, letterSpacing: 1, marginBottom: 8 }}>סל השירותים</div>
            <h2 style={{ fontSize: 28, fontWeight: 800, color: C.navy, margin: 0 }}>השירותים שלנו</h2>
            <p style={{ fontSize: 14, color: C.textMuted, marginTop: 8, maxWidth: 600, margin: "8px auto 0" }}>
              אנו מציעים מגוון רחב של שירותים פסיכולוגיים הניתנים למערכת החינוך, לתלמידים ולהורים, כחלק מסל השירותים הציבורי.
            </p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 16 }}>
            {servicesData.map((s, i) => (
              <div key={i} style={{ background: "#fff", border: `1px solid ${C.border}`, borderRadius: 14, padding: "24px 22px", transition: "all 0.25s" }}>
                <div style={{ fontSize: 28, marginBottom: 12 }}>{s.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, color: C.navy, margin: "0 0 8px" }}>{s.title}</h3>
                <p style={{ fontSize: 13, color: "#64748b", lineHeight: 1.7, margin: 0 }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* SERVICE DETAILS — Accordions */}
        <section style={{ padding: "20px 0 40px" }}>
          <div style={{ textAlign: "center", marginBottom: 32 }}>
            <h3 style={{ fontSize: 22, fontWeight: 700, color: C.navy, margin: 0 }}>פירוט סל השירותים</h3>
            <p style={{ fontSize: 14, color: C.textMuted, marginTop: 6 }}>לחצו על כל קטגוריה לפירוט מלא</p>
          </div>
          <div style={{ maxWidth: 820, margin: "0 auto", display: "grid", gap: 10 }}>
            {serviceDetailsSections.map((s, i) => (
              <AccordionItem key={i} title={s.title} icon={s.icon}>
                <p style={{ fontSize: 14, color: "#475569", lineHeight: 1.8, marginBottom: 14 }}>{s.intro}</p>
                <ul style={{ paddingRight: 20, margin: "0 0 14px", listStyleType: "disc" }}>
                  {s.items.map((item, j) => (
                    <li key={j} style={{ fontSize: 13, color: "#475569", lineHeight: 1.8, marginBottom: 6 }}>{item}</li>
                  ))}
                </ul>
                {s.referral && (
                  <div style={{ background: `${C.blue}06`, borderRadius: 8, padding: "10px 14px", fontSize: 13, color: C.blue, fontWeight: 500 }}>
                    📌 איך פונים? {s.referral}
                  </div>
                )}
              </AccordionItem>
            ))}
          </div>
        </section>

        {/* SERVICES BY AUDIENCE — Accordions */}
        <section style={{ padding: "20px 0 64px" }}>
          <div style={{ textAlign: "center", marginBottom: 32 }}>
            <h3 style={{ fontSize: 22, fontWeight: 700, color: C.navy, margin: 0 }}>תמיכה מותאמת לכל גיל וצורך</h3>
            <p style={{ fontSize: 14, color: C.textMuted, marginTop: 6, maxWidth: 580, margin: "6px auto 0" }}>
              אנו מאמינים שלכל ילד, מתבגר, הורה ואיש חינוך מגיע לקבל תמיכה וכלים. בחרו את הקהל המתאים לכם:
            </p>
          </div>
          <div style={{ maxWidth: 820, margin: "0 auto", display: "grid", gap: 10 }}>
            {audienceServicesData.map((s, i) => (
              <AccordionItem key={i} title={s.title} icon={s.icon}>
                <p style={{ fontSize: 14, color: "#475569", lineHeight: 1.8, marginBottom: 14 }}>{s.intro}</p>
                <ul style={{ paddingRight: 20, margin: 0, listStyleType: "disc" }}>
                  {s.items.map((item, j) => (
                    <li key={j} style={{ fontSize: 13, color: "#475569", lineHeight: 1.8, marginBottom: 6 }}>{item}</li>
                  ))}
                </ul>
              </AccordionItem>
            ))}
          </div>
        </section>

        {/* PARENTS — Articles */}
        <section id="parents" style={{ padding: "56px 0 64px" }}>
          <div style={{ textAlign: "center", marginBottom: 40 }}>
            <div style={{ fontSize: 12, fontWeight: 600, color: C.blue, letterSpacing: 1, marginBottom: 8 }}>מידע מקצועי</div>
            <h2 style={{ fontSize: 28, fontWeight: 800, color: C.navy, margin: 0 }}>מידע להורים</h2>
            <p style={{ fontSize: 14, color: C.textMuted, marginTop: 8 }}>חומרים מקצועיים, מאמרים וטיפים בנושאי חינוך, התפתחות ובריאות הנפש</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(310px, 1fr))", gap: 16 }}>
            {parentArticles.map((a, i) => (
              <div key={i} style={{ background: "#fff", border: `1px solid ${C.border}`, borderRadius: 14, padding: "22px 24px", cursor: "pointer", transition: "all 0.2s" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
                  <span style={{ padding: "3px 12px", borderRadius: 20, background: a.color + "18", color: a.color, fontSize: 11, fontWeight: 600 }}>{a.tag}</span>
                  <span style={{ fontSize: 11, color: C.textMuted }}>מאמר</span>
                </div>
                <h3 style={{ fontSize: 15, fontWeight: 700, color: C.navy, margin: "0 0 8px", lineHeight: 1.4 }}>{a.title}</h3>
                <p style={{ fontSize: 13, color: "#64748b", lineHeight: 1.65, margin: 0 }}>{a.excerpt}</p>
                <div style={{ fontSize: 12, color: C.blue, fontWeight: 600, marginTop: 12 }}>קראו עוד ←</div>
              </div>
            ))}
          </div>
        </section>

        {/* ELIGIBILITY GUIDE */}
        <section style={{ padding: "20px 0 64px" }}>
          <div style={{ maxWidth: 820, margin: "0 auto" }}>
            <div style={{ background: `linear-gradient(135deg, ${C.blue}06, ${C.gold}06)`, border: `1px solid ${C.blue}15`, borderRadius: 18, padding: "36px 32px" }}>
              <div style={{ textAlign: "center", marginBottom: 28 }}>
                <h3 style={{ fontSize: 22, fontWeight: 700, color: C.navy, margin: "0 0 8px" }}>הדרך לתמיכה מותאמת: זכאות לשירותי חינוך מיוחד</h3>
                <p style={{ fontSize: 14, color: "#475569", lineHeight: 1.7 }}>
                  אנו יודעים שהכניסה לתהליכים בירוקרטיים יכולה להרגיש מאיימת. אנחנו כאן כדי ללוות אתכם לאורך כל הדרך.
                </p>
              </div>

              <AccordionItem title="מהי ועדת זכאות ואפיון?">
                <p style={{ fontSize: 14, color: "#475569", lineHeight: 1.8 }}>
                  זוהי ועדה מקצועית שפועלת ברשות המקומית ותפקידה לקבוע האם תלמיד זקוק לשירותי חינוך מיוחדים. אם הוועדה קובעת כי יש צורך, היא מאפיינת את רמת התפקוד והצרכים, ומפרטת את סל השירותים. לאחר ההחלטה, ההורים בוחרים את סוג המסגרת: שילוב בכיתה רגילה עם תמיכה, כיתה קטנה, או מסגרת חינוך מיוחד.
                </p>
              </AccordionItem>

              <div style={{ height: 10 }} />

              <AccordionItem title="איך מתכוננים לוועדה? — המדריך להורים">
                <p style={{ fontSize: 14, color: "#475569", lineHeight: 1.8, marginBottom: 16 }}>
                  הגשה מסודרת ומלאה של המסמכים היא המפתח להצלחת התהליך. המסגרת החינוכית שותפה מלאה ותסייע, אך האחריות על איסוף האבחונים והבדיקות הרפואיות היא שלכם.
                </p>
                <div style={{ display: "grid", gap: 12 }}>
                  {[
                    { num: "1", title: "תיעוד תמיכה קיימת", desc: "בית הספר או הגן יציגו מסמך שמתאר את הקשיים ואת כל ניסיונות הסיוע שיושמו עד כה." },
                    { num: "2", title: "אבחון מקצועי וקביל", desc: "המסמך המרכזי ביותר. לקויות למידה או ADHD — אבחון פסיכו-דידקטי; קשיים רגשיים — חוות דעת פסיכיאטר/פסיכולוג; חשד ל-ASD — רופא מומחה בנוירולוגיה." },
                    { num: "3", title: "המלצת הצוות החינוכי", desc: "המסגרת תכתוב חוות דעת על תפקוד הילד." },
                    { num: "4", title: "בדיקות רפואיות עדכניות", desc: "בדיקת שמיעה ובדיקת ראייה לשלילת קשיים חושיים." },
                    { num: "5", title: "טפסים נוספים", desc: "צילום ת.ז. כולל ספח, וטופס ויתור על סודיות." },
                  ].map((step) => (
                    <div key={step.num} style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
                      <div style={{ width: 28, height: 28, borderRadius: "50%", background: C.blue, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 700, flexShrink: 0 }}>{step.num}</div>
                      <div>
                        <div style={{ fontSize: 14, fontWeight: 600, color: C.navy }}>{step.title}</div>
                        <div style={{ fontSize: 13, color: "#64748b", lineHeight: 1.7 }}>{step.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
                <div style={{ background: `${C.gold}15`, borderRadius: 10, padding: "12px 16px", marginTop: 16, fontSize: 13, color: "#78571a", fontWeight: 500 }}>
                  ⏰ תאריך הגשה: את כל המסמכים יש להגיש דרך מזכירות הגן או בית הספר עד ה-31 במרץ של כל שנה.
                </div>
              </AccordionItem>

              <div style={{ marginTop: 16, display: "flex", gap: 10, flexWrap: "wrap" }}>
                <a href="https://www.kolzchut.org.il/he/%D7%95%D7%A2%D7%93%D7%AA_%D7%96%D7%9B%D7%90%D7%95%D7%AA_%D7%95%D7%90%D7%A4%D7%99%D7%95%D7%9F_%D7%9C%D7%A9%D7%99%D7%A8%D7%95%D7%AA%D7%99_%D7%97%D7%99%D7%A0%D7%95%D7%9A_%D7%9E%D7%99%D7%95%D7%97%D7%93%D7%99%D7%9D" target="_blank" rel="noopener noreferrer" style={{ fontSize: 13, color: C.blue, fontWeight: 600, textDecoration: "none", padding: "8px 16px", background: "#fff", borderRadius: 8, border: `1px solid ${C.blue}30` }}>
                  כל זכות — ועדת זכאות ואפיון ↗
                </a>
                <a href="https://parents.education.gov.il/prhnet/special-education/committees/entitelment-committee" target="_blank" rel="noopener noreferrer" style={{ fontSize: 13, color: C.blue, fontWeight: 600, textDecoration: "none", padding: "8px 16px", background: "#fff", borderRadius: 8, border: `1px solid ${C.blue}30` }}>
                  משרד החינוך — ועדות זכאות ↗
                </a>
                <a href="https://parents.education.gov.il/prhnet/special-education/committees/professional-team-committee" target="_blank" rel="noopener noreferrer" style={{ fontSize: 13, color: C.blue, fontWeight: 600, textDecoration: "none", padding: "8px 16px", background: "#fff", borderRadius: 8, border: `1px solid ${C.blue}30` }}>
                  משרד החינוך — צוות רב מקצועי ↗
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* TEAMS — Education staff info */}
        <section id="teams" style={{ padding: "56px 0 64px" }}>
          <div style={{ textAlign: "center", marginBottom: 36 }}>
            <div style={{ fontSize: 12, fontWeight: 600, color: C.blue, letterSpacing: 1, marginBottom: 8 }}>לאנשי חינוך</div>
            <h2 style={{ fontSize: 28, fontWeight: 800, color: C.navy, margin: 0 }}>מידע לצוותים חינוכיים</h2>
          </div>
          <div className="grid-2col" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
            {[
              { icon: "🎯", title: "תהליכי עבודה משותפים", desc: "הפסיכולוג החינוכי בונה תוכנית עבודה שנתית בתיאום עם המנהל/ת. התוכנית כוללת שעות ייעוץ לצוות, עבודה עם תלמידים בודדים ופרויקטים מערכתיים." },
              { icon: "📚", title: "פיתוח מקצועי", desc: "השתלמויות לצוותי הוראה, סדנאות בנושאי: זיהוי סימני מצוקה, עבודה עם ילדים בסיכון, ניהול כיתה מותאם, קידום אקלים חינוכי מיטבי." },
              { icon: "📋", title: "ועדות ותהליכים סטטוטוריים", desc: "השפ\"ח שותף בוועדות זכאות ואפיון, ועדות שילוב, ועדות השמה וועדות עירוניות. הפסיכולוג מסייע בהכנת חוות דעת מקצועית." },
              { icon: "🧠", title: "תוכניות קידום רגשי", desc: "הטמעת תוכניות למידה רגשית-חברתית (SEL), 'מרחב' בגנים, 'שקול ובטוח' בתלמודי תורה — בהתאמה לצרכי המסגרת." },
            ].map((item, i) => (
              <div key={i} style={{ background: "#fff", border: `1px solid ${C.border}`, borderRadius: 14, padding: "28px 24px" }}>
                <div style={{ fontSize: 28, marginBottom: 12 }}>{item.icon}</div>
                <h3 style={{ fontSize: 16, fontWeight: 700, color: C.navy, margin: "0 0 10px" }}>{item.title}</h3>
                <p style={{ fontSize: 14, color: "#64748b", lineHeight: 1.7, margin: 0 }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* COLLABORATIONS */}
        <section style={{ padding: "20px 0 64px" }}>
          <div style={{ textAlign: "center", marginBottom: 36 }}>
            <div style={{ fontSize: 12, fontWeight: 600, color: C.blue, letterSpacing: 1, marginBottom: 8 }}>שיתופי פעולה</div>
            <h3 style={{ fontSize: 24, fontWeight: 800, color: C.navy, margin: "0 0 6px" }}>רשת תמיכה קהילתית</h3>
            <p style={{ fontSize: 14, color: C.textMuted, maxWidth: 580, margin: "0 auto" }}>
              אנו פועלים בשיתוף פעולה הדוק עם גופים מרכזיים בעיר ובקהילה, כדי ליצור רשת תמיכה מקצועית ומתואמת.
            </p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 16 }}>
            {collaborationsData.map((c, i) => (
              <div key={i} style={{ background: "#fff", border: `1px solid ${C.border}`, borderRadius: 14, padding: "22px 24px" }}>
                <div style={{ fontSize: 26, marginBottom: 10 }}>{c.icon}</div>
                <h4 style={{ fontSize: 15, fontWeight: 700, color: C.navy, margin: "0 0 8px" }}>{c.title}</h4>
                <p style={{ fontSize: 13, color: "#64748b", lineHeight: 1.7, margin: 0 }}>{c.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* INITIATIVES */}
        <section style={{ padding: "20px 0 64px" }}>
          <div style={{ textAlign: "center", marginBottom: 36 }}>
            <div style={{ fontSize: 12, fontWeight: 600, color: C.blue, letterSpacing: 1, marginBottom: 8 }}>יוזמות ייחודיות</div>
            <h3 style={{ fontSize: 24, fontWeight: 800, color: C.navy, margin: "0 0 6px" }}>גשר בין פסיכולוגיה לערכי הקהילה</h3>
            <p style={{ fontSize: 14, color: C.textMuted, maxWidth: 600, margin: "0 auto" }}>
              תוכניות ייחודיות הצומחות מצרכים אמיתיים, המשלבות ידע פסיכולוגי מבוסס-מחקר עם רגישות תרבותית עמוקה.
            </p>
          </div>
          <div className="grid-2col" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, maxWidth: 900, margin: "0 auto" }}>
            {initiativesData.map((item, i) => (
              <div key={i} style={{ background: "#fff", border: `1px solid ${C.border}`, borderRadius: 16, padding: "28px 24px" }}>
                <div style={{ fontSize: 32, marginBottom: 10 }}>{item.icon}</div>
                <h4 style={{ fontSize: 16, fontWeight: 700, color: C.navy, margin: "0 0 4px" }}>{item.title}</h4>
                <div style={{ fontSize: 13, color: C.blue, fontWeight: 500, marginBottom: 12 }}>{item.subtitle}</div>
                <p style={{ fontSize: 13, color: "#475569", lineHeight: 1.75, margin: "0 0 14px" }}>{item.desc}</p>
                <div style={{ background: `${C.gold}12`, borderRadius: 8, padding: "10px 14px", fontSize: 13, color: "#78571a", lineHeight: 1.6 }}>
                  ✨ {item.result}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* TEAM */}
        <section id="team" style={{ padding: "56px 0 64px" }}>
          <div style={{ textAlign: "center", marginBottom: 36 }}>
            <div style={{ fontSize: 12, fontWeight: 600, color: C.blue, letterSpacing: 1, marginBottom: 8 }}>הצוות המקצועי</div>
            <h2 style={{ fontSize: 28, fontWeight: 800, color: C.navy, margin: "0 0 8px" }}>הצוות שלנו</h2>
            <p style={{ fontSize: 14, color: C.textMuted }}>צוות של {1 + teamMen.length + teamWomen.length} פסיכולוגים חינוכיים מומחים ומתמחים</p>
          </div>

          {/* Director */}
          <div style={{ maxWidth: 500, margin: "0 auto 28px", background: `linear-gradient(135deg, ${C.navy}, #1a3a6d)`, borderRadius: 16, padding: "24px 28px", display: "flex", alignItems: "center", gap: 18, color: "#fff" }}>
            <div style={{ width: 56, height: 56, borderRadius: 14, background: `${C.gold}25`, display: "flex", alignItems: "center", justifyContent: "center", color: C.goldLight, fontWeight: 700, fontSize: 18, flexShrink: 0 }}>מנ</div>
            <div>
              <div style={{ fontSize: 18, fontWeight: 700 }}>{teamDirector.name}</div>
              <div style={{ fontSize: 14, color: C.goldLight, fontWeight: 500 }}>{teamDirector.role}</div>
            </div>
          </div>

          {/* Team tabs */}
          <div style={{ display: "flex", justifyContent: "center", gap: 8, marginBottom: 24 }}>
            {[
              { key: "all", label: "כל הצוות" },
              { key: "men", label: "תלמודי תורה" },
              { key: "women", label: "בתי ספר וגנים" },
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => setTeamTab(tab.key)}
                style={{
                  padding: "8px 20px",
                  borderRadius: 8,
                  border: `1px solid ${teamTab === tab.key ? C.blue : C.border}`,
                  background: teamTab === tab.key ? `${C.blue}10` : "#fff",
                  color: teamTab === tab.key ? C.blue : C.textMuted,
                  fontWeight: teamTab === tab.key ? 600 : 400,
                  fontSize: 13,
                  cursor: "pointer",
                  fontFamily: "inherit",
                  transition: "all 0.2s",
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div style={{ maxWidth: 760, margin: "0 auto" }}>
            {(teamTab === "all" || teamTab === "men") && (
              <div style={{ marginBottom: 20 }}>
                {teamTab === "all" && (
                  <div style={{ fontSize: 14, fontWeight: 700, color: C.navy, padding: "10px 16px", background: `${C.blue}06`, borderRadius: "10px 10px 0 0", borderBottom: `2px solid ${C.blue}20` }}>
                    תלמודי תורה — {teamMen.length} פסיכולוגים
                  </div>
                )}
                <div style={{ background: "#fff", border: `1px solid ${C.border}`, borderRadius: teamTab === "all" ? "0 0 12px 12px" : 12, overflow: "hidden" }}>
                  {teamMen.map((m, i) => (
                    <TeamMemberRow key={i} member={m} C={C} />
                  ))}
                </div>
              </div>
            )}
            {(teamTab === "all" || teamTab === "women") && (
              <div>
                {teamTab === "all" && (
                  <div style={{ fontSize: 14, fontWeight: 700, color: C.navy, padding: "10px 16px", background: `${C.blue}06`, borderRadius: "10px 10px 0 0", borderBottom: `2px solid ${C.blue}20` }}>
                    בתי ספר וגנים — {teamWomen.length} פסיכולוגיות
                  </div>
                )}
                <div style={{ background: "#fff", border: `1px solid ${C.border}`, borderRadius: teamTab === "all" ? "0 0 12px 12px" : 12, overflow: "hidden" }}>
                  {teamWomen.map((m, i) => (
                    <TeamMemberRow key={i} member={m} C={C} />
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* PRICING */}
        <section id="pricing" style={{ padding: "56px 0 64px" }}>
          <div style={{ textAlign: "center", marginBottom: 36 }}>
            <div style={{ fontSize: 12, fontWeight: 600, color: C.blue, letterSpacing: 1, marginBottom: 8 }}>עלויות ומימון</div>
            <h2 style={{ fontSize: 28, fontWeight: 800, color: C.navy, margin: "0 0 8px" }}>איך מקבלים את השירות?</h2>
            <p style={{ fontSize: 14, color: C.textMuted, maxWidth: 600, margin: "0 auto" }}>
              אנו פועלים להנגיש את שירותינו ומציעים מספר מסלולי מימון, כדי שכל ילד ומשפחה יקבלו את התמיכה הנדרשת.
            </p>
          </div>

          {/* Funding channels */}
          <div style={{ maxWidth: 820, margin: "0 auto 36px", display: "grid", gap: 10 }}>
            <AccordionItem title="מימון דרך מסגרת החינוך (הגן או בית הספר)" icon="🏫">
              <p style={{ fontSize: 14, color: "#475569", lineHeight: 1.8 }}>
                לכל מוסד חינוך ישנו תקציב (&quot;שעות שפ&quot;ח&quot;) המיועד לשירותים פסיכולוגיים. ניתן לממן אבחונים לוועדות, הדרכות הורים ממוקדות או טיפולים רגשיים קצרי מועד.
              </p>
              <p style={{ fontSize: 13, color: C.blue, fontWeight: 500, marginTop: 8 }}>
                📌 פנו להנהלת הגן או בית הספר (מנהל/ת, יועצ/ת) לברר זכאות.
              </p>
            </AccordionItem>
            <AccordionItem title="מימון דרך פרויקטים ייעודיים (התוכנית הלאומית 360)" icon="🎯">
              <p style={{ fontSize: 14, color: "#475569", lineHeight: 1.8 }}>
                פרויקטים ממוקדים הממומנים באופן מלא על ידי גורמים חיצוניים, הכוללים סדנאות, קבוצות טיפוליות, או הדרכת הורים בנושאים ספציפיים.
              </p>
              <p style={{ fontSize: 13, color: C.blue, fontWeight: 500, marginTop: 8 }}>
                📌 המידע מועבר דרך המסגרות החינוכיות — כדאי להתעדכן.
              </p>
            </AccordionItem>
            <AccordionItem title="שפ״מ — שירות פסיכולוגי משלים (תשלום מסובסד)" icon="💰" defaultOpen>
              <p style={{ fontSize: 14, color: "#475569", lineHeight: 1.8, marginBottom: 8 }}>
                מסלול המאפשר קבלת כלל השירותים בעלות מופחתת ונגישה. מתאים למי שאינו זכאי למימון דרך בית הספר, או למעוניינים בתהליך ארוך טווח. השירות ניתן על ידי אותו צוות מקצועי.
              </p>
              <p style={{ fontSize: 13, color: C.blue, fontWeight: 500, marginBottom: 20 }}>
                📌 הפנייה ישירה אלינו. התשלום לפי מחירון מסובסד.
              </p>

              <div style={{ fontSize: 13, fontWeight: 600, color: C.textMuted, marginBottom: 12 }}>מחירון שפ"מ (מעודכן לינואר 2025)</div>

              <PricingTable
                title="טיפול וייעוץ (לפגישה)"
                headers={["השירות", "רמת מומחיות", "עלות"]}
                rows={[
                  ["טיפול פסיכולוגי / הדרכת הורים", "מתמחה", "290 ₪"],
                  ["טיפול פסיכולוגי / הדרכת הורים", "מומחה", "325 ₪"],
                  ["טיפול פסיכולוגי / הדרכת הורים", "מומחה בכיר", "365 ₪"],
                  ["טיפול משפחתי", "מתמחה", "348 ₪"],
                  ["טיפול משפחתי", "מומחה", "409 ₪"],
                  ["טיפול משפחתי", "מומחה בכיר", "459 ₪"],
                ]}
                C={C}
              />
              <PricingTable
                title="אבחונים מקיפים (עלות כוללת לתהליך)"
                headers={["סוג האבחון", "רמת מומחיות", "עלות כוללת"]}
                rows={[
                  ["אבחון תקשורת", "מתמחה", "3,599 ₪"],
                  ["אבחון תקשורת", "מומחה", "4,069 ₪"],
                  ["אבחון תקשורת", "מומחה בכיר", "4,200 ₪"],
                  ["אבחון פסיכו-דידקטי", "מתמחה", "2,855 ₪"],
                  ["אבחון פסיכו-דידקטי", "מומחה", "3,266 ₪"],
                  ["אבחון פסיכו-דידקטי", "מומחה בכיר", "3,290 ₪"],
                  ["אבחון פסיכו-דידקטי (רווחה)", "מתמחה", "3,725 ₪"],
                  ["אבחון פסיכו-דידקטי (רווחה)", "מומחה", "3,910 ₪"],
                  ["אבחון פסיכו-דידקטי (רווחה)", "מומחה בכיר", "4,020 ₪"],
                ]}
                C={C}
              />
              <PricingTable
                title="שירותים נוספים"
                headers={["השירות", "רמת מומחיות", "עלות"]}
                rows={[
                  ["חוות דעת / ייעוץ / הדרכה (במסגרת חינוכית)", "מתמחה", "348 ₪"],
                  ["חוות דעת / ייעוץ / הדרכה (במסגרת חינוכית)", "מומחה", "409 ₪"],
                  ["חוות דעת / ייעוץ / הדרכה (במסגרת חינוכית)", "מומחה בכיר", "459 ₪"],
                  ["אבחון מוקסו (MOXO)", "—", "120 ₪ (במסגרת תהליך)"],
                  ["אבחון תעסוקתי", "—", "140 ₪"],
                ]}
                C={C}
              />
            </AccordionItem>
          </div>
        </section>

        {/* FORMS */}
        <section id="forms" style={{ padding: "56px 0 64px" }}>
          <div style={{ textAlign: "center", marginBottom: 36 }}>
            <div style={{ fontSize: 12, fontWeight: 600, color: C.blue, letterSpacing: 1, marginBottom: 8 }}>טפסים ומסמכים</div>
            <h2 style={{ fontSize: 28, fontWeight: 800, color: C.navy, margin: 0 }}>טפסים להורדה</h2>
          </div>
          <div className="grid-2col" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, maxWidth: 720, margin: "0 auto" }}>
            {formsData.map((f, i) => (
              <div key={i} style={{ background: "#fff", border: `1px solid ${C.border}`, borderRadius: 12, padding: "16px 20px", display: "flex", alignItems: "center", gap: 14, cursor: "pointer", transition: "all 0.2s" }}>
                <div style={{ width: 40, height: 40, borderRadius: 10, background: "#fef2f2", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, flexShrink: 0 }}>{f.icon}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, fontWeight: 600, color: C.navy, lineHeight: 1.4 }}>{f.name}</div>
                  <div style={{ fontSize: 11, color: C.textMuted, marginTop: 2 }}>{f.type}</div>
                </div>
                <span style={{ color: C.blue, fontSize: 13, fontWeight: 600, flexShrink: 0 }}>⬇ הורדה</span>
              </div>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" style={{ padding: "56px 0 64px" }}>
          <div style={{ textAlign: "center", marginBottom: 36 }}>
            <div style={{ fontSize: 12, fontWeight: 600, color: C.blue, letterSpacing: 1, marginBottom: 8 }}>שאלות ותשובות</div>
            <h2 style={{ fontSize: 28, fontWeight: 800, color: C.navy, margin: "0 0 6px" }}>שאלות נפוצות</h2>
            <p style={{ fontSize: 14, color: C.textMuted }}>ריכזנו תשובות לשאלות נפוצות כדי להעניק לכם שקט נפשי ובהירות</p>
          </div>
          <div style={{ maxWidth: 720, margin: "0 auto", display: "grid", gap: 10 }}>
            {faqData.map((f, i) => (
              <FaqItem key={i} q={f.q} a={f.a} />
            ))}
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" style={{ padding: "56px 0 80px" }}>
          <div style={{ textAlign: "center", marginBottom: 36 }}>
            <div style={{ fontSize: 12, fontWeight: 600, color: C.blue, letterSpacing: 1, marginBottom: 8 }}>יצירת קשר</div>
            <h2 style={{ fontSize: 28, fontWeight: 800, color: C.navy, margin: 0 }}>פנו אלינו</h2>
            <p style={{ fontSize: 14, color: C.textMuted, marginTop: 8 }}>ניתן לפנות ישירות או דרך המסגרת החינוכית. כל פנייה תיענה בהקדם.</p>
          </div>
          <div className="grid-2col" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 36, maxWidth: 880, margin: "0 auto" }}>
            <div style={{ background: "#fff", border: `1px solid ${C.border}`, borderRadius: 16, padding: "28px 24px" }}>
              <h3 style={{ fontSize: 16, fontWeight: 700, color: C.navy, margin: "0 0 20px" }}>טופס פנייה</h3>
              {formSent ? (
                <div style={{ textAlign: "center", padding: "40px 20px", color: "#16a34a", fontSize: 15, fontWeight: 600 }}>
                  ✓ הפנייה נשלחה בהצלחה!<br /><span style={{ fontSize: 13, color: C.textMuted, fontWeight: 400 }}>ניצור קשר בהקדם</span>
                </div>
              ) : (
                <div style={{ display: "grid", gap: 14 }}>
                  {[
                    { key: "name", label: "שם מלא", type: "text" },
                    { key: "phone", label: "טלפון", type: "tel" },
                    { key: "topic", label: "נושא הפנייה", type: "text" },
                  ].map((field) => (
                    <div key={field.key}>
                      <label style={{ fontSize: 13, fontWeight: 500, color: C.navy, display: "block", marginBottom: 6 }}>{field.label}</label>
                      <input
                        type={field.type}
                        value={contactForm[field.key]}
                        onChange={(e) => setContactForm({ ...contactForm, [field.key]: e.target.value })}
                        style={{ width: "100%", padding: "10px 14px", borderRadius: 8, border: `1px solid ${C.border}`, fontSize: 14, fontFamily: "inherit", outline: "none", boxSizing: "border-box", direction: "rtl" }}
                      />
                    </div>
                  ))}
                  <div>
                    <label style={{ fontSize: 13, fontWeight: 500, color: C.navy, display: "block", marginBottom: 6 }}>הודעה</label>
                    <textarea
                      rows={4}
                      value={contactForm.message}
                      onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                      style={{ width: "100%", padding: "10px 14px", borderRadius: 8, border: `1px solid ${C.border}`, fontSize: 14, fontFamily: "inherit", outline: "none", resize: "vertical", boxSizing: "border-box", direction: "rtl" }}
                    />
                  </div>
                  <button onClick={() => setFormSent(true)} style={{ padding: "12px 24px", borderRadius: 10, background: C.blue, color: "#fff", border: "none", fontWeight: 600, fontSize: 15, cursor: "pointer", fontFamily: "inherit" }}>שליחה</button>
                </div>
              )}
            </div>
            <div style={{ display: "grid", gap: 16, alignContent: "start" }}>
              {[
                { icon: "📞", title: "טלפון", lines: [PHONE, "מענה בשעות הפעילות"] },
                { icon: "✉️", title: "דוא״ל", lines: [EMAIL] },
                { icon: "📍", title: "כתובת", lines: [ADDRESS, "קבלה בתיאום מראש"] },
                { icon: "🕐", title: "שעות פעילות", lines: [HOURS, "בתקופת חופשות: עפ\"י פרסום"] },
                { icon: "🚨", title: "חירום", lines: ["מוקד חירום רגשי: *6552", "ער\"ן - עזרה ראשונה נפשית: 1201"] },
              ].map((c, i) => (
                <div key={i} style={{ background: "#fff", border: `1px solid ${C.border}`, borderRadius: 12, padding: "16px 20px", display: "flex", gap: 14, alignItems: "flex-start" }}>
                  <span style={{ fontSize: 22, flexShrink: 0 }}>{c.icon}</span>
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 600, color: C.navy, marginBottom: 4 }}>{c.title}</div>
                    {c.lines.map((l, j) => (
                      <div key={j} style={{ fontSize: 13, color: "#64748b", lineHeight: 1.6 }}>{l}</div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* FOOTER */}
      <footer style={{ background: C.navy, color: "#94a3b8", padding: "48px 24px 32px", borderTop: `3px solid ${C.gold}30` }}>
        <div style={{ maxWidth: 1140, margin: "0 auto" }}>
          <div className="footer-grid" style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: 40, marginBottom: 40 }}>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
                <div style={{ width: 36, height: 36, borderRadius: 8, background: `linear-gradient(135deg, ${C.blue}, ${C.navy})`, display: "flex", alignItems: "center", justifyContent: "center", color: C.goldLight, fontWeight: 800, fontSize: 12 }}>שפ״ח</div>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 600, color: "#e2e8f0" }}>השירות הפסיכולוגי החינוכי</div>
                  <div style={{ fontSize: 11 }}>עיריית ביתר עילית</div>
                </div>
              </div>
              <p style={{ fontSize: 13, lineHeight: 1.7, maxWidth: 340 }}>קידום רווחתם ובריאותם הנפשית של תלמידי ביתר עילית, הוריהם וצוותי החינוך — בשגרה ובחירום.</p>
            </div>
            <div>
              <div style={{ fontSize: 13, fontWeight: 600, color: "#e2e8f0", marginBottom: 14 }}>ניווט מהיר</div>
              {sections.slice(0, 5).map((s) => (
                <div key={s.id} onClick={() => scrollTo(s.id)} style={{ fontSize: 13, padding: "4px 0", cursor: "pointer", transition: "color 0.2s" }}>{s.label}</div>
              ))}
            </div>
            <div>
              <div style={{ fontSize: 13, fontWeight: 600, color: "#e2e8f0", marginBottom: 14 }}>עוד</div>
              {sections.slice(5).map((s) => (
                <div key={s.id} onClick={() => scrollTo(s.id)} style={{ fontSize: 13, padding: "4px 0", cursor: "pointer" }}>{s.label}</div>
              ))}
              <div style={{ fontSize: 13, padding: "4px 0" }}>חוברת שנתית</div>
              <div style={{ fontSize: 13, padding: "4px 0" }}>הצהרת נגישות</div>
            </div>
            <div>
              <div style={{ fontSize: 13, fontWeight: 600, color: "#e2e8f0", marginBottom: 14 }}>קישורים</div>
              <div style={{ fontSize: 13, padding: "4px 0" }}>עיריית ביתר עילית</div>
              <div style={{ fontSize: 13, padding: "4px 0" }}>שפ"י — משרד החינוך</div>
              <div style={{ fontSize: 13, padding: "4px 0" }}>הסתדרות הפסיכולוגים</div>
              <div style={{ fontSize: 13, padding: "4px 0" }}>ער"ן — 1201</div>
            </div>
          </div>
          <div style={{ borderTop: "1px solid rgba(148,163,184,0.15)", paddingTop: 20, display: "flex", justifyContent: "space-between", fontSize: 12, flexWrap: "wrap", gap: 8 }}>
            <span>© {new Date().getFullYear()} השירות הפסיכולוגי החינוכי — עיריית ביתר עילית. כל הזכויות שמורות.</span>
            <span>כפוף מקצועית לאגף שפ"י, משרד החינוך</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
