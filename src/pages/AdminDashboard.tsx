import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { 
  Users, 
  BookOpen, 
  Code2, 
  Activity, 
  Settings, 
  Plus, 
  Upload, 
  FileText, 
  GraduationCap, 
  CheckCircle2,
  Trophy,
  BarChart3,
  Search,
  MoreVertical,
  Trash2,
  Edit2,
  Check,
  X as CloseIcon,
  MessageSquare,
  Megaphone,
  Send,
  Clock,
  ShieldAlert,
  Home,
  Ban,
  UserX,
  UserMinus,
  CheckCircle,
  AlertTriangle
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { mockUsers } from "../data/mockUsers";
import { mockLessons } from "../data/mockLessons";
import { mockChallenges } from "../data/mockChallenges";
import { getFromStorage, saveToStorage, STORAGE_KEYS } from "../services/storageService";
import { getUserProgress } from "../services/progressService";

type AdminTab = "overview" | "students" | "lessons" | "challenges" | "notifications";

export default function AdminDashboard() {
  const location = useLocation();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<AdminTab>("overview");
  const [searchTerm, setSearchTerm] = useState("");
  
  // Messaging state
  const [isMessaging, setIsMessaging] = useState(false);
  const [messageTarget, setMessageTarget] = useState<{ id: string, name: string } | "all" | null>(null);
  const [messageContent, setMessageContent] = useState("");

  // Points Deduction State
  const [isDeducting, setIsDeducting] = useState(false);
  const [deductTarget, setDeductTarget] = useState<{ id: string, name: string } | null>(null);
  const [pointsToDeduct, setPointsToDeduct] = useState<number | "">("");

  // Set active tab from URL
  useEffect(() => {
    if (location.pathname === "/admin/lessons") setActiveTab("lessons");
    else if (location.pathname === "/admin/challenges") setActiveTab("challenges");
    else if (location.pathname === "/admin/students") setActiveTab("students");
    else if (location.pathname === "/admin/notifications") setActiveTab("notifications");
    else setActiveTab("overview");
  }, [location.pathname]);

  const handleTabChange = (tab: AdminTab) => {
    if (tab === "overview") navigate("/admin");
    else navigate(`/admin/${tab}`);
  };

  // Lessons State
  const [addedLessons, setAddedLessons] = useState<any[]>([]);
  
  // Messaging Handlers
  const handleSendMessage = () => {
    if (!messageContent.trim()) return;
    
    const messages = getFromStorage<any[]>("oop_platform_messages", []);
    const newMessage = {
      id: `msg-${Date.now()}`,
      senderId: "admin-1", // mock admin ID
      senderName: "الأستاذ",
      content: messageContent,
      timestamp: new Date().toISOString(),
      type: messageTarget === "all" ? "announcement" : "private",
      recipientId: messageTarget === "all" ? "all" : (messageTarget as any).id
    };
    
    const updatedMessages = [...messages, newMessage];
    saveToStorage("oop_platform_messages", updatedMessages);
    
    setIsMessaging(false);
    setMessageContent("");
    setMessageTarget(null);
    alert(messageTarget === "all" ? "تم إرسال الرسالة لجميع الطلاب بنجاح" : "تم إرسال الرسالة للطالب بنجاح");
  };
  const [editingLessonId, setEditingLessonId] = useState<string | null>(null);
  const [newLesson, setNewLesson] = useState({
    title: "",
    description: "",
    content: "",
    level: 1,
    levelName: "أساسيات البرمجة الكائنية",
    points: 10,
    pdfName: ""
  });

  // Challenges State
  const [addedChallenges, setAddedChallenges] = useState<any[]>([]);
  const [editingChallengeId, setEditingChallengeId] = useState<string | null>(null);
  const [newChallenge, setNewChallenge] = useState({
    title: "",
    description: "",
    difficulty: "سهل",
    points: 10,
    type: "code",
    starterCode: "",
    solution: "",
    testCases: ""
  });

  // Students State (mock deletion by storing deleted IDs)
  const [deletedStudentIds, setDeletedStudentIds] = useState<string[]>([]);
  const [suspendedStudentIds, setSuspendedStudentIds] = useState<string[]>([]);

  // Notifications State
  const [notifications, setNotifications] = useState<any[]>([]);

  useEffect(() => {
    const storedLessons = getFromStorage<any[]>(STORAGE_KEYS.ADMIN_LESSONS, []);
    setAddedLessons(storedLessons);

    const storedChallenges = getFromStorage<any[]>(STORAGE_KEYS.ADMIN_CHALLENGES, []);
    setAddedChallenges(storedChallenges);

    const storedDeletedStudents = getFromStorage<string[]>("oop_platform_deleted_students", []);
    setDeletedStudentIds(storedDeletedStudents);

    const storedSuspendedStudents = getFromStorage<string[]>("oop_platform_suspended_students", []);
    setSuspendedStudentIds(storedSuspendedStudents);

    // Initialize mock notifications if empty
    const storedNotifications = getFromStorage<any[]>("oop_platform_notifications", []);
    if (storedNotifications.length === 0) {
      const initialNotes = [
        { id: 'n1', type: 'user_reg', text: 'سجل طالب جديد: محمد علي', time: new Date(Date.now() - 1000 * 60 * 30).toISOString() },
        { id: 'n2', type: 'challenge', text: 'أكمل الطالب أحمد تحدي "تعريف الكلاسات"', time: new Date(Date.now() - 1000 * 60 * 120).toISOString() },
        { id: 'n3', type: 'badge', text: 'حصلت سارة على شارة "المبرمج المتميز"', time: new Date(Date.now() - 1000 * 60 * 300).toISOString() },
      ];
      setNotifications(initialNotes);
      saveToStorage("oop_platform_notifications", initialNotes);
    } else {
      setNotifications(storedNotifications);
    }
  }, []);

  // Lesson Handlers
  const handleAddLesson = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingLessonId) {
      const updated = addedLessons.map(l => 
        l.id === editingLessonId ? { ...l, ...newLesson } : l
      );
      setAddedLessons(updated);
      saveToStorage(STORAGE_KEYS.ADMIN_LESSONS, updated);
      setEditingLessonId(null);
      alert("تم تحديث الدرس بنجاح!");
    } else {
      const lesson = {
        ...newLesson,
        id: `l-admin-${Date.now()}`,
        difficulty: "متوسط",
        estimatedTime: "20 دقيقة"
      };
      const updated = [...addedLessons, lesson];
      setAddedLessons(updated);
      saveToStorage(STORAGE_KEYS.ADMIN_LESSONS, updated);
      alert("تم إضافة الدرس بنجاح!");
    }
    
    setNewLesson({
      title: "",
      description: "",
      content: "",
      level: 1,
      levelName: "أساسيات البرمجة الكائنية",
      points: 10,
      pdfName: ""
    });
  };

  const handleDeleteLesson = (id: string) => {
    if (id.startsWith("l-admin-")) {
      const updated = addedLessons.filter(l => l.id !== id);
      setAddedLessons(updated);
      saveToStorage(STORAGE_KEYS.ADMIN_LESSONS, updated);
    } else {
      alert("لا يمكن حذف الدروس الأساسية للنظام");
    }
  };

  const handleEditLesson = (lesson: any) => {
    if (!lesson.id.startsWith("l-admin-")) {
      alert("يمكنك فقط تعديل الدروس التي قمت بإضافتها");
      return;
    }
    setEditingLessonId(lesson.id);
    setNewLesson({
      title: lesson.title,
      description: lesson.description,
      content: lesson.content,
      level: lesson.level,
      levelName: lesson.levelName,
      points: lesson.points,
      pdfName: lesson.pdfName || ""
    });
    // Scroll to form (simplified)
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Challenge Handlers
  const handleAddChallenge = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingChallengeId) {
      const updated = addedChallenges.map(c => 
        c.id === editingChallengeId ? { ...c, ...newChallenge } : c
      );
      setAddedChallenges(updated);
      saveToStorage(STORAGE_KEYS.ADMIN_CHALLENGES, updated);
      setEditingChallengeId(null);
      alert("تم تحديث التحدي بنجاح!");
    } else {
      const challenge = {
        ...newChallenge,
        id: `c-admin-${Date.now()}`,
        completed: false
      };
      const updated = [...addedChallenges, challenge];
      setAddedChallenges(updated);
      saveToStorage(STORAGE_KEYS.ADMIN_CHALLENGES, updated);
      alert("تم إضافة التحدي بنجاح!");
    }
    
    setNewChallenge({
      title: "",
      description: "",
      difficulty: "سهل",
      points: 10,
      type: "code",
      starterCode: "",
      solution: "",
      testCases: ""
    });
  };

  const handleEditChallenge = (challenge: any) => {
    if (!challenge.id.startsWith("c-admin-")) {
      alert("يمكنك فقط تعديل التحديات التي قمت بإضافتها");
      return;
    }
    setEditingChallengeId(challenge.id);
    setNewChallenge({
      title: challenge.title,
      description: challenge.description,
      difficulty: challenge.difficulty,
      points: challenge.points,
      type: challenge.type,
      starterCode: challenge.starterCode || "",
      solution: challenge.solution || "",
      testCases: challenge.testCases || ""
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDeleteChallenge = (id: string) => {
    if (id.startsWith("c-admin-")) {
      const updated = addedChallenges.filter(c => c.id !== id);
      setAddedChallenges(updated);
      saveToStorage(STORAGE_KEYS.ADMIN_CHALLENGES, updated);
    } else {
      alert("لا يمكن حذف التحديات الأساسية للنظام");
    }
  };

  // Student Handlers
  const handleDeleteStudent = (id: string) => {
    if (confirm("هل أنت متأكد من رغبتك في حذف هذا الطالب نهائياً؟")) {
      const updated = [...deletedStudentIds, id];
      setDeletedStudentIds(updated);
      saveToStorage("oop_platform_deleted_students", updated);
    }
  };

  const handleToggleSuspend = (id: string) => {
    let updated;
    if (suspendedStudentIds.includes(id)) {
      updated = suspendedStudentIds.filter(sid => sid !== id);
      alert("تم إلغاء تعليق حساب الطالب بنجاح");
    } else {
      updated = [...suspendedStudentIds, id];
      alert("تم تعليق حساب الطالب. لن يتمكن من الدراسة الآن");
    }
    setSuspendedStudentIds(updated);
    saveToStorage("oop_platform_suspended_students", updated);
  };

  const handleDeductPoints = (studentId: string, studentName: string) => {
    setDeductTarget({ id: studentId, name: studentName });
    setPointsToDeduct("");
    setIsDeducting(true);
  };

  const confirmDeduction = () => {
    if (deductTarget === null || pointsToDeduct === "" || isNaN(Number(pointsToDeduct))) return;
    
    const points = Number(pointsToDeduct);
    if (points <= 0) {
      alert("يرجى إدخال عدد صحيح موجب");
      return;
    }

    const allProgress = getFromStorage<Record<string, any>>("user_progress_map", {});
    const studentProgress = allProgress[deductTarget.id] || { points: 0, completedLessons: [], solvedChallenges: [], unlockedBadges: [] };
    
    studentProgress.points = Math.max(0, (studentProgress.points || 0) - points);
    allProgress[deductTarget.id] = studentProgress;
    saveToStorage("user_progress_map", allProgress);
    
    alert(`تم خصم ${points} نقطة من ${deductTarget.name} بنجاح`);
    setIsDeducting(false);
    setDeductTarget(null);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setNewLesson({ ...newLesson, pdfName: e.target.files[0].name });
    }
  };

  const allLessons = [...mockLessons, ...addedLessons];
  const allChallenges = [...mockChallenges, ...addedChallenges];
  const students = mockUsers.filter(u => u.role === "student" && !deletedStudentIds.includes(u.id));

  // Calculate stats
  const studentsCount = students.length;
  const totalCompletedLessons = students.reduce((acc, student) => {
    const progress = getUserProgress(student.id);
    return acc + progress.completedLessons.length;
  }, 0);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8" dir="rtl">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-slate-800 rounded-xl">
            <Settings className="w-8 h-8 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white">لوحة تحكم الأستاذ</h1>
            <p className="text-slate-500 text-sm">إدارة المحتوى التعليمي ومتابعة تقدم الطلاب</p>
          </div>
        </div>

        {/* Tab Switcher */}
        <div className="flex bg-slate-100 dark:bg-slate-800 p-1 rounded-xl flex-wrap gap-1">
          {[
            { id: "overview", label: "نظرة عامة" },
            { id: "students", label: "الطلاب" },
            { id: "lessons", label: "إدارة الدروس" },
            { id: "challenges", label: "إدارة التحديات" },
            { id: "notifications", label: "النشاطات" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => handleTabChange(tab.id as AdminTab)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                activeTab === tab.id 
                  ? "bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm" 
                  : "text-slate-500 hover:text-slate-700 hover:bg-slate-200/50 dark:hover:bg-slate-700/50"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Messaging Modal */}
      <AnimatePresence>
        {isMessaging && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl w-full max-w-md overflow-hidden"
            >
              <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="p-2 bg-indigo-50 dark:bg-indigo-900/20 rounded-lg">
                    {messageTarget === "all" ? <Megaphone className="w-5 h-5 text-indigo-600" /> : <MessageSquare className="w-5 h-5 text-indigo-600" />}
                  </div>
                  <h3 className="font-bold text-slate-900 dark:text-white">
                    {messageTarget === "all" ? "إرسال رسالة جماعية" : `إرسال رسالة إلى ${(messageTarget as any).name}`}
                  </h3>
                </div>
                <button 
                  onClick={() => setIsMessaging(false)}
                  className="p-1 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg text-slate-400 transition-colors"
                >
                  <CloseIcon className="w-5 h-5" />
                </button>
              </div>
              <div className="p-6 space-y-4">
                <textarea
                  rows={4}
                  className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border-none rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 outline-none transition-all resize-none"
                  placeholder="اكتب رسالتك هنا..."
                  value={messageContent}
                  onChange={(e) => setMessageContent(e.target.value)}
                />
                <button
                  onClick={handleSendMessage}
                  disabled={!messageContent.trim()}
                  className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold shadow-lg shadow-indigo-100 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2"
                >
                  <Send className="w-5 h-5" />
                  إرسال الآن
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Points Deduction Modal */}
      <AnimatePresence>
        {isDeducting && deductTarget && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="glass-card rounded-[2.5rem] shadow-2xl w-full max-w-sm overflow-hidden border-2 border-white/50 dark:border-white/5"
            >
              <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="p-2 bg-rose-50 dark:bg-rose-900/20 rounded-xl font-bold">
                    <UserMinus className="w-5 h-5 text-rose-600" />
                  </div>
                  <h3 className="font-bold text-slate-900 dark:text-white">
                    خصم نقاط من {deductTarget.name}
                  </h3>
                </div>
                <button 
                  onClick={() => setIsDeducting(false)}
                  className="p-1 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg text-slate-400 transition-colors"
                >
                  <CloseIcon className="w-5 h-5" />
                </button>
              </div>
              <div className="p-8 space-y-6">
                <div>
                  <label className="block text-sm font-bold text-slate-500 mb-2">عدد النقاط المراد سحبها</label>
                  <input
                    type="number"
                    min="1"
                    className="w-full px-6 py-4 bg-slate-50 dark:bg-slate-800 border-2 border-transparent focus:border-rose-500 rounded-2xl text-2xl font-bold text-center outline-none transition-all"
                    placeholder="0"
                    value={pointsToDeduct}
                    onChange={(e) => setPointsToDeduct(e.target.value === "" ? "" : parseInt(e.target.value))}
                  />
                </div>
                <div className="flex gap-3">
                  <button
                    onClick={() => setIsDeducting(false)}
                    className="flex-1 py-3 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 rounded-xl font-bold hover:bg-slate-200 transition-all"
                  >
                    إلغاء
                  </button>
                  <button
                    onClick={confirmDeduction}
                    disabled={!pointsToDeduct || pointsToDeduct <= 0}
                    className="flex-1 py-3 bg-rose-600 hover:bg-rose-700 text-white rounded-xl font-bold shadow-lg shadow-rose-200 dark:shadow-none disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                  >
                    تم الخصم
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <AnimatePresence mode="wait">
        {activeTab === "overview" && (
          <motion.div
            key="overview"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-8"
          >
            {/* Stats Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { title: "إجمالي الطلاب", val: studentsCount, icon: Users, color: "blue", tab: "students", bg: "bg-blue-500/10", text: "text-blue-600" },
            { title: "النشاطات الجديدة", val: (notifications || []).length, icon: Activity, color: "rose", tab: "notifications", bg: "bg-rose-500/10", text: "text-rose-600" },
            { title: "الواحدات المنجزة", val: totalCompletedLessons, icon: GraduationCap, color: "emerald", tab: "overview", bg: "bg-emerald-500/10", text: "text-emerald-600" },
            { title: "تحويل التحديات", val: allChallenges.length, icon: Code2, color: "amber", tab: "challenges", bg: "bg-amber-500/10", text: "text-amber-600" },
          ].map((stat) => (
            <button 
              key={stat.title} 
              onClick={() => handleTabChange(stat.tab as AdminTab)}
              className="bg-white dark:bg-slate-900 p-6 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 dark:border-slate-800 flex items-center gap-4 transition-all hover:translate-y-[-4px] hover:shadow-xl text-right w-full group"
            >
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${stat.bg} transition-transform group-hover:scale-110`}>
                <stat.icon className={`w-7 h-7 ${stat.text}`} />
              </div>
              <div>
                <h3 className="text-slate-500 dark:text-slate-400 text-sm font-medium">{stat.title}</h3>
                <p className="text-2xl font-bold text-slate-900 dark:text-white">{stat.val}</p>
              </div>
            </button>
          ))}
            </div>

            {/* AI Analysis Promotion */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="relative overflow-hidden bg-gradient-to-r from-indigo-600 to-violet-700 rounded-3xl p-8 text-white shadow-xl shadow-indigo-200 dark:shadow-none"
            >
              <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="text-center md:text-right">
                  <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/20 rounded-full text-xs font-bold mb-4 backdrop-blur-sm">
                    <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
                    ميزة جديدة مدعومة بالذكاء الاصطناعي
                  </div>
                  <h2 className="text-2xl md:text-3xl font-bold mb-2">محلل كود الطلاب (AI)</h2>
                  <p className="text-indigo-100 max-w-xl">
                    استخدم الذكاء الاصطناعي للكشف عن الانتحال، مراجعة كود الطالب، وتقديم تقارير أداء ذكية لطلابك بشكل آلي وفوري.
                  </p>
                </div>
                <button 
                  onClick={() => navigate("/admin/code-analysis")}
                  className="px-8 py-4 bg-white text-indigo-600 rounded-2xl font-bold hover:bg-indigo-50 transition-all shadow-lg flex items-center gap-2"
                >
                  <ShieldAlert className="w-5 h-5" />
                  ابدأ التحليل الآن
                </button>
              </div>
              {/* Background Decoration */}
              <div className="absolute top-[-20%] right-[-10%] w-64 h-64 bg-white/10 rounded-full blur-3xl" />
              <div className="absolute bottom-[-20%] left-[-10%] w-64 h-64 bg-indigo-400/20 rounded-full blur-3xl" />
            </motion.div>

            {/* Live Demo Notification Broadcaster */}
            <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 p-6">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-2">
                <Megaphone className="w-5 h-5 text-indigo-500 animate-bounce" />
                بوابة بث الإعلانات والتنبيهات الفورية (تفاعل الأستاذ والطلاب)
              </h2>
              <p className="text-xs text-slate-500 mb-4">إنشاء وبث تنبيهات فورية تظهر مباشرة في قائمة التنبيهات والنشاطات الأكاديمية لجميع المستخدمين.</p>
              
              <div className="flex flex-col sm:flex-row gap-4 items-end">
                <div className="flex-1 w-full scale-100">
                  <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 mb-1">نص التنبيه المراد بثه</label>
                  <input 
                    id="demo-notif-text"
                    type="text"
                    defaultValue="🔴 إعلان هام: تم تمديد فترة تسليم التحدي البرمجي لدرس التغليف (Encapsulation) حتى مساء الغد لجميع الطلاب."
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                  />
                </div>
                <div className="w-full sm:w-48 shrink-0">
                  <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 mb-1">نوع التنبيه</label>
                  <select 
                    id="demo-notif-type"
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                  >
                    <option value="user_reg">سجل طالب جديد (تسجيل)</option>
                    <option value="challenge">تسليم تحدي برمي (تحديات)</option>
                    <option value="badge">شارة وإنجاز طالب (أكاديمي)</option>
                  </select>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    const textVal = (document.getElementById("demo-notif-text") as HTMLInputElement)?.value || "";
                    const typeVal = (document.getElementById("demo-notif-type") as HTMLSelectElement)?.value || "user_reg";
                    if (!textVal.trim()) return;
                    
                    const stored = getFromStorage<any[]>("oop_platform_notifications", []);
                    const newNote = {
                      id: `demo-${Date.now()}`,
                      type: typeVal,
                      text: textVal,
                      time: new Date().toISOString()
                    };
                    
                    const updated = [newNote, ...stored];
                    setNotifications(updated);
                    saveToStorage("oop_platform_notifications", updated);
                    alert("🎉 تم إرسال وتخزين التنبيه الفوري بنجاح! سيظهر التنبيه الجديد في لوحة الطلاب وفي قائمة النشاطات.");
                  }}
                  className="w-full sm:w-auto px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 active:scale-[0.98] text-white font-bold rounded-xl text-sm transition-all flex items-center justify-center gap-2 group shadow-sm"
                >
                  <Send className="w-4 h-4 transition-transform group-hover:translate-x-[-2px]" />
                  بث التنبيه الفوري
                </button>
              </div>
            </div>

            <div className="grid lg:grid-cols-2 gap-8">
              {/* Recent Lessons */}
              <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <BookOpen className="w-5 h-5 text-indigo-500" />
                    آخر الدروس المضافة
                  </h2>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-right">
                    <thead>
                      <tr className="border-b border-slate-50 dark:border-slate-800">
                        <th className="pb-3 text-slate-400 font-medium text-sm">الدرس</th>
                        <th className="pb-3 text-slate-400 font-medium text-sm">المستوى</th>
                        <th className="pb-3 text-slate-400 font-medium text-sm">النقاط</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50 dark:divide-slate-800">
                      {allLessons.slice(-4).reverse().map((l) => (
                        <tr key={l.id} className="group hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                          <td className="py-4 font-medium text-slate-800 dark:text-slate-200">{l.title}</td>
                          <td className="py-4 text-slate-500 text-sm">{l.levelName}</td>
                          <td className="py-4 text-amber-600 font-bold">{l.points}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Student Activity Summary */}
              <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <Activity className="w-5 h-5 text-emerald-500" />
                    نشاط الطلاب الأخير
                  </h2>
                </div>
                <div className="space-y-4">
                  {students.slice(0, 4).map((student) => {
                    const progress = getUserProgress(student.id);
                    return (
                      <div key={student.id} className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center font-bold text-slate-600">
                            {student.name[0]}
                          </div>
                          <div>
                            <p className="font-medium text-slate-800 dark:text-slate-200">{student.name}</p>
                            <p className="text-xs text-slate-500">{student.email}</p>
                          </div>
                        </div>
                        <div className="text-left">
                          <p className="text-sm font-bold text-indigo-600">{progress.points} نقطة</p>
                          <p className="text-xs text-slate-400">{progress.completedLessons.length} دروس منجزة</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {activeTab === "students" && (
          <motion.div
            key="students"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="space-y-6"
          >
            <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 overflow-hidden">
              <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h2 className="text-xl font-bold text-slate-900 dark:text-white">قائمة الطلاب ومستويات التقدم</h2>
                  <p className="text-slate-500 text-sm">متابعة دقيقة لأداء كل طالب في المادة</p>
                </div>
                <div className="flex items-center gap-3">
                  <button 
                    onClick={() => {
                      setMessageTarget("all");
                      setIsMessaging(true);
                    }}
                    className="flex items-center gap-2 px-4 py-2 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 rounded-xl text-sm font-bold hover:bg-indigo-100 dark:hover:bg-indigo-900/50 transition-all shadow-sm"
                  >
                    <Megaphone className="w-4 h-4" />
                    رسالة جماعية
                  </button>
                  <div className="relative group">
                    <button className="flex items-center gap-2 px-4 py-2 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-xl text-sm font-medium hover:bg-slate-200 transition-all">
                      <Users className="w-4 h-4" />
                      اختيار سريع لطالب
                    </button>
                    <div className="absolute top-full right-0 mt-2 w-48 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-xl shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-20 max-h-64 overflow-y-auto">
                      {students.map(s => (
                        <button 
                          key={s.id}
                          onClick={() => setSearchTerm(s.name)}
                          className="w-full text-right px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                        >
                          {s.name}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="relative">
                    <Search className="w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="text"
                      placeholder="بحث عن طالب..."
                      className="pr-10 pl-4 py-2 bg-slate-50 dark:bg-slate-800 border-none rounded-xl text-sm focus:ring-2 focus:ring-slate-400 outline-none w-full md:w-64"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                  </div>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-right">
                  <thead>
                    <tr className="bg-slate-50 dark:bg-slate-800/50 text-slate-500 text-sm">
                      <th className="px-6 py-4 font-medium">اسم الطالب</th>
                      <th className="px-6 py-4 font-medium text-center">الحالة</th>
                      <th className="px-6 py-4 font-medium text-center">الواحدات المنجزة</th>
                      <th className="px-6 py-4 font-medium text-center">إجمالي النقاط</th>
                      <th className="px-6 py-4 font-medium text-left whitespace-nowrap">الإجراءات</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {students
                      .filter(s => s.name.includes(searchTerm))
                      .map((student) => {
                        const progress = getUserProgress(student.id);
                        const isSuspended = suspendedStudentIds.includes(student.id);
                        return (
                          <tr key={student.id} className={`hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors ${isSuspended ? 'bg-slate-50/50 grayscale-[0.8]' : ''}`}>
                            <td className="px-6 py-4">
                              <div className="flex items-center gap-3">
                                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg ${isSuspended ? 'bg-slate-300 dark:bg-slate-700 text-slate-500' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'}`}>
                                  {student.name[0]}
                                </div>
                                <div className={isSuspended ? 'opacity-60' : ''}>
                                  <p className="font-semibold text-slate-900 dark:text-slate-100">{student.name}</p>
                                  <p className="text-xs text-slate-500">{student.email}</p>
                                </div>
                              </div>
                            </td>
                            <td className="px-6 py-4 text-center">
                              {isSuspended ? (
                                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400">
                                  <Ban className="w-3 h-3" />
                                  متوقف
                                </span>
                              ) : (
                                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400">
                                  <CheckCircle className="w-3 h-3" />
                                  نشط
                                </span>
                              )}
                            </td>
                            <td className="px-6 py-4 text-center">
                              <div className="flex items-center justify-center gap-2">
                                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                                <span className="font-bold text-slate-700 dark:text-slate-300">{progress.completedLessons.length} دروس</span>
                              </div>
                            </td>
                            <td className="px-6 py-4 text-center">
                              <span className="px-3 py-1 bg-blue-50 dark:bg-blue-900/20 text-blue-600 rounded-full text-xs font-bold">
                                {progress.points} نقطة
                              </span>
                            </td>
                            <td className="px-6 py-4 text-left">
                              <div className="flex items-center justify-start gap-1 max-w-fit pointer-events-auto">
                                <button 
                                  onClick={() => handleToggleSuspend(student.id)}
                                  className={`p-2 transition-colors rounded-lg ${isSuspended ? 'text-emerald-500 hover:bg-emerald-50 dark:hover:bg-emerald-900/10' : 'text-amber-500 hover:bg-amber-50 dark:hover:bg-amber-900/10'}`}
                                  title={isSuspended ? "إلغاء التوقف" : "إيقاف الطالب"}
                                >
                                  {isSuspended ? <CheckCircle className="w-5 h-5" /> : <Ban className="w-5 h-5" />}
                                </button>
                                <button 
                                  onClick={() => handleDeductPoints(student.id, student.name)}
                                  className="p-2 text-rose-400 hover:text-rose-600 transition-colors rounded-lg hover:bg-rose-50 dark:hover:bg-rose-900/10"
                                  title="خصم نقاط"
                                >
                                  <UserMinus className="w-5 h-5" />
                                </button>
                                <button 
                                  onClick={() => {
                                    setMessageTarget({ id: student.id, name: student.name });
                                    setIsMessaging(true);
                                  }}
                                  className="p-2 text-slate-400 hover:text-indigo-600 transition-colors rounded-lg hover:bg-indigo-50 dark:hover:bg-indigo-900/10"
                                  title="مراسلة الطالب"
                                >
                                  <MessageSquare className="w-5 h-5" />
                                </button>
                                <button 
                                  onClick={() => handleDeleteStudent(student.id)}
                                  className="p-2 text-slate-400 hover:text-red-500 transition-colors rounded-lg hover:bg-red-50 dark:hover:bg-red-900/10"
                                  title="حذف الطالب"
                                >
                                  <UserX className="w-5 h-5" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                  </tbody>
                </table>
              </div>
            </div>
          </motion.div>
        )}

        {activeTab === "lessons" && (
          <motion.div
            key="lessons"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="grid lg:grid-cols-3 gap-8"
          >
            {/* Add/Edit Lesson Form */}
            <div className="lg:col-span-1 space-y-6">
              <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 sticky top-8">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    {editingLessonId ? <Edit2 className="w-5 h-5 text-amber-500" /> : <Plus className="w-5 h-5 text-indigo-500" />}
                    {editingLessonId ? "تعديل الدرس" : "إضافة درس جديد"}
                  </h3>
                  {editingLessonId && (
                    <button 
                      onClick={() => {
                        setEditingLessonId(null);
                        setNewLesson({ title: "", description: "", content: "", level: 1, levelName: "أساسيات البرمجة الكائنية", points: 10, pdfName: "" });
                      }}
                      className="text-slate-400 hover:text-slate-600"
                    >
                      إلغاء التعديل
                    </button>
                  )}
                </div>
                <form onSubmit={handleAddLesson} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">اسم الدرس</label>
                    <input
                      required
                      type="text"
                      className="w-full px-4 py-2 bg-slate-50 dark:bg-slate-800 border-none rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                      placeholder="مثال: الوراثة في C++"
                      value={newLesson.title}
                      onChange={(e) => setNewLesson({ ...newLesson, title: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">وصف مختصر</label>
                    <textarea
                      required
                      rows={2}
                      className="w-full px-4 py-2 bg-slate-50 dark:bg-slate-800 border-none rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 outline-none transition-all resize-none"
                      placeholder="اشرح باختصار ماذا سيتعلم الطالب..."
                      value={newLesson.description}
                      onChange={(e) => setNewLesson({ ...newLesson, description: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">شرح المادة (نصي)</label>
                    <textarea
                      required
                      rows={5}
                      className="w-full px-4 py-2 bg-slate-50 dark:bg-slate-800 border-none rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 outline-none transition-all resize-none font-mono"
                      placeholder="اكتب شرح الدرس هنا..."
                      value={newLesson.content}
                      onChange={(e) => setNewLesson({ ...newLesson, content: e.target.value })}
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">النقاط المستحقة</label>
                    <input
                      type="number"
                      className="w-full px-4 py-2 bg-slate-50 dark:bg-slate-800 border-none rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                      value={newLesson.points}
                      onChange={(e) => setNewLesson({ ...newLesson, points: parseInt(e.target.value) })}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">المستوى</label>
                    <select
                      className="w-full px-4 py-2 bg-slate-50 dark:bg-slate-800 border-none rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                      value={newLesson.level}
                      onChange={(e) => setNewLesson({ ...newLesson, level: parseInt(e.target.value) })}
                    >
                      <option value={1}>المستوى الأول</option>
                      <option value={2}>المستوى الثاني</option>
                      <option value={3}>المستوى الثالث</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">رفع ملف الشرح (PDF)</label>
                    <div className="relative group">
                      <input
                        type="file"
                        accept=".pdf"
                        onChange={handleFileChange}
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                      />
                      <div className={`p-4 border-2 border-dashed rounded-xl flex flex-col items-center justify-center transition-all ${
                        newLesson.pdfName 
                        ? "border-emerald-500 bg-emerald-50 dark:bg-emerald-900/10" 
                        : "border-slate-200 dark:border-slate-700 hover:border-indigo-400"
                      }`}>
                        {newLesson.pdfName ? (
                          <>
                            <FileText className="w-8 h-8 text-emerald-500 mb-2" />
                            <p className="text-xs text-emerald-600 font-medium truncate max-w-full px-2">{newLesson.pdfName}</p>
                          </>
                        ) : (
                          <>
                            <Upload className="w-8 h-8 text-slate-400 mb-2 group-hover:text-indigo-500" />
                            <p className="text-xs text-slate-500 text-center">اضغط لرفع الملف أو اسحب وأفلت</p>
                          </>
                        )}
                      </div>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className={`w-full py-3 text-white rounded-xl font-bold shadow-lg transition-all active:scale-95 flex items-center justify-center gap-2 ${
                      editingLessonId ? "bg-amber-600 hover:bg-amber-700 shadow-amber-200" : "bg-indigo-600 hover:bg-indigo-700 shadow-indigo-200"
                    }`}
                  >
                    {editingLessonId ? <Check className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                    {editingLessonId ? "حفظ التعديلات" : "حفظ الدرس ونشره"}
                  </button>
                </form>
              </div>
            </div>

            {/* Lessons List Management */}
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 p-6">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-6">الدروس الحالية ({allLessons.length})</h3>
                <div className="space-y-4">
                  {allLessons.slice().reverse().map((lesson) => (
                    <div key={lesson.id} className="p-4 border border-slate-100 dark:border-slate-800 rounded-2xl hover:border-indigo-200 dark:hover:border-indigo-800 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="flex items-start gap-4">
                        <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded-xl shrink-0">
                          <BookOpen className="w-6 h-6 text-indigo-500" />
                        </div>
                        <div>
                          <h4 className="font-bold text-slate-900 dark:text-white">{lesson.title}</h4>
                          <p className="text-sm text-slate-500 line-clamp-1">{lesson.description}</p>
                          <div className="flex items-center gap-4 mt-2 flex-wrap">
                            <span className="text-xs px-2 py-0.5 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 rounded">المستوى {lesson.level}</span>
                            <span className="text-xs text-slate-400 flex items-center gap-1">
                              <Activity className="w-3 h-3" />
                              {lesson.difficulty || "متوسط"}
                            </span>
                            {lesson.pdfName && (
                              <span className="text-xs text-emerald-600 flex items-center gap-1 font-medium">
                                <FileText className="w-3 h-3" />
                                ملف متوفر
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <button 
                          onClick={() => handleEditLesson(lesson)}
                          className="p-2 hover:bg-amber-50 dark:hover:bg-amber-900/20 rounded-lg text-slate-400 hover:text-amber-600 transition-colors"
                        >
                          <Edit2 className="w-5 h-5" />
                        </button>
                        <button 
                          onClick={() => handleDeleteLesson(lesson.id)}
                          className="p-2 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg text-slate-400 hover:text-red-500 transition-colors"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {activeTab === "challenges" && (
          <motion.div
            key="challenges"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="grid lg:grid-cols-3 gap-8"
          >
            {/* Challenge Form */}
            <div className="lg:col-span-1">
              <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 sticky top-8">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    {editingChallengeId ? <Edit2 className="w-5 h-5 text-amber-500" /> : <Plus className="w-5 h-5 text-emerald-500" />}
                    {editingChallengeId ? "تعديل التحدي" : "إضافة تحدي جديد"}
                  </h3>
                </div>
                <form onSubmit={handleAddChallenge} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">عنوان التحدي</label>
                    <input
                      required
                      type="text"
                      className="w-full px-4 py-2 bg-slate-50 dark:bg-slate-800 border-none rounded-xl text-sm focus:ring-2 focus:ring-emerald-500 outline-none transition-all"
                      placeholder="مثال: تعريف كائن جديد"
                      value={newChallenge.title}
                      onChange={(e) => setNewChallenge({ ...newChallenge, title: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">وصف التحدي والمطلوب</label>
                    <textarea
                      required
                      rows={3}
                      className="w-full px-4 py-2 bg-slate-50 dark:bg-slate-800 border-none rounded-xl text-sm focus:ring-2 focus:ring-emerald-500 outline-none transition-all resize-none"
                      placeholder="اشرح المطلوب من الطالب برمجياً..."
                      value={newChallenge.description}
                      onChange={(e) => setNewChallenge({ ...newChallenge, description: e.target.value })}
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">الصعوبة</label>
                      <select
                        className="w-full px-4 py-2 bg-slate-50 dark:bg-slate-800 border-none rounded-xl text-sm focus:ring-2 focus:ring-emerald-500 outline-none transition-all"
                        value={newChallenge.difficulty}
                        onChange={(e) => setNewChallenge({ ...newChallenge, difficulty: e.target.value })}
                      >
                        <option value="سهل">سهل</option>
                        <option value="متوسط">متوسط</option>
                        <option value="صعب">صعب</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">النقاط</label>
                      <input
                        type="number"
                        className="w-full px-4 py-2 bg-slate-50 dark:bg-slate-800 border-none rounded-xl text-sm focus:ring-2 focus:ring-emerald-500 outline-none transition-all"
                        value={newChallenge.points}
                        onChange={(e) => setNewChallenge({ ...newChallenge, points: parseInt(e.target.value) })}
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">الكود الابتدائي (Starter Code)</label>
                    <textarea
                      rows={4}
                      className="w-full px-4 py-2 bg-slate-50 dark:bg-slate-800 border-none rounded-xl text-sm focus:ring-2 focus:ring-emerald-500 outline-none transition-all font-mono text-left"
                      dir="ltr"
                      placeholder="#include <iostream>..."
                      value={newChallenge.starterCode}
                      onChange={(e) => setNewChallenge({ ...newChallenge, starterCode: e.target.value })}
                    />
                  </div>
                  <button
                    type="submit"
                    className={`w-full py-3 text-white rounded-xl font-bold shadow-lg transition-all active:scale-95 flex items-center justify-center gap-2 ${
                      editingChallengeId ? "bg-amber-600" : "bg-emerald-600 shadow-emerald-200"
                    }`}
                  >
                    {editingChallengeId ? "تحديث التحدي" : "نشر التحدي للطلاب"}
                  </button>
                </form>
              </div>
            </div>

            {/* List */}
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 p-6">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-6">التحديات الحالية ({allChallenges.length})</h3>
                <div className="grid gap-4">
                  {allChallenges.slice().reverse().map((challenge) => (
                    <div key={challenge.id} className="p-4 border border-slate-100 dark:border-slate-800 rounded-2xl hover:border-emerald-200 transition-all flex items-center justify-between gap-4">
                      <div className="flex items-start gap-4">
                        <div className="p-3 bg-emerald-50 dark:bg-emerald-900/20 rounded-xl">
                          <Code2 className="w-6 h-6 text-emerald-600" />
                        </div>
                        <div>
                          <h4 className="font-bold text-slate-900 dark:text-white">{challenge.title}</h4>
                          <div className="flex items-center gap-3 mt-1">
                            <span className={`text-xs font-bold ${
                              challenge.difficulty === "سهل" ? "text-emerald-500" : challenge.difficulty === "صعب" ? "text-red-500" : "text-amber-500"
                            }`}>
                              {challenge.difficulty}
                            </span>
                            <span className="text-xs text-slate-400">•</span>
                            <span className="text-xs text-indigo-600 font-bold">{challenge.points} نقطة</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <button 
                          onClick={() => handleEditChallenge(challenge)}
                          className="p-2 text-slate-400 hover:text-amber-600 transition-colors"
                        >
                          <Edit2 className="w-5 h-5" />
                        </button>
                        <button 
                          onClick={() => handleDeleteChallenge(challenge.id)}
                          className="p-2 text-slate-400 hover:text-red-500 transition-colors"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {activeTab === "notifications" && (
          <motion.div
            key="notifications"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-6"
          >
            <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 p-8 text-center sm:text-right">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 dark:text-white">تنبيهات النظام والنشاطات</h2>
                  <p className="text-slate-500">متابعة فورية لكل ما يخص الطلاب والمنصة</p>
                </div>
                <button 
                  onClick={() => {
                    setNotifications([]);
                    saveToStorage("oop_platform_notifications", []);
                  }}
                  className="px-4 py-2 text-sm text-red-500 hover:bg-red-50 dark:hover:bg-red-900/10 rounded-xl transition-all"
                >
                  مسح جميع التنبيهات
                </button>
              </div>

              <div className="grid gap-4 max-w-3xl mx-auto">
                {(!notifications || notifications.length === 0) ? (
                  <div className="py-20 text-center">
                    <Activity className="w-16 h-16 text-slate-200 mx-auto mb-4" />
                    <h3 className="text-lg font-bold text-slate-400">لا توجد تنبيهات جديدة</h3>
                  </div>
                ) : (
                  (notifications || []).map((note) => {
                    const date = note.time ? new Date(note.time) : null;
                    const isValidDate = date && !isNaN(date.getTime());
                    
                    return (
                      <div key={note.id} className="flex items-start gap-4 p-5 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-100 dark:border-slate-700/50 transition-all hover:border-indigo-200">
                        <div className={`p-3 rounded-xl shrink-0 ${
                          note.type === 'user_reg' ? 'bg-blue-100 text-blue-600' : 
                          note.type === 'challenge' ? 'bg-emerald-100 text-emerald-600' : 'bg-amber-100 text-amber-600'
                        }`}>
                          {note.type === 'user_reg' ? <Users className="w-6 h-6" /> : 
                           note.type === 'challenge' ? <CheckCircle2 className="w-6 h-6" /> : <Trophy className="w-6 h-6" />}
                        </div>
                        <div className="flex-1 text-right">
                          <p className="font-bold text-slate-900 dark:text-white mb-1">{note.text}</p>
                          <div className="flex items-center gap-2 text-xs text-slate-500">
                            <Clock className="w-3 h-3" />
                            <span>{isValidDate ? date.toLocaleString('ar-EG') : 'غير معروف'}</span>
                          </div>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

