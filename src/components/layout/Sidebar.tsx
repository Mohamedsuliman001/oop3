import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../../services/AuthContext";
import { useLanguage } from "../../services/LanguageContext";
import {
  BookOpen,
  Code2,
  Cpu,
  Home,
  Award,
  BarChart2,
  Trophy,
  Settings,
  ShieldAlert,
  CheckSquare,
  MessageSquare,
  UserCircle,
  LogOut,
  X,
  Users,
  Sparkles,
} from "lucide-react";
import { cn } from "../../utils/cn";
import { motion, AnimatePresence } from "motion/react";

export default function Sidebar({
  isOpen,
  onClose,
}: {
  isOpen?: boolean;
  onClose?: () => void;
}) {
  const { user, logout } = useAuth();
  const location = useLocation();
  const { t, language } = useLanguage();

  // Sidebar dynamic control states
  const [isPinned, setIsPinned] = useState(() => {
    const saved = localStorage.getItem("oop_sidebar_pinned");
    return saved !== null ? saved === "true" : true;
  });
  const [isHovered, setIsHovered] = useState(false);

  const togglePinned = () => {
    setIsPinned((prev) => {
      const next = !prev;
      localStorage.setItem("oop_sidebar_pinned", String(next));
      return next;
    });
  };

  const studentLinks = [
    { key: "link.dashboard", name: "لوحة القيادة", icon: Home, path: "/dashboard", color: "text-blue-500", emoji: "🏠" },
    { key: "link.lessons", name: "الدروس التعليمية", icon: BookOpen, path: "/lessons", color: "text-amber-500", emoji: "📚" },
    { key: "link.challenges", name: "التحديات البرمجية", icon: Code2, path: "/challenges", color: "text-emerald-500", emoji: "💻" },
    { key: "link.gemini", name: "مساعد Gemini", icon: MessageSquare, path: "/gemini-assistant", color: "text-violet-500", emoji: "🤖" },
    { key: "link.questions", name: "مولد الأسئلة", icon: CheckSquare, path: "/question-generator", color: "text-orange-500", emoji: "📝" },
    { key: "link.codegenerator", name: "مولد الأكواد", icon: Cpu, path: "/code-generator", color: "text-indigo-500", emoji: "⚙️" },
    { key: "link.progress", name: "لوحة التقدم", icon: BarChart2, path: "/progress", color: "text-rose-500", emoji: "📊" },
    { key: "link.analysis", name: "تحليل الأداء (AI)", icon: Sparkles, path: "/student-analysis", color: "text-violet-500", emoji: "🧠" },
    { key: "link.achievements", name: "الإنجازات", icon: Award, path: "/gamification", color: "text-yellow-500", emoji: "🏆" },
    { key: "link.leaderboard", name: "لوحة الترتيب", icon: Trophy, path: "/leaderboard", color: "text-amber-400", emoji: "🥇" },
    { key: "link.messages", name: "الرسائل والتنبيهات", icon: MessageSquare, path: "/messages", color: "text-sky-500", emoji: "🔔" },
    { key: "link.settings", name: "الإعدادات", icon: Settings, path: "/settings", color: "text-slate-400", emoji: "⚙️" },
  ];

  const adminLinks = [
    { key: "link.admin", name: "لوحة تحكم المدير", icon: Home, path: "/admin", color: "text-blue-500", emoji: "👑" },
    { key: "link.students", name: "إدارة الطلاب", icon: Users, path: "/admin/students", color: "text-emerald-500", emoji: "👥" },
    { key: "link.edit_lessons", name: "إدارة الدروس", icon: BookOpen, path: "/admin/lessons", color: "text-amber-500", emoji: "📖" },
    { key: "link.edit_challenges", name: "إدارة التحديات", icon: Code2, path: "/admin/challenges", color: "text-violet-500", emoji: "⌨️" },
    { key: "link.analyzer", name: "محلل الكود AI", icon: ShieldAlert, path: "/admin/code-analysis", color: "text-rose-500", emoji: "🔍" },
    { key: "link.settings", name: "إعدادات الحساب", icon: Settings, path: "/settings", color: "text-slate-500", emoji: "⚙️" },
  ];

  const links = user?.role === "admin" ? adminLinks : studentLinks;

  // Whether the sidebar is currently rendering in expanded mode or collapsed mode
  const isExpanded = !!isOpen || isPinned || isHovered;

  const getLocalizedRole = () => {
    if (user?.role === "admin") {
      return t("sidebar.role.admin", "مدير النظام");
    }
    return t("sidebar.role.student", "طالب علم");
  };

  return (
    <aside
      className={cn(
        "fixed md:static inset-y-0 z-40 bg-slate-900 text-slate-300 flex flex-col transition-all duration-300 ease-in-out shrink-0",
        language === "ar" ? "right-0 border-l border-slate-800" : "left-0 border-r border-slate-800",
        isOpen ? "translate-x-0 w-64 md:w-64" : (language === "ar" ? "translate-x-full md:translate-x-0" : "-translate-x-full md:translate-x-0"),
        !isOpen && (isExpanded ? "w-64" : "w-20")
      )}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Header */}
      <div className="h-16 flex items-center justify-between px-4 border-b border-slate-800 font-bold text-lg text-white shrink-0 overflow-hidden">
        <AnimatePresence mode="wait">
          {isExpanded ? (
            <motion.div
              key="expanded-header"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="flex items-center justify-between w-full"
            >
              <div className="flex items-center gap-1.5 overflow-hidden">
                <span className="text-blue-500 font-mono text-xl select-none">&lt;/&gt;</span>
                <span className="text-sm lg:text-base font-bold whitespace-nowrap">{t("sidebar.title", "منصة OOP للتعلم")}</span>
              </div>
              
              <div className="flex items-center gap-1 shrink-0">
                {/* Pin / Toggle collapse button */}
                <button
                  type="button"
                  onClick={togglePinned}
                  title={isPinned ? t("sidebar.floating") : t("sidebar.pinned")}
                  className="p-1 px-2 rounded-lg text-xs bg-slate-800 hover:bg-slate-700 text-slate-300 font-mono flex items-center gap-1 transition"
                >
                  <span className="text-xs select-none">{isPinned ? "📌" : "🔓"}</span>
                  <span className="text-[10px] scale-90">{isPinned ? t("sidebar.pinned") : t("sidebar.floating")}</span>
                </button>

                {/* Mobile close button */}
                <button
                  className="md:hidden text-slate-400 hover:text-white p-1"
                  onClick={onClose}
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="collapsed-header"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="flex items-center justify-center w-full"
              title={t("sidebar.title")}
            >
              <button
                onClick={togglePinned}
                className="w-10 h-10 rounded-full bg-slate-800 hover:bg-slate-700 flex items-center justify-center text-lg select-none transition animate-pulse"
              >
                🎓
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Navigation Links */}
      <div className="flex-1 overflow-y-auto py-4 px-2 scrollbar-none">
        <nav className="space-y-1.5">
          {links.map((link) => {
            const isActive =
              location.pathname.startsWith(link.path) &&
              (link.path !== "/dashboard" || location.pathname === "/dashboard") &&
              (link.path !== "/admin" || location.pathname === "/admin");

            const label = t(link.key, link.name);

            return (
              <Link
                key={link.key}
                to={link.path}
                onClick={onClose}
                className={cn(
                  "flex items-center rounded-xl transition-all duration-200 py-3 relative group",
                  isExpanded ? "px-3" : "justify-center px-1",
                  isActive
                    ? "bg-blue-600 text-white shadow-lg shadow-blue-900/30 font-bold"
                    : "hover:bg-slate-800 hover:text-white text-slate-400"
                )}
                title={!isExpanded ? `${label} ${link.emoji}` : undefined}
              >
                {/* Link Contents */}
                <div className="flex items-center w-full">
                  {/* Emoji representing the action */}
                  <span className={cn(
                    "text-xl select-none transition-transform duration-200 shrink-0",
                    isExpanded ? (language === "ar" ? "ml-3" : "mr-3") : "ml-0 text-2xl hover:scale-125"
                  )}>
                    {link.emoji}
                  </span>

                  {/* Icon & Name - Hidden when collapsed */}
                  {isExpanded && (
                    <motion.div
                      initial={{ opacity: 0, width: 0 }}
                      animate={{ opacity: 1, width: "auto" }}
                      className="flex items-center overflow-hidden"
                    >
                      <link.icon className={cn(
                        "w-4 h-4 ml-2 mr-2 shrink-0 transition-colors opacity-70",
                        isActive ? "text-white" : link.color
                      )} />
                      <span className="text-sm whitespace-nowrap">{label}</span>
                    </motion.div>
                  )}
                </div>

                {/* Active indicator bar */}
                {isActive && (
                  <span className={cn(
                    "absolute top-1/4 bottom-1/4 w-1 bg-white rounded-full",
                    language === "ar" ? "left-0" : "right-0"
                  )} />
                )}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Footer Area */}
      <div className={cn("border-t border-slate-800 shrink-0 transition-all", isExpanded ? "p-4" : "p-2 py-4 flex flex-col items-center gap-3")}>
        <AnimatePresence mode="wait">
          {isExpanded ? (
            <motion.div
              key="expanded-footer"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="w-full"
            >
              <Link
                to="/settings"
                onClick={onClose}
                className="flex items-center gap-3 mb-4 p-2 hover:bg-slate-800 rounded-xl transition-colors group"
              >
                {user?.avatar ? (
                  <img
                    src={user.avatar}
                    alt="Avatar"
                    className="w-10 h-10 rounded-full object-cover border border-slate-700 group-hover:border-blue-500 transition-colors shrink-0"
                  />
                ) : (
                  <UserCircle className="w-10 h-10 text-slate-400 group-hover:text-blue-500 transition-colors shrink-0" />
                )}
                <div className="overflow-hidden min-w-0">
                  <p className="text-sm font-medium text-white truncate">{user?.name}</p>
                  <p className="text-xs text-slate-500 truncate">{getLocalizedRole()}</p>
                </div>
              </Link>

              <button
                onClick={logout}
                className="w-full flex items-center justify-center px-4 py-2.5 text-sm font-bold text-red-500 bg-red-500/15 border border-red-500/10 rounded-xl hover:bg-red-500/25 active:scale-95 transition-all text-center"
              >
                <LogOut className="w-4 h-4 ml-2 mr-2 shrink-0" />
                <span>{t("sidebar.logout", "تسجيل الخروج الرسمي")}</span>
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="collapsed-footer"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center gap-4"
            >
              {/* Collapsed Avatar Link */}
              <Link
                to="/settings"
                onClick={onClose}
                title={`${t("settings.title")}: ${user?.name}`}
                className="w-10 h-10 rounded-full bg-slate-800 border border-slate-700 hover:border-blue-500 transition flex items-center justify-center overflow-hidden"
              >
                {user?.avatar ? (
                  <img src={user.avatar} alt="Avatar" className="w-full h-full object-cover" />
                ) : (
                  <span className="text-sm select-none">👤</span>
                )}
              </Link>

              {/* Collapsed logout link */}
              <button
                onClick={logout}
                title={t("sidebar.logout")}
                className="w-10 h-10 rounded-xl bg-red-500/10 border border-red-500/5 hover:bg-red-500/20 text-red-500 flex items-center justify-center transition active:scale-90"
              >
                <LogOut className="w-5 h-5" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </aside>
  );
}
