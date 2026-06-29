import { Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "./contexts/AuthContext.jsx";

import MarketingLayout from "./layouts/MarketingLayout.jsx";
import AppLayout from "./layouts/AppLayout.jsx";

import Landing from "./pages/marketing/Landing.jsx";
import Careers from "./pages/marketing/Careers.jsx";
import JobPublic from "./pages/marketing/JobPublic.jsx";

import Login from "./pages/auth/Login.jsx";
import Register from "./pages/auth/Register.jsx";
import Forgot from "./pages/auth/Forgot.jsx";
import Reset from "./pages/auth/Reset.jsx";

import Dashboard from "./pages/recruiter/Dashboard.jsx";
import Jobs from "./pages/recruiter/Jobs.jsx";
import JobEditor from "./pages/recruiter/JobEditor.jsx";
import Candidates from "./pages/recruiter/Candidates.jsx";
import CandidateProfile from "./pages/recruiter/CandidateProfile.jsx";
import Pipeline from "./pages/recruiter/Pipeline.jsx";
import Interviews from "./pages/recruiter/Interviews.jsx";
import Offers from "./pages/recruiter/Offers.jsx";
import Analytics from "./pages/recruiter/Analytics.jsx";
import TalentPool from "./pages/recruiter/TalentPool.jsx";
import Notifications from "./pages/recruiter/Notifications.jsx";
import AIAssistant from "./pages/recruiter/AIAssistant.jsx";
import ResumeAnalysis from "./pages/recruiter/ResumeAnalysis.jsx";
import Settings from "./pages/recruiter/Settings.jsx";

import AdminPanel from "./pages/admin/AdminPanel.jsx";
import CandidatePortal from "./pages/candidate/Portal.jsx";

function Protected({ children, roles }) {
  const { user, loading } = useAuth();
  if (loading) return <div className="p-10 text-slate-500">Loading…</div>;
  if (!user) return <Navigate to="/login" replace />;
  if (roles && !roles.includes(user.role)) return <Navigate to="/app" replace />;
  return children;
}

export default function App() {
  return (
    <Routes>
      <Route element={<MarketingLayout />}>
        <Route path="/" element={<Landing />} />
        <Route path="/careers" element={<Careers />} />
        <Route path="/careers/:id" element={<JobPublic />} />
      </Route>

      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/forgot-password" element={<Forgot />} />
      <Route path="/reset-password" element={<Reset />} />

      <Route
        path="/app"
        element={
          <Protected>
            <AppLayout />
          </Protected>
        }
      >
        <Route index element={<Dashboard />} />
        <Route path="jobs" element={<Jobs />} />
        <Route path="jobs/new" element={<JobEditor />} />
        <Route path="jobs/:id" element={<JobEditor />} />
        <Route path="candidates" element={<Candidates />} />
        <Route path="candidates/:id" element={<CandidateProfile />} />
        <Route path="pipeline" element={<Pipeline />} />
        <Route path="interviews" element={<Interviews />} />
        <Route path="offers" element={<Offers />} />
        <Route path="analytics" element={<Analytics />} />
        <Route path="talent-pool" element={<TalentPool />} />
        <Route path="notifications" element={<Notifications />} />
        <Route path="ai-assistant" element={<AIAssistant />} />
        <Route path="resume-analysis" element={<ResumeAnalysis />} />
        <Route path="settings" element={<Settings />} />
        <Route path="admin" element={<Protected roles={["admin"]}><AdminPanel /></Protected>} />
        <Route path="me" element={<CandidatePortal />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
