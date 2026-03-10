import { useState, useEffect } from "react";

const PHONE = "02-580-XXXX";
const EMAIL = "shefi@betar-illit.muni.il";
const ADDRESS = "רח' הרב שך 12, ביתר עילית";
const HOURS = "א׳–ה׳ 08:00–16:00";

const sections = [
  { id: "home", label: "ראשי" },
  { id: "about", label: "אודות" },
  { id: "services", label: "שירותים" },
  { id: "parents", label: "להורים" },
  { id: "teams", label: "לצוותים" },
  { id: "team", label: "הצוות" },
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

const parentArticles = [
  { title: "בשלות לכיתה א׳ — מתי הילד מוכן?", excerpt: "איך יודעים שהילד בשל? על הסימנים שכדאי לשים לב אליהם ומה ההורים יכולים לעשות כדי לתמוך בתהליך.", tag: "גיל הרך", color: "#22d3ee" },
  { title: "קשיי קשב וריכוז — מה חשוב לדעת", excerpt: "הסבר על הפרעות קשב, מתי לפנות לאבחון ואיך לתמוך בילד במסגרת הבית והלימודים.", tag: "קשב", color: "#a78bfa" },
  { title: "גיל ההתבגרות — אתגרים ואיך להתמודד", excerpt: "שינויים רגשיים וחברתיים בגיל ההתבגרות, דרכי תקשורת עם מתבגרים ומתי כדאי לפנות לעזרה מקצועית.", tag: "התבגרות", color: "#fb923c" },
  { title: "חינוך מיוחד — זכויות ותהליכים", excerpt: "מדריך להורים: מהי ועדת זכאות ואפיון, מה מגיע לילד שלכם ואיך מתנהל התהליך.", tag: "חינוך מיוחד", color: "#4ade80" },
  { title: "הורות ברשת — שימוש בטוח במסכים", excerpt: "המלצות מקצועיות לניהול זמן מסך, סכנות ברשת וכיצד לנהל שיחה פתוחה עם הילדים.", tag: "הורות", color: "#f472b6" },
  { title: "חרדה אצל ילדים — סימנים ודרכי תמיכה", excerpt: "איך מזהים חרדה, מה ההבדל בין חרדה נורמטיבית לבעייתית ומה ההורים יכולים לעשות.", tag: "רגשי", color: "#fbbf24" },
];

const teamMembers = [
  { name: "שם הפסיכולוג/ית", role: "פסיכולוגית חינוכית בכירה מומחית · מנהלת השפ\"ח", areas: "ניהול, מדיניות, פיתוח מקצועי", initials: "מנ" },
  { name: "שם הפסיכולוג/ית", role: "פסיכולוגית חינוכית מומחית", areas: "גיל הרך, בשלות, איתור מוקדם", initials: "גר" },
  { name: "שם הפסיכולוג/ית", role: "פסיכולוגית חינוכית מומחית", areas: "חינוך מיוחד, ועדות זכאות", initials: "חמ" },
  { name: "שם הפסיכולוג/ית", role: "פסיכולוג/ית חינוכי/ת", areas: "טיפול בילדים, קבוצות", initials: "טי" },
  { name: "שם הפסיכולוג/ית", role: "פסיכולוג/ית חינוכי/ת", areas: "חירום ומשבר, חוסן", initials: "חמ" },
  { name: "שם הפסיכולוג/ית", role: "מתמחה בפסיכולוגיה חינוכית", areas: "אבחון, התערבויות פסיכו-חינוכיות", initials: "מת" },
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
  { q: "איך פונים לשפ\"ח?", a: "ניתן לפנות בשלוש דרכים: (1) דרך הגננת, המלמד, היועצת או המנהל/ת במסגרת החינוכית; (2) ישירות למזכירות השפ\"ח בטלפון או במייל; (3) דרך טופס יצירת קשר באתר. בכל מקרה, הפסיכולוג ייצור קשר עם ההורים." },
  { q: "האם השירות כרוך בתשלום?", a: "סל השירותים הבסיסי (ייעוץ לצוותים, אבחון לצרכי ועדות זכאות, התערבות בחירום) ניתן ללא תשלום. שירותים מורחבים כמו אבחון מקיף, טיפול פרטני וסדנאות ניתנים במסגרת השפ\"מ בתשלום מסובסד." },
  { q: "מה קורה עם הסודיות?", a: "השפ\"ח מחויב לשמירה קפדנית על סודיות המידע. מידע על ילדכם לא יימסר לגורם כלשהו מחוץ לשפ\"ח ללא אישור בכתב מכם. בעבודה עם מערכת החינוך, יועבר רק מידע הנדרש לקידום הילד — ובתיאום עמכם." },
  { q: "האם ההורים צריכים לתת הסכמה?", a: "כן, בהחלט. כל התערבות פסיכולוגית — החל מפגישה חד-פעמית ועד אבחון וטיפול — מצריכה הסכמת הורים בכתב. אנו מאמינים בשותפות מלאה עם ההורים בכל שלב." },
  { q: "לאילו גילאים ניתן השירות?", a: "השפ\"ח נותן שירות מגיל גן חובה (4) ועד סוף חטיבות הביניים. לגני טרום-חובה ניתן שירות למקרים מיוחדים. תוכנית 'דלת פתוחה' פתוחה גם להורים לילדים בגילאי 0-6." },
  { q: "מה ההבדל בין שפ\"ח לשפ\"מ?", a: "השפ\"ח הוא השירות הפסיכולוגי הבסיסי הניתן ללא תשלום. השפ\"מ (שירות פסיכולוגי משלים) מציע שירותים נוספים בתשלום מסובסד — אבחונים מורחבים, טיפולים, סדנאות — הניתנים ע\"י אותם פסיכולוגים, בהדרכה ובאחריות מקצועית של השפ\"ח." },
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

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const activeSection = useScrollSpy(sections.map((s) => s.id));
  const [contactForm, setContactForm] = useState({ name: "", phone: "", topic: "", message: "" });
  const [formSent, setFormSent] = useState(false);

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

          {/* Mobile hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            style={{ display: "none", background: "none", border: "none", fontSize: 24, cursor: "pointer", padding: 8 }}
            className="mobile-menu-btn"
          >
            {menuOpen ? "✕" : "☰"}
          </button>

          {/* Desktop Nav */}
          <div className="desktop-nav" style={{ display: "flex", gap: 4, alignItems: "center" }}>
            {sections.map((s) => (
              <button
                key={s.id}
                onClick={() => scrollTo(s.id)}
                style={{ padding: "8px 14px", border: "none", borderRadius: 8, color: activeSection === s.id ? C.blue : C.textMuted, fontWeight: activeSection === s.id ? 600 : 400, fontSize: 13, cursor: "pointer", fontFamily: "inherit", transition: "all 0.2s", background: activeSection === s.id ? "rgba(26,86,168,0.06)" : "transparent" }}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>

        {/* Mobile Nav */}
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
        {/* ABOUT */}
        <section id="about" style={{ padding: "64px 0 56px" }}>
          <div className="grid-2col" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48, alignItems: "start" }}>
            <div>
              <div style={{ fontSize: 12, fontWeight: 600, color: C.blue, textTransform: "uppercase", letterSpacing: 1, marginBottom: 8 }}>אודות השירות</div>
              <h2 style={{ fontSize: 28, fontWeight: 800, color: C.navy, margin: "0 0 18px", lineHeight: 1.3 }}>מי אנחנו?</h2>
              <p style={{ fontSize: 15, color: "#475569", lineHeight: 1.85 }}>השירות הפסיכולוגי החינוכי (שפ"ח) של עיריית ביתר עילית הוא חלק ממינהל החינוך העירוני וכפוף מקצועית לאגף שפ"י במשרד החינוך. הצוות שלנו כולל פסיכולוגים חינוכיים בעלי תואר שני ומומחיות מגוונת.</p>
              <p style={{ fontSize: 15, color: "#475569", lineHeight: 1.85 }}>אנו נותנים מענה פסיכולוגי לתלמידים, להורים ולצוותים החינוכיים בגנים, בתלמודי התורה ובבתי הספר — מתוך ראייה מערכתית, כוללנית ורגישה לצרכי הקהילה.</p>
              <p style={{ fontSize: 15, color: "#475569", lineHeight: 1.85 }}>אנו מחויבים לסטנדרטים גבוהים של מקצועיות, אתיקה ונגישות.</p>
            </div>
            <div>
              <div style={{ background: `linear-gradient(135deg, ${C.blue}08, ${C.gold}08)`, border: `1px solid ${C.blue}15`, borderRadius: 16, padding: "32px 28px" }}>
                <h3 style={{ fontSize: 18, fontWeight: 700, color: C.navy, margin: "0 0 14px" }}>החזון שלנו</h3>
                <p style={{ fontSize: 15, color: "#475569", lineHeight: 1.8, margin: "0 0 20px" }}>אנו רואים בקהילה, במערכת החינוך ובמשפחה את המערכות שעלינו לתמוך בצמיחתן. אנו מחזקים את הכוחות והיכולות הקיימים בכל צוות הוראה ובכל הורה, מתוך אמונה שברגעי קושי — הפתרונות היעילים נמצאים בתוך המערכת ולא מחוצה לה.</p>
                <div style={{ padding: "16px 20px", background: "#fff", borderRadius: 10, borderRight: `3px solid ${C.gold}` }}>
                  <div style={{ fontSize: 13, color: C.textMuted, marginBottom: 4, fontWeight: 500 }}>🔒 התחייבות לסודיות</div>
                  <p style={{ fontSize: 14, color: "#475569", lineHeight: 1.7, margin: 0 }}>השפ"ח מחויב לשמירה קפדנית על סודיות המידע הרגיש. מידע לא יימסר לגורם כלשהו ללא הסכמה בכתב מההורים, בהתאם לתקנון האתיקה של הפסיכולוגים.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SERVICES */}
        <section id="services" style={{ padding: "56px 0 64px" }}>
          <div style={{ textAlign: "center", marginBottom: 40 }}>
            <div style={{ fontSize: 12, fontWeight: 600, color: C.blue, letterSpacing: 1, marginBottom: 8 }}>סל השירותים</div>
            <h2 style={{ fontSize: 28, fontWeight: 800, color: C.navy, margin: 0 }}>השירותים שלנו</h2>
            <p style={{ fontSize: 14, color: C.textMuted, marginTop: 8 }}>דרכי הפנייה: דרך הגננת / המלמד / היועצת / ישירות למזכירות השפ"ח</p>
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

        {/* PARENTS */}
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

        {/* TEAMS */}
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

        {/* TEAM */}
        <section id="team" style={{ padding: "56px 0 64px" }}>
          <div style={{ textAlign: "center", marginBottom: 36 }}>
            <div style={{ fontSize: 12, fontWeight: 600, color: C.blue, letterSpacing: 1, marginBottom: 8 }}>הצוות המקצועי</div>
            <h2 style={{ fontSize: 28, fontWeight: 800, color: C.navy, margin: "0 0 8px" }}>הכירו אותנו</h2>
            <p style={{ fontSize: 14, color: C.textMuted }}>כל הפסיכולוגים בצוות הם בעלי תואר שני בפסיכולוגיה ומשתתפים בהשתלמויות מקצועיות שוטפות</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 16 }}>
            {teamMembers.map((m, i) => (
              <div key={i} style={{ background: "#fff", border: `1px solid ${C.border}`, borderRadius: 14, padding: "24px 20px", textAlign: "center" }}>
                <div style={{ width: 56, height: 56, borderRadius: 14, background: `linear-gradient(135deg, ${C.blue}15, ${C.gold}15)`, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 14px", color: C.blue, fontWeight: 700, fontSize: 16 }}>{m.initials}</div>
                <div style={{ fontSize: 15, fontWeight: 700, color: C.navy, marginBottom: 4 }}>{m.name}</div>
                <div style={{ fontSize: 12, color: C.blue, fontWeight: 500, marginBottom: 6 }}>{m.role}</div>
                <div style={{ fontSize: 12, color: C.textMuted }}>{m.areas}</div>
              </div>
            ))}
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
            <h2 style={{ fontSize: 28, fontWeight: 800, color: C.navy, margin: 0 }}>שאלות נפוצות</h2>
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
