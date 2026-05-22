import { Link } from "react-router-dom";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#020617] text-slate-100 font-sans rtl relative overflow-x-hidden flex flex-col">
      {/* Background Ambient Glows */}
      <div className="absolute top-[-20%] left-[-10%] w-[500px] max-w-full h-[500px] bg-blue-900/20 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[500px] max-w-full h-[500px] bg-indigo-900/20 rounded-full blur-[120px] pointer-events-none"></div>

      {/* Abstract Design Elements */}
      <div className="hidden lg:block absolute top-1/2 left-0 w-24 h-[1px] bg-gradient-to-r from-blue-500/50 to-transparent pointer-events-none"></div>
      <div className="hidden lg:block absolute top-1/3 right-0 w-32 h-[1px] bg-gradient-to-l from-indigo-500/30 to-transparent pointer-events-none"></div>

      {/* Top Navigation Bar */}
      <nav className="relative z-10 flex items-center justify-between px-6 lg:px-10 py-6 bg-slate-950/40 backdrop-blur-md border-b border-white/5 sticky top-0">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="m18 16 4-4-4-4" />
              <path d="m6 8-4 4 4 4" />
              <path d="m14.5 4-5 16" />
            </svg>
          </div>
          <span className="text-xl font-bold tracking-tight text-white hidden sm:block">
            C++ <span className="text-blue-400">Gemini</span> Learn
          </span>
        </div>
        <div className="hidden lg:flex gap-8 text-sm font-medium text-slate-400">
          <Link to="/" className="text-white border-b-2 border-blue-500 pb-1">
            الرئيسية
          </Link>
          <Link to="/about" className="hover:text-white transition-colors">
            عن المشروع
          </Link>
          <Link
            to="/architecture"
            className="hover:text-white transition-colors"
          >
            هيكلية النظام
          </Link>
        </div>
        <div className="flex gap-4">
          <Link
            to="/login"
            className="px-3 sm:px-5 py-2 text-sm font-semibold hover:text-white transition-colors text-slate-300"
          >
            تسجيل الدخول
          </Link>
          <Link
            to="/register"
            className="px-4 sm:px-5 py-2 bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold rounded-lg shadow-lg shadow-blue-600/20 transition-all flex items-center justify-center whitespace-nowrap"
          >
            ابدأ التعلم الآن
          </Link>
        </div>
      </nav>

      <main className="flex-1 flex flex-col">
        {/* Hero Section */}
        <section className="relative z-10 flex-1 flex flex-col justify-center px-6 lg:px-16 py-16 md:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center max-w-7xl mx-auto w-full">
            <div className="lg:col-span-7 space-y-8">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-bold tracking-wider w-fit">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                </span>
                مشروع تخرج - كلية تقنية المعلومات
              </div>

              <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold leading-[1.2] md:leading-[1.1] text-white">
                منصة تعليمية ذكية لتعلم <br className="hidden md:block" />
                <span className="bg-clip-text text-transparent bg-gradient-to-l from-blue-400 to-indigo-400 mt-2 block">
                  البرمجة الكائنية C++
                </span>
              </h1>

              <p className="text-lg md:text-xl text-slate-400 leading-relaxed max-w-2xl">
                تعلم مفاهيم الـ{" "}
                <span className="text-slate-200 font-mono">OOP</span> بطريقة
                تفاعلية قائمة على التحديات والتلعيب، بدعم كامل من تقنيات الذكاء
                الاصطناعي{" "}
                <span className="text-blue-400 underline underline-offset-4 decoration-blue-500/30">
                  Gemini API
                </span>
                .
              </p>

              <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 pt-4">
                <Link
                  to="/register"
                  className="h-14 px-8 md:px-10 bg-white text-slate-950 font-bold rounded-xl flex items-center justify-center gap-3 hover:bg-slate-100 transition-all shadow-xl"
                >
                  <span>ابدأ الآن</span>
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="m15 18-6-6 6-6" />
                  </svg>
                </Link>
                <Link
                  to="/about"
                  className="h-14 px-8 md:px-10 border border-white/10 bg-white/5 backdrop-blur-sm text-white font-bold rounded-xl hover:bg-white/10 transition-all flex items-center justify-center"
                >
                  استكشاف المنهج
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 relative mt-12 lg:mt-0 hidden md:block">
              {/* Glass Mockup Visual */}
              <div className="relative bg-gradient-to-br from-slate-800 to-slate-900 border border-white/10 rounded-2xl p-6 shadow-2xl rotate-2">
                <div className="flex items-center gap-2 mb-4 border-b border-white/5 pb-3">
                  <div className="w-3 h-3 rounded-full bg-red-500/50"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500/50"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500/50"></div>
                  <div className="mr-auto text-[10px] font-mono text-slate-500">
                    Main.cpp
                  </div>
                </div>
                <div
                  className="text-sm font-mono text-blue-300 leading-relaxed text-left"
                  dir="ltr"
                >
                  <span className="text-pink-400">class</span>{" "}
                  <span className="text-yellow-300">Student</span> {"{"}
                  <br />
                  &nbsp;&nbsp;<span className="text-pink-400">private:</span>
                  <br />
                  &nbsp;&nbsp;&nbsp;&nbsp;string name;
                  <br />
                  &nbsp;&nbsp;<span className="text-pink-400">public:</span>
                  <br />
                  &nbsp;&nbsp;&nbsp;&nbsp;
                  <span className="text-yellow-300">Student</span>(string n){" "}
                  {"{"}
                  <br />
                  &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;name = n;
                  <br />
                  &nbsp;&nbsp;&nbsp;&nbsp;{"}"}
                  <br />
                  {"}"};
                </div>
                {/* Floating AI Chip */}
                <div className="absolute -left-8 top-1/4 bg-blue-600/90 backdrop-blur-md p-4 rounded-xl shadow-xl border border-blue-400/30 flex flex-col gap-1 -rotate-6">
                  <span className="text-[10px] font-bold text-blue-200 uppercase tracking-tighter">
                    تحليل Gemini
                  </span>
                  <span className="text-xs font-semibold text-white">
                    تم الكشف عن كلاس بنجاح!
                  </span>
                </div>
                {/* Floating Progress Chip */}
                <div className="absolute -right-4 -bottom-4 bg-emerald-500 p-4 rounded-xl shadow-xl flex items-center gap-3 rotate-3">
                  <div className="text-white font-bold text-2xl">+50</div>
                  <div className="text-xs text-emerald-100 font-medium leading-none text-right">
                    نقطة خبرة
                    <br />
                    مكتسبة
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="relative z-10 py-20 px-6 lg:px-16 border-t border-white/5 bg-slate-950/20">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
                مميزات المنصة
              </h2>
              <p className="text-lg text-slate-400 max-w-2xl mx-auto">
                كل ما تحتاجه لإتقان C++ OOP في مكان واحد
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
              {[
                {
                  title: "مساعد Gemini الذكي",
                  desc: "اسأل، ناقش، وافهم الأكواد المعقدة بمساعدة الذكاء الاصطناعي على مدار الساعة.",
                },
                {
                  title: "نظام تلعيب متكامل",
                  desc: "اكسب النقاط، افتح الأوسمة، ونافس زملاءك في لوحة الصدارة.",
                },
                {
                  title: "تحديات برمجية",
                  desc: "طبق ما تعلمته فوراً من خلال تحديات تفاعلية مع تقييم ذكي مدمج.",
                },
              ].map((f) => (
                <div
                  key={f.title}
                  className="bg-slate-900/50 backdrop-blur-sm rounded-2xl p-8 border border-white/10 hover:border-blue-500/30 hover:bg-slate-900/80 hover:shadow-xl hover:shadow-blue-900/20 transition-all duration-300"
                >
                  <div className="w-12 h-12 bg-blue-500/10 border border-blue-500/20 text-blue-400 rounded-xl flex items-center justify-center mb-6 font-bold text-xl shadow-inner">
                    ✨
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-white">
                    {f.title}
                  </h3>
                  <p className="text-slate-400 leading-relaxed text-sm lg:text-base">
                    {f.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Footer Academic Metadata */}
      <footer className="relative z-10 px-6 lg:px-16 py-8 md:py-10 bg-slate-950/60 border-t border-white/5 mt-auto">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-8 justify-between md:items-end">
          <div className="space-y-4">
            <div className="text-xs text-slate-500 font-bold uppercase tracking-[0.2em]">
              فريق العمل
            </div>
            <div className="flex flex-wrap gap-2 md:gap-4 text-xs font-medium text-slate-300 items-center">
              <span>محمد أبوغفة</span>
              <span className="text-slate-700 hidden md:inline">|</span>
              <span>أحمد شلوف</span>
              <span className="text-slate-700 hidden md:inline">|</span>
              <span>أمين الشريف</span>
              <span className="text-slate-700 hidden md:inline">|</span>
              <span>بشير هنيدي</span>
              <span className="text-slate-700 hidden md:inline">|</span>
              <span>عبدالسلام شلوف</span>
              <span className="text-slate-700 hidden md:inline">|</span>
              <span>مهند العرقوبي</span>
            </div>
          </div>

          <div className="text-right md:text-left flex flex-col md:items-end gap-1.5 border-t md:border-t-0 border-white/10 pt-4 md:pt-0 mt-2 md:mt-0">
            <div className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">
              إشراف
            </div>
            <div className="text-sm font-bold text-slate-200">
              أ. فوزي الشريف
            </div>
            <div className="text-[10px] text-blue-400 font-bold mt-1">
              جامعة المرقب - كلية تقنية المعلومات
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
