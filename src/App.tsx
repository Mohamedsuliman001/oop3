import { Routes, Route } from "react-router-dom";
import { ProtectedRoute } from "./components/ProtectedRoute";

// Pages
import LandingPage from "./pages/LandingPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import StudentDashboard from "./pages/StudentDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import CodeAnalysisPage from "./pages/CodeAnalysisPage";
import LessonsPage from "./pages/LessonsPage";
import LessonDetailsPage from "./pages/LessonDetailsPage";
import ChallengesPage from "./pages/ChallengesPage";
import ChallengeDetailsPage from "./pages/ChallengeDetailsPage";
import GeminiAssistantPage from "./pages/GeminiAssistantPage";
import QuestionGeneratorPage from "./pages/QuestionGeneratorPage";
import CodeGeneratorPage from "./pages/CodeGeneratorPage";
import ProgressPage from "./pages/ProgressPage";
import StudentAnalysisPage from "./pages/StudentAnalysisPage";
import GamificationPage from "./pages/GamificationPage";
import LeaderboardPage from "./pages/LeaderboardPage";
import MessagesPage from "./pages/MessagesPage";
import SettingsPage from "./pages/SettingsPage";
import AboutProjectPage from "./pages/AboutProjectPage";
import ArchitecturePage from "./pages/ArchitecturePage";
import NotFoundPage from "./pages/NotFoundPage";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/about" element={<AboutProjectPage />} />
      <Route path="/architecture" element={<ArchitecturePage />} />

      {/* Shared Protected Routes */}
      <Route element={<ProtectedRoute allowedRoles={["student", "admin"]} />}>
        <Route path="/settings" element={<SettingsPage />} />
      </Route>

      {/* Student Routes */}
      <Route element={<ProtectedRoute allowedRoles={["student"]} />}>
        <Route path="/dashboard" element={<StudentDashboard />} />
        <Route path="/lessons" element={<LessonsPage />} />
        <Route path="/lessons/:id" element={<LessonDetailsPage />} />
        <Route path="/challenges" element={<ChallengesPage />} />
        <Route path="/challenges/:id" element={<ChallengeDetailsPage />} />
        <Route path="/gemini-assistant" element={<GeminiAssistantPage />} />
        <Route path="/question-generator" element={<QuestionGeneratorPage />} />
        <Route path="/code-generator" element={<CodeGeneratorPage />} />
        <Route path="/progress" element={<ProgressPage />} />
        <Route path="/student-analysis" element={<StudentAnalysisPage />} />
        <Route path="/gamification" element={<GamificationPage />} />
        <Route path="/leaderboard" element={<LeaderboardPage />} />
        <Route path="/messages" element={<MessagesPage />} />
      </Route>

      {/* Admin Routes */}
      <Route element={<ProtectedRoute allowedRoles={["admin"]} />}>
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin/students" element={<AdminDashboard />} />
        <Route path="/admin/lessons" element={<AdminDashboard />} />
        <Route path="/admin/challenges" element={<AdminDashboard />} />
        <Route path="/admin/notifications" element={<AdminDashboard />} />
        <Route path="/admin/code-analysis" element={<CodeAnalysisPage />} />
      </Route>

      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
