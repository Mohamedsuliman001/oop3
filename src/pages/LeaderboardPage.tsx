import { Trophy, Medal } from "lucide-react";
import { mockLeaderboard } from "../data/mockGamification";
import { useAuth } from "../services/AuthContext";

export default function LeaderboardPage() {
  const { user } = useAuth();
  // Simulate active user in leaderboard
  const enrichedLeaderboard = [...mockLeaderboard]
    .map((entry) => {
      if (entry.name === "طالب تجريبي" || entry.id === user?.id) {
        return { ...entry, isUser: true };
      }
      return entry;
    })
    .sort((a, b) => b.points - a.points);

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-12">
      <div className="flex items-center gap-3 mb-8">
        <Trophy className="w-8 h-8 text-blue-600" />
        <h1 className="text-3xl font-bold text-slate-800">
          لوحة الترتيب والصدارة
        </h1>
      </div>

      <div className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="bg-slate-900 text-white p-6 md:p-10 text-center">
          <Trophy className="w-16 h-16 text-amber-400 mx-auto mb-4" />
          <h2 className="text-2xl font-bold mb-2">
            أفضل المبرمجين هذا الأسبوع
          </h2>
          <p className="text-slate-400">
            نافس زملاءك واكسب المزيد من النقاط لتتصدر القائمة
          </p>
        </div>
        <div className="p-0">
          {enrichedLeaderboard.map((student: any, idx) => (
            <div
              key={student.id}
              className={
                "flex items-center justify-between p-6 border-b border-slate-100 transition " +
                (student.isUser ? "bg-blue-50/50" : "hover:bg-slate-50")
              }
            >
              <div className="flex items-center gap-4">
                <div
                  className={
                    "w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg " +
                    (idx === 0
                      ? "bg-amber-100 text-amber-700"
                      : idx === 1
                        ? "bg-slate-200 text-slate-700"
                        : idx === 2
                          ? "bg-orange-100 text-orange-800"
                          : "bg-slate-100 text-slate-500")
                  }
                >
                  {idx + 1}
                </div>
                <div>
                  <h3
                    className={
                      "font-bold text-lg " +
                      (student.isUser ? "text-blue-700" : "text-slate-800")
                    }
                  >
                    {student.name} {student.isUser && "(أنت)"}
                  </h3>
                  <p className="text-slate-500 text-sm">
                    المستوى {student.level}
                  </p>
                </div>
              </div>
              <div className="flex flex-col items-end">
                <span className="font-bold text-xl text-slate-800">
                  {student.points}
                </span>
                <span className="text-slate-500 text-xs">نقطة</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
