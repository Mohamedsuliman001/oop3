import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { mockChallenges } from "../data/mockChallenges";
import { Code2 } from "lucide-react";
import { getFromStorage, STORAGE_KEYS } from "../services/storageService";

export default function ChallengesPage() {
  const [allChallenges, setAllChallenges] = useState<any[]>(mockChallenges);

  useEffect(() => {
    const added = getFromStorage<any[]>(STORAGE_KEYS.ADMIN_CHALLENGES, []);
    setAllChallenges([...mockChallenges, ...added]);
  }, []);

  const handleCopyProtection = (e: React.ClipboardEvent) => {
    e.preventDefault();
  };

  return (
    <div 
      className="max-w-6xl mx-auto space-y-6 pb-12 select-none" 
      dir="rtl"
      onCopy={handleCopyProtection}
      onContextMenu={(e) => e.preventDefault()}
    >
      <div className="flex items-center gap-3 mb-8">
        <Code2 className="w-8 h-8 text-blue-600 dark:text-blue-400" />
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-800 dark:text-slate-100">
          التحديات البرمجية
        </h1>
      </div>
      <div className="grid md:grid-cols-2 gap-6">
        {allChallenges.map((challenge) => (
          <div
            key={challenge.id}
            className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 p-6 flex flex-col hover:shadow-md transition-all duration-300 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-2 h-full bg-blue-500"></div>
            <div className="flex justify-between items-start mb-4 pr-4">
              <div>
                <span className="text-xs font-bold text-slate-500 dark:text-slate-400 mb-1 block">
                  المفهوم: {challenge.concept || "برمجة كائنية"}
                </span>
                <h3 className="text-xl font-bold text-slate-800 dark:text-slate-200">
                  {challenge.title}
                </h3>
              </div>
              <span
                className={
                  "text-xs font-bold px-3 py-1 rounded-full border shrink-0 " +
                  (challenge.difficulty === "سهل"
                    ? "bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800/50"
                    : "bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 border-amber-200 dark:border-amber-800/50")
                }
              >
                {challenge.difficulty}
              </span>
            </div>
            <p className="text-slate-600 dark:text-slate-400 text-sm mb-6 pr-4 line-clamp-2">
              {challenge.problem || challenge.description}
            </p>
            <div className="mt-auto flex flex-col sm:flex-row gap-4 pr-4">
              <Link
                to={"/challenges/" + challenge.id}
                className="flex-1 text-center bg-blue-600 text-white py-2.5 rounded-xl text-sm font-bold hover:bg-blue-700 transition"
              >
                بدء التحدي
              </Link>
              <div className="w-full sm:w-auto px-4 py-2.5 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-sm border border-slate-200 dark:border-slate-700 rounded-xl flex items-center justify-center">
                {challenge.points} نقطة
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
