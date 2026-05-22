import { useState } from "react";
import { Search, ShieldAlert, Code2, LineChart, CheckCircle2, AlertCircle, Terminal, Share2, Clipboard, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { analyzeCodeWithGemini, isGeminiKeyMissing } from "../services/geminiService";

export default function CodeAnalysisPage() {
  const [code, setCode] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [results, setResults] = useState<any | null>(null);

  const keyMissing = isGeminiKeyMissing();

  const handleAnalyze = async () => {
    if (!code.trim()) return;
    setIsAnalyzing(true);
    const data = await analyzeCodeWithGemini(code);
    setResults(data);
    setIsAnalyzing(false);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 p-6">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* Gemini API Missing Warn Banner */}
        {keyMissing && (
          <div className="bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900/30 rounded-2xl p-4 flex items-center gap-3 text-amber-800 dark:text-amber-400 text-sm">
            <Sparkles className="w-5 h-5 text-amber-500 shrink-0 select-none animate-pulse" />
            <span className="font-bold">ملاحظة أكاديمية:</span>
            <span>لم يتم العثور على مفتاح Gemini API، يتم حالياً عرض نتيجة تجريبية ومحاكاة ممتازة للذكاء الاصطناعي.</span>
          </div>
        )}

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-8 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-800">
          <div>
            <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-violet-600 dark:from-indigo-400 dark:to-violet-400">
              محلل الكود المدعوم بالذكاء الاصطناعي
            </h1>
            <p className="text-slate-500 dark:text-slate-400 mt-2">قم بتحليل كود الطالب للكشف عن الانتحال، مراجعة المفاهيم البرمجية، وتقديم تقارير الأداء.</p>
          </div>
          <div className="flex gap-3">
             <button 
              onClick={() => { setCode(""); setResults(null); }}
              className="px-6 py-3 rounded-2xl border border-slate-200 dark:border-slate-700 font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-all"
             >
               تفريغ
             </button>
             <button 
              onClick={handleAnalyze}
              disabled={isAnalyzing || !code.trim()}
              className="px-8 py-3 rounded-2xl bg-indigo-600 text-white font-bold hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-indigo-200 dark:shadow-none transition-all flex items-center gap-2"
             >
               {isAnalyzing ? (
                 <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
               ) : <Search className="w-5 h-5" />}
               تحليل الكود
             </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Editor Section */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 shadow-sm border border-slate-100 dark:border-slate-800 flex flex-col h-[600px]">
            <div className="flex items-center gap-2 mb-4 text-slate-800 dark:text-slate-200 font-bold">
              <Terminal className="w-5 h-5 text-indigo-500" />
              <span>محرر الكود</span>
            </div>
            <textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="ألصق كود الطالب هنا (C++ أو Java)..."
              className="flex-1 w-full p-4 bg-slate-50 dark:bg-slate-950 rounded-2xl font-mono text-sm border-none focus:ring-2 focus:ring-indigo-500 resize-none dark:text-slate-300 rtl:ltr"
              dir="ltr"
            />
          </div>

          {/* Results Section */}
          <div className="space-y-6">
            {!results && !isAnalyzing && (
              <div className="bg-white dark:bg-slate-900 rounded-3xl p-12 border-2 border-dashed border-slate-200 dark:border-slate-800 flex flex-col items-center justify-center text-center opacity-60 h-full">
                <div className="w-20 h-20 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center mb-6 text-slate-400">
                  <Code2 className="w-10 h-10" />
                </div>
                <h3 className="text-xl font-bold text-slate-600 dark:text-slate-400">في انتظار التحليل</h3>
                <p className="text-slate-400 mt-2">أدخل كود الطالب واضغط على "تحليل الكود" للحصول على تقرير مفصل.</p>
              </div>
            )}

            {isAnalyzing && (
              <div className="bg-white dark:bg-slate-900 rounded-3xl p-12 shadow-sm border border-slate-100 dark:border-slate-800 flex flex-col items-center justify-center text-center h-full">
                <div className="relative w-24 h-24 mb-8">
                  <div className="absolute inset-0 border-4 border-indigo-100 dark:border-indigo-900/30 rounded-full"></div>
                  <div className="absolute inset-0 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
                  <div className="absolute inset-4 bg-indigo-50 dark:bg-indigo-900/20 rounded-full flex items-center justify-center">
                    <Search className="w-8 h-8 text-indigo-600" />
                  </div>
                </div>
                <h3 className="text-xl font-bold text-slate-800 dark:text-white">جاري التحليل...</h3>
                <p className="text-slate-500 dark:text-slate-400 mt-2">نقوم بفحص الانتحال ومراجعة مفاهيم البرمجة الكائنية.</p>
              </div>
            )}

            {results && !isAnalyzing && (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
              >
                {/* 1. Plagiarism Card */}
                <div className={`p-6 rounded-3xl border-2 transition-colors ${
                  results.plagiarism.isPlagiarized 
                  ? 'bg-rose-50/50 border-rose-100 dark:bg-rose-900/10 dark:border-rose-900/30' 
                  : 'bg-emerald-50/50 border-emerald-100 dark:bg-emerald-900/10 dark:border-emerald-900/30'
                }`}>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-xl ${
                        results.plagiarism.isPlagiarized ? 'bg-rose-100 text-rose-600' : 'bg-emerald-100 text-emerald-600'
                      }`}>
                        <ShieldAlert className="w-6 h-6" />
                      </div>
                      <h3 className="text-lg font-bold">كشف الانتحال</h3>
                    </div>
                    <div className="flex items-center gap-2">
                       <span className={`px-4 py-1 rounded-full text-sm font-bold ${
                         results.plagiarism.isPlagiarized ? 'bg-rose-200 text-rose-700' : 'bg-emerald-200 text-emerald-700'
                       }`}>
                         {results.plagiarism.similarityPercentage}% تشابه
                       </span>
                    </div>
                  </div>
                  <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                    {results.plagiarism.details}
                    {results.plagiarism.isPlagiarized && (
                      <span className="block mt-2 font-bold text-rose-600">منسوخ من الطالب: {results.plagiarism.copiedFrom}</span>
                    )}
                  </p>
                </div>

                {/* 2. Code Review Card */}
                <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm space-y-4">
                   <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 bg-indigo-100 text-indigo-600 rounded-xl">
                      <Code2 className="w-6 h-6" />
                    </div>
                    <h3 className="text-lg font-bold">مراجعة الكود (OOP)</h3>
                    <div className="mr-auto px-4 py-1 bg-slate-100 dark:bg-slate-800 rounded-full text-sm font-bold text-slate-700 dark:text-slate-300">
                      Score: {results.codeReview.score}/100
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">مفاهيم تم إتقانها</p>
                      <div className="flex flex-wrap gap-2">
                        {results.codeReview.oopConceptsMastered.map((c: string) => (
                          <span key={c} className="px-3 py-1 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 rounded-lg text-xs font-medium border border-emerald-100 dark:border-emerald-900/30">
                            {c}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="space-y-2">
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">مفاهيم مفقودة</p>
                      <div className="flex flex-wrap gap-2">
                        {results.codeReview.oopConceptsMissing.map((c: string) => (
                          <span key={c} className="px-3 py-1 bg-amber-50 dark:bg-amber-900/20 text-amber-600 dark:text-amber-400 rounded-lg text-xs font-medium border border-amber-100 dark:border-amber-900/30">
                            {c}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-100 dark:border-slate-700/50 mt-4">
                    <div className="flex items-center gap-2 mb-2">
                      <AlertCircle className="w-4 h-4 text-amber-500" />
                      <span className="text-sm font-bold text-slate-700 dark:text-slate-300">الأخطاء المكتشفة</span>
                    </div>
                    <p className="text-sm text-slate-600 dark:text-slate-400">{results.codeReview.detectedBugs}</p>
                  </div>
                </div>

                {/* 3. Performance Insights */}
                <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm">
                   <div className="flex items-center gap-3 mb-6">
                    <div className="p-2 bg-violet-100 text-violet-600 rounded-xl">
                      <LineChart className="w-6 h-6" />
                    </div>
                    <h3 className="text-lg font-bold">تحليلات الأداء</h3>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-100 dark:border-slate-700">
                      <span className="text-slate-600 dark:text-slate-400 font-medium">سرعة الإنجاز</span>
                      <span className="font-bold text-indigo-600 dark:text-indigo-400">{results.performanceInsights.completionTimeStatus}</span>
                    </div>
                    
                    <div className="p-5 bg-gradient-to-br from-indigo-50 to-violet-50 dark:from-indigo-900/10 dark:to-violet-900/10 rounded-2xl border border-indigo-100 dark:border-indigo-900/30">
                      <p className="text-xs font-bold text-indigo-400 mb-2 uppercase tracking-widest">توصية للمعلم</p>
                      <p className="text-slate-800 dark:text-slate-200 font-medium leading-relaxed">
                        {results.performanceInsights.recommendationForTeacher}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
