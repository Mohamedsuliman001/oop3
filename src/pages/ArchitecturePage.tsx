import {
  Database,
  Layout,
  Server,
  BrainCircuit,
  ArrowDown,
} from "lucide-react";

export default function ArchitecturePage() {
  return (
    <div className="min-h-screen bg-slate-50 rtl py-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-extrabold text-slate-900 mb-4 tracking-tight">
            هيكلية النظام
          </h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            نموذج للواجهة الأمامية يعتمد على التخزين المحلي (Local Storage)
            لتمثيل المشروع، مع دمج الذكاء الاصطناعي لتوليد المحتوى بشكل حي.
          </p>
        </div>

        <div className="flex flex-col items-center gap-4">
          {/* Presentation Layer */}
          <div className="w-full max-w-2xl bg-white border border-blue-200 rounded-3xl p-6 shadow-lg shadow-blue-500/5 relative text-center">
            <div className="absolute -top-4 right-1/2 translate-x-1/2 bg-blue-100 text-blue-700 px-4 py-1 rounded-full text-sm font-bold flex items-center gap-2">
              <Layout className="w-4 h-4" /> العرض (Presentation)
            </div>
            <h3 className="text-xl font-bold text-slate-800 mt-4 mb-2">
              تطبيق React SPA
            </h3>
            <p className="text-slate-500 text-sm">
              التفاعل مع المستخدم، تصفح الدروس، وإدارة الجلسات باستخدام Tailwind
              CSS.
            </p>
          </div>

          <ArrowDown className="w-8 h-8 text-slate-300" />

          {/* Logic Layer */}
          <div className="w-full max-w-2xl bg-white border border-indigo-200 rounded-3xl p-6 shadow-lg shadow-indigo-500/5 relative text-center">
            <div className="absolute -top-4 right-1/2 translate-x-1/2 bg-indigo-100 text-indigo-700 px-4 py-1 rounded-full text-sm font-bold flex items-center gap-2">
              <Server className="w-4 h-4" /> الخدمات (Services)
            </div>
            <h3 className="text-xl font-bold text-slate-800 mt-4 mb-2">
              منطق العمليات (Business Logic)
            </h3>
            <p className="text-slate-500 text-sm">
              إدارة حالة التلعيب، تتبع التقدم، ومعالجة أحداث التحديات البرمجية.
            </p>
          </div>

          <div className="flex gap-4 items-center">
            <ArrowDown className="w-8 h-8 text-slate-300 transform rotate-[30deg]" />
            <ArrowDown className="w-8 h-8 text-slate-300 transform -rotate-[30deg]" />
          </div>

          <div className="w-full max-w-3xl grid grid-cols-2 gap-8">
            {/* Data Layer */}
            <div className="bg-white border border-emerald-200 rounded-3xl p-6 shadow-lg shadow-emerald-500/5 relative text-center">
              <div className="absolute -top-4 right-1/2 translate-x-1/2 bg-emerald-100 text-emerald-700 px-4 py-1 rounded-full text-sm font-bold flex items-center gap-2">
                <Database className="w-4 h-4" /> البيانات (Data)
              </div>
              <h3 className="text-xl font-bold text-slate-800 mt-4 mb-2">
                التخزين المحلي المحاكي
              </h3>
              <p className="text-slate-500 text-sm">
                استخدام localStorage لمحاكاة قاعدة بيانات، تخزين المستخدمين،
                وتقدم الطلاب بشكل دائم في المتصفح.
              </p>
            </div>

            {/* AI Layer */}
            <div className="bg-white border border-amber-200 rounded-3xl p-6 shadow-lg shadow-amber-500/5 relative text-center">
              <div className="absolute -top-4 right-1/2 translate-x-1/2 bg-amber-100 text-amber-700 px-4 py-1 rounded-full text-sm font-bold flex items-center gap-2">
                <BrainCircuit className="w-4 h-4" /> الذكاء الاصطناعي
              </div>
              <h3 className="text-xl font-bold text-slate-800 mt-4 mb-2">
                Gemini API
              </h3>
              <p className="text-slate-500 text-sm">
                الاتصال المباشر باستخدام Google GenAI SDK لتوليد الأكواد،
                الأسئلة، تقييم التحديات، والشرح الذكي.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
