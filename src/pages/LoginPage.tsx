import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../services/AuthContext";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const user = login(email, password);
    if (user) {
      navigate(user.role === "admin" ? "/admin" : "/dashboard");
    } else {
      setError("البريد الإلكتروني أو كلمة المرور غير صحيحة");
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4 rtl">
      <div className="max-w-md w-full bg-white rounded-3xl shadow-xl overflow-hidden">
        <div className="p-8">
          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold text-slate-900">تسجيل الدخول</h1>
            <p className="text-slate-500 mt-2">
              مرحباً بك مجدداً في منصة التعلم
            </p>
          </div>

          {error && (
            <div className="bg-red-50 text-red-600 p-3 rounded-lg mb-6 text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                البريد الإلكتروني
              </label>
              <input
                type="email"
                required
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none transition"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="student@test.com"
                dir="ltr"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                كلمة المرور
              </label>
              <input
                type="password"
                required
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none transition"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••"
                dir="ltr"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-blue-600 text-white font-bold py-3 rounded-xl hover:bg-blue-700 transition shadow-lg shadow-blue-500/30 line-height-none"
            >
              دخول
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-slate-500">
            ليس لديك حساب؟{" "}
            <Link
              to="/register"
              className="text-blue-600 font-bold hover:underline"
            >
              إنشاء حساب جديد
            </Link>
          </p>
        </div>
        <div className="bg-slate-50 p-6 border-t border-slate-100">
          <h3 className="text-sm font-bold text-slate-700 mb-3">
            بوابة الاختصار السريع (للعرض والتقييم):
          </h3>
          <div className="grid grid-cols-1 gap-2">
            <button
              onClick={() => {
                setEmail("student@test.com");
                setPassword("123456");
                setTimeout(() => {
                  const usr = login("student@test.com", "123456");
                  if (usr) navigate("/dashboard");
                }, 100);
              }}
              className="w-full py-2 px-4 bg-blue-50 text-blue-700 hover:bg-blue-100 dark:bg-blue-950/20 dark:text-blue-400 font-bold rounded-xl text-xs transition border border-blue-200 text-center"
            >
              تسجيل دخول سريع: طالب علم (Student)
            </button>
            <button
              onClick={() => {
                setEmail("teacher@test.com");
                setPassword("123456");
                setTimeout(() => {
                  const usr = login("teacher@test.com", "123456");
                  if (usr) navigate("/admin");
                }, 100);
              }}
              className="w-full py-2 px-4 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 dark:bg-emerald-950/20 dark:text-emerald-400 font-bold rounded-xl text-xs transition border border-emerald-200 text-center"
            >
              تسجيل دخول سريع: أستاذ المادة (Teacher)
            </button>
            <button
              onClick={() => {
                setEmail("admin@test.com");
                setPassword("123456");
                setTimeout(() => {
                  const usr = login("admin@test.com", "123456");
                  if (usr) navigate("/admin");
                }, 100);
              }}
              className="w-full py-2 px-4 bg-purple-50 text-purple-700 hover:bg-purple-100 dark:bg-purple-950/20 dark:text-purple-400 font-bold rounded-xl text-xs transition border border-purple-200 text-center"
            >
              تسجيل دخول سريع: مدير النظام (Admin)
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
