import React from 'react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, PieChart, Pie, Cell } from 'recharts';
import { TrendingUp, BarChart3, PieChart as PieIcon, Award } from 'lucide-react';

export const HRAnalyticsPage: React.FC = () => {
  const applicationTrends = [
    { month: 'Jan', count: 120 },
    { month: 'Feb', count: 180 },
    { month: 'Mar', count: 240 },
    { month: 'Apr', count: 310 },
    { month: 'May', count: 290 },
    { month: 'Jun', count: 348 }
  ];

  const sourceData = [
    { name: 'CareerPath Platform', value: 65, color: '#4F46E5' },
    { name: 'University Placement', value: 20, color: '#7C3AED' },
    { name: 'Direct Referral', value: 15, color: '#06B6D4' }
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm">
        <span className="text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-full bg-amber-100 text-amber-800">
          Recruitment Intelligence
        </span>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-jakarta mt-1">
          Hiring Analytics & Skill Demand
        </h1>
        <p className="text-xs text-slate-500 mt-0.5">
          Evaluate candidate conversion velocity, skill match metrics, and talent sourcing performance.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Trend Area Chart */}
        <div className="lg:col-span-8 bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-4">
          <h3 className="text-base font-extrabold text-slate-900 font-jakarta flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-amber-600" /> Application Volume Growth (2026)
          </h3>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={applicationTrends}>
                <XAxis dataKey="month" stroke="#64748B" fontSize={12} />
                <YAxis stroke="#64748B" fontSize={12} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#1E293B', borderRadius: '12px', color: '#FFF', fontSize: '12px' }}
                />
                <Area type="monotone" dataKey="count" stroke="#7C3AED" fill="#7C3AED" fillOpacity={0.15} strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Source Distribution */}
        <div className="lg:col-span-4 bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-4">
          <h3 className="text-base font-extrabold text-slate-900 font-jakarta flex items-center gap-2">
            <PieIcon className="w-5 h-5 text-indigo-600" /> Candidate Source Breakdown
          </h3>

          <div className="space-y-3 pt-2">
            {sourceData.map((s, idx) => (
              <div key={idx} className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 border border-slate-100 text-xs">
                <div className="flex items-center gap-2 font-bold text-slate-800">
                  <span className="w-3 h-3 rounded-full" style={{ backgroundColor: s.color }}></span>
                  {s.name}
                </div>
                <span className="font-extrabold text-slate-900">{s.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
