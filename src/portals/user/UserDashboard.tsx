import React, { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { api } from '../../services/api';
import { UserProfile, Application, Assessment, Skill } from '../../types';
import {
  Sparkles,
  Target,
  Award,
  BookOpen,
  Briefcase,
  CheckCircle2,
  TrendingUp,
  ArrowRight,
  Clock,
  ChevronRight,
  Flame,
  CheckSquare,
  Activity,
  Layers
} from 'lucide-react';

interface UserDashboardProps {
  onNavigate: (tab: string) => void;
}

export const UserDashboard: React.FC<UserDashboardProps> = ({ onNavigate }) => {
  const { user } = useAuth();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [userSkills, setUserSkills] = useState<Skill[]>([]);
  const [recommendations, setRecommendations] = useState<any>(null);
  const [applications, setApplications] = useState<Application[]>([]);
  const [assessments, setAssessments] = useState<Assessment[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      setLoading(true);
      const [profRes, recRes, appRes, assRes] = await Promise.all([
        api.get('/users/me/profile'),
        api.get('/recommendations'),
        api.get('/applications/my'),
        api.get('/assessments')
      ]);

      if (profRes.data.success) {
        setProfile(profRes.data.data.profile);
        setUserSkills(profRes.data.data.skills || []);
      }
      if (recRes.data.success) {
        setRecommendations(recRes.data.data);
      }
      if (appRes.data.success) {
        setApplications(appRes.data.data || []);
      }
      if (assRes.data.success) {
        setAssessments(assRes.data.data || []);
      }
    } catch (e) {
      console.error(e);
    } fontFinally: {
      setLoading(false);
    }
  };

  const primaryCareer = recommendations?.primary_recommendation;

  const journeySteps = [
    { title: 'Profile Complete', status: 'completed', desc: '92% completed' },
    { title: 'Skills Verified', status: 'completed', desc: '8 Skills added' },
    { title: 'Assessment Passed', status: 'completed', desc: 'Core Java (86%)' },
    { title: 'Build Projects', status: 'current', desc: '3 Projects active' },
    { title: 'Internship Track', status: 'upcoming', desc: 'Ready for placement' },
    { title: 'Job Ready', status: 'upcoming', desc: 'Match score 94%' }
  ];

  const skillData = [
    { name: 'Java', level: 90, color: 'bg-indigo-600' },
    { name: 'SQL & Database', level: 88, color: 'bg-indigo-500' },
    { name: 'Python', level: 85, color: 'bg-violet-600' },
    { name: 'React & Frontend', level: 75, color: 'bg-cyan-600' },
    { name: 'Docker & DevOps', level: 45, color: 'bg-amber-500' }
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      {/* 1. Top Hero Section */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-600 via-indigo-700 to-violet-700 text-white p-6 sm:p-10 shadow-xl shadow-indigo-600/15">
        <div className="absolute top-0 right-0 -mt-8 -mr-8 w-64 h-64 bg-white/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-white text-xs font-bold border border-white/20">
              <Sparkles className="w-3.5 h-3.5 text-cyan-300" />
              Personal Career Companion Active
            </div>

            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight font-jakarta">
              Good Morning, {profile?.full_name?.split(' ')[0] || 'Bhumika'} 👋
            </h1>

            <p className="text-indigo-100 text-sm leading-relaxed">
              Your next career milestone is closer than you think. Continue your journey and track your match score towards top tech engineering roles.
            </p>

            <button
              onClick={() => onNavigate('roadmap')}
              className="mt-2 px-4 py-2.5 rounded-xl bg-white text-indigo-700 hover:bg-indigo-50 text-xs font-bold shadow-md transition-all inline-flex items-center gap-2"
            >
              Continue your journey <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Target Career Card Badge */}
          <div className="w-full lg:w-auto bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-5 shadow-inner flex items-center gap-6">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-200">
                Target Career
              </span>
              <h3 className="text-lg font-extrabold text-white mt-0.5">
                {profile?.target_career_name || 'Software Engineer'}
              </h3>

              <div className="flex items-center gap-2 mt-3">
                <div className="w-32 bg-white/20 rounded-full h-2 overflow-hidden">
                  <div
                    className="bg-cyan-300 h-2 rounded-full transition-all duration-500"
                    style={{ width: `${primaryCareer?.match_percentage || 94}%` }}
                  ></div>
                </div>
                <span className="text-xs font-extrabold text-cyan-300">
                  {primaryCareer?.match_percentage || 94}% Match
                </span>
              </div>
            </div>

            <div className="w-14 h-14 rounded-2xl bg-white/20 border border-white/30 flex items-center justify-center shrink-0">
              <Flame className="w-7 h-7 text-amber-300" />
            </div>
          </div>
        </div>
      </div>

      {/* 2. CAREER JOURNEY COMPONENT */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-lg font-bold text-slate-900 font-jakarta flex items-center gap-2">
              <Layers className="w-5 h-5 text-indigo-600" />
              Your Career Journey Progress
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Step-by-step milestones to reach your goal: <strong className="text-slate-800">Software Engineer</strong>
            </p>
          </div>
          <button
            onClick={() => onNavigate('roadmap')}
            className="text-xs font-bold text-indigo-600 hover:underline flex items-center gap-1"
          >
            Full Interactive Roadmap <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Stepper Grid */}
        <div className="grid grid-cols-2 md:grid-cols-6 gap-3">
          {journeySteps.map((step, idx) => {
            const isCompleted = step.status === 'completed';
            const isCurrent = step.status === 'current';
            return (
              <div
                key={idx}
                className={`p-4 rounded-2xl border text-center transition-all ${
                  isCompleted
                    ? 'bg-emerald-50/60 border-emerald-200 text-slate-800'
                    : isCurrent
                    ? 'bg-indigo-50 border-indigo-300 ring-2 ring-indigo-500/20 text-slate-900 shadow-sm'
                    : 'bg-slate-50 border-slate-200 text-slate-400'
                }`}
              >
                <div
                  className={`w-8 h-8 mx-auto rounded-full font-bold text-xs flex items-center justify-center mb-2.5 ${
                    isCompleted
                      ? 'bg-emerald-600 text-white shadow-xs'
                      : isCurrent
                      ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30 animate-pulse-subtle'
                      : 'bg-slate-200 text-slate-500'
                  }`}
                >
                  {isCompleted ? <CheckCircle2 className="w-4 h-4" /> : idx + 1}
                </div>
                <h4 className="text-xs font-bold truncate">{step.title}</h4>
                <p className="text-[10px] text-slate-500 mt-0.5 truncate">{step.desc}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* 3. Skill Growth & Recommendations Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Skill Growth Chart */}
        <div className="lg:col-span-6 space-y-6">
          <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-5">
              <div>
                <h2 className="text-lg font-bold text-slate-900 font-jakarta flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-indigo-600" />
                  Skill Growth Visualizer
                </h2>
                <p className="text-xs text-slate-500">Your proficiency levels vs target career requirements</p>
              </div>
              <button
                onClick={() => onNavigate('skills')}
                className="text-xs font-bold text-indigo-600 hover:underline"
              >
                Manage Skills
              </button>
            </div>

            <div className="space-y-4">
              {skillData.map((item, i) => (
                <div key={i} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className="text-slate-800">{item.name}</span>
                    <span className="font-bold text-slate-900">{item.level}%</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden p-0.5 border border-slate-200/60">
                    <div
                      className={`h-full rounded-full transition-all duration-700 ${item.color}`}
                      style={{ width: `${item.level}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Upcoming Goals */}
          <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm">
            <h2 className="text-base font-bold text-slate-900 font-jakarta mb-4 flex items-center gap-2">
              <Target className="w-5 h-5 text-indigo-600" />
              Upcoming Career Milestones
            </h2>

            <div className="space-y-3">
              <div className="p-3.5 rounded-2xl bg-indigo-50/50 border border-indigo-100 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl bg-indigo-600 text-white font-bold text-xs flex items-center justify-center">
                    1
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-900">Complete Docker & Containerization Course</h4>
                    <p className="text-[11px] text-slate-500">Fills your top #1 missing skill gap</p>
                  </div>
                </div>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-indigo-100 text-indigo-700">
                  In Progress
                </span>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl bg-slate-200 text-slate-600 font-bold text-xs flex items-center justify-center">
                    2
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-900">Take Advanced React Architecture Quiz</h4>
                    <p className="text-[11px] text-slate-500">Boosts readiness score past 90%</p>
                  </div>
                </div>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-200 text-slate-600">
                  Next Up
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Recommended Careers & Jobs */}
        <div className="lg:col-span-6 space-y-6">
          
          {/* Recommended Careers */}
          <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base font-bold text-slate-900 font-jakarta flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-indigo-600" />
                Recommended Career Roles
              </h2>
              <button
                onClick={() => onNavigate('guidance')}
                className="text-xs font-bold text-indigo-600 hover:underline"
              >
                Explore All
              </button>
            </div>

            <div className="space-y-3">
              {recommendations?.alternative_recommendations?.slice(0, 3).map((alt: any) => (
                <div
                  key={alt.id}
                  className="p-4 rounded-2xl border border-slate-200 hover:border-indigo-500 transition-all flex items-center justify-between bg-slate-50/50"
                >
                  <div>
                    <h4 className="text-xs font-bold text-slate-900">{alt.title}</h4>
                    <p className="text-[11px] text-slate-500 mt-0.5">{alt.category} • {alt.salary_range}</p>
                  </div>
                  <span className="text-xs font-extrabold px-3 py-1 rounded-xl bg-indigo-50 text-indigo-700 border border-indigo-200">
                    {alt.match_percentage}% Match
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Applications Activity */}
          <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base font-bold text-slate-900 font-jakarta flex items-center gap-2">
                <Briefcase className="w-5 h-5 text-indigo-600" />
                Active Job Tracker
              </h2>
              <button
                onClick={() => onNavigate('applications')}
                className="text-xs font-bold text-indigo-600 hover:underline"
              >
                View Applications
              </button>
            </div>

            <div className="space-y-3">
              {applications.slice(0, 2).map((app) => (
                <div
                  key={app.id}
                  className="p-3.5 rounded-2xl border border-slate-200 flex items-center justify-between"
                >
                  <div>
                    <h4 className="text-xs font-bold text-slate-900">{app.job_title}</h4>
                    <p className="text-[11px] text-slate-500">{app.company} • {app.location}</p>
                  </div>
                  <span className="text-[11px] font-bold px-2.5 py-1 rounded-lg bg-emerald-100 text-emerald-800">
                    {app.status}
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
