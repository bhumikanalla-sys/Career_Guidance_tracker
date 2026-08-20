import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { AppLayout } from './components/layout/AppLayout';
import { LandingHub } from './portals/LandingHub';

// User Portal Pages
import { UserDashboard } from './portals/user/UserDashboard';
import { UserProfilePage } from './portals/user/UserProfilePage';
import { AICareerGuidance } from './portals/user/AICareerGuidance';
import { CareerRoadmapPage } from './portals/user/CareerRoadmapPage';
import { AssessmentsPage } from './portals/user/AssessmentsPage';
import { UserJobsPage } from './portals/user/UserJobsPage';
import { ApplicationTrackerPage } from './portals/user/ApplicationTrackerPage';
import { AchievementsPage } from './portals/user/AchievementsPage';

// HR Portal Pages
import { HRDashboard } from './portals/hr/HRDashboard';
import { HRJobManagement } from './portals/hr/HRJobManagement';
import { HRCandidatesPage } from './portals/hr/HRCandidatesPage';
import { HRAnalyticsPage } from './portals/hr/HRAnalyticsPage';

// Admin Portal Pages
import { AdminDashboard } from './portals/admin/AdminDashboard';
import { AdminUserManager } from './portals/admin/AdminUserManager';
import { AdminHRApprovals } from './portals/admin/AdminHRApprovals';
import { AdminAuditLogs } from './portals/admin/AdminAuditLogs';

const MainPortalView: React.FC = () => {
  const { user, activePortal } = useAuth();
  const [userTab, setUserTab] = useState<string>('dashboard');
  const [hrTab, setHrTab] = useState<string>('dashboard');
  const [adminTab, setAdminTab] = useState<string>('dashboard');

  if (!user || activePortal === 'LANDING') {
    return <LandingHub />;
  }

  // USER PORTAL VIEW
  if (activePortal === 'USER') {
    const getTitle = () => {
      switch (userTab) {
        case 'profile': return 'My Profile & Verified Skills';
        case 'guidance': return 'AI Career Guidance Discovery';
        case 'roadmap': return 'Interactive Career Roadmap';
        case 'skills': return 'Skill Inventory & Gap Analysis';
        case 'assessments': return 'Industry Readiness Assessments';
        case 'jobs': return 'Curated Job Marketplace';
        case 'applications': return 'Application Journey Tracker';
        case 'learning': return 'Personalized Learning Roadmap';
        case 'achievements': return 'Gamified Achievements & Badges';
        default: return 'Student Career Command Center';
      }
    };

    return (
      <AppLayout
        currentTab={userTab}
        onSelectTab={setUserTab}
        title={getTitle()}
        subtitle="Discover your path. Build your skills. Reach your career."
      >
        {userTab === 'dashboard' && <UserDashboard onNavigate={setUserTab} />}
        {userTab === 'profile' && <UserProfilePage />}
        {(userTab === 'guidance' || userTab === 'skills') && <AICareerGuidance />}
        {userTab === 'roadmap' && <CareerRoadmapPage />}
        {userTab === 'assessments' && <AssessmentsPage />}
        {userTab === 'jobs' && <UserJobsPage />}
        {userTab === 'applications' && <ApplicationTrackerPage />}
        {userTab === 'achievements' && <AchievementsPage />}
        {userTab === 'learning' && <AICareerGuidance />}
        {userTab === 'notifications' && <UserDashboard onNavigate={setUserTab} />}
        {userTab === 'settings' && <UserProfilePage />}
      </AppLayout>
    );
  }

  // HR PORTAL VIEW
  if (activePortal === 'HR') {
    const getHRTitle = () => {
      switch (hrTab) {
        case 'jobs':
        case 'job-postings': return 'Job Management Board';
        case 'candidates':
        case 'interviews': return 'Candidate Pool & AI Match Scores';
        case 'analytics': return 'Recruitment Performance Analytics';
        default: return 'HR Recruiter Dashboard Overview';
      }
    };

    return (
      <AppLayout
        currentTab={hrTab}
        onSelectTab={setHrTab}
        title={getHRTitle()}
        subtitle="Evaluate candidate matches and streamline technical recruitment."
      >
        {hrTab === 'dashboard' && <HRDashboard onNavigate={setHrTab} />}
        {(hrTab === 'jobs' || hrTab === 'job-postings') && <HRJobManagement />}
        {(hrTab === 'candidates' || hrTab === 'interviews' || hrTab === 'applications') && <HRCandidatesPage />}
        {hrTab === 'analytics' && <HRAnalyticsPage />}
        {hrTab === 'notifications' && <HRDashboard onNavigate={setHrTab} />}
        {hrTab === 'settings' && <HRDashboard onNavigate={setHrTab} />}
      </AppLayout>
    );
  }

  // ADMIN PORTAL VIEW
  if (activePortal === 'ADMIN') {
    const getAdminTitle = () => {
      switch (adminTab) {
        case 'users': return 'Platform User Governance';
        case 'hr-approvals': return 'HR Account Verification Queue';
        case 'logs': return 'Security & System Audit Logs';
        default: return 'Platform Control & Metrics';
      }
    };

    return (
      <AppLayout
        currentTab={adminTab}
        onSelectTab={setAdminTab}
        title={getAdminTitle()}
        subtitle="Platform-wide administration, HR verification, and compliance."
      >
        {adminTab === 'dashboard' && <AdminDashboard onNavigate={setAdminTab} />}
        {adminTab === 'users' && <AdminUserManager />}
        {adminTab === 'hr-approvals' && <AdminHRApprovals />}
        {adminTab === 'logs' && <AdminAuditLogs />}
        {(adminTab === 'jobs' || adminTab === 'applications' || adminTab === 'analytics' || adminTab === 'reports' || adminTab === 'settings') && (
          <AdminDashboard onNavigate={setAdminTab} />
        )}
      </AppLayout>
    );
  }

  return <LandingHub />;
};

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/*" element={<MainPortalView />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}
