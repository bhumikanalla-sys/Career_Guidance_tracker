import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { UserRole, NotificationItem } from '../types';
import { api } from '../services/api';
import {
  Compass, User, ShieldCheck, Briefcase, Bell, LogOut, ChevronDown, CheckCircle2, AlertCircle, Info, Sparkles, Home
} from 'lucide-react';

export const Navbar: React.FC = () => {
  const { user, activePortal, setActivePortal, logout } = useAuth();
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);
  const [unreadCount, setUnreadCount] = useState<number>(0);
  const [showNotifications, setShowNotifications] = useState<boolean>(false);
  const [showProfileMenu, setShowProfileMenu] = useState<boolean>(false);

  useEffect(() => {
    if (user) {
      fetchNotifications();
    }
  }, [user]);

  const fetchNotifications = async () => {
    try {
      const res = await api.get('/notifications');
      if (res.data.success) {
        setNotifications(res.data.data);
        setUnreadCount(res.data.unread_count);
      }
    } catch (e) {
      // Ignore
    }
  };

  const markRead = async (id: number) => {
    try {
      await api.put(`/notifications/${id}/read`);
      setNotifications(prev => prev.map(n => n.id === id ? { ...n, is_read: true } : n));
      setUnreadCount(prev => Math.max(0, prev - 1));
    } catch (e) {
      // Ignore
    }
  };

  const getRoleBadgeColor = (role?: UserRole) => {
    switch (role) {
      case 'ADMIN': return 'bg-rose-500/20 text-rose-300 border-rose-500/30';
      case 'HR': return 'bg-amber-500/20 text-amber-300 border-amber-500/30';
      default: return 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30';
    }
  };

  return (
    <nav className="sticky top-0 z-50 bg-slate-900/90 backdrop-blur-md border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Brand Logo */}
          <div 
            onClick={() => setActivePortal('LANDING')}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-purple-600 to-emerald-500 flex items-center justify-center shadow-lg shadow-indigo-500/20 group-hover:scale-105 transition-transform">
              <Compass className="w-6 h-6 text-white animate-spin-slow" />
            </div>
            <div>
              <span className="text-lg font-bold bg-gradient-to-r from-white via-slate-200 to-indigo-300 bg-clip-text text-transparent">
                CareerPulse
              </span>
              <span className="block text-[10px] uppercase tracking-wider font-semibold text-indigo-400">
                Guidance Platform
              </span>
            </div>
          </div>

          {/* Role Portal Switcher / Navigation */}
          {user && (
            <div className="hidden md:flex items-center gap-1 bg-slate-950 p-1.5 rounded-xl border border-slate-800/80">
              <button
                onClick={() => setActivePortal('USER')}
                className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  activePortal === 'USER'
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
                }`}
              >
                <User className="w-3.5 h-3.5" />
                Student Portal
              </button>
              
              <button
                onClick={() => setActivePortal('HR')}
                disabled={user.role === 'USER'}
                title={user.role === 'USER' ? 'Requires HR role' : ''}
                className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  user.role === 'USER' ? 'opacity-40 cursor-not-allowed text-slate-500' :
                  activePortal === 'HR'
                    ? 'bg-amber-600 text-white shadow-md shadow-amber-600/30'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
                }`}
              >
                <Briefcase className="w-3.5 h-3.5" />
                HR Recruiter
              </button>

              <button
                onClick={() => setActivePortal('ADMIN')}
                disabled={user.role !== 'ADMIN'}
                title={user.role !== 'ADMIN' ? 'Requires Admin role' : ''}
                className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  user.role !== 'ADMIN' ? 'opacity-40 cursor-not-allowed text-slate-500' :
                  activePortal === 'ADMIN'
                    ? 'bg-rose-600 text-white shadow-md shadow-rose-600/30'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
                }`}
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                Admin Portal
              </button>
            </div>
          )}

          {/* Right Action Icons & User Dropdown */}
          <div className="flex items-center gap-3">

            {/* Return to Landing Home */}
            <button
              onClick={() => setActivePortal('LANDING')}
              className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              title="Overview Landing"
            >
              <Home className="w-5 h-5" />
            </button>

            {user ? (
              <>
                {/* Notifications Icon & Popover */}
                <div className="relative">
                  <button
                    onClick={() => setShowNotifications(!showNotifications)}
                    className="relative p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
                  >
                    <Bell className="w-5 h-5" />
                    {unreadCount > 0 && (
                      <span className="absolute top-1 right-1 w-4 h-4 bg-indigo-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center animate-pulse">
                        {unreadCount}
                      </span>
                    )}
                  </button>

                  {showNotifications && (
                    <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden z-50">
                      <div className="p-4 border-b border-slate-800 flex items-center justify-between">
                        <span className="font-semibold text-sm text-white">Notifications</span>
                        <span className="text-xs text-slate-400">{unreadCount} unread</span>
                      </div>
                      <div className="max-h-80 overflow-y-auto divide-y divide-slate-800/60">
                        {notifications.length === 0 ? (
                          <div className="p-6 text-center text-xs text-slate-500">
                            No notifications yet
                          </div>
                        ) : (
                          notifications.map((n) => (
                            <div
                              key={n.id}
                              onClick={() => markRead(n.id)}
                              className={`p-3.5 text-xs transition-colors cursor-pointer ${
                                n.is_read ? 'bg-slate-900/40 text-slate-400' : 'bg-indigo-950/20 text-slate-200 hover:bg-indigo-950/40'
                              }`}
                            >
                              <div className="flex items-start gap-2.5">
                                {n.type === 'success' && <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />}
                                {n.type === 'warning' && <AlertCircle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />}
                                {n.type === 'info' && <Info className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />}
                                <div className="flex-1">
                                  <p className="font-semibold text-slate-100">{n.title}</p>
                                  <p className="mt-0.5 text-slate-400 leading-relaxed">{n.message}</p>
                                  <span className="text-[10px] text-slate-500 mt-1 block">
                                    {new Date(n.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                  </span>
                                </div>
                              </div>
                            </div>
                          ))
                        )}
                      </div>
                    </div>
                  )}
                </div>

                {/* User Profile Pill Dropdown */}
                <div className="relative">
                  <button
                    onClick={() => setShowProfileMenu(!showProfileMenu)}
                    className="flex items-center gap-2.5 pl-2 pr-3 py-1.5 rounded-xl bg-slate-800/60 border border-slate-700/60 hover:bg-slate-800 transition-colors"
                  >
                    <div className="w-7 h-7 rounded-lg bg-indigo-600 text-white font-bold text-xs flex items-center justify-center">
                      {(user.full_name || user.email)[0].toUpperCase()}
                    </div>
                    <div className="text-left hidden sm:block">
                      <span className="block text-xs font-semibold text-slate-200 max-w-[100px] truncate">
                        {user.full_name || user.email.split('@')[0]}
                      </span>
                    </div>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${getRoleBadgeColor(user.role)}`}>
                      {user.role}
                    </span>
                    <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
                  </button>

                  {showProfileMenu && (
                    <div className="absolute right-0 mt-2 w-52 bg-slate-900 border border-slate-800 rounded-xl shadow-2xl p-1.5 z-50">
                      <div className="px-3 py-2 border-b border-slate-800">
                        <p className="text-xs font-medium text-white truncate">{user.email}</p>
                        <p className="text-[10px] text-indigo-400 font-semibold mt-0.5">Status: {user.status}</p>
                      </div>
                      
                      <button
                        onClick={() => {
                          setActivePortal('USER');
                          setShowProfileMenu(false);
                        }}
                        className="w-full text-left px-3 py-2 text-xs text-slate-300 hover:bg-slate-800 rounded-lg flex items-center gap-2 mt-1"
                      >
                        <User className="w-3.5 h-3.5 text-indigo-400" />
                        My Profile & Skills
                      </button>

                      <button
                        onClick={() => {
                          logout();
                          setShowProfileMenu(false);
                        }}
                        className="w-full text-left px-3 py-2 text-xs text-rose-400 hover:bg-rose-950/30 rounded-lg flex items-center gap-2 mt-1"
                      >
                        <LogOut className="w-3.5 h-3.5" />
                        Sign Out
                      </button>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setActivePortal('USER')}
                  className="px-4 py-2 rounded-xl text-xs font-semibold bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-600/30 transition-all flex items-center gap-1.5"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  Portal Demo Sign In
                </button>
              </div>
            )}

          </div>

        </div>
      </div>
    </nav>
  );
};
