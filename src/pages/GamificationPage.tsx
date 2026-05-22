import { Award, Lock, Shield, Star, Trophy, Medal, Crown } from "lucide-react";
import { mockBadges } from "../data/mockGamification";
import { useAuth } from "../services/AuthContext";
import { getUserProgress } from "../services/progressService";

const IconsMap: any = {
  Star,
  Trophy,
  Award,
  Shield,
  Medal,
  Crown,
};

export default function GamificationPage() {
  const { user } = useAuth();
  const progress = user
    ? getUserProgress(user.id)
    : { points: 0, unlockedBadges: [] };
  const currentPoints = progress?.points || 0;

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-12">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <Award className="w-8 h-8 text-blue-600" />
          <h1 className="text-3xl font-bold text-slate-800">
            الإنجازات والأوسمة
          </h1>
        </div>
        <div className="bg-amber-100 text-amber-700 font-bold px-4 py-2 rounded-xl border border-amber-200">
          رصيدك: {currentPoints} نقطة
        </div>
      </div>

      <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-8">
        <div className="mb-10 text-center max-w-2xl mx-auto">
          <h2 className="text-xl font-bold text-slate-800 mb-2">
            كيف تعمل الأوسمة؟
          </h2>
          <p className="text-slate-600 leading-relaxed">
            يتم فتح الأوسمة تلقائياً بمجرد وصول نقاطك إلى الحد المطلوب. يتم
            تجميع النقاط عبر حل التحديات البرمجية وإكمال الدروس بنجاح.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mockBadges.map((badge) => {
            const isUnlocked =
              progress.unlockedBadges.includes(badge.id) ||
              currentPoints >= badge.thresholdPoints;
            const IconComp = IconsMap[badge.icon] || Award;

            return (
              <div
                key={badge.id}
                className={
                  "relative rounded-2xl p-6 border transition-all duration-300 " +
                  (isUnlocked
                    ? "bg-white shadow-lg border-blue-100 hover:-translate-y-1"
                    : "bg-slate-50 opacity-70 border-slate-200 grayscale")
                }
              >
                {!isUnlocked && (
                  <div className="absolute top-4 left-4 bg-slate-200 text-slate-500 rounded-full p-2 text-xs font-bold flex items-center gap-1">
                    <Lock className="w-3 h-3" />
                    {badge.thresholdPoints}
                  </div>
                )}
                <div
                  className={
                    "w-16 h-16 rounded-2xl mb-4 flex items-center justify-center " +
                    (isUnlocked
                      ? "bg-blue-100 text-blue-600"
                      : "bg-slate-200 text-slate-400")
                  }
                >
                  <IconComp className="w-8 h-8" />
                </div>
                <h3
                  className={
                    "text-xl font-bold mb-2 " +
                    (isUnlocked ? "text-slate-800" : "text-slate-500")
                  }
                >
                  {badge.name}
                </h3>
                <p className="text-sm text-slate-500 font-medium mb-4">
                  {badge.description}
                </p>

                <div className="w-full bg-slate-200 rounded-full h-2 mb-2">
                  <div
                    className={
                      "h-2 rounded-full " +
                      (isUnlocked ? "bg-blue-500" : "bg-slate-400")
                    }
                    style={{
                      width:
                        Math.min(
                          (currentPoints / badge.thresholdPoints) * 100,
                          100,
                        ) + "%",
                    }}
                  ></div>
                </div>
                <div className="flex justify-between text-xs font-bold text-slate-500">
                  <span>0</span>
                  <span>
                    {Math.min(currentPoints, badge.thresholdPoints)} /{" "}
                    {badge.thresholdPoints} نقطة
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
