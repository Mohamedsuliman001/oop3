import { Menu, Sun, Moon, Globe } from "lucide-react";
import { useAuth } from "../../services/AuthContext";
import { useTheme } from "../../services/ThemeContext";
import { useLanguage } from "../../services/LanguageContext";
import { getUserProgress } from "../../services/progressService";

export default function Navbar({ onMenuClick }: { onMenuClick?: () => void }) {
  const { user } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const { language, setLanguage, t } = useLanguage();
  const progress = user ? getUserProgress(user.id) : { points: 0 };

  return (
    <header className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 transition-colors shrink-0 h-16 flex items-center justify-between px-4 lg:px-8">
      <div className="flex items-center gap-4">
        <button
          onClick={onMenuClick}
          className="md:hidden p-2 -mr-2 text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 ml-2 animate-pulse"
        >
          <Menu className="w-6 h-6" />
        </button>
        <div className="hidden md:flex items-center gap-2 text-xs bg-slate-50 dark:bg-slate-800/50 py-1.5 px-3 rounded-xl border border-slate-100 dark:border-slate-800 text-slate-500 dark:text-slate-400">
          <span className="animate-bounce">💡</span>
          <span>{t("nav.tip", "تلميح ذكي: مرر مؤشر الفأرة على الأيقونات الجانبية 📂 لتوسيع القائمة وتصفح جميع الدروس وأدوات الذكاء الاصطناعي.")}</span>
        </div>
      </div>

      <div className="flex items-center space-x-4 space-x-reverse">
        {/* Language Selection Button */}
        <button
          onClick={() => setLanguage(language === "ar" ? "en" : "ar")}
          className="flex items-center gap-1.5 p-2 px-3 text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-all font-bold text-xs select-none border border-slate-100 dark:border-slate-800"
          title={language === "ar" ? "Switch to English (LTR)" : "التحويل للعربية (RTL)"}
        >
          <Globe className="w-4 h-4 text-blue-500 animate-spin-slow" />
          <span>{language === "ar" ? "🇺🇸 English" : "🇸🇦 العربية"}</span>
        </button>

        <button
          onClick={toggleTheme}
          className="p-2 text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
        >
          {theme === "dark" ? (
            <Sun className="w-5 h-5" />
          ) : (
            <Moon className="w-5 h-5" />
          )}
        </button>
        <div className="flex bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 px-3 py-1 rounded-full text-sm font-semibold border border-blue-100 dark:border-blue-800/50 transition-colors pointer-events-none">
          {user?.role === "student"
            ? `${language === "ar" ? "نقاطك" : "Your Points"}: ${progress.points}`
            : language === "ar" ? "وضع المدير" : "Admin Mode"}
        </div>
      </div>
    </header>
  );
}
