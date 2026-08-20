import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { Logo } from '../brand/Logo';
import {
  LayoutDashboard,
  User as UserIcon,
  Compass,
  Map,
  BookOpen,
  Award,
  Briefcase,
  CheckSquare,
  GraduationCap,
  Trophy,
  Bell,
  Settings,
  Users,
  ShieldCheck,
  TrendingUp,
  FileText,
  Activity,
  LogOut,
  ChevronLeft,
  ChevronRight,
  UserCheck
} from 'lucide-react';

interface SidebarProps {
  currentTab: string;
  onSelectTab: (tabId: string) => void;
  collapsed: boolean;
  onToggleCollapse: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentTab,
  onSelectTab,
  collapsed,
  onToggleCollapse
}) => {
  const { activePortal, setActivePortal, user, logout } = useAuth();

  // Navigation config per portal
  const userNavItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'profile', label: 'My Profile', icon: UserIcon },
    { id: 'guidance', label: 'Career Guidance', icon: Compass },
    { id: 'roadmap', label: 'Career Roadmap', icon: Map },
    { id: 'skills', label: 'Skills & Gaps', icon: BookOpen },
    { id: 'assessments', label: 'Assessments', icon: Award },
    { id: 'jobs', label: 'Job Board', icon: Briefcase },
    { id: 'applications', label: 'Applications', icon: CheckSquare },
    { id: 'learning', label: 'Learning Resources', icon: GraduationCap },
    { id: 'achievements', label: 'Achievements', icon: Trophy },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'settings', label: 'Settings', icon: Settings }
  ];

  const hrNavItems = [
    { id: 'dashboard', label: 'Dashboard Overview', icon: LayoutDashboard },
    { id: 'jobs', label: 'Job Management', icon: Briefcase },
    { id: 'candidates', label: 'Candidate Pool', icon: Users },
    { id: 'applications', label: 'Applicant Pipeline', icon: CheckSquare },
    { id: 'interviews', label: 'Interviews', icon: UserCheck },
    { id: 'analytics', label: 'Hiring Analytics', icon: TrendingUp },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'settings', label: 'Settings', icon: Settings }
  ];

  const adminNavItems = [
    { id: 'dashboard', label: 'Platform Overview', icon: LayoutDashboard },
    { id: 'users', label: 'User Governance', icon: Users },
    { id: 'hr-approvals', label: 'HR Approvals', icon: ShieldCheck },
    { id: 'jobs', label: 'Platform Jobs', icon: Briefcase },
    { id: 'applications', label: 'Applications Log', icon: CheckSquare },
    { id: 'analytics', label: 'Platform Analytics', icon: TrendingUp },
    { id: 'reports', label: 'System Reports', icon: FileText },
    { id: 'logs', label: 'Audit Logs', icon: Activity },
    { id: 'settings', label: 'Settings', icon: Settings }
  ];

  const getNavItems = () => {
    if (activePortal === 'HR') return hrNavItems;
    if (activePortal === 'ADMIN') return adminNavItems;
    return userNavItems;
  };

  const navItems = getNavItems();

  return (
    <aside
      className={`fixed top-0 left-0 h-screen bg-white border-r border-slate-200 z-40 flex flex-col justify-between transition-all duration-300 ${
        collapsed ? 'w-20' : 'w-64'
      }`}
    >
      {/* Header & Logo */}
      <div className="p-4 border-b border-slate-100 flex items-center justify-between">
        {!collapsed ? (
          <Logo variant="full" />
        ) : (
          <Logo variant="icon" />
        )}

        <button
          onClick={onToggleCollapse}
          className="hidden md:flex items-center justify-center w-7 h-7 rounded-lg bg-slate-100 text-slate-500 hover:bg-slate-200 transition-colors"
          title={collapsed ? 'Expand Sidebar' : 'Collapse Sidebar'}
        >
          {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>
      </div>

      {/* Role Badge Indicator */}
      {!collapsed && (
        <div className="px-4 py-2 bg-slate-50 border-b border-slate-100 flex items-center justify-between text-[11px] font-semibold text-slate-500">
          <span className="uppercase tracking-wider">Active Portal</span>
          <span
            className={`px-2 py-0.5 rounded font-extrabold text-[10px] uppercase ${
              activePortal === 'USER'
                ? 'bg-indigo-100 text-indigo-700'
                : activePortal === 'HR'
                ? 'bg-amber-100 text-amber-800'
                : 'bg-rose-100 text-rose-800'
            }`}
          >
            {activePortal}
          </span>
        </div>
      )}

      {/* Navigation List */}
      <div className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onSelectTab(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all group relative ${
                isActive
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/20 font-bold'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`}
              title={collapsed ? item.label : undefined}
            >
              <Icon
                className={`w-4 h-4 shrink-0 transition-transform group-hover:scale-110 ${
                  isActive ? 'text-white' : 'text-slate-400 group-hover:text-slate-700'
                }`}
              />

              {!collapsed && <span className="truncate">{item.label}</span>}

              {/* Collapsed Tooltip */}
              {collapsed && (
                <div className="absolute left-full ml-2 px-2.5 py-1 bg-slate-900 text-white text-[11px] font-medium rounded-md shadow-lg opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity z-50 whitespace-nowrap">
                  {item.label}
                </div>
              )}
            </button>
          );
        })}
      </div>

      {/* Portal Switcher & Logout Footer */}
      <div className="p-3 border-t border-slate-100 bg-slate-50/50 space-y-2">
        {/* Switch Portal Dropdown */}
        {!collapsed && (
          <div className="mb-2">
            <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1">
              Switch Role View
            </label>
            <div className="grid grid-cols-3 gap-1 p-1 bg-slate-200/60 rounded-xl text-[10px] font-bold">
              <button
                onClick={() => setActivePortal('USER')}
                className={`py-1 rounded-lg transition-all ${
                  activePortal === 'USER' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                USER
              </button>
              <button
                onClick={() => setActivePortal('HR')}
                className={`py-1 rounded-lg transition-all ${
                  activePortal === 'HR' ? 'bg-white text-amber-700 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                HR
              </button>
              <button
                onClick={() => setActivePortal('ADMIN')}
                className={`py-1 rounded-lg transition-all ${
                  activePortal === 'ADMIN' ? 'bg-white text-rose-700 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                ADMIN
              </button>
            </div>
          </div>
        )}

        {/* User Card */}
        <div className="flex items-center justify-between p-2 rounded-xl bg-white border border-slate-200 shadow-xs">
          <div className="flex items-center gap-2 overflow-hidden">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-600 text-white font-bold text-xs flex items-center justify-center shrink-0">
              {user?.full_name?.charAt(0) || 'U'}
            </div>
            {!collapsed && (
              <div className="truncate">
                <p className="text-xs font-bold text-slate-800 truncate">{user?.full_name || 'Bhumika Nalla'}</p>
                <p className="text-[10px] text-slate-400 truncate">{user?.email || 'bhumika@student.edu'}</p>
              </div>
            )}
          </div>

          <button
            onClick={logout}
            className="text-slate-400 hover:text-rose-600 p-1.5 rounded-lg hover:bg-rose-50 transition-colors"
            title="Sign Out"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </aside>
  );
};
