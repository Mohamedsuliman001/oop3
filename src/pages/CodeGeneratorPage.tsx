import { useState } from "react";
import { Cpu, Bot, Copy, Check, Sparkles } from "lucide-react";
import { generateCodeWithGemini, isGeminiKeyMissing } from "../services/geminiService";
import { MacCodeWindow } from "../components/ui/MacCodeWindow";

export default function CodeGeneratorPage() {
  const [topic, setTopic] = useState("Inheritance");
  const [difficulty, setDifficulty] = useState("بسيط");
  const [isGenerating, setIsGenerating] = useState(false);
  const [result, setResult] = useState<{
    code: string;
    explanation: string;
  } | null>(null);

  const keyMissing = isGeminiKeyMissing();

  const handleGenerate = async () => {
    setIsGenerating(true);
    setResult(null);
    const res = await generateCodeWithGemini(topic, difficulty);
    setResult(res);
    setIsGenerating(false);
  };

  const handleClipboardProtection = (e: React.ClipboardEvent) => {
    e.preventDefault();
    alert("عذراً، النسخ واللصق غير مسموح لضمان التعلم الفعال بالاعتماد على النفس.");
  };

  return (
    <div 
      className="max-w-4xl mx-auto space-y-8 pb-12 select-none"
      onCopy={handleClipboardProtection}
      onPaste={handleClipboardProtection}
      onCut={handleClipboardProtection}
      onContextMenu={(e) => e.preventDefault()}
    >
      {keyMissing && (
        <div className="bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900/30 rounded-2xl p-4 flex items-center gap-3 text-amber-800 dark:text-amber-400 text-sm">
          <Sparkles className="w-5 h-5 text-amber-500 shrink-0 select-none animate-pulse" />
          <span className="font-bold">ملاحظة أكاديمية:</span>
          <span>لم يتم العثور على مفتاح Gemini API، يتم حالياً عرض نتيجة تجريبية ومحاكاة ممتازة للذكاء الاصطناعي.</span>
        </div>
      )}

      <div className="flex items-center gap-3 mb-8">
        <Cpu className="w-8 h-8 text-blue-600 dark:text-blue-400" />
        <h1 className="text-3xl font-bold text-slate-800 dark:text-slate-100">
          مولد الأكواد التعليمية
        </h1>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-sm border border-slate-200 dark:border-slate-800 p-6 sm:p-8 flex flex-col sm:flex-row gap-4 transition-colors">
        <div className="flex-1">
          <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">
            موضوع الكود
          </label>
          <input
            type="text"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="مثال: Function Overloading"
            className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
          />
        </div>
        <div className="w-full sm:w-1/3">
          <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">
            النمط
          </label>
          <select
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value)}
            className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
          >
            <option>بسيط</option>
            <option>مشروح بالتعليقات</option>
            <option>تطبيقي</option>
          </select>
        </div>
        <div className="flex items-end">
          <button
            onClick={handleGenerate}
            disabled={isGenerating || !topic}
            className="w-full sm:w-auto bg-blue-600 text-white font-bold h-[50px] px-8 rounded-xl flex items-center justify-center gap-2 hover:bg-blue-700 transition disabled:opacity-50"
          >
            {isGenerating ? (
              <Bot className="w-5 h-5 animate-spin" />
            ) : (
              "توليد الكود"
            )}
          </button>
        </div>
      </div>

      {result && (
        <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden transition-colors flex flex-col items-stretch">
          <div className="p-6 md:p-8 bg-blue-50/50 dark:bg-blue-900/10 border-b border-slate-100 dark:border-slate-800">
            <h2 className="text-xl font-bold text-blue-900 dark:text-blue-300 mb-3 flex items-center gap-2">
              <Bot className="w-6 h-6 text-blue-600 dark:text-blue-400" /> شرح
              الكود
            </h2>
            <p className="text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-wrap">
              {result.explanation}
            </p>
          </div>

          <div className="w-full">
            <MacCodeWindow code={result.code} title={`example.cpp`} />
          </div>
        </div>
      )}
    </div>
  );
}
