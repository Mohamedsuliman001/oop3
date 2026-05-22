import { useParams, Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { mockLessons } from "../data/mockLessons";
import { generateLessonExplanation } from "../services/geminiService";
import { completeLesson } from "../services/progressService";
import { useAuth } from "../services/AuthContext";
import { getFromStorage, STORAGE_KEYS } from "../services/storageService";
import {
  AlertCircle,
  CheckCircle2,
  ChevronRight,
  Bot,
  Cpu,
  Award,
  Code2,
  FileText,
  ExternalLink
} from "lucide-react";
import Markdown from "react-markdown";
import { MacCodeWindow } from "../components/ui/MacCodeWindow";

export default function LessonDetailsPage() {
  const { id } = useParams();
  const { user } = useAuth();
  const [lesson, setLesson] = useState<any>(null);
  const [explanation, setExplanation] = useState<string | null>(null);
  const [isExplaining, setIsExplaining] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);

  useEffect(() => {
    const addedLessons = getFromStorage<any[]>(STORAGE_KEYS.ADMIN_LESSONS, []);
    const all = [...mockLessons, ...addedLessons];
    const lsn = all.find((l) => l.id === id);
    if (lsn) setLesson(lsn);
  }, [id]);

  if (!lesson)
    return <div className="p-8 dark:text-white text-center">جاري التحميل...</div>;

  const handleAskGemini = async () => {
    setIsExplaining(true);
    const result = await generateLessonExplanation(
      lesson.title,
      lesson.description,
    );
    setExplanation(result);
    setIsExplaining(false);
  };

  const handleComplete = () => {
    if (user) {
      completeLesson(user.id, lesson.id, lesson.points, user.name);
      setIsCompleted(true);
    }
  };

  const markdownComponents = {
    code({ node, inline, className, children, ...props }: any) {
      const match = /language-(\w+)/.exec(className || "");
      if (!inline) {
        return (
          <div className="my-6">
            <MacCodeWindow
              code={String(children).replace(/\n$/, "")}
              title={`example.${match ? match[1] : "cpp"}`}
            />
          </div>
        );
      }
      return (
        <code
          className="bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-blue-300 px-1.5 py-0.5 rounded font-mono text-sm"
          {...props}
        >
          {children}
        </code>
      );
    },
  };

  const handleCopyProtection = (e: React.ClipboardEvent) => {
    e.preventDefault();
    alert("عذراً، نسخ المحتوى غير مسموح لضمان التركيز والتعلم.");
  };

  return (
    <div 
      className="max-w-4xl mx-auto pb-12 w-full select-none" 
      dir="rtl"
      onCopy={handleCopyProtection}
      onContextMenu={(e) => e.preventDefault()}
    >
      <div className="mb-6 px-4">
        <Link
          to="/lessons"
          className="text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 flex items-center gap-1 w-fit transition-colors"
        >
          <ChevronRight className="w-4 h-4 rtl:rotate-0 rotate-180" /> العودة للدروس
        </Link>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden mb-8 transition-colors">
        <div className="bg-slate-900 p-6 sm:p-8 text-white relative">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20 mix-blend-overlay"></div>
          <div className="relative z-10">
            <div className="flex flex-wrap justify-between items-start mb-4 gap-2">
              <span className="bg-blue-500/20 text-blue-300 px-3 py-1 rounded-full text-sm font-bold border border-blue-500/30">
                {lesson.levelName}
              </span>
              <span className="flex items-center gap-1 text-amber-400 font-bold bg-amber-400/10 px-3 py-1 rounded-full">
                <Award className="w-4 h-4" /> {lesson.points} نقطة
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold mb-4 text-right">
              {lesson.title}
            </h1>
            <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl text-right">
              {lesson.description}
            </p>
          </div>
        </div>

        <div className="p-6 sm:p-8">
          {/* PDF Section */}
          {lesson.pdfName && (
            <div className="mb-8 p-4 bg-emerald-50 dark:bg-emerald-900/10 border border-emerald-100 dark:border-emerald-800/50 rounded-2xl flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-emerald-100 dark:bg-emerald-900/30 rounded-lg">
                  <FileText className="w-6 h-6 text-emerald-600" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-800 dark:text-slate-200">ملف الشرح المرفق</h4>
                  <p className="text-xs text-slate-500">{lesson.pdfName}</p>
                </div>
              </div>
              <button 
                onClick={() => alert(`سيتم فتح الملف: ${lesson.pdfName}`)}
                className="flex items-center gap-2 text-sm font-bold text-emerald-600 hover:text-emerald-700 transition-colors"
              >
                عرض الملف <ExternalLink className="w-4 h-4" />
              </button>
            </div>
          )}

          <div className="prose prose-slate dark:prose-invert prose-lg max-w-none mb-10 text-right">
            <div className="text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-wrap">
              {lesson.content}
            </div>
          </div>

          {!explanation && !isExplaining && (
            <div className="bg-blue-50 dark:bg-slate-800/50 border border-blue-100 dark:border-slate-700 rounded-2xl p-6 text-center mb-8 transition-colors">
              <Bot className="w-12 h-12 text-blue-600 dark:text-blue-400 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-slate-800 dark:text-slate-200 mb-2">
                هل تحتاج إلى شرح مفصل؟
              </h3>
              <p className="text-slate-600 dark:text-slate-400 mb-6 max-w-md mx-auto">
                يمكن لمساعد Gemini الذكي تقديم شرح مفصل مع أمثلة برمجية لتبسيط
                الفكرة.
              </p>
              <button
                onClick={handleAskGemini}
                className="bg-blue-600 text-white font-bold py-3 px-8 rounded-xl hover:bg-blue-700 transition shadow-lg shadow-blue-500/30 w-full sm:w-auto"
              >
                اسأل Gemini عن هذا الدرس
              </button>
            </div>
          )}

          {isExplaining && (
            <div className="flex items-center justify-center py-12 gap-3 text-blue-600 dark:text-blue-400 font-bold animate-pulse">
              <Bot className="w-6 h-6 animate-spin" /> جاري توليد الشرح بواسطة
              الذكاء الاصطناعي...
            </div>
          )}

          {explanation && (
            <div className="bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 sm:p-8 mb-8 relative transition-colors">
              <div className="absolute top-0 right-4 sm:right-8 -translate-y-1/2 bg-blue-600 text-white px-4 py-1 rounded-full text-sm font-bold flex items-center gap-2 shadow-sm">
                <Bot className="w-4 h-4" /> شرح Gemini
              </div>
              <div className="prose prose-slate dark:prose-invert max-w-none text-right pt-4 overflow-x-hidden text-slate-700 dark:text-slate-300">
                <Markdown components={markdownComponents}>
                  {explanation}
                </Markdown>
              </div>
            </div>
          )}

          <div className="flex flex-col sm:flex-row gap-4 border-t border-slate-200 dark:border-slate-800 pt-8 mt-8">
            <button
              onClick={handleComplete}
              disabled={isCompleted}
              className={
                "flex-1 font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition " +
                (isCompleted
                  ? "bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800/50"
                  : "bg-emerald-600 text-white shadow-lg shadow-emerald-500/30 hover:bg-emerald-700")
              }
            >
              <CheckCircle2 className="w-6 h-6" />
              {isCompleted
                ? "تم اكتساب النقاط وإكمال الدرس"
                : "تحديد الدرس كمكتمل"}
            </button>
            <Link
              to="/challenges"
              className="flex-1 bg-slate-900 dark:bg-slate-800 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 hover:bg-slate-800 dark:hover:bg-slate-700 transition"
            >
              <Code2 className="w-6 h-6" /> الانتقال للتحديات
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
