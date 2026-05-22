import { useState } from "react";
import { 
  Bot, 
  CheckCircle2, 
  XCircle, 
  FileQuestion, 
  HelpCircle, 
  Check, 
  ChevronDown, 
  AlertCircle,
  Eye,
  EyeOff,
  Sparkles
} from "lucide-react";
import { generateQuestionsWithGemini, isGeminiKeyMissing } from "../services/geminiService";
import { motion, AnimatePresence } from "motion/react";

export default function QuestionGeneratorPage() {
  const [topic, setTopic] = useState("Class");
  const [difficulty, setDifficulty] = useState("سهل");
  const [type, setType] = useState("اختيار من متعدد");
  const [count, setCount] = useState("3");
  const [isGenerating, setIsGenerating] = useState(false);
  
  // State for loaded questions
  const [questions, setQuestions] = useState<any[]>([]);
  
  // Interactive Answering States
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, string>>({});
  const [userTypedAnswers, setUserTypedAnswers] = useState<Record<number, string>>({});
  const [validatedQuestions, setValidatedQuestions] = useState<number[]>([]);
  const [showAnswers, setShowAnswers] = useState<number[]>([]);

  const keyMissing = isGeminiKeyMissing();

  const handleGenerate = async () => {
    setIsGenerating(true);
    setQuestions([]);
    setSelectedAnswers({});
    setUserTypedAnswers({});
    setValidatedQuestions([]);
    setShowAnswers([]);
    
    const result = await generateQuestionsWithGemini(
      topic,
      difficulty,
      type,
      parseInt(count),
    );
    setQuestions(result);
    setIsGenerating(false);
  };

  const toggleAnswer = (index: number) => {
    if (showAnswers.includes(index)) {
      setShowAnswers(showAnswers.filter((i) => i !== index));
    } else {
      setShowAnswers([...showAnswers, index]);
    }
  };

  const handleSelectOption = (qIdx: number, option: string) => {
    // If already validated, do not allow changing unless they want to retry
    if (validatedQuestions.includes(qIdx)) {
      // Allow them to choose a different answer to try again, just remove validated state
      setValidatedQuestions(validatedQuestions.filter(i => i !== qIdx));
    }
    setSelectedAnswers({
      ...selectedAnswers,
      [qIdx]: option
    });
  };

  const handleTextValueChange = (qIdx: number, value: string) => {
    if (validatedQuestions.includes(qIdx)) {
      setValidatedQuestions(validatedQuestions.filter(i => i !== qIdx));
    }
    setUserTypedAnswers({
      ...userTypedAnswers,
      [qIdx]: value
    });
  };

  const handleValidateQuestion = (qIdx: number) => {
    if (!validatedQuestions.includes(qIdx)) {
      setValidatedQuestions([...validatedQuestions, qIdx]);
    }
  };

  // Advanced normalization for code and output checks
  const isUserAnswerCorrect = (q: any, idx: number): boolean => {
    const correctAnswer = String(q.answer).trim();
    
    if (type === "اختيار من متعدد" || type === "صح وخطأ") {
      const selected = selectedAnswers[idx];
      if (!selected) return false;
      
      const cleanSelected = selected.replace(/^[A-Za-z0-9أبجدرهوزحطيةك]1?[-).]\s*/, "").trim().toLowerCase();
      const cleanCorrect = correctAnswer.replace(/^[A-Za-z0-9أبجدرهوزحطيةك]1?[-).]\s*/, "").trim().toLowerCase();
      
      return cleanSelected === cleanCorrect || selected.toLowerCase().includes(correctAnswer.toLowerCase()) || correctAnswer.toLowerCase().includes(selected.toLowerCase());
    } else {
      const typed = String(userTypedAnswers[idx] || "").trim();
      if (!typed) return false;
      
      // Standardize string comparison (removes redundant whitespaces, commas, semicolons, comments, and quotes)
      const normalize = (str: string) => str
        .toLowerCase()
        .replace(/[\s;()'"“”]+/g, "")
        .replace(/\/\/.*$/gm, "") // Strip single line comments
        .trim();
        
      const normTyped = normalize(typed);
      const normCorrect = normalize(correctAnswer);
      
      return normTyped === normCorrect || normCorrect.includes(normTyped) || normTyped.includes(normCorrect);
    }
  };

  const handleCopyProtection = (e: React.ClipboardEvent) => {
    e.preventDefault();
    alert("عذراً، نسخ الأسئلة غير مسموح لضمان التعلم الفعال بالاعتماد على النفس.");
  };

  return (
    <div 
      className="max-w-4xl mx-auto space-y-8 pb-12 select-none"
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

      {/* Title */}
      <div className="flex items-center gap-3 mb-8">
        <div className="p-3 bg-orange-100 text-orange-600 rounded-2xl">
          <FileQuestion className="w-8 h-8" />
        </div>
        <div>
          <h1 className="text-3xl font-extrabold text-slate-800 dark:text-slate-100">
            مولد ومصحح الأسئلة الذكي
          </h1>
          <p className="text-sm text-slate-500 mt-1">تحدَّ معرفتك البرمجية بحل الأسئلة التفاعلية المصممة خصيصاً بمساعدة الذكاء الاصطناعي.</p>
        </div>
      </div>

      {/* Control Panel */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-sm border border-slate-200 dark:border-slate-800 p-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div>
            <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">
              الموضوع المستهدف
            </label>
            <select
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-orange-500"
            >
              <option>Class</option>
              <option>Object</option>
              <option>Encapsulation</option>
              <option>Constructor</option>
              <option>Inheritance</option>
              <option>Polymorphism</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">
              مستوى الصعوبة
            </label>
            <select
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value)}
              className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-orange-500"
            >
              <option>سهل</option>
              <option>متوسط</option>
              <option>صعب</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">
              نوع الصياغة والأسئلة
            </label>
            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-orange-500"
            >
              <option>اختيار من متعدد</option>
              <option>صح وخطأ</option>
              <option>اكتب ناتج التنفيذ</option>
              <option>صحح الكود</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">
              عدد مخرجات الأسئلة
            </label>
            <select
              value={count}
              onChange={(e) => setCount(e.target.value)}
              className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-orange-500"
            >
              <option value="3">3 أسئلة</option>
              <option value="5">5 أسئلة</option>
              <option value="10">10 أسئلة</option>
            </select>
          </div>
        </div>

        <button
          onClick={handleGenerate}
          disabled={isGenerating}
          className="w-full bg-orange-600 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 hover:bg-orange-700 hover:shadow-lg hover:shadow-orange-200 dark:hover:shadow-none transition disabled:opacity-50"
        >
          {isGenerating ? (
            <>
              <Bot className="w-5 h-5 animate-spin" /> جاري توليد كراسة الأسئلة...
            </>
          ) : (
            <>
              <Bot className="w-5 h-5" /> توليد أسئلة تفاعلية جديدة
            </>
          )}
        </button>
      </div>

      {/* Questions List */}
      <div className="space-y-6">
        {questions.map((q, idx) => {
          const isAnswered = type === "اختيار من متعدد" || type === "صح وخطأ" 
            ? !!selectedAnswers[idx] 
            : !!userTypedAnswers[idx];
          const hasValidated = validatedQuestions.includes(idx);
          const isCorrect = hasValidated && isUserAnswerCorrect(q, idx);

          return (
            <div
              key={idx}
              className="bg-white dark:bg-slate-900 rounded-3xl shadow-sm border border-slate-200 dark:border-slate-800 p-8 space-y-6 transition-all hover:shadow-md"
            >
              {/* Question Header */}
              <div className="flex items-start justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-4">
                <span className="px-4 py-1 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-full font-bold text-sm">
                  سؤال {idx + 1}
                </span>

                {/* Validation Status Indicator */}
                {hasValidated && (
                  <motion.div 
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className={`flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-black ${
                      isCorrect 
                        ? "bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 border border-emerald-200" 
                        : "bg-rose-100 dark:bg-rose-900/30 text-rose-700 dark:text-rose-400 border border-rose-200"
                    }`}
                  >
                    {isCorrect ? (
                      <>
                        <CheckCircle2 className="w-4 h-4" />
                        إجابة صحيحة
                      </>
                    ) : (
                      <>
                        <XCircle className="w-4 h-4" />
                        إجابة خاطئة
                      </>
                    )}
                  </motion.div>
                )}
              </div>

              {/* Question Text */}
              <h3 className="text-lg font-bold text-slate-800 dark:text-slate-200 whitespace-pre-wrap leading-relaxed">
                {q.question}
              </h3>

              {/* MULTIPLE CHOICE / TRUE-FALSE OPTIONS */}
              {(type === "اختيار من متعدد" || type === "صح وخطأ") && (
                <div className="grid grid-cols-1 gap-3">
                  {(q.options && Array.isArray(q.options) ? q.options : ["صح", "خطأ"]).map((opt: string, i: number) => {
                    const isSelected = selectedAnswers[idx] === opt;
                    return (
                      <button
                        key={i}
                        onClick={() => handleSelectOption(idx, opt)}
                        className={`w-full text-right p-4 rounded-2xl border transition-all flex items-center justify-between ${
                          isSelected
                            ? "bg-orange-50 dark:bg-orange-950/20 border-orange-500 text-orange-800 dark:text-orange-400 font-bold"
                            : "bg-slate-50 dark:bg-slate-800/50 border-slate-100 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300"
                        }`}
                      >
                        <span>{opt}</span>
                        <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${
                          isSelected ? "border-orange-500 bg-orange-500 text-white" : "border-slate-300"
                        }`}>
                          {isSelected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}

              {/* WRITE OUTPUT INTERACTION */}
              {type === "اكتب ناتج التنفيذ" && (
                <div className="space-y-2">
                  <label className="block text-xs font-black text-slate-400 uppercase tracking-wider">نواتج تنفيذ الكود المتوقعة من قبلك:</label>
                  <input
                    type="text"
                    value={userTypedAnswers[idx] || ""}
                    onChange={(e) => handleTextValueChange(idx, e.target.value)}
                    placeholder="اكتب ناتج الطباعة المرجو هنا..."
                    className="w-full px-5 py-3.5 bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-2xl text-slate-800 dark:text-slate-100 outline-none focus:ring-2 focus:ring-orange-500"
                  />
                </div>
              )}

              {/* CORRECT THE CODE INTERACTION */}
              {type === "صحح الكود" && (
                <div className="space-y-3">
                  <label className="block text-xs font-black text-slate-400 uppercase tracking-wider">أعد كتابة مقطع الكود صحيحاً ومكتمل الفروع:</label>
                  <textarea
                    rows={6}
                    dir="ltr"
                    value={userTypedAnswers[idx] || ""}
                    onChange={(e) => handleTextValueChange(idx, e.target.value)}
                    placeholder="// اكتب الكود البرمجي المصحح هنا..."
                    className="w-full p-5 bg-slate-950 text-slate-200 font-mono text-xs rounded-2xl border border-slate-800 focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  />
                </div>
              )}

              {/* FOOTER ACTIONS OF CARD */}
              <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-100 dark:border-slate-800 text-sm">
                <div className="flex items-center gap-2">
                  {/* Validate / Check Button */}
                  <button
                    onClick={() => handleValidateQuestion(idx)}
                    disabled={!isAnswered}
                    className="px-6 py-2.5 rounded-xl font-bold bg-slate-800 hover:bg-slate-900 text-white dark:bg-slate-750 dark:hover:bg-slate-700 disabled:opacity-40 disabled:cursor-not-allowed transition"
                  >
                    تحقق من الإجابة
                  </button>

                  {/* Toggle Model Answer Button */}
                  <button
                    onClick={() => toggleAnswer(idx)}
                    className="px-4 py-2 text-slate-500 dark:text-slate-400 hover:text-orange-600 dark:hover:text-orange-400 flex items-center gap-1 font-bold transition"
                  >
                    {showAnswers.includes(idx) ? (
                      <>
                        <EyeOff className="w-4 h-4" />
                        إخفاء الإجابة النموذجية
                      </>
                    ) : (
                      <>
                        <Eye className="w-4 h-4" />
                        إظهار الإجابة النموذجية
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* MODEL ANSWER SHEET COLLAPSIBLE */}
              <AnimatePresence>
                {showAnswers.includes(idx) && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="mt-4 bg-emerald-50 dark:bg-emerald-950/20 border-2 border-emerald-100/50 dark:border-emerald-900/30 p-6 rounded-2xl text-emerald-900 dark:text-emerald-400">
                      <div className="flex items-center gap-2 mb-2 font-bold">
                        <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                        <span>الإجابة النموذجية وصيغتها المعيارية:</span>
                      </div>
                      <p className="font-mono text-sm whitespace-pre-wrap leading-relaxed mt-1 bg-white/50 dark:bg-black/10 p-3.5 rounded-xl border border-emerald-100/20">
                        {q.answer}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}

        {questions.length === 0 && !isGenerating && (
          <div className="bg-white dark:bg-slate-900/50 rounded-3xl p-16 border-2 border-dashed border-slate-200 dark:border-slate-800 text-center flex flex-col items-center justify-center opacity-60">
            <div className="w-20 h-20 bg-slate-50 dark:bg-slate-800 rounded-full flex items-center justify-center mb-6 text-slate-400">
              <HelpCircle className="w-10 h-10" />
            </div>
            <h3 className="text-xl font-bold text-slate-600 dark:text-slate-400">كراسة الأسئلة فارغة حالياً</h3>
            <p className="text-slate-400 mt-2 max-w-sm">قم بتحديد موضوع الأسئلة وصعوبتها ثم اضغط على "توليد أسئلة تفاعلية جديدة" لبدء التدريب الذاتي.</p>
          </div>
        )}
      </div>
    </div>
  );
}
