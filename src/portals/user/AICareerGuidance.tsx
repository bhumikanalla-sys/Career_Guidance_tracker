import React, { useState } from 'react';
import { mockCareers, mockUserSkills } from '../../mock/mockData';
import { Career } from '../../types';
import { Search, Sparkles, Target, ArrowRight, CheckCircle2, AlertTriangle, ChevronRight, X, TrendingUp, DollarSign } from 'lucide-react';

export const AICareerGuidance: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedCareer, setSelectedCareer] = useState<Career | null>(null);

  const categories = ['All', 'Engineering', 'Data Science', 'Infrastructure', 'Design', 'Business'];

  const filteredCareers = mockCareers.filter((c) => {
    const matchesSearch = c.title.toLowerCase().includes(searchTerm.toLowerCase()) || c.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || c.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getSkillGapStatus = (userLevel: number, reqLevel: number) => {
    const diff = userLevel - reqLevel;
    if (diff >= 0) return { label: 'Strong', color: 'bg-emerald-100 text-emerald-800 border-emerald-200' };
    if (diff >= -20) return { label: 'Improving', color: 'bg-amber-100 text-amber-800 border-amber-200' };
    return { label: 'Needs Attention', color: 'bg-rose-100 text-rose-800 border-rose-200' };
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Search & Header Hero */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-10 shadow-sm space-y-6">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-bold mb-3">
            <Sparkles className="w-4 h-4 text-indigo-600" />
            AI-Driven Career Compatibility Discovery
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 font-jakarta tracking-tight">
            Find the career that fits you.
          </h1>
          <p className="text-slate-500 text-sm mt-1 leading-relaxed">
            Explore careers based on your current verified skills, college major, interest domain, and market growth outlook.
          </p>
        </div>

        {/* Search & Filter Bar */}
        <div className="flex flex-col sm:flex-row gap-4 items-center">
          <div className="relative w-full sm:flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5 pointer-events-none" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search careers by title, skills, or role..."
              className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-xs text-slate-900 focus:outline-none focus:border-indigo-600 focus:bg-white transition-all"
            />
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto pb-2 sm:pb-0">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                  selectedCategory === cat
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Career Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCareers.map((career) => (
          <div
            key={career.id}
            className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm hover:shadow-md hover:border-indigo-500 transition-all flex flex-col justify-between group"
          >
            <div>
              <div className="flex items-start justify-between mb-4">
                <span className="text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-full bg-slate-100 text-slate-700">
                  {career.category}
                </span>
                <span className="text-xs font-extrabold px-3 py-1 rounded-xl bg-indigo-50 text-indigo-700 border border-indigo-200">
                  {career.match_percentage}% Match
                </span>
              </div>

              <h3 className="text-lg font-extrabold text-slate-900 font-jakarta group-hover:text-indigo-600 transition-colors">
                {career.title}
              </h3>
              <p className="text-xs text-slate-500 mt-1 line-clamp-2 leading-relaxed">
                {career.description}
              </p>

              <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-600">
                <span className="font-semibold">{career.salary_range}</span>
                <span className="text-emerald-700 font-bold">{career.outlook}</span>
              </div>

              {/* Skills Tags */}
              <div className="mt-4 space-y-1.5">
                <span className="text-[10px] uppercase font-bold text-slate-400 block">Top Skills</span>
                <div className="flex flex-wrap gap-1.5">
                  {((career.required_skills as string[]) || []).slice(0, 4).map((skill, idx) => (
                    <span
                      key={idx}
                      className="text-[10px] font-semibold px-2 py-0.5 rounded bg-slate-100 text-slate-700"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <button
              onClick={() => setSelectedCareer(career)}
              className="w-full mt-6 py-2.5 rounded-xl bg-indigo-50 hover:bg-indigo-600 hover:text-white text-indigo-700 text-xs font-bold transition-all flex items-center justify-center gap-1.5"
            >
              Explore Career Details <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>

      {/* Detailed Career Modal with Skill Gap Visualizer */}
      {selectedCareer && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in overflow-y-auto">
          <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 max-w-2xl w-full shadow-2xl space-y-6 relative max-h-[90vh] overflow-y-auto my-8">
            <button
              onClick={() => setSelectedCareer(null)}
              className="absolute top-4 right-4 p-2 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-700"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-start justify-between pr-8">
              <div>
                <span className="text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-full bg-indigo-100 text-indigo-800">
                  {selectedCareer.category}
                </span>
                <h2 className="text-2xl font-extrabold text-slate-900 font-jakarta mt-2">
                  {selectedCareer.title}
                </h2>
              </div>
              <div className="text-right">
                <span className="text-2xl font-black text-indigo-600">{selectedCareer.match_percentage}%</span>
                <span className="block text-[10px] font-bold text-slate-400">Career Match Score</span>
              </div>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed">{selectedCareer.description}</p>

            <div className="grid grid-cols-2 gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs">
              <div>
                <span className="text-slate-400 font-semibold block">Expected Salary Range</span>
                <span className="text-slate-900 font-extrabold text-sm">{selectedCareer.salary_range}</span>
              </div>
              <div>
                <span className="text-slate-400 font-semibold block">Market Growth Outlook</span>
                <span className="text-emerald-700 font-extrabold text-sm">{selectedCareer.outlook}</span>
              </div>
            </div>

            {/* SKILL GAP VISUALIZER SECTION */}
            <div className="space-y-3 pt-2">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-extrabold text-slate-900 font-jakarta flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-indigo-600" />
                  Skill Gap Analysis (Required vs Your Level)
                </h3>
              </div>

              <div className="space-y-3 border border-slate-200 rounded-2xl p-4 bg-white">
                {[
                  { name: 'Java Programming', user: 90, req: 90 },
                  { name: 'Python Backend', user: 85, req: 80 },
                  { name: 'React Framework', user: 75, req: 85 },
                  { name: 'Docker & DevOps', user: 45, req: 70 },
                  { name: 'AWS Cloud Services', user: 35, req: 65 }
                ].map((item, idx) => {
                  const status = getSkillGapStatus(item.user, item.req);
                  return (
                    <div key={idx} className="space-y-1.5 text-xs">
                      <div className="flex items-center justify-between font-bold">
                        <span className="text-slate-800">{item.name}</span>
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] text-slate-500">Your: {item.user}% | Required: {item.req}%</span>
                          <span className={`text-[9px] font-extrabold px-2 py-0.5 rounded-full border ${status.color}`}>
                            {status.label}
                          </span>
                        </div>
                      </div>

                      {/* Stacked comparison bar */}
                      <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden relative">
                        <div
                          className="bg-indigo-600 h-2.5 rounded-full transition-all"
                          style={{ width: `${item.user}%` }}
                        ></div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setSelectedCareer(null)}
                className="flex-1 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md transition-all"
              >
                Set as Primary Target Career
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
