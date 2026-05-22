import React, { createContext, useContext, useEffect, useState } from "react";

export type Language = "ar" | "en";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  dir: "rtl" | "ltr";
  t: (key: string, defaultText?: string) => string;
}

const LanguageContext = createContext<LanguageContextType>({} as LanguageContextType);

// Perfect, professional dictionary tracking key UI blocks
const translations: Record<Language, Record<string, string>> = {
  ar: {
    // Layout
    "nav.tip": "تلميح ذكي: مرر مؤشر الفأرة على الأيقونات الجانبية 📂 لتوسيع القائمة وتصفح جميع الدروس وأدوات الذكاء الاصطناعي.",
    "sidebar.title": "منصة OOP للتعلم",
    "sidebar.pinned": "مثبت",
    "sidebar.floating": "عائم",
    "sidebar.logout": "تسجيل الخروج الرسمي",
    "sidebar.role.admin": "مدير النظام",
    "sidebar.role.student": "طالب علم",
    "sidebar.role.teacher": "أستاذ المادة",

    // Links
    "link.dashboard": "لوحة القيادة",
    "link.lessons": "الدروس التعليمية",
    "link.challenges": "التحديات البرمجية",
    "link.gemini": "مساعد Gemini",
    "link.questions": "مولد الأسئلة",
    "link.codegenerator": "مولد الأكواد",
    "link.progress": "لوحة التقدم",
    "link.analysis": "تحليل الأداء (AI)",
    "link.achievements": "الإنجازات",
    "link.leaderboard": "لوحة الترتيب",
    "link.messages": "الرسائل والتنبيهات",
    "link.settings": "الإعدادات",
    "link.admin": "لوحة تحكم المدير",
    "link.students": "إدارة الطلاب",
    "link.edit_lessons": "إدارة الدروس",
    "link.edit_challenges": "إدارة التحديات",
    "link.analyzer": "محلل الكود AI",

    // Settings Page
    "settings.title": "إعدادات الحساب",
    "settings.subtitle": "تخصيص ملفك الشخصي وتفضيلات البريد الإلكتروني",
    "settings.profile": "الملف الشخصي",
    "settings.security": "الأمان",
    "settings.preferences": "التفضيلات",
    "settings.personal_info": "المعلومات الشخصية",
    "settings.avatar_tip": "اسحب وأفلت أو اضغط لتغيير الصورة",
    "settings.fullname": "الاسم الكامل",
    "settings.email": "البريد الإلكتروني",
    "settings.save": "حفظ التغييرات",
    "settings.saving": "...جاري الحفظ",
    "settings.success": "تم الحفظ بنجاح",
    "settings.error": "فشل الحفظ",
    "settings.pw_title": "تغيير كلمة المرور",
    "settings.pw_current": "كلمة المرور الحالية",
    "settings.pw_new": "كلمة المرور الجديدة",
    "settings.pw_confirm": "تأكيد كلمة المرور الجديدة",
    "settings.pw_update": "تحديث كلمة المرور",
    "settings.pw_success": "تم تحديث كلمة المرور",
    "settings.lang_title": "اللغة والمنطقة",
    "settings.lang_select": "لغة العرض الأساسية",
    "settings.lang_ar": "العربية",
    "settings.lang_en": "English",

    // Dashboard Items
    "dashboard.welcome": "أهلاً بك مجدداً يا",
    "dashboard.welcome.sub": "واصل رحلتك التعليمية المتميزة اليوم لتتقن مفاهيم البرمجة الكائنية OOP في لغة C++.",
    "dashboard.stats.rank": "الترتيب الحالي",
    "dashboard.stats.points": "مجموع النقاط",
    "dashboard.stats.challenges": "التحديات المنجزة",
    "dashboard.stats.lessons": "الدروس المكتملة",
    "dashboard.quick": "روابط سريعة",
    "dashboard.notify": "آخر النشاطات والإعلانات",

    // Welcome Landing
    "landing.title": "منصة البرمجة كائنية التوجه OOP المدعومة بالذكاء الاصطناعي",
    "landing.subtitle": "تعلم مفاهيم OOP بلغة C++ بأسلوب أكاديمي شيق وتفاعلي بمساعدة نموذج Gemini المتطور ونظام النقاط التحفيزي.",
    "landing.btn.student": "بوابة الطلاب",
    "landing.btn.teacher": "بوابة المدرسين والمسؤولين",
    "landing.feature.ai": "مساعد ذكي تفاعلي",
    "landing.feature.ai.desc": "محلل الأكواد البرمجية ومولد الأسئلة الذكية يعملان بالكامل بنظام الذكاء الاصطناعي التفاعلي.",
    "landing.feature.game": "أسلوب التعلم باللعب (Gamification)",
    "landing.feature.game.desc": "اكسب الشارات البرمجية، وتقدم في لوحة الشرف، وتحدّ أقرانك في بيئة أكاديمية مثيرة.",
    "landing.feature.arch": "بنية برمجية MVC متكاملة",
    "landing.feature.arch.desc": "نظام مصمم وفق أفضل معايير التصميم البرمجي وهندسة التطبيقات الأكاديمية."
  },
  en: {
    // Layout
    "nav.tip": "Smart Tip: Hover over the sidebar icons 📂 to expand the full menu, lessons, and artificial intelligence tools.",
    "sidebar.title": "OOP Learning Platform",
    "sidebar.pinned": "Pinned",
    "sidebar.floating": "Floating",
    "sidebar.logout": "Logout",
    "sidebar.role.admin": "System Admin",
    "sidebar.role.student": "Student",
    "sidebar.role.teacher": "Instructor",

    // Links
    "link.dashboard": "Dashboard",
    "link.lessons": "Educational Lessons",
    "link.challenges": "Coding Challenges",
    "link.gemini": "Gemini Assistant",
    "link.questions": "Question Generator",
    "link.codegenerator": "Code Generator",
    "link.progress": "Progress Board",
    "link.analysis": "AI Performance Analysis",
    "link.achievements": "Achievements",
    "link.leaderboard": "Leaderboard",
    "link.messages": "Messages & Notifications",
    "link.settings": "Settings",
    "link.admin": "Admin Dashboard",
    "link.students": "Manage Students",
    "link.edit_lessons": "Manage Lessons",
    "link.edit_challenges": "Manage Challenges",
    "link.analyzer": "AI Code Analyzer",

    // Settings Page
    "settings.title": "Account Settings",
    "settings.subtitle": "Customize your personal profile and email preferences",
    "settings.profile": "Profile Info",
    "settings.security": "Security",
    "settings.preferences": "Preferences",
    "settings.personal_info": "Personal Information",
    "settings.avatar_tip": "Drag & drop or click to upload a profile avatar",
    "settings.fullname": "Full Name",
    "settings.email": "Email Address",
    "settings.save": "Save Changes",
    "settings.saving": "Saving...",
    "settings.success": "Changes successfully saved",
    "settings.error": "Failed to save changes",
    "settings.pw_title": "Change Password",
    "settings.pw_current": "Current Password",
    "settings.pw_new": "New Password",
    "settings.pw_confirm": "Confirm New Password",
    "settings.pw_update": "Update Password",
    "settings.pw_success": "Password updated successfully",
    "settings.lang_title": "Language & Locale",
    "settings.lang_select": "Primary Display Language",
    "settings.lang_ar": "العربية (Arabic)",
    "settings.lang_en": "English (LTR)",

    // Dashboard Items
    "dashboard.welcome": "Welcome back,",
    "dashboard.welcome.sub": "Continue your programming journey today to master OOP concepts in C++.",
    "dashboard.stats.rank": "Current Rank",
    "dashboard.stats.points": "Total Points",
    "dashboard.stats.challenges": "Solved Challenges",
    "dashboard.stats.lessons": "Completed Lessons",
    "dashboard.quick": "Quick Access Links",
    "dashboard.notify": "Latest Activities & Notices",

    // Welcome Landing
    "landing.title": "AI-Powered Object-Oriented Programming (OOP) Academy",
    "landing.subtitle": "Master C++ OOP concepts with structured educational sequences, a competitive scoring tier, and real-time AI-guided model evaluations.",
    "landing.btn.student": "Student Gateway",
    "landing.btn.teacher": "Instructor & System Admin Logins",
    "landing.feature.ai": "Interactive Intelligent Mentoring",
    "landing.feature.ai.desc": "Surgical code feedback and real-time concept questions, operated securely by Google Gemini.",
    "landing.feature.game": "Immersive Academic Gamification",
    "landing.feature.game.desc": "Earn badges, track interactive statistics, and compete for a spot on the community leaderboards.",
    "landing.feature.arch": "MVC & Layered Architectural Design",
    "landing.feature.arch.desc": "Constructed atop pure software engineering patterns, suitable for presentation to academic panels."
  }
};

export const LanguageProvider = ({ children }: { children: React.ReactNode }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    return (localStorage.getItem("oop_language") as Language) || "ar";
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem("oop_language", lang);
  };

  const dir = language === "ar" ? "rtl" : "ltr";

  useEffect(() => {
    const htmlEl = window.document.documentElement;
    htmlEl.setAttribute("dir", dir);
    htmlEl.setAttribute("lang", language);
    
    // Add LTR/RTL font-family classes if needed or tailwind overrides
    if (dir === "ltr") {
      htmlEl.classList.add("font-sans");
      htmlEl.classList.remove("font-arabic");
    } else {
      htmlEl.classList.remove("font-sans");
    }
  }, [language, dir]);

  const t = (key: string, defaultText: string = ""): string => {
    return translations[language][key] || defaultText || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, dir, t }}>
      <div dir={dir} className={dir === "rtl" ? "text-right" : "text-left"}>
        {children}
      </div>
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
