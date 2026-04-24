import React, { useState, useEffect } from 'react';
import { MapPin, Clock, Instagram, Menu as MenuIcon, X, MessageCircle, ChevronDown, Bell } from 'lucide-react';

// ==========================================
// מודול ה-CMS (מערכת ניהול תוכן - ברירת מחדל)
// ישמש למקרה שאין חיבור לאינטרנט או שהגיליון לא זמין
// ==========================================
const DEFAULT_SITE_DATA = {
  businessName: "מעשה בקפה",
  logoUrl: "https://maasebekafe.wordpress.com/wp-content/uploads/2026/04/d79cd795d792d795-d792d793d795d79c-d7a9d7a7d795d7a3.png",
  tagline: "טבע, תרבות וקפה מעולה בלב כפר סבא",
  location: "ביתה - בית התרבות, כפר סבא",
  shortDesc: "עגלת קפה קהילתית בכפר סבא המציעה קפה איכותי, מאפים, פיצות בטאבון ומרחב פתוח למשפחות בתוך טבע עירוני.",
  hours: [
    { day: "יום ה'", hours: "15:00 - 20:00", iso: "Th 15:00-20:00" },
    { day: "יום ו'", hours: "08:00 - 15:00", iso: "Fr 08:00-15:00" },
    { day: "שבת", hours: "08:00 - 17:00", iso: "Sa 08:00-17:00" }
  ],
  contact: {
    phone: "054-4722151",
    whatsapp: "https://wa.me/972544722151",
    whatsappGroup: "https://chat.whatsapp.com/JeQLGWS6dWS5DokqbahIfb?mode=gi_t",
    instagram: "https://instagram.com/maase_bekafe",
    beitaWebsite: "https://www.kfar-saba.muni.il/%D7%91%D7%99%D7%AA-%D7%AA%D7%A8%D7%91%D7%95%D7%AA-%D7%A2-%D7%A9-%D7%A8%D7%99%D7%99%D7%96%D7%9C/"
  },
  images: {
    hero: { url: "https://maasebekafe.wordpress.com/wp-content/uploads/2026/04/gemini_generated_image_v7ch22v7ch22v7ch.png", alt: "עגלת קפה בטבע בכפר סבא" },
    about: { url: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80", alt: "לקוחות נהנים מקפה ואווירה קהילתית בחוץ" },
    gallery: [
      { url: "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&q=80", alt: "הקפה המעולה שלנו נמזג לכוס" },
      { url: "https://images.unsplash.com/photo-1513283863486-455b85e054bd?auto=format&fit=crop&q=80", alt: "מבחר מאפים טריים" },
      { url: "https://images.unsplash.com/photo-1574126154517-d1e0d89ef734?auto=format&fit=crop&q=80", alt: "פיצה טרייה וחמה מהטאבון" },
      { url: "https://images.unsplash.com/photo-1498804103079-a6351b050096?auto=format&fit=crop&q=80", alt: "המרחב הירוק והטבע העירוני שלנו" }
    ]
  },
  menu: [
    {
      category: "קפה חם",
      items: [
        { name: "אספרסו (קצר / כפול)", price: "10 / 11", desc: "" },
        { name: "מקיאטו (קצר / כפול)", price: "10 / 11", desc: "" },
        { name: "קפה הפוך", price: "14", desc: "" },
        { name: "אמריקנו חם", price: "14", desc: "" },
        { name: "קורטדו", price: "14", desc: "" }
      ]
    },
    {
      category: "קפה קר & תה",
      items: [
        { name: "אמריקנו קר", price: "18", desc: "" },
        { name: "קפה קר", price: "18", desc: "" },
        { name: "צ'אי לאטה", price: "22", desc: "" },
        { name: "מאצ'ה לאטה", price: "22", desc: "" },
        { name: "תה חם", price: "14", desc: "מבחר טעמים" }
      ]
    },
    {
      category: "שייקים מיוחדים",
      items: [
        { name: "בלוברי סניקרס", price: "34", desc: "בננה, אוכמניות, חמאת בוטנים, דבש, חמאת שקדים, שבבי קקאו" },
        { name: "סוליי", price: "34", desc: "אננס, מנגו, פסיפלורה, תמר, קרם קוקוס" },
        { name: "מאקה בוטן", price: "34", desc: "בננה, חמאת בוטנים, תמר, קרם קוקוס, שבבי קקאו, מאקה" },
        { name: "ASANA (אסאנה)", price: "36", desc: "מנגו, בננה, אסאי, אוכמניות, תמר, קרם קוקוס" },
        { name: "תכלת", price: "34", desc: "אננס, בננה, תמר, קרם קוקוס, ספירולינה כחולה" }
      ]
    },
    {
      category: "תה קר מיוחד",
      items: [
        { name: "סאני", price: "18", desc: "" },
        { name: "קול מי", price: "18", desc: "" },
        { name: "דובדבן", price: "18", desc: "" },
        { name: "היביסקוס", price: "18", desc: "" }
      ]
    },
    {
      category: "כריכים & טוסטים",
      items: [
        { name: "כריך חביתה", price: "35", desc: "" },
        { name: "כריך אנטיפסטי", price: "35", desc: "" },
        { name: "בייגל פרעצל טונה", price: "35", desc: "" },
        { name: "בייגל פרעצל אבוקדו", price: "35", desc: "" },
        { name: "טוסט גאודה", price: "45", desc: "" },
        { name: "טוסט פיצה", price: "45", desc: "" }
      ]
    },
    {
      category: "סלטים טריים",
      items: [
        { name: "סלט יווני", price: "45", desc: "" },
        { name: "סלט שורשים אסיאתי", price: "45", desc: "" },
        { name: "סלט ניסואז", price: "45", desc: "" },
        { name: "סלט קינואה", price: "45", desc: "" }
      ]
    },
    {
      category: "פיצות טאבון",
      items: [
        { name: "פיצה מרגריטה", price: "45", desc: "תוספות (5₪): תירס, זיתים, בצל, ארטישוק, פטריות" }
      ]
    },
    {
      category: "מאפים & קינוחים",
      items: [
        { name: "קרואסון חמאה", price: "18", desc: "" },
        { name: "קרואסון שקדים", price: "22", desc: "" },
        { name: "קרואסון שוקולד", price: "20", desc: "" },
        { name: "בריוש גבינה ואוכמניות", price: "22", desc: "" },
        { name: "בריוש שוקולד", price: "22", desc: "" },
        { name: "מאפינס", price: "16", desc: "בננה / גזר / אוכמניות" },
        { name: "כדור שוקולד / תמרים", price: "6", desc: "" },
        { name: "טירמיסו / סופלה / קראק פאי / עוגת גבינה", price: "38", desc: "" },
        { name: "גלידה (קטן / גדול)", price: "17 / 25", desc: "" }
      ]
    },
    {
      category: "שתייה קלה",
      items: [
        { name: "תפוזים סחוט", price: "16", desc: "" },
        { name: "גרופר פחית", price: "13", desc: "" },
        { name: "פחית שתייה / סודה", price: "12", desc: "" },
        { name: "מים", price: "8", desc: "" }
      ]
    }
  ],
  legal: {
    accessibility: {
      title: "הצהרת נגישות",
      content: "אנו ב'מעשה בקפה' רואים חשיבות רבה במתן שירות שוויוני, מכובד ונגיש לכלל לקוחותינו, לרבות אנשים עם מוגבלויות.\n\nנגישות המקום (ביתה - בית התרבות):\nהעגלה ממוקמת במרחב הפתוח וקיימת גישה רציפה. ישנן פינות ישיבה נגישות במרחב. יש שירותי נכים וחניות נכים.\n\nנגישות האתר:\nאתר זה פותח תוך התחשבות בהנחיות הנגישות, לרבות תמיכה בניווט מקלדת, ניגודיות צבעים והוספת תוויות טקסט חלופי (alt) לתמונות למען קוראי מסך.\n\nאנו ממשיכים במאמצים לשפר את הנגישות בכל עת. אם נתקלתם בבעיית נגישות באתר או במקום, נשמח אם תפנו אלינו כדי שנוכל לתקן זאת בהקדם."
    },
    terms: {
      title: "תנאי שימוש",
      content: "ברוכים הבאים לאתר 'מעשה בקפה'. הגלישה והשימוש באתר זה כפופים לתנאי השימוש הבאים:\n\n1. המידע באתר: התפריט, המחירים ושעות הפתיחה המוצגים באתר עשויים להשתנות מעת לעת ללא הודעה מוקדמת. ט.ל.ח.\n2. תמונות: התמונות באתר נועדו להמחשה בלבד.\n3. זכויות יוצרים: כל התוכן המופיע באתר, לרבות טקסטים, לוגו ותמונות (שאינן ממאגרים חופשיים), שייכים ל'מעשה בקפה' ואין לעשות בהם שימוש ללא אישור.\n4. פניות ורכישות: האתר משמש כאתר תדמיתי ואינו מיועד להזמנות אונליין נכון לעת זו. רכישת מוצרים מתבצעת במקום בלבד."
    },
    privacy: {
      title: "מדיניות פרטיות",
      content: "אנו מכבדים את פרטיותכם ומחויבים להגן עליה.\n\n1. איסוף מידע: אתר זה מתפקד כאתר מידע ואינו כולל טפסי הרשמה, ולכן אינו אוסף באופן אקטיבי מידע אישי מזהה אודות הגולשים.\n2. יצירת קשר: במידה ותבחרו לפנות אלינו באמצעות הקישור לוואטסאפ או לאינסטגרם, פרטיכם ישמשו אך ורק לצורך מענה לפנייתכם.\n3. הצטרפות לעדכונים: לחיצה על הקישור לקבוצת העדכונים (הוואטסאפ השקטה) מהווה את הסכמתכם להצטרף לקבוצה ולקבל הודעות ועדכונים מטעם העסק, בהתאם למדיניות הרשת החברתית. תמיד תוכלו לעזוב את הקבוצה בכל עת.\n4. עוגיות (Cookies): ייתכן והאתר עושה שימוש בשירותים טכניים בסיסיים של חברות צד שלישי (כגון שירותי אחסון אתרים) שעשויים להשתמש בעוגיות לצורך תפעול תקין."
    }
  }
};

export default function App() {
  const [fetchedData, setFetchedData] = useState(null);
  const [isLoadingData, setIsLoadingData] = useState(true);

  // הנתונים החיים של האתר - שואב מהגיליון או מברירת המחדל
  const SITE_DATA = fetchedData || DEFAULT_SITE_DATA;

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "CafeOrCoffeeShop",
    "name": SITE_DATA.businessName,
    "image": SITE_DATA.logoUrl,
    "description": SITE_DATA.shortDesc,
    "url": "https://maasebekafe.co.il",
    "telephone": SITE_DATA.contact.phone,
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "ביתה - בית התרבות",
      "addressLocality": "כפר סבא",
      "addressCountry": "IL"
    },
    "servesCuisine": "קפה, מאפים, כריכים, סלטים, פיצות, שייקים",
    "openingHours": SITE_DATA.hours.map(h => h.iso || h.hours)
  };

  // משיכת הנתונים מגוגל שיטס ברגע שהאתר נטען
  useEffect(() => {
    const loadSheetsData = async () => {
      try {
        const sheetId = "11pk09yljy4K5TIs81c2KdcKla1JXjge3dS4hKdvakMw";
        
        const fetchSheet = async (sheetName) => {
          // שינוי לפורמט CSV שמונע מגוגל למחוק מידע (כמו "10 / 11") מתוך עמודות מעורבות
          // הוספנו t=Date.now() כדי לעקוף את מנגנון ה-Cache של גוגל ולראות עדכונים באותו הרגע
          const url = `https://docs.google.com/spreadsheets/d/${sheetId}/gviz/tq?tqx=out:csv&sheet=${encodeURIComponent(sheetName)}&t=${Date.now()}`;
          const res = await fetch(url);
          const text = await res.text();
          
          // מפענח CSV חכם שקורא את המידע בדיוק כפי שהוקלד
          const arr = [];
          let quote = false;
          let row = 0, col = 0;
          
          for (let c = 0; c < text.length; c++) {
            let cc = text[c], nc = text[c+1];
            arr[row] = arr[row] || [];
            arr[row][col] = arr[row][col] || '';
            
            if (cc === '"' && quote && nc === '"') { arr[row][col] += cc; ++c; continue; }
            if (cc === '"') { quote = !quote; continue; }
            if (cc === ',' && !quote) { ++col; continue; }
            if (cc === '\n' && !quote) { ++row; col = 0; continue; }
            if (cc === '\r' && !quote) { continue; }
            
            arr[row][col] += cc;
          }
          
          return arr.length > 1 ? arr.slice(1) : [];
        };

        const [generalRows, menuRows, hoursRows, imagesRows] = await Promise.all([
          fetchSheet('כללי'),
          fetchSheet('תפריט'),
          fetchSheet('שעות'),
          fetchSheet('תמונות')
        ]);

        // עיבוד לשונית "כללי"
        const gen = {};
        generalRows.forEach(row => { if (row[0]) gen[row[0].trim()] = row[1]; });

        // עיבוד לשונית "תפריט" - שודרג לזהות תאים ממוזגים!
        const menuGroups = {};
        let currentCategory = "";

        menuRows.forEach(row => {
          let cat = row[0];
          
          // מדלג על שורת הכותרת בטבלה
          if (cat === 'קטגוריה') return;
          
          // אם יש קטגוריה כתובה בשורה - נשמור אותה. אם היא ריקה (בגלל מיזוג תאים) - נשתמש באחרונה שראינו
          if (cat && cat.toString().trim() !== "") {
            currentCategory = cat.toString().trim();
          } else {
            cat = currentCategory;
          }
          
          // אם אחרי הכל אין קטגוריה או אין שם מנה, נדלג
          if (!cat || !row[1]) return;
          
          if (!menuGroups[currentCategory]) menuGroups[currentCategory] = [];
          menuGroups[currentCategory].push({
            name: row[1] ? row[1].toString().trim() : "",
            price: row[2] ? row[2].toString().trim() : "",
            desc: row[3] ? row[3].toString().trim() : ""
          });
        });
        const parsedMenu = Object.keys(menuGroups).map(cat => ({ category: cat, items: menuGroups[cat] }));

        // עיבוד לשונית "שעות"
        const parsedHours = [];
        hoursRows.forEach(row => {
          if (!row[0] || row[0] === 'יום') return;
          parsedHours.push({ day: row[0], hours: row[1] || "" });
        });

        // עיבוד לשונית "תמונות"
        const parsedImages = { hero: {}, about: {}, gallery: [] };
        imagesRows.forEach(row => {
          const role = row[0] ? row[0].toString().trim() : "";
          if (!role || role === 'תפקיד') return;
          
          let imgUrl = row[1] ? row[1].toString().trim() : "";
          
          // המרה אוטומטית וחכמה יותר של קישורי גוגל דרייב שעוקפת את חסימת ההטמעה
          const driveMatch = imgUrl.match(/drive\.google\.com\/(?:file\/d\/|open\?id=)([^/&?]+)/);
          if (driveMatch && driveMatch[1]) {
            // שימוש בשרת התמונות של גוגל (lh3) שעובד טוב יותר מ-uc?export
            imgUrl = `https://lh3.googleusercontent.com/d/${driveMatch[1]}`;
          }

          if (role === 'hero') parsedImages.hero = { url: imgUrl, alt: row[2] || "" };
          else if (role === 'about') parsedImages.about = { url: imgUrl, alt: row[2] || "" };
          else if (role === 'gallery') parsedImages.gallery.push({ url: imgUrl, alt: row[2] || "" });
        });

        // הרכבת אובייקט הנתונים הסופי שיזין את האתר
        const newData = {
          ...DEFAULT_SITE_DATA,
          businessName: gen['שם עסק'] || DEFAULT_SITE_DATA.businessName,
          logoUrl: gen['לוגו'] || DEFAULT_SITE_DATA.logoUrl,
          tagline: gen['סלוגן'] || DEFAULT_SITE_DATA.tagline,
          location: gen['מיקום'] || DEFAULT_SITE_DATA.location,
          shortDesc: gen['תיאור קצר'] || DEFAULT_SITE_DATA.shortDesc,
          hours: parsedHours.length > 0 ? parsedHours : DEFAULT_SITE_DATA.hours,
          contact: {
            ...DEFAULT_SITE_DATA.contact,
            phone: gen['טלפון'] || DEFAULT_SITE_DATA.contact.phone,
            whatsapp: gen['וואטסאפ'] || DEFAULT_SITE_DATA.contact.whatsapp,
            whatsappGroup: gen['קבוצת עדכונים'] || DEFAULT_SITE_DATA.contact.whatsappGroup,
            instagram: gen['אינסטגרם'] || DEFAULT_SITE_DATA.contact.instagram,
            beitaWebsite: gen['אתר ביתה'] || DEFAULT_SITE_DATA.contact.beitaWebsite
          },
          images: parsedImages.hero.url ? parsedImages : DEFAULT_SITE_DATA.images,
          menu: parsedMenu.length > 0 ? parsedMenu : DEFAULT_SITE_DATA.menu,
        };

        setFetchedData(newData);
      } catch (error) {
        console.error("Error fetching Google Sheets data:", error);
      } finally {
        setIsLoadingData(false);
      }
    };

    loadSheetsData();
  }, []);

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState(null); 
  const [activeModal, setActiveModal] = useState(null); 
  const [showCookieBanner, setShowCookieBanner] = useState(false); 

  // בחירת הקטגוריה הראשונה רק אחרי שהנתונים נטענו
  useEffect(() => {
    if (SITE_DATA.menu && SITE_DATA.menu.length > 0 && !activeCategory) {
      setActiveCategory(SITE_DATA.menu[0].category);
    }
  }, [SITE_DATA.menu, activeCategory]);

  useEffect(() => {
    document.title = `${SITE_DATA.businessName} | עגלת קפה בביתה, כפר סבא`;
    let metaDescription = document.querySelector('meta[name="description"]');
    if (!metaDescription) {
      metaDescription = document.createElement('meta');
      metaDescription.name = "description";
      document.head.appendChild(metaDescription);
    }
    metaDescription.content = SITE_DATA.shortDesc;
  }, []);

  // חסימת גלילה כשהפופאפ פתוח
  useEffect(() => {
    if (activeModal) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; }
  }, [activeModal]);

  // בדיקה אם המשתמש כבר אישר עוגיות
  useEffect(() => {
    const hasConsented = localStorage.getItem('cookieConsent');
    if (!hasConsented) {
      // מציג את הבאנר עם השהייה קלה לחוויית משתמש טובה יותר
      const timer = setTimeout(() => setShowCookieBanner(true), 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAcceptCookies = () => {
    localStorage.setItem('cookieConsent', 'true');
    setShowCookieBanner(false);
  };

  const fontStyle = {
    fontFamily: "'Heebo', sans-serif"
  };

  // מסך טעינה בזמן שהאתר שואב את הנתונים מהגיליון
  if (isLoadingData) {
    return (
      <div style={fontStyle} className="min-h-screen bg-stone-50 flex flex-col items-center justify-center">
        <div className="w-16 h-16 border-4 border-stone-200 border-t-[#d78594] rounded-full animate-spin mb-4"></div>
        <p className="text-stone-500 font-medium text-lg">מחמם את המכונה...</p>
      </div>
    );
  }

  return (
    <div dir="rtl" style={fontStyle} className="bg-stone-50 text-stone-800 min-h-screen relative">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />

      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Heebo:wght@300;400;500;700&display=swap');
          html { scroll-behavior: smooth; }
          .menu-leader {
            flex-grow: 1;
            border-bottom: 2px dotted #e7e5e4;
            margin: 0 16px;
            position: relative;
            top: -6px;
          }
          
          /* אנימציה קלה לבאנר עוגיות */
          @keyframes slideUp {
            from { transform: translateY(100%); opacity: 0; }
            to { transform: translateY(0); opacity: 1; }
          }
          .animate-slide-up {
            animation: slideUp 0.5s ease-out forwards;
          }
        `}
      </style>

      {/* Navbar */}
      <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-md z-40 shadow-sm border-b border-stone-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20 md:h-36 transition-all duration-300">
            <div className="flex-shrink-0 flex items-center h-full py-2 md:py-4">
              <img 
                src={SITE_DATA.logoUrl} 
                alt={`לוגו ${SITE_DATA.businessName}`} 
                className="h-16 md:h-full w-auto object-contain transition-all duration-300" 
              />
            </div>
            
            <div className="hidden md:flex space-x-8 space-x-reverse items-center">
              <a href="#about" className="text-stone-600 hover:text-[#d78594] font-medium transition-colors rounded-md px-2 py-1">הסיפור שלנו</a>
              <a href="#menu" className="text-stone-600 hover:text-[#d78594] font-medium transition-colors rounded-md px-2 py-1">תפריט</a>
              <a href="#hours" className="text-stone-600 hover:text-[#d78594] font-medium transition-colors rounded-md px-2 py-1">שעות פתיחה</a>
              <a href="#gallery" className="text-stone-600 hover:text-[#d78594] font-medium transition-colors rounded-md px-2 py-1">גלריה</a>
              <a href="#contact" className="text-stone-600 hover:text-[#d78594] font-medium transition-colors rounded-md px-2 py-1">צור קשר</a>
            </div>

            <div className="md:hidden flex items-center">
              <button 
                onClick={() => setIsMenuOpen(!isMenuOpen)} 
                className="text-stone-600 p-2 rounded-md"
                aria-label={isMenuOpen ? "סגור תפריט" : "פתח תפריט"}
              >
                {isMenuOpen ? <X className="h-7 w-7" /> : <MenuIcon className="h-7 w-7" />}
              </button>
            </div>
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-stone-100 shadow-lg absolute w-full left-0">
            <div className="px-4 pt-2 pb-4 space-y-2">
              <a href="#about" onClick={() => setIsMenuOpen(false)} className="block px-3 py-3 rounded-lg text-stone-600 font-medium hover:bg-stone-50 hover:text-[#d78594]">הסיפור שלנו</a>
              <a href="#menu" onClick={() => setIsMenuOpen(false)} className="block px-3 py-3 rounded-lg text-stone-600 font-medium hover:bg-stone-50 hover:text-[#d78594]">תפריט</a>
              <a href="#hours" onClick={() => setIsMenuOpen(false)} className="block px-3 py-3 rounded-lg text-stone-600 font-medium hover:bg-stone-50 hover:text-[#d78594]">שעות פתיחה</a>
              <a href="#gallery" onClick={() => setIsMenuOpen(false)} className="block px-3 py-3 rounded-lg text-stone-600 font-medium hover:bg-stone-50 hover:text-[#d78594]">גלריה</a>
              <a href="#contact" onClick={() => setIsMenuOpen(false)} className="block px-3 py-3 rounded-lg text-stone-600 font-medium hover:bg-stone-50 hover:text-[#d78594]">צור קשר</a>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative h-[100svh] flex items-center justify-center pt-20 md:pt-36">
        <div className="absolute inset-0 z-0">
          <img 
            src={SITE_DATA.images.hero.url} 
            alt={SITE_DATA.images.hero.alt} 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-stone-900/40"></div>
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto flex flex-col items-center mt-8">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-4 md:mb-6 drop-shadow-lg">
            {SITE_DATA.businessName}
          </h1>
          <p className="text-lg md:text-2xl text-stone-100 mb-8 md:mb-10 font-light drop-shadow-md">
            {SITE_DATA.tagline}
          </p>
          <a 
            href="#menu" 
            className="inline-flex items-center gap-2 bg-[#d78594] hover:bg-[#c27280] text-white px-8 py-4 rounded-full font-medium text-lg transition-all transform hover:scale-105 shadow-lg"
          >
            לצפייה בתפריט
            <ChevronDown className="h-5 w-5 animate-bounce" />
          </a>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-white scroll-mt-20 md:scroll-mt-36">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold text-stone-800">בועה של טבע ורוגע בתוך העיר</h2>
              <div className="w-16 h-1 bg-[#d78594]"></div>
              <p className="text-lg text-stone-600 leading-relaxed">
                בחצר בית התרבות <a href={SITE_DATA.contact.beitaWebsite} target="_blank" rel="noopener noreferrer" className="font-bold text-[#d78594] hover:text-[#c27280] transition-colors underline decoration-2 underline-offset-4">"ביתה"</a> בכפר סבא, מסתתרת פנינה ירוקה. "מעשה בקפה" היא הרבה יותר מעגלת קפה – היא מרחב קהילתי המפגיש בין אנשים, תרבות וטבע עירוני.
              </p>
              <p className="text-lg text-stone-600 leading-relaxed">
                המקום מתאים למפגשי בוקר נעימים, עבודה מרחוק באוויר הפתוח, או בילוי קליל של אחר הצהריים. אנחנו מציעים תפריט עשיר של ארוחות קלות, פיצות מהטאבון, סלטים טריים, כריכים ומאפים, והכל לצד קפה מעולה שנקלה בקפידה.
              </p>
              <p className="text-lg text-stone-600 leading-relaxed">
                עבור משפחות זהו המקום המושלם - הורים יכולים לשתות קפה בנחת בזמן שהילדים עסוקים במשחק, יצירה, הצגות ונרגעים במרחב הירוק ובאוויר הפתוח.
              </p>
              <div className="pt-4">
                <address className="not-italic font-medium text-emerald-700 flex items-center gap-2">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                  {SITE_DATA.location}
                </address>
              </div>
            </div>
            <div className="relative h-96 rounded-2xl overflow-hidden shadow-xl group">
              <img 
                src={SITE_DATA.images.about.url} 
                alt={SITE_DATA.images.about.alt} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Menu Section */}
      <section id="menu" className="py-24 bg-stone-100 scroll-mt-20 md:scroll-mt-36">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-4xl font-bold text-stone-800 mb-4">התפריט שלנו</h2>
            <div className="w-16 h-1 bg-[#d78594] mx-auto mb-8"></div>
            
            <div className="flex md:flex-wrap overflow-x-auto pb-4 md:pb-0 md:justify-center gap-3 snap-x hide-scrollbar" style={{ scrollbarWidth: 'none' }}>
              {SITE_DATA.menu.map((category) => (
                <button
                  key={category.category}
                  onClick={() => setActiveCategory(category.category)}
                  className={`px-5 py-2.5 rounded-full text-sm font-medium transition-colors whitespace-nowrap snap-center focus:outline-none ${
                    activeCategory === category.category
                      ? 'bg-[#d78594] text-white shadow-md'
                      : 'bg-white text-stone-600 hover:bg-stone-200 border border-stone-200'
                  }`}
                >
                  {category.category}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-3xl shadow-sm border border-stone-100 p-6 md:p-10 min-h-[400px]">
            {SITE_DATA.menu.map((category) => (
              <div 
                key={category.category} 
                className={activeCategory === category.category ? 'block animate-fade-in' : 'hidden'}
              >
                <h3 className="text-2xl font-bold text-stone-800 mb-8 border-b-2 border-stone-100 pb-4">
                  {category.category}
                </h3>
                <div className="space-y-6">
                  {category.items.map((item, index) => (
                    <article key={index} className="flex flex-col sm:flex-row justify-between sm:items-end gap-1 sm:gap-4">
                      <div className="flex-1">
                        <div className="flex items-end w-full">
                          <h4 className="text-lg font-bold text-stone-800 m-0 leading-none">
                            {item.name}
                          </h4>
                          <div className="menu-leader hidden sm:block"></div>
                        </div>
                        {item.desc && (
                          <p className="text-stone-500 text-sm mt-1 mb-0 leading-tight">{item.desc}</p>
                        )}
                      </div>
                      <div className="text-lg font-bold text-emerald-700 whitespace-nowrap leading-none mt-1 sm:mt-0">
                        {item.price} ₪
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Opening Hours Section */}
      <section id="hours" className="py-24 bg-white border-t border-stone-100 scroll-mt-20 md:scroll-mt-36">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-stone-800 mb-4">שעות פתיחה</h2>
          <div className="w-16 h-1 bg-[#d78594] mx-auto mb-12"></div>
          
          <div className="bg-stone-50 rounded-3xl p-8 md:p-12 shadow-sm border border-stone-100">
            <div className="flex justify-center mb-6">
              <Clock className="h-12 w-12 text-[#d78594]" aria-hidden="true" />
            </div>
            <ul className="space-y-6 max-w-md mx-auto">
              {SITE_DATA.hours.map((item, index) => (
                <li key={index} className="flex justify-between items-center border-b border-stone-200 pb-4 last:border-0 last:pb-0">
                  <span className="text-xl text-stone-600 font-medium">{item.day}</span>
                  <span className="text-xl font-bold text-stone-800">{item.hours}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-24 bg-stone-100 scroll-mt-20 md:scroll-mt-36">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-4xl font-bold text-stone-800 mb-4">רגעים של קפה</h2>
            <div className="w-16 h-1 bg-[#d78594] mx-auto"></div>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-6">
            {SITE_DATA.images.gallery.map((img, index) => (
              <img 
                key={index} 
                src={img.url} 
                alt={img.alt} 
                className="w-full h-48 md:h-64 object-cover rounded-xl shadow-sm hover:opacity-90 transition-opacity" 
                loading="lazy" 
              />
            ))}
          </div>
        </div>
      </section>

      {/* Clean Footer */}
      <footer id="contact" className="bg-stone-900 text-stone-100 py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid md:grid-cols-3 gap-12">
            
            {/* Column 1: Logo & Contact */}
            <div className="flex flex-col items-start">
              <img 
                src={SITE_DATA.logoUrl} 
                alt={`לוגו ${SITE_DATA.businessName}`} 
                className="h-28 md:h-32 w-auto object-contain brightness-0 invert mb-6" 
              />
              
              <div className="space-y-4 w-full">
                <a href={SITE_DATA.contact.instagram} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-stone-300 hover:text-[#d78594] transition-colors">
                  <Instagram className="h-5 w-5" />
                  <span dir="ltr">@maase_bekafe</span>
                </a>
                
                <a href={SITE_DATA.contact.whatsapp} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-stone-300 hover:text-[#d78594] transition-colors">
                  <MessageCircle className="h-5 w-5" />
                  <span>לשאלות כתבו בוואטסאפ</span>
                </a>
                
                <a href={SITE_DATA.contact.beitaWebsite} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-stone-400 hover:text-[#d78594] transition-colors">
                  <MapPin className="h-5 w-5" />
                  <span>לאתר בית התרבות "ביתה"</span>
                </a>
              </div>

              {/* Updates Group (Subtle & Logical) */}
              <div className="mt-8 pt-6 border-t border-stone-800 w-full">
                <h4 className="text-white font-bold mb-3 text-lg">עדכונים ושמירה על קשר</h4>
                <a 
                  href={SITE_DATA.contact.whatsappGroup} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="group flex items-start gap-3 bg-stone-800/50 hover:bg-stone-800 p-3 rounded-xl border border-stone-700 transition-colors"
                >
                  <Bell className="mt-1 h-5 w-5 text-[#d78594] group-hover:animate-pulse" />
                  <div>
                    <span className="block font-medium text-stone-200 mb-1">קבוצת עדכונים (שקטה)</span>
                    <span className="text-xs text-stone-400 leading-tight block">אירועים, מבצעים ושעות פתיחה בקליק.</span>
                  </div>
                </a>
              </div>
            </div>

            {/* Column 2: Hours */}
            <div className="flex flex-col items-start md:pl-8">
              <h3 className="text-xl font-bold mb-6 text-white flex items-center gap-2">
                <Clock className="h-6 w-6 text-[#d78594]" />
                שעות פתיחה
              </h3>
              <ul className="space-y-4 w-full">
                {SITE_DATA.hours.map((item, index) => (
                  <li key={index} className="flex justify-between border-b border-stone-800 pb-3">
                    <span className="text-stone-300">{item.day}</span>
                    <span className="font-medium text-white">{item.hours}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Map */}
            <div className="flex flex-col items-start">
              <h3 className="text-xl font-bold mb-6 text-white flex items-center gap-2">
                <MapPin className="h-6 w-6 text-[#d78594]" />
                איפה אנחנו
              </h3>
              <p className="mb-4 text-stone-300">{SITE_DATA.location}</p>
              <div className="w-full h-56 bg-stone-800 rounded-xl overflow-hidden relative shadow-inner">
                 <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3375.0569766943896!2d34.9080554!3d32.1755106!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzLCsDEwJzMxLjgiTiAzNMKwNTQnMjkuMCJF!5e0!3m2!1siw!2sil!4v1620000000000!5m2!1siw!2sil" 
                  width="100%" 
                  height="100%" 
                  style={{border:0}} 
                  allowFullScreen="" 
                  loading="lazy"
                  title="מפת הגעה למעשה בקפה"
                ></iframe>
              </div>
            </div>

          </div>
          
          {/* Bottom Legal & Copyright */}
          <div className="border-t border-stone-800 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-stone-500">
            <p>© {new Date().getFullYear()} {SITE_DATA.businessName}. כל הזכויות שמורות.</p>
            <div className="flex flex-wrap justify-center items-center gap-4">
              <button onClick={() => setActiveModal('accessibility')} className="hover:text-[#d78594] transition-colors">הצהרת נגישות</button>
              <span className="hidden md:inline">|</span>
              <button onClick={() => setActiveModal('terms')} className="hover:text-[#d78594] transition-colors">תנאי שימוש</button>
              <span className="hidden md:inline">|</span>
              <button onClick={() => setActiveModal('privacy')} className="hover:text-[#d78594] transition-colors">מדיניות פרטיות</button>
            </div>
          </div>
        </div>
      </footer>

      {/* Cookie Consent Banner */}
      {showCookieBanner && (
        <div className="fixed bottom-0 left-0 right-0 p-4 z-[90] flex justify-center pointer-events-none">
          <div className="bg-white border border-stone-200 shadow-[0_-10px_40px_-15px_rgba(0,0,0,0.1)] rounded-2xl p-5 max-w-4xl w-full flex flex-col sm:flex-row items-center justify-between gap-4 pointer-events-auto animate-slide-up">
            <div className="text-stone-600 text-sm sm:text-base text-center sm:text-right leading-tight">
              אתר זה עושה שימוש בעוגיות (Cookies) כדי להבטיח לכם את החוויה הטובה ביותר. 
              המשך הגלישה מהווה הסכמה לשימוש שלנו בעוגיות כפי שמפורט ב
              <button onClick={() => setActiveModal('privacy')} className="text-[#d78594] font-bold hover:underline mx-1 focus:outline-none">מדיניות הפרטיות</button>
              שלנו.
            </div>
            <button 
              onClick={handleAcceptCookies}
              className="bg-[#d78594] hover:bg-[#c27280] text-white font-bold py-2.5 px-6 rounded-full transition-all hover:scale-105 hover:shadow-md whitespace-nowrap focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#d78594]"
              aria-label="אשר שימוש בעוגיות"
            >
              הבנתי ואישרתי
            </button>
          </div>
        </div>
      )}

      {/* Floating Modals (Popups) for Legal Info */}
      {activeModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-stone-900/60 backdrop-blur-sm animate-fade-in" onClick={() => setActiveModal(null)}>
          <div 
            className="bg-white rounded-3xl w-full max-w-2xl max-h-[85vh] overflow-y-auto p-8 relative shadow-2xl"
            onClick={e => e.stopPropagation()} 
            role="dialog"
            aria-modal="true"
          >
            <button 
              onClick={() => setActiveModal(null)} 
              className="absolute top-6 left-6 p-2 bg-stone-100 text-stone-600 rounded-full hover:bg-stone-200 transition-colors focus:outline-none focus:ring-2 focus:ring-[#d78594]"
              aria-label="סגור חלון"
            >
               <X className="h-5 w-5" />
            </button>
            
            <h2 className="text-3xl font-bold text-stone-800 mb-6 border-b border-stone-200 pb-4">
              {SITE_DATA.legal[activeModal].title}
            </h2>
            <div className="text-stone-600 leading-relaxed whitespace-pre-wrap">
              {SITE_DATA.legal[activeModal].content}
            </div>
          </div>
        </div>
      )}

    </div>
  );
}