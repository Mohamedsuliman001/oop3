import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { useAuth } from "../services/AuthContext";
import { getUserProgress } from "../services/progressService";
import { Award, BookOpen, Code2, TrendingUp, Cpu } from "lucide-react";
import { mockLessons } from "../data/mockLessons";
import { mockChallenges } from "../data/mockChallenges";

const data = [
  { name: "السبت", points: 0 },
  { name: "الأحد", points: 40 },
  { name: "الاثنين", points: 30 },
  { name: "الثلاثاء", points: 90 },
  { name: "الأربعاء", points: 10 },
  { name: "الخميس", points: 50 },
  { name: "الجمعة", points: 0 },
];

export default function ProgressPage() {
  const { user } = useAuth();
  const progress = user
    ? getUserProgress(user.id)
    : {
        completedLessons: [],
        solvedChallenges: [],
        points: 0,
        unlockedBadges: [],
      };

  const lessonProgress =
    Math.round((progress.completedLessons.length / mockLessons.length) * 100) ||
    0;
  const challengeProgress =
    Math.round(
      (progress.solvedChallenges.length / mockChallenges.length) * 100,
    ) || 0;

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-12">
      <div className="flex items-center gap-3 mb-8">
        <TrendingUp className="w-8 h-8 text-blue-600" />
        <h1 className="text-3xl font-bold text-slate-800">
          لوحة التقدم والإحصائيات
        </h1>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Main Cards */}
        <div className="lg:col-span-2 grid sm:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-200">
            <div className="flex flex-col items-center justify-center p-4">
              <div className="relative w-32 h-32 flex items-center justify-center">
                <svg className="w-full h-full transform -rotate-90">
                  <circle
                    cx="64"
                    cy="64"
                    r="60"
                    stroke="currentColor"
                    strokeWidth="8"
                    fill="transparent"
                    className="text-slate-100"
                  />
                  <circle
                    cx="64"
                    cy="64"
                    r="60"
                    stroke="currentColor"
                    strokeWidth="8"
                    fill="transparent"
                    strokeDasharray={100 * Math.PI * 2}
                    strokeDashoffset={
                      100 * Math.PI * 2 -
                      (lessonProgress / 100) * 100 * Math.PI * 2
                    }
                    className="text-blue-500 transition-all duration-1000 ease-in-out"
                  />
                </svg>
                <div className="absolute flex flex-col items-center">
                  <span className="text-2xl font-bold text-slate-800">
                    {lessonProgress}%
                  </span>
                </div>
              </div>
              <h3 className="text-lg font-bold mt-4 text-slate-800">
                إنجاز الدروس
              </h3>
              <p className="text-slate-500">
                {progress.completedLessons.length} من {mockLessons.length} دروس
                مكتملة
              </p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-200">
            <div className="flex flex-col items-center justify-center p-4">
              <div className="relative w-32 h-32 flex items-center justify-center">
                <svg className="w-full h-full transform -rotate-90">
                  <circle
                    cx="64"
                    cy="64"
                    r="60"
                    stroke="currentColor"
                    strokeWidth="8"
                    fill="transparent"
                    className="text-slate-100"
                  />
                  <circle
                    cx="64"
                    cy="64"
                    r="60"
                    stroke="currentColor"
                    strokeWidth="8"
                    fill="transparent"
                    strokeDasharray={100 * Math.PI * 2}
                    strokeDashoffset={
                      100 * Math.PI * 2 -
                      (challengeProgress / 100) * 100 * Math.PI * 2
                    }
                    className="text-indigo-500 transition-all duration-1000 ease-in-out"
                  />
                </svg>
                <div className="absolute flex flex-col items-center">
                  <span className="text-2xl font-bold text-slate-800">
                    {challengeProgress}%
                  </span>
                </div>
              </div>
              <h3 className="text-lg font-bold mt-4 text-slate-800">
                إنجاز التحديات
              </h3>
              <p className="text-slate-500">
                {progress.solvedChallenges.length} من {mockChallenges.length}{" "}
                تحدٍ مكتمل
              </p>
            </div>
          </div>
        </div>

        {/* Overview Stats */}
        <div className="bg-slate-900 text-white rounded-3xl p-6 shadow-sm flex flex-col justify-between">
          <div>
            <h3 className="text-xl font-bold mb-6 text-slate-100">نظرة عامة</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center bg-slate-800/50 p-4 rounded-xl border border-slate-700">
                <div className="flex items-center gap-3">
                  <Award className="text-amber-400 w-5 h-5" />{" "}
                  <span>النقاط الكلية</span>
                </div>
                <span className="font-bold text-lg">{progress.points}</span>
              </div>
              <div className="flex justify-between items-center bg-slate-800/50 p-4 rounded-xl border border-slate-700">
                <div className="flex items-center gap-3">
                  <BookOpen className="text-blue-400 w-5 h-5" />{" "}
                  <span>المستوى الحالي</span>
                </div>
                <span className="font-bold text-lg">
                  {Math.floor(progress.points / 100) + 1}
                </span>
              </div>
              <div className="flex justify-between items-center bg-slate-800/50 p-4 rounded-xl border border-slate-700">
                <div className="flex items-center gap-3">
                  <Cpu className="text-emerald-400 w-5 h-5" />{" "}
                  <span>الأوسمة المكتسبة</span>
                </div>
                <span className="font-bold text-lg">
                  {progress.unlockedBadges.length}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200">
        <h2 className="text-xl font-bold text-slate-800 mb-6">
          النشاط الأسبوعي
        </h2>
        <div className="h-72 w-full" dir="ltr">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}>
              <XAxis
                dataKey="name"
                stroke="#94a3b8"
                fontSize={12}
                tickLine={false}
                axisLine={false}
              />
              <YAxis
                stroke="#94a3b8"
                fontSize={12}
                tickLine={false}
                axisLine={false}
                tickFormatter={(value) => String(value)}
              />
              <Tooltip
                cursor={{ fill: "#f1f5f9" }}
                contentStyle={{
                  borderRadius: "12px",
                  border: "none",
                  boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
                }}
              />
              <Bar dataKey="points" fill="#3b82f6" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
