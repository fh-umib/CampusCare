
import { Navigate, Route, Routes } from 'react-router-dom';
import OpportunitiesPage from '../pages/OpportunitiesPage';
import { AuthenticatedLayout } from '../components/layout/AuthenticatedLayout';
import DashboardPage from '../pages/DashboardPage';
import ForgotPasswordPage from '../pages/ForgotPasswordPage';
import HelpRequestsPage from '../pages/HelpRequestsPage';
import LandingPage from '../pages/LandingPage';
import LoginPage from '../pages/LoginPage';
import LostFoundPage from '../pages/LostFoundPage';
import MoodCampusPage from '../pages/MoodCampusPage';
import NotFoundPage from '../pages/NotFoundPage';
import OnboardingPage from '../pages/OnboardingPage';
import PrivacyPage from '../pages/PrivacyPage';
import ProfilePage from '../pages/ProfilePage';
import RegisterPage from '../pages/RegisterPage';
import RoleEntryPage from '../pages/RoleEntryPage';
import SkillMapPage from '../pages/SkillMapPage';
import StressTrackerPage from '../pages/StressTrackerPage';
import FirstYearGuidePage from '../pages/FirstYearGuidePage';
import { ProtectedRoute } from './ProtectedRoute';
// The public museum loads in its own chunk, so the student app never downloads it.
import { MuseumRoute } from './MuseumRoute';
import AIStudyAssistantPage from '../pages/AIStudyAssistantPage';
import AuditLogsPage from '../pages/AuditLogsPage';
import AdminUsersPage from '../pages/AdminUsersPage';
import ForbiddenPage from '../pages/ForbiddenPage';
import AskPage from '../pages/AskPage';
import AnnouncementsPage from '../pages/AnnouncementsPage';
import ProfessorsPage from '../pages/ProfessorsPage';
import ClubsPage from '../pages/ClubsPage';
export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/start" element={<RoleEntryPage />} />
      <Route path="/muzeu/*" element={<MuseumRoute />} />
      <Route path="/pyet" element={<AskPage />} />
      <Route path="/njoftimet" element={<AnnouncementsPage />} />
      <Route path="/profesoret" element={<ProfessorsPage />} />
      <Route path="/klubet" element={<ClubsPage />} />
      <Route path="/njoftimet/:id" element={<AnnouncementsPage />} />
      <Route path="/udhezuesi-viti-pare" element={<FirstYearGuidePage />} />
      <Route element={<ProtectedRoute />}>
        <Route element={<AuthenticatedLayout />}>
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/opportunities" element={<OpportunitiesPage />} />
          <Route path="/opportunities/:id" element={<OpportunitiesPage />} />
          <Route path="/opportunities/:id/teams/:teamId" element={<OpportunitiesPage />} />
          <Route path="/silent-help" element={<HelpRequestsPage />} />
          <Route path="/skill-map" element={<SkillMapPage />} />
          <Route path="/skillmap" element={<SkillMapPage />} />
          <Route path="/stress-tracker" element={<StressTrackerPage />} />
          <Route path="/mood-campus" element={<MoodCampusPage />} />
          <Route path="/lost-found" element={<LostFoundPage />} />
          <Route path="/onboarding" element={<OnboardingPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/privatesia" element={<PrivacyPage />} />
          <Route element={<ProtectedRoute roles={['admin']} forbiddenElement={<ForbiddenPage />} />}><Route path="/admin/users" element={<AdminUsersPage />} /></Route>
          <Route element={<ProtectedRoute roles={['student']} />}>
            <Route path="/ai-study-assistant" element={<AIStudyAssistantPage />} />
            <Route path="/dashboard/ai-study-assistant" element={<Navigate to="/ai-study-assistant" replace />} />
          </Route>
          <Route element={<ProtectedRoute roles={['admin']} />}><Route path="/audit-logs" element={<AuditLogsPage />} /></Route>
        </Route>
      </Route>
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
