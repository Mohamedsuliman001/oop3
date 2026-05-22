import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../services/AuthContext";
import Navbar from "./layout/Navbar";
import Sidebar from "./layout/Sidebar";
import { useState, useEffect } from "react";
import { getFromStorage } from "../services/storageService";
import { Ban, LogOut } from "lucide-react";

export const ProtectedRoute = ({
  allowedRoles,
}: {
  allowedRoles?: ("student" | "admin")[];
}) => {
  const { user, isAuthenticated, logout } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isSuspended, setIsSuspended] = useState(false);

  useEffect(() => {
    if (user?.role === "student") {
      const suspendedIds = getFromStorage<string[]>("oop_platform_suspended_students", []);
      if (suspendedIds.includes(user.id)) {
        setIsSuspended(true);
      }
    }
  }, [user]);

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (isSuspended) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex items-center justify-center p-6" dir="rtl">
        <div className="bg-white dark:bg-slate-900 p-12 rounded-3xl shadow-xl max-w-md w-full text-center border border-red-100 dark:border-red-900/30">
          <div className="w-20 h-20 bg-red-100 dark:bg-red-900/20 rounded-full flex items-center justify-center mx-auto mb-6 text-red-600">
            <Ban className="w-10 h-10" />
          </div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">الحساب معطل مؤقتاً</h1>
          <p className="text-slate-600 dark:text-slate-400 mb-8 leading-relaxed">
            تم تعليق حسابك من قبل الأستاذ. يرجى مراجعة الإدارة أو انتظار إعادة تفعيل الحساب لتتمكن من الوصول للمحتوى.
          </p>
          <button 
            onClick={logout}
            className="w-full py-3 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-xl font-bold hover:bg-slate-200 transition-all flex items-center justify-center gap-2"
          >
            <LogOut className="w-5 h-5" />
            تسجيل الخروج
          </button>
        </div>
      </div>
    );
  }

  if (allowedRoles && user && !allowedRoles.includes(user.role)) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="flex h-[100dvh] overflow-hidden bg-slate-50 dark:bg-slate-950 rtl transition-colors duration-300 w-full relative">
      {/* Sidebar Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 md:hidden backdrop-blur-sm"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* Main Layout */}
      <div className="flex-1 flex flex-col h-full overflow-hidden relative z-10 w-full min-w-0">
        <Navbar onMenuClick={() => setSidebarOpen(true)} />
        <main className="flex-1 overflow-x-hidden overflow-y-auto p-4 md:p-8 bg-slate-50/50 dark:bg-slate-900 transition-colors w-full">
          <div className="max-w-7xl mx-auto">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};
