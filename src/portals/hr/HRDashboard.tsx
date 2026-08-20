import React from 'react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Cell } from 'recharts';
import { Briefcase, Users, CheckSquare, UserCheck, TrendingUp, ArrowUpRight, Plus } from 'lucide-react';

interface HRDashboardProps {
  onNavigate: (tab: string) => void;
}

export const HRDashboard: React.FC<HRDashboardProps> = ({ onNavigate }) => {
  const funnelData = [
    { stage: 'Applications', count: 348, color: '#4F46E5' },
    { stage: 'Shortlisted', count: 96, color: '#7C3AED' },
    { stage: 'Interview', count: 38, color: '#06B6D4' },
    { stage: 'Selected', count: 14, color: '#10B981' }
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header Banner */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <span className="text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-full bg-amber-100 text-amber-800">
            Recruiter Portal
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-jakarta mt-1">
            Good Morning, Sarah 👋
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Here's your hiring overview & talent pipeline for TechCorp Innovations.
          </p>
        </div>

        <button
          onClick={() => onNavigate('job-postings')}
          className="px-4 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold shadow-md shadow-amber-600/20 transition-all flex items-center gap-1.5"
        >
          <Plus className="w-4 h-4" /> Post New Position
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="bg-white border border-slate-200 p-5 rounded-3xl shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-slate-500">Active Jobs</span>
            <p className="text-3xl font-black text-slate-900 mt-1">12</p>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-indigo-50 border border-indigo-100 text-indigo-600 flex items-center justify-center">
            <Briefcase className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white border border-slate-200 p-5 rounded-3xl shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-slate-500">Total Applications</span>
            <p className="text-3xl font-black text-slate-900 mt-1">348</p>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-purple-50 border border-purple-100 text-purple-600 flex items-center justify-center">
            <CheckSquare className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white border border-slate-200 p-5 rounded-3xl shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-slate-500">Shortlisted</span>
            <p className="text-3xl font-black text-slate-900 mt-1">46</p>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-cyan-50 border border-cyan-100 text-cyan-600 flex items-center justify-center">
            <Users className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white border border-slate-200 p-5 rounded-3xl shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-slate-500">Interviews Active</span>
            <p className="text-3xl font-black text-slate-900 mt-1">18</p>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-100 text-emerald-600 flex items-center justify-center">
            <UserCheck className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* HIRING FUNNEL CHART (RECHARTS) */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-extrabold text-slate-900 font-jakarta flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-amber-600" />
              Recruitment Conversion Funnel
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">Stage breakdown from application to final offer selection</p>
          </div>
        </div>

        <div className="h-64 w-full pt-4">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={funnelData} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
              <XAxis dataKey="stage" stroke="#64748B" fontSize={12} tickLine={false} />
              <YAxis stroke="#64748B" fontSize={12} tickLine={false} />
              <Tooltip
                contentStyle={{ backgroundColor: '#1E293B', borderRadius: '12px', border: 'none', color: '#FFF', fontSize: '12px' }}
              />
              <Bar dataKey="count" radius={[12, 12, 0, 0]}>
                {funnelData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
