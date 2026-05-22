import { useParams, Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { mockChallenges } from "../data/mockChallenges";
import { generateChallengeFeedback } from "../services/geminiService";
import { solveChallenge } from "../services/progressService";
import { useAuth } from "../services/AuthContext";
import { getFromStorage, STORAGE_KEYS } from "../services/storageService";
import { MacCodeWindow } from "../components/ui/MacCodeWindow";
import {
  ChevronRight,
  Play,
  Bot,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";

export default function ChallengeDetailsPage() {
  const { id } = useParams();
  const { user } = useAuth();
  const [challenge, setChallenge] = useState<any>(null);
  const [code, setCode] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<any>(null);
  const [isSolved, setIsSolved] = useState(false);

  useEffect(() => {
    const added = getFromStorage<any[]>(STORAGE_KEYS.ADMIN_CHALLENGES, []);
    const all = [...mockChallenges, ...added];
    const ch = all.find((c) => c.id === id);
    if (ch) {
      setChallenge(ch);
      setCode(ch.starterCode || "");
    }
  }, [id]);

  if (!challenge)
    return <div className="p-8 dark:text-white text-center">جاري التحميل...</div>;

  const handleSubmit = async () => {
    setIsSubmitting(true);
    const problemText = challenge.problem || challenge.description;
    const result = await generateChallengeFeedback(problemText, code);
    setFeedback(result);
    setIsSubmitting(false);

    const hasKeywords = challenge.expectedKeywords?.every((kw: string) =>
      code.includes(kw),
    );

    if (result.isCorrect || hasKeywords) {
      setIsSolved(true);
      if (user) {
        solveChallenge(user.id, challenge.id, challenge.points, user.name);
      }
    }
  };

  const actionBtn = (
    <button
      onClick={handleSubmit}
      disabled={isSubmitting || isSolved}
      className="bg-emerald-600 hover:bg-emerald-500 text-white px-3 sm:px-4 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-2 disabled:opacity-50"
    >
      {isSubmitting ? (
        <span className="animate-pulse">جاري...</span>
      ) : (
        <>
          <Play className="w-3.5 h-3.5" />{" "}
          <span className="hidden sm:inline">تشغيل</span>
        </>
      )}
    </button>
  );

  const handleClipboardProtection = (e: React.ClipboardEvent) => {
    e.preventDefault();
    alert("عذراً، النسخ واللصق غير مسموح في التحديات البرمجية لضمان العدالة والتعلم.");
  };

  return (
    <div 
      className="max-w-7xl mx-auto pb-12 flex flex-col h-full select-none"
      onCopy={handleClipboardProtection}
      onPaste={handleClipboardProtection}
      onCut={handleClipboardProtection}
      onContextMenu={(e) => e.preventDefault()}
    >
      <div className="mb-6 flex flex-wrap justify-between items-center gap-4">
        <Link
          to="/challenges"
          className="text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 flex items-center gap-1 w-fit transition-colors"
        >
          <ChevronRight className="w-4 h-4 rtl:rotate-0 rotate-180" /> العودة للتحديات
        </Link>
        <div className="flex gap-2">
          <span className="bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 font-bold px-3 py-1 rounded-full text-sm border border-amber-200 dark:border-amber-800/50">
            {challenge.points} نقطة
          </span>
          <span className="bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 font-bold px-3 py-1 rounded-full text-sm border border-blue-200 dark:border-blue-800/50">
            {challenge.difficulty}
          </span>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-6 lg:h-[75vh] w-full items-stretch">
        {/* Left Side: Problem & Feedback */}
        <div className="flex flex-col gap-6 lg:w-[45%] h-[50vh] lg:h-full overflow-y-auto w-full">
          <div className="bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-3xl shadow-sm border border-slate-200 dark:border-slate-800 transition-colors">
            <h1 className="text-xl sm:text-2xl font-bold text-slate-800 dark:text-slate-100 mb-4">
              {challenge.title}
            </h1>
            <div className="prose prose-slate dark:prose-invert max-w-none text-slate-600 dark:text-slate-300 mb-6 rtl:prose-p:text-right">
              <p>{challenge.problem}</p>
            </div>
          </div>

          {feedback && (
            <div
              className={
                "p-5 sm:p-6 rounded-3xl border transition-colors " +
                (isSolved
                  ? "bg-emerald-50 dark:bg-emerald-950 border-emerald-200 dark:border-emerald-800"
                  : "bg-red-50 dark:bg-red-950 border-red-200 dark:border-red-900")
              }
            >
              <div className="flex items-center gap-3 mb-4">
                {isSolved ? (
                  <CheckCircle2 className="w-8 h-8 text-emerald-600 dark:text-emerald-400 shrink-0" />
                ) : (
                  <AlertCircle className="w-8 h-8 text-red-600 dark:text-red-400 shrink-0" />
                )}
                <h2
                  className={
                    "text-lg sm:text-xl font-bold " +
                    (isSolved
                      ? "text-emerald-800 dark:text-emerald-200"
                      : "text-red-800 dark:text-red-200")
                  }
                >
                  {isSolved ? "أحسنت! إجابة صحيحة" : "يوجد أخطاء في الكود"}
                </h2>
              </div>
              <div className="bg-white/60 dark:bg-slate-900/60 p-4 rounded-xl text-slate-700 dark:text-slate-300 text-sm leading-relaxed mb-4 whitespace-pre-wrap border border-slate-200/50 dark:border-slate-700/50">
                {feedback.feedback}
              </div>
              {feedback.improvement && (
                <div className="flex items-start gap-2 text-sm text-blue-800 dark:text-blue-200 bg-blue-50/50 dark:bg-blue-900/30 p-4 rounded-xl border border-blue-100 dark:border-blue-800/50">
                  <Bot className="w-5 h-5 shrink-0 mt-0.5 text-blue-600 dark:text-blue-400" />
                  <div>
                    <span className="font-bold block mb-1">نصيحة Gemini:</span>
                    {feedback.improvement}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Right Side: Code Editor */}
        <div className="lg:w-[55%] h-[60vh] lg:h-full w-full">
          <MacCodeWindow
            code={code}
            onChange={setCode}
            editable={!isSolved}
            title="solution.cpp"
            actionButton={actionBtn}
          />
        </div>
      </div>
    </div>
  );
}
