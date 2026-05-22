import React, { createContext, useContext, useState, useCallback, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { AlertCircle, CheckCircle, Info, XCircle, X } from "lucide-react";

export type ToastType = "success" | "error" | "warning" | "info";

interface Toast {
  id: string;
  message: string;
  type: ToastType;
  duration?: number;
}

interface ToastContextType {
  showToast: (message: string, type?: ToastType, duration?: number) => void;
  removeToast: (id: string) => void;
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error("useToast must be used within a ToastProvider");
  }
  return context;
}

export const ToastProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const showToast = useCallback((message: string, type: ToastType = "info", duration = 4000) => {
    const id = Date.now().toString() + Math.random().toString(36).substr(2, 5);
    setToasts((prev) => [...prev, { id, message, type, duration }]);

    if (duration > 0) {
      setTimeout(() => {
        removeToast(id);
      }, duration);
    }
  }, [removeToast]);

  // Expose showToast globally to catch window.alert
  useEffect(() => {
    const originalAlert = window.alert;
    
    // Override default browser alert
    window.alert = (message?: any) => {
      const msgStr = message !== undefined ? String(message) : "";
      
      // Categorize typical alerts
      let type: ToastType = "info";
      if (msgStr.includes("عذراً") || msgStr.includes("خطأ") || msgStr.includes("غير مسموح")) {
        type = "warning";
      } else if (msgStr.includes("🎉") || msgStr.includes("بنجاح") || msgStr.includes("مكتمل")) {
        type = "success";
      }
      
      showToast(msgStr, type, 5000);
      console.log("Intercepted browser alert:", msgStr);
    };

    return () => {
      window.alert = originalAlert;
    };
  }, [showToast]);

  return (
    <ToastContext.Provider value={{ showToast, removeToast }}>
      {children}
      
      {/* Floating Toast Container */}
      <div className="fixed top-5 left-1/2 -translate-x-1/2 z-[9999] flex flex-col gap-3 w-full max-w-sm px-4 pointer-events-none" dir="rtl">
        <AnimatePresence>
          {toasts.map((toast) => {
            const isWarning = toast.type === "warning";
            const isError = toast.type === "error";
            const isSuccess = toast.type === "success";

            let icon = <Info className="w-5 h-5 text-blue-500" />;
            let bgClass = "bg-white dark:bg-slate-900 border-blue-100 dark:border-blue-900/30 text-slate-800 dark:text-slate-200";
            
            if (isSuccess) {
              icon = <CheckCircle className="w-5 h-5 text-emerald-500" />;
              bgClass = "bg-emerald-50 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-900/30 text-emerald-900 dark:text-emerald-400";
            } else if (isError) {
              icon = <XCircle className="w-5 h-5 text-rose-500" />;
              bgClass = "bg-rose-50 dark:bg-rose-950/20 border-rose-200 dark:border-rose-900/30 text-rose-900 dark:text-rose-400";
            } else if (isWarning) {
              icon = <AlertCircle className="w-5 h-5 text-amber-500" />;
              bgClass = "bg-amber-50 dark:bg-amber-950/20 border-amber-200 dark:border-amber-900/30 text-amber-900 dark:text-amber-400";
            }

            return (
              <motion.div
                key={toast.id}
                initial={{ opacity: 0, y: -20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9, y: -10 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                className={`pointer-events-auto flex items-start gap-3 p-4 rounded-2xl border shadow-lg ${bgClass} font-sans`}
              >
                <div className="shrink-0 mt-0.5">{icon}</div>
                <div className="flex-1 text-sm font-medium leading-relaxed">
                  {toast.message}
                </div>
                <button
                  onClick={() => removeToast(toast.id)}
                  className="shrink-0 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-0.5 rounded-lg transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
};
