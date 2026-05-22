import { Info, Target, Users, BookOpen, Layers } from "lucide-react";

export default function AboutProjectPage() {
  return (
    <div className="min-h-screen bg-slate-50 rtl py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-extrabold text-slate-900 mb-4 tracking-tight">
            عن المشروع
          </h1>
          <p className="text-xl text-slate-600">
            منصة تعليمية ذكية قائمة على التلعيب لتدريس البرمجة الكائنية C++
          </p>
        </div>

        <div className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden mb-8">
          <div className="p-8 md:p-10 border-b border-slate-100">
            <div className="flex items-center gap-4 mb-6 text-blue-600">
              <Target className="w-8 h-8" />
              <h2 className="text-2xl font-bold text-slate-800">
                أهداف المشروع
              </h2>
            </div>
            <ul className="space-y-4 text-slate-600 leading-relaxed text-lg list-disc list-inside">
              <li>
                توفير بيئة تفاعلية وجذابة لتعلم مفاهيم البرمجة الكائنية (OOP).
              </li>
              <li>
                تطبيق مفاهيم التلعيب (Gamification) لزيادة دافعية الطلاب للتعلم.
              </li>
              <li>
                استخدام تقنيات الذكاء الاصطناعي (Gemini) لتوفير شروحات وتغذية
                راجعة مخصصة.
              </li>
              <li>
                توفير مسار تعليمي متدرج يساعد على بناء المعرفة خطوة بخطوة.
              </li>
            </ul>
          </div>

          <div className="p-8 md:p-10 border-b border-slate-100 bg-slate-50">
            <div className="flex items-center gap-4 mb-6 text-indigo-600">
              <BookOpen className="w-8 h-8" />
              <h2 className="text-2xl font-bold text-slate-800">
                المشكلة التي يحلها المشروع
              </h2>
            </div>
            <p className="text-slate-600 leading-relaxed text-lg">
              يواجه الكثير من طلبة تقنية المعلومات صعوبة في فهم واستيعاب مفاهيم
              البرمجة الكائنية بسبب الطابع المجرد للمفاهيم وافتقار الجانب العملي
              التفاعلي. تهدف هذه المنصة إلى سد الفجوة من خلال الدمج بين التحديات
              البرمجية والتوجيه الذكي باستخدام نماذج اللغات الكبيرة.
            </p>
          </div>

          <div className="p-8 md:p-10">
            <div className="flex items-center gap-4 mb-6 text-emerald-600">
              <Layers className="w-8 h-8" />
              <h2 className="text-2xl font-bold text-slate-800">
                التقنيات المستخدمة
              </h2>
            </div>
            <div className="flex flex-wrap gap-3">
              {[
                "React.js",
                "Vite",
                "Tailwind CSS",
                "Gemini API",
                "TypeScript",
                "Lucide Icons",
                "Recharts",
              ].map((tech) => (
                <span
                  key={tech}
                  className="bg-slate-100 text-slate-700 px-4 py-2 rounded-xl font-mono text-sm font-bold border border-slate-200"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="text-center text-slate-500 text-sm py-4">
          مشروع تخرج، جامعة المرقب - كلية تقنية المعلومات، قسم هندسة البرمجيات.
        </div>
      </div>
    </div>
  );
}
