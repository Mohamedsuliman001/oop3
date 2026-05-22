import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { mockLessons } from "../data/mockLessons";
import { getFromStorage, STORAGE_KEYS } from "../services/storageService";

export default function LessonsPage() {
  const [allLessons, setAllLessons] = useState<any[]>(mockLessons);

  useEffect(() => {
    const addedLessons = getFromStorage<any[]>(STORAGE_KEYS.ADMIN_LESSONS, []);
    setAllLessons([...mockLessons, ...addedLessons]);
  }, []);

  return (
    <div 
      className="max-w-6xl mx-auto space-y-6 pb-12 select-none" 
      dir="rtl"
      onCopy={(e) => e.preventDefault()}
      onContextMenu={(e) => e.preventDefault()}
    >
      <h1 className="text-2xl sm:text-3xl font-bold text-slate-800 dark:text-slate-100 mb-8">
        الدروس التعليمية
      </h1>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {allLessons.map((lesson) => (
          <div
            key={lesson.id}
            className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 p-6 flex flex-col hover:shadow-md transition-all duration-300"
          >
            <span className="text-xs font-bold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/30 w-fit px-2 py-1 rounded-md mb-3 border border-blue-100 dark:border-blue-800/50">
              {lesson.levelName}
            </span>
            <h3 className="text-xl font-bold text-slate-800 dark:text-slate-200 mb-2">
              {lesson.title}
            </h3>
            <p className="text-slate-600 dark:text-slate-400 text-sm mb-6 flex-1 line-clamp-3">
              {lesson.description}
            </p>
            <div className="flex justify-between items-center mt-auto border-t border-slate-100 dark:border-slate-800 pt-4">
              <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                {lesson.estimatedTime || "١٠ دقائق"}
              </span>
              <span className="text-xs text-amber-600 dark:text-amber-400 font-bold bg-amber-50 dark:bg-amber-900/30 border border-amber-100 dark:border-amber-800/50 px-2 py-1 rounded-md">
                {lesson.points} نقطة
              </span>
            </div>
            <Link
              to={"/lessons/" + lesson.id}
              className="mt-4 text-center bg-slate-900 dark:bg-slate-800 text-white py-2 rounded-xl text-sm font-bold hover:bg-slate-800 dark:hover:bg-slate-700 transition-colors"
            >
              بداية الدرس
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
