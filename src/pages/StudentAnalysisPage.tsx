import { useState, useEffect } from "react";
import { useAuth } from "../services/AuthContext";
import { getUserProgress } from "../services/progressService";
import { mockLessons } from "../data/mockLessons";
import { mockChallenges } from "../data/mockChallenges";
import { generateRecommendationsWithGemini, isGeminiKeyMissing } from "../services/geminiService";
import { 
  TrendingUp, 
  BrainCircuit, 
  AlertTriangle, 
  CheckCircle, 
  BookOpen, 
  Sparkles, 
  ChevronLeft, 
  RefreshCw 
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Link } from "react-router-dom";

export default function StudentAnalysisPage() {
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [analysis, setAnalysis] = useState<any | null>(null);

  const keyMissing = isGeminiKeyMissing();

  // Retrieve current student progress info
  const progress = user
    ? getUserProgress(user.id)
    : {
        completedLessons: [],
        solvedChallenges: [],
        points: 0,
        unlockedBadges: [],
      };

  // Map progress to detailed elements
  const completedDetailedLessons = mockLessons
    .filter((l) => progress.completedLessons.includes(l.id))
    .map((l) => ({ id: l.id, title: l.title }));

  const incompleteDetailedLessons = mockLessons
    .filter((l) => !progress.completedLessons.includes(l.id))
    .map((l) => ({ id: l.id, title: l.title }));

  const solvedDetailedChallenges = mockChallenges
    .filter((c) => progress.solvedChallenges.includes(c.id))
    .map((c) => ({ id: c.id, title: c.title }));

  const handleRunAnalysis = async () => {
    setLoading(true);
    try {
      const data = await generateRecommendationsWithGemini(
        completedDetailedLessons,
        incompleteDetailedLessons,
        solvedDetailedChallenges,
        progress.points
      );
      if (data) {
        setAnalysis(data);
        localStorage.setItem(`overall_analysis_${user?.id}`, JSON.stringify(data));
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user?.id) {
      const stored = localStorage.getItem(`overall_analysis_${user.id}`);
      if (stored) {
        try {
          setAnalysis(JSON.parse(stored));
        } catch (e) {
          console.error(e);
        }
      }
    }
  }, [user]);

  const handleCopyProtection = (e: React.ClipboardEvent) => {
    e.preventDefault();
    alert("عذراً، نسخ مخرجات تحليل الأداء غير مسموح.");
  };

  return (
    <div 
      className="max-w-5xl mx-auto space-y-8 pb-12 select-none"
      dir="rtl"
      onCopy={handleCopyProtection}
      onContextMenu={(e) => e.preventDefault()}
    >
      {keyMissing && (
        <div className="bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900/30 rounded-2xl p-4 flex items-center gap-3 text-amber-800 dark:text-amber-400 text-sm">
          <Sparkles className="w-5 h-5 text-amber-500 shrink-0 select-none animate-pulse" />
          <span className="font-bold">ملاحظة أكاديمية:</span>
          <span>لم يتم العثور على مفتاح Gemini API، يتم حالياً عرض نتيجة تجريبية ومحاكاة ممتازة للذكاء الاصطناعي.</span>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-white dark:bg-slate-900 p-8 rounded-3xl shadow-sm border border-slate-200 dark:border-slate-800">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-violet-100 dark:bg-violet-900/30 text-violet-700 dark:text-violet-400 rounded-full text-xs font-bold mb-4">
            <Sparkles className="w-3.5 h-3.5 animate-pulse" />
            توجيه أكاديمي فوري بالذكاء الاصطناعي
          </div>
          <h1 className="text-3xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-violet-600 to-indigo-600 dark:from-violet-400 dark:to-indigo-400">
            تحليل الأداء ومستوى استيعاب OOP
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-2 max-w-xl">
            دع نموذج الذكاء الاصطناعي يحلل نقاط القوة، نقاط الضعف، ويقترح عليك خططاً دراسية مخصصة لترقية مهاراتك البرمجية.
          </p>
        </div>
        <button
          onClick={handleRunAnalysis}
          disabled={loading}
          className="px-8 py-4 rounded-2xl bg-gradient-to-r from-violet-600 to-indigo-600 text-white font-bold hover:shadow-lg disabled:opacity-50 transition-all flex items-center gap-2 hover:scale-[1.02] shrink-0"
        >
          {loading ? (
            <RefreshCw className="w-5 h-5 animate-spin" />
          ) : (
            <BrainCircuit className="w-5 h-5" />
          )}
          {analysis ? "تحديث التحليل الذكي" : "ابدأ التحليل الذكي"}
        </button>
      </div>

      <AnimatePresence mode="wait">
        {loading && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="bg-white dark:bg-slate-900 rounded-3xl p-16 shadow-sm border border-slate-200 dark:border-slate-800 flex flex-col items-center justify-center text-center space-y-6"
          >
            <div className="relative w-24 h-24">
              <div className="absolute inset-0 border-4 border-violet-100 dark:border-violet-900/30 rounded-full"></div>
              <div className="absolute inset-0 border-4 border-violet-600 border-t-transparent rounded-full animate-spin"></div>
              <div className="absolute inset-4 bg-violet-50 dark:bg-violet-900/20 rounded-full flex items-center justify-center">
                <BrainCircuit className="w-8 h-8 text-violet-600 dark:text-violet-400" />
              </div>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-slate-800 dark:text-white">جاري صياغة تقرير الأداء بالأولويات...</h3>
              <p className="text-slate-500 dark:text-slate-400 mt-2 max-w-md mx-auto text-sm">
                نقوم بفحص تقدمك الحالي في إنجاز الدروس، حل التحديات، تجميع النقاط، ومقارنتها بمصفوفات الأهداف التعليمية لـ C++.
              </p>
            </div>
          </motion.div>
        )}

        {!analysis && !loading && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white dark:bg-slate-900 rounded-3xl p-12 border-2 border-dashed border-slate-200 dark:border-slate-800 text-center flex flex-col items-center justify-center space-y-6"
          >
            <div className="w-20 h-20 bg-slate-50 dark:bg-slate-800 rounded-full flex items-center justify-center text-slate-400">
              <TrendingUp className="w-10 h-10 text-violet-500" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-slate-700 dark:text-slate-300">لا يوجد تقرير حالياً</h3>
              <p className="text-slate-500 dark:text-slate-400 mt-2 max-w-sm mx-auto">
                اضغط على زر "ابدأ التحليل الذكي" في الأعلى لتوليد تقرير تفصيلي لنقاط القوة والضعف والدروس الموصى بها.
              </p>
            </div>
          </motion.div>
        )}

        {analysis && !loading && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Strengths Card */}
              <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600 dark:text-emerald-400 rounded-2xl">
                    <CheckCircle className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white">نقاط القوة المستكشفة</h3>
                    <p className="text-xs text-slate-500">المفاهيم البرمجية التي تتقنها جيداً حالياً</p>
                  </div>
                </div>
                <ul className="space-y-3">
                  {analysis.strengths?.map((str: string, index: number) => (
                    <li key={index} className="flex gap-3 text-slate-700 dark:text-slate-300 text-sm leading-relaxed">
                      <span className="w-2 h-2 rounded-full bg-emerald-500 mt-2 shrink-0" />
                      <span>{str}</span>
                    </li>
                  ))}
                  {(!analysis.strengths || analysis.strengths.length === 0) && (
                    <p className="text-sm text-slate-400">ابدأ في إحراز الدروس وحل التحديات لتظهر نقاط القوة.</p>
                  )}
                </ul>
              </div>

              {/* Weaknesses Card */}
              <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-amber-50 dark:bg-amber-950/30 text-amber-600 dark:text-amber-400 rounded-2xl">
                    <AlertTriangle className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white">نقاط الضعف والتحديات الأكاديمية</h3>
                    <p className="text-xs text-slate-500">الموضوعات التي ننصح بالتركيز عليها لتلافي الخلل</p>
                  </div>
                </div>
                <ul className="space-y-3">
                  {analysis.weaknesses?.map((weak: string, index: number) => (
                    <li key={index} className="flex gap-3 text-slate-700 dark:text-slate-300 text-sm leading-relaxed">
                      <span className="w-2 h-2 rounded-full bg-amber-500 mt-2 shrink-0" />
                      <span>{weak}</span>
                    </li>
                  ))}
                  {(!analysis.weaknesses || analysis.weaknesses.length === 0) && (
                    <p className="text-sm text-slate-400">أداءك رائع! لا توجد فجوات بارزة حالياً.</p>
                  )}
                </ul>
              </div>
            </div>

            {/* AI Curated Action Plan */}
            <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-indigo-50 dark:bg-indigo-950/30 text-indigo-600 dark:text-indigo-400 rounded-2xl">
                  <BookOpen className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white">الدروس المقترحة للدراسة الفورية</h3>
                  <p className="text-xs text-slate-500">قائمة الدروس الموصى بها مخصصة لسد مواطن العجز البرمجي لديك</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {analysis.recommendations?.map((rec: any, index: number) => (
                  <div 
                    key={index}
                    className="p-6 bg-slate-50 dark:bg-slate-800/40 rounded-2xl border border-slate-100 dark:border-slate-700/50 flex flex-col justify-between hover:border-violet-300 transition-all group"
                  >
                    <div>
                      <h4 className="font-bold text-slate-900 dark:text-white mb-2 text-lg">
                        {rec.lessonTitle}
                      </h4>
                      <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-4">
                        {rec.reason}
                      </p>
                    </div>

                    {rec.lessonId ? (
                      <Link
                        to={`/lessons/${rec.lessonId}`}
                        className="inline-flex items-center gap-2 text-violet-600 dark:text-violet-400 font-bold hover:underline text-sm mt-2 font-mono"
                      >
                        انتقل إلى الدرس المقترح مباشرة
                        <ChevronLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
                      </Link>
                    ) : (
                      <span className="text-slate-400 text-xs">درس إضافي مقترح لمزيد من الاطلاع الخارجي والتعمق</span>
                    )}
                  </div>
                ))}

                {(!analysis.recommendations || analysis.recommendations.length === 0) && (
                  <div className="col-span-2 text-center p-6 text-slate-400 text-sm">
                    لا يوجد دروس موصى بها حالياً. لقد قمت بدراسة كافة المواد المتاحة!
                  </div>
                )}
              </div>
            </div>

            {/* General Advice panel */}
            <div className="relative overflow-hidden bg-gradient-to-r from-violet-600 to-indigo-700 rounded-3xl p-8 text-white shadow-xl">
              <div className="relative z-10 space-y-3">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/20 rounded-full text-xs font-bold mb-2 backdrop-blur-sm">
                  <Sparkles className="w-3.5 h-3.5 text-yellow-300 animate-spin" />
                  رأي وخطة الخبير الذكي
                </div>
                <p className="text-lg leading-relaxed font-medium">
                  "{analysis.generalAdvice}"
                </p>
              </div>

              {/* Background styling elements */}
              <div className="absolute top-[-40%] right-[-10%] w-64 h-64 bg-white/10 rounded-full blur-3xl pointer-events-none" />
              <div className="absolute bottom-[-30%] left-[-10%] w-64 h-64 bg-indigo-500/30 rounded-full blur-2xl pointer-events-none" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
