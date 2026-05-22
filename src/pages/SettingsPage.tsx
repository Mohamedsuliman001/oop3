import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../services/AuthContext";
import { useLanguage } from "../services/LanguageContext";
import { User, Settings, Camera, Mail, Lock, User as UserIcon, Globe, Check, AlertCircle } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function SettingsPage() {
  const navigate = useNavigate();
  const { user, updateUser } = useAuth();
  const { t, language, setLanguage } = useLanguage();
  const [activeSection, setActiveSection] = useState<"profile" | "security" | "preferences">("profile");
  const [isSaving, setIsSaving] = useState(false);
  const [saveStatus, setSaveStatus] = useState<"idle" | "success" | "error">("idle");

  const [formData, setFormData] = useState({
    name: user?.name || "",
    email: user?.email || "",
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
    language: language,
  });

  const [avatar, setAvatar] = useState<string | null>(null);

  useEffect(() => {
    if (user) {
      setFormData(prev => ({
        ...prev,
        name: user.name,
        email: user.email
      }));
    }
  }, [user]);

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    setSaveStatus("idle");

    try {
      const result = updateUser({
        name: formData.name,
        email: formData.email,
        avatar: avatar || user?.avatar,
        language: formData.language
      });

      if (result) {
        setSaveStatus("success");
        if (user?.role === "admin") {
          setTimeout(() => navigate("/admin"), 1500);
        }
      } else {
        setSaveStatus("error");
      }
    } catch (error) {
      setSaveStatus("error");
    } finally {
      setIsSaving(false);
      setTimeout(() => setSaveStatus("idle"), 3000);
    }
  };

  const handleUpdatePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.newPassword !== formData.confirmPassword) {
      alert("كلمات المرور الجديدة غير متطابقة");
      return;
    }
    
    setIsSaving(true);
    try {
      const result = updateUser({
        password: formData.newPassword
      });

      if (result) {
        setSaveStatus("success");
        setFormData({ ...formData, currentPassword: "", newPassword: "", confirmPassword: "" });
        if (user?.role === "admin") {
          setTimeout(() => navigate("/admin"), 1500);
        }
      } else {
        setSaveStatus("error");
      }
    } catch (error) {
      setSaveStatus("error");
    } finally {
      setIsSaving(false);
      setTimeout(() => setSaveStatus("idle"), 3000);
    }
  };

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const base64 = event.target?.result as string;
        setAvatar(base64);
        // Automatically save avatar when selected
        updateUser({ avatar: base64 });
      };
      reader.readAsDataURL(e.target.files[0]);
    }
  };

  return (
    <div className="max-w-4xl mx-auto py-8 px-4">
      <div className="flex items-center gap-3 mb-8">
        <div className="p-3 bg-slate-800 rounded-2xl shadow-lg shadow-slate-200 dark:shadow-none">
          <Settings className="w-8 h-8 text-white" />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">{t("settings.title", "إعدادات الحساب")}</h1>
          <p className="text-slate-500 text-sm">{t("settings.subtitle", "تخصيص ملفك الشخصي وتفضيلات البريد الإلكتروني")}</p>
        </div>
      </div>

      <div className="grid md:grid-cols-4 gap-8">
        {/* Sidebar Navigation */}
        <div className="md:col-span-1 space-y-2">
          {[
            { id: "profile", label: t("settings.profile", "الملف الشخصي"), icon: UserIcon },
            { id: "security", label: t("settings.security", "الأمان"), icon: Lock },
            { id: "preferences", label: t("settings.preferences", "التفضيلات"), icon: Globe },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveSection(item.id as any)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                activeSection === item.id 
                  ? "bg-indigo-600 text-white shadow-lg shadow-indigo-100 dark:shadow-none" 
                  : "text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
              }`}
            >
              <item.icon className="w-5 h-5" />
              {item.label}
            </button>
          ))}
        </div>

        {/* Content Area */}
        <div className="md:col-span-3">
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm overflow-hidden">
            <AnimatePresence mode="wait">
              {activeSection === "profile" && (
                <motion.div
                  key="profile"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="p-8"
                >
                  <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6">{t("settings.personal_info", "المعلومات الشخصية")}</h2>
                  
                  {/* Avatar Upload */}
                  <div className="flex flex-col items-center mb-8">
                    <div className="relative group">
                      <div className="w-24 h-24 rounded-3xl bg-slate-100 dark:bg-slate-800 overflow-hidden flex items-center justify-center border-4 border-white dark:border-slate-900 shadow-xl transition-transform group-hover:scale-105">
                        {avatar || user?.avatar || user?.name ? (
                          (avatar || user?.avatar) ? <img src={avatar || user?.avatar} alt="Avatar" className="w-full h-full object-cover" /> : <span className="text-3xl font-bold text-slate-400">{user?.name[0]}</span>
                        ) : (
                          <UserIcon className="w-12 h-12 text-slate-300" />
                        )}
                      </div>
                      <label className="absolute -bottom-2 -right-2 p-2 bg-indigo-600 rounded-xl text-white shadow-lg cursor-pointer hover:bg-indigo-700 transition-colors">
                        <Camera className="w-4 h-4" />
                        <input type="file" className="hidden" accept="image/*" onChange={handleAvatarChange} />
                      </label>
                    </div>
                    <p className="text-xs text-slate-400 mt-4">{t("settings.avatar_tip", "اسحب وأفلت أو اضغط لتغيير الصورة")}</p>
                  </div>

                  <form onSubmit={handleUpdateProfile} className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1 flex items-center gap-2">
                        <UserIcon className="w-4 h-4" /> {t("settings.fullname", "الاسم الكامل")}
                      </label>
                      <input
                        type="text"
                        className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border-none rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1 flex items-center gap-2">
                        <Mail className="w-4 h-4" /> {t("settings.email", "البريد الإلكتروني")}
                      </label>
                      <input
                        type="email"
                        className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border-none rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      />
                    </div>
                    
                    <div className="pt-4 flex items-center gap-4">
                      <button
                        type="submit"
                        disabled={isSaving}
                        className="px-8 py-3 bg-indigo-600 text-white rounded-xl font-bold flex items-center gap-2 shadow-lg shadow-indigo-100 hover:bg-indigo-700 transition-all active:scale-95 disabled:opacity-50"
                      >
                        {isSaving ? t("settings.saving", "جاري الحفظ...") : t("settings.save", "حفظ التغييرات")}
                      </button>
                      
                      {saveStatus === "success" && (
                        <span className="text-emerald-600 text-sm font-medium flex items-center gap-1">
                          <Check className="w-4 h-4" /> {t("settings.success", "تم الحفظ بنجاح")}
                        </span>
                      )}
                      {saveStatus === "error" && (
                        <span className="text-red-500 text-sm font-medium flex items-center gap-1">
                          <AlertCircle className="w-4 h-4" /> {t("settings.error", "فشل الحفظ")}
                        </span>
                      )}
                    </div>
                  </form>
                </motion.div>
              )}

              {activeSection === "security" && (
                <motion.div
                  key="security"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="p-8"
                >
                  <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6">{t("settings.pw_title", "تغيير كلمة المرور")}</h2>
                  <form onSubmit={handleUpdatePassword} className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1 flex items-center gap-2">
                        {t("settings.pw_current", "كلمة المرور الحالية")}
                      </label>
                      <input
                        required
                        type="password"
                        className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border-none rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                        placeholder="••••••••"
                        value={formData.currentPassword}
                        onChange={(e) => setFormData({ ...formData, currentPassword: e.target.value })}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1 flex items-center gap-2">
                        {t("settings.pw_new", "كلمة المرور الجديدة")}
                      </label>
                      <input
                        required
                        type="password"
                        className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border-none rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                        placeholder="••••••••"
                        value={formData.newPassword}
                        onChange={(e) => setFormData({ ...formData, newPassword: e.target.value })}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1 flex items-center gap-2">
                        {t("settings.pw_confirm", "تأكيد كلمة المرور الجديدة")}
                      </label>
                      <input
                        required
                        type="password"
                        className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border-none rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                        placeholder="••••••••"
                        value={formData.confirmPassword}
                        onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={isSaving}
                      className="px-8 py-3 bg-indigo-600 text-white rounded-xl font-bold shadow-lg shadow-indigo-100 hover:bg-indigo-700 transition-all mt-4 disabled:opacity-50"
                    >
                      {isSaving ? t("settings.saving", "جاري التحديث...") : t("settings.pw_update", "تحديث كلمة المرور")}
                    </button>
                    {saveStatus === "success" && activeSection === "security" && (
                      <span className="text-emerald-600 text-sm font-medium flex items-center gap-1 mt-2">
                        <Check className="w-4 h-4" /> {t("settings.pw_success", "تم تحديث كلمة المرور")}
                      </span>
                    )}
                  </form>
                </motion.div>
              )}

              {activeSection === "preferences" && (
                <motion.div
                  key="preferences"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="p-8"
                >
                  <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6">{t("settings.lang_title", "اللغة والمنطقة")}</h2>
                  <div className="space-y-6">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-3 flex items-center gap-2">
                        <Globe className="w-5 h-5" /> {t("settings.lang_select", "لغة العرح الأساسية")}
                      </label>
                      <div className="grid grid-cols-2 gap-4">
                        <button
                          type="button"
                          onClick={() => {
                            setFormData({ ...formData, language: "ar" });
                            setLanguage("ar");
                          }}
                          className={`p-4 rounded-2xl border-2 transition-all flex flex-col items-center gap-2 ${
                            language === "ar" 
                              ? "border-indigo-600 bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 font-bold" 
                              : "border-slate-100 dark:border-slate-800 text-slate-500"
                          }`}
                        >
                          <span className="text-xl">🇸🇦</span>
                          <span>{t("settings.lang_ar", "العربية")}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setFormData({ ...formData, language: "en" });
                            setLanguage("en");
                          }}
                          className={`p-4 rounded-2xl border-2 transition-all flex flex-col items-center gap-2 ${
                            language === "en" 
                              ? "border-indigo-600 bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 font-bold" 
                              : "border-slate-100 dark:border-slate-800 text-slate-500"
                          }`}
                        >
                          <span className="text-xl">🇺🇸</span>
                          <span>{t("settings.lang_en", "English")}</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
