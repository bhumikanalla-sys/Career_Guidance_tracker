import React from 'react';
import { Trophy, Award, CheckCircle2, Star, Zap, Target, BookOpen, Layers } from 'lucide-react';

export const AchievementsPage: React.FC = () => {
  const badges = [
    {
      id: 1,
      icon: Trophy,
      title: 'Profile Complete',
      desc: 'Achieved 92% complete candidate profile with education, bio, and social links.',
      status: 'unlocked',
      progress: 100,
      color: 'from-amber-500 to-amber-600'
    },
    {
      id: 2,
      icon: Award,
      title: 'Assessment Master',
      desc: 'Scored 80%+ in 3 industry career readiness technical assessments.',
      status: 'unlocked',
      progress: 100,
      color: 'from-indigo-600 to-violet-600'
    },
    {
      id: 3,
      icon: Layers,
      title: '5 Projects Added',
      desc: 'Showcased 5 production full-stack & backend projects on public GitHub.',
      status: 'in_progress',
      progress: 60,
      color: 'from-cyan-600 to-blue-600'
    },
    {
      id: 4,
      icon: BookOpen,
      title: '10 Skills Developed',
      desc: 'Verified 10 technical competencies across backend, frontend, and DevOps.',
      status: 'in_progress',
      progress: 80,
      color: 'from-emerald-600 to-teal-600'
    },
    {
      id: 5,
      icon: Zap,
      title: 'Career Ready',
      desc: 'Reached top 90%+ readiness score for target Software Engineer track.',
      status: 'in_progress',
      progress: 86,
      color: 'from-purple-600 to-pink-600'
    }
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-10 shadow-sm">
        <div className="max-w-2xl space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 text-amber-800 text-xs font-bold">
            <Trophy className="w-4 h-4 text-amber-600" />
            Gamified Professional Milestones
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 font-jakarta tracking-tight">
            Achievements & Badges
          </h1>
          <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">
            Earn professional achievement badges as you complete skill assessments, build projects, and improve your career readiness.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {badges.map((badge) => {
          const Icon = badge.icon;
          const isUnlocked = badge.status === 'unlocked';

          return (
            <div
              key={badge.id}
              className={`bg-white border rounded-3xl p-6 shadow-sm transition-all relative overflow-hidden flex flex-col justify-between ${
                isUnlocked ? 'border-amber-200 ring-2 ring-amber-500/10' : 'border-slate-200 opacity-90'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div
                    className={`w-12 h-12 rounded-2xl text-white flex items-center justify-center shadow-md bg-gradient-to-tr ${badge.color}`}
                  >
                    <Icon className="w-6 h-6" />
                  </div>

                  <span
                    className={`text-[10px] font-extrabold px-2.5 py-1 rounded-full uppercase tracking-wider ${
                      isUnlocked ? 'bg-amber-100 text-amber-800' : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    {isUnlocked ? '🏆 Unlocked' : `${badge.progress}% Progress`}
                  </span>
                </div>

                <h3 className="text-base font-extrabold text-slate-900 font-jakarta">
                  {badge.title}
                </h3>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed">{badge.desc}</p>
              </div>

              <div className="mt-6 space-y-1">
                <div className="flex justify-between text-[10px] font-bold text-slate-400">
                  <span>Milestone Completion</span>
                  <span>{badge.progress}%</span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                  <div
                    className={`h-2 rounded-full transition-all duration-500 bg-gradient-to-r ${badge.color}`}
                    style={{ width: `${badge.progress}%` }}
                  ></div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
