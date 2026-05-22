import { Link } from "react-router-dom";
import { useAuth } from "../services/AuthContext";
import { Award, BookOpen, Code2, Zap } from "lucide-react";
import { getUserProgress } from "../services/progressService";

export default function StudentDashboard() {
  const { user } = useAuth();
  const progress = user
    ? getUserProgress(user.id)
    : {
        completedLessons: [],
        solvedChallenges: [],
        points: 0,
        unlockedBadges: [],
      };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="bg-gradient-to-l from-blue-600 to-indigo-700 rounded-3xl p-6 sm:p-8 text-white mb-8 shadow-lg shadow-blue-900/20 overflow-hidden relative">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10 mix-blend-overlay"></div>
        <div className="relative z-10">
          <h1 className="text-2xl sm:text-3xl font-bold mb-2">
            مرحباً بِك، {user?.name} 👋
          </h1>
          <p className="text-blue-100 text-base sm:text-lg mb-6">
            واصل رحلتك في احتراف البرمجة الكائنية C++
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              to="/lessons"
              className="bg-white text-blue-700 px-6 py-2.5 rounded-xl font-bold hover:bg-blue-50 transition w-full sm:w-auto text-center"
            >
              متابعة التعلم
            </Link>
            <Link
              to="/challenges"
              className="bg-blue-500/30 backdrop-blur-sm text-white px-6 py-2.5 rounded-xl font-bold hover:bg-blue-500/50 transition border border-white/10 w-full sm:w-auto text-center"
            >
              تحدي جديد
            </Link>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8">
        {[
          {
            title: "الدروس المنجزة",
            val: progress.completedLessons.length,
            icon: BookOpen,
            color: "text-blue-600 dark:text-blue-400",
            bg: "bg-blue-100 dark:bg-blue-900/50 border border-blue-200 dark:border-blue-800/30",
          },
          {
            title: "التحديات المحلولة",
            val: progress.solvedChallenges.length,
            icon: Code2,
            color: "text-indigo-600 dark:text-indigo-400",
            bg: "bg-indigo-100 dark:bg-indigo-900/50 border border-indigo-200 dark:border-indigo-800/30",
          },
          {
            title: "النقاط",
            val: progress.points,
            icon: Zap,
            color: "text-amber-600 dark:text-amber-400",
            bg: "bg-amber-100 dark:bg-amber-900/50 border border-amber-200 dark:border-amber-800/30",
          },
          {
            title: "الأوسمة",
            val: progress.unlockedBadges.length,
            icon: Award,
            color: "text-emerald-600 dark:text-emerald-400",
            bg: "bg-emerald-100 dark:bg-emerald-900/50 border border-emerald-200 dark:border-emerald-800/30",
          },
        ].map((stat) => (
          <div
            key={stat.title}
            className="bg-white dark:bg-slate-900 p-5 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 flex items-center gap-4 transition-colors"
          >
            <div
              className={
                "w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 " +
                stat.bg +
                " " +
                stat.color
              }
            >
              <stat.icon className="w-7 h-7" />
            </div>
            <div>
              <h3 className="text-slate-500 dark:text-slate-400 text-xs sm:text-sm font-medium mb-1">
                {stat.title}
              </h3>
              <p className="text-xl sm:text-2xl font-bold text-slate-800 dark:text-slate-100">
                {stat.val}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 p-6 transition-colors flex flex-col">
          <h2 className="text-xl font-bold mb-4 font-sans text-slate-800 dark:text-slate-100 flex items-center gap-2">
            ✨ الذكاء الاصطناعي يقترح
          </h2>
          <div className="bg-slate-50 dark:bg-slate-950/50 rounded-xl p-5 border border-slate-200 dark:border-slate-800 flex-1 flex flex-col">
            <p className="text-slate-600 dark:text-slate-300 mb-6 flex-1 leading-relaxed">
              يبدو أنك مستعد للبدء في مفاهيم الوراثة (Inheritance). هذا المفهوم
              سيساعدك على تقليل تكرار الكود بشكل كبير عند بناء كائنات متشابهة.
            </p>
            <Link
              to="/gemini-assistant"
              className="text-blue-600 dark:text-blue-400 font-bold hover:underline inline-flex items-center gap-1 w-fit"
            >
              دع Gemini يشرح لك الفكرة &larr;
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
