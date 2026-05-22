import { useState, useEffect } from "react";
import { useAuth } from "../services/AuthContext";
import { getFromStorage } from "../services/storageService";
import { MessageSquare, Megaphone, Clock, User } from "lucide-react";
import { motion } from "motion/react";

export default function MessagesPage() {
  const { user } = useAuth();
  const [messages, setMessages] = useState<any[]>([]);

  useEffect(() => {
    const allMessages = getFromStorage<any[]>("oop_platform_messages", []);
    // Filter messages for this user or announcements
    const userMessages = allMessages.filter(m => 
      m.recipientId === "all" || m.recipientId === user?.id
    ).reverse(); // newest first
    setMessages(userMessages);
  }, [user]);

  return (
    <div className="max-w-4xl mx-auto py-8 px-4" dir="rtl">
      <div className="flex items-center gap-3 mb-8">
        <div className="p-3 bg-indigo-600 rounded-2xl shadow-lg shadow-indigo-100">
          <MessageSquare className="w-6 h-6 text-white" />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">الرسائل والتنبيهات</h1>
          <p className="text-slate-500 text-sm">رسائل الأستاذ والرسائل الجماعية الموجهة لك</p>
        </div>
      </div>

      <div className="space-y-4">
        {messages.length === 0 ? (
          <div className="bg-white dark:bg-slate-900 p-12 rounded-3xl border border-slate-100 dark:border-slate-800 text-center">
            <div className="w-16 h-16 bg-slate-50 dark:bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-4">
              <MessageSquare className="w-8 h-8 text-slate-300" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">لا توجد رسائل بعد</h3>
            <p className="text-slate-500">عندما يقوم الأستاذ بإرسال رسالة لك ستظهر هنا</p>
          </div>
        ) : (
          messages.map((msg, idx) => (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              key={msg.id}
              className={`p-6 rounded-2xl border transition-all ${
                msg.type === "announcement" 
                  ? "bg-indigo-50/50 dark:bg-indigo-900/10 border-indigo-100 dark:border-indigo-800/50" 
                  : "bg-white dark:bg-slate-900 border-slate-100 dark:border-slate-800"
              }`}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-xl ${
                    msg.type === "announcement" ? "bg-amber-100 text-amber-600" : "bg-blue-100 text-blue-600"
                  }`}>
                    {msg.type === "announcement" ? <Megaphone className="w-5 h-5" /> : <User className="w-5 h-5" />}
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-white">
                      {msg.type === "announcement" ? "إعلان جماعي" : "رسالة خاصة"}
                    </h4>
                    <span className="text-xs text-slate-400 flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {new Date(msg.timestamp).toLocaleString("ar-EG")}
                    </span>
                  </div>
                </div>
                <span className="text-xs font-medium text-slate-400">من: {msg.senderName}</span>
              </div>
              <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                {msg.content}
              </p>
            </motion.div>
          ))
        )}
      </div>
    </div>
  );
}
