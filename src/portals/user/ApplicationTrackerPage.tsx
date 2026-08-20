import React from 'react';
import { mockApplications } from '../../mock/mockData';
import { CheckSquare, CheckCircle2, Clock, Calendar, Building2, MapPin, ChevronRight, Briefcase } from 'lucide-react';

export const ApplicationTrackerPage: React.FC = () => {
  const getStageStep = (status: string) => {
    switch (status) {
      case 'Applied': return 1;
      case 'Shortlisted': return 2;
      case 'Interview': return 3;
      case 'Selected': return 4;
      default: return 1;
    }
  };

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-10 shadow-sm">
        <div className="max-w-2xl space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-bold">
            <CheckSquare className="w-4 h-4 text-indigo-600" />
            Live Candidate Pipeline
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 font-jakarta tracking-tight">
            Application Tracker & Hiring Pipeline
          </h1>
          <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">
            Monitor real-time status changes, interview invitations, and recruiter feedback across your active job applications.
          </p>
        </div>
      </div>

      {/* Applications List */}
      <div className="space-y-6">
        {mockApplications.map((app) => {
          const currentStage = getStageStep(app.status);

          return (
            <div
              key={app.id}
              className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm hover:shadow-md transition-all space-y-6"
            >
              {/* Top Info Header */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <span className="text-[10px] font-extrabold px-2.5 py-0.5 rounded bg-slate-100 text-slate-700 uppercase">
                    Ref #{app.id}
                  </span>
                  <h3 className="text-lg font-extrabold text-slate-900 font-jakarta mt-1">
                    {app.job_title}
                  </h3>
                  <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 mt-1">
                    <span className="flex items-center gap-1 font-semibold text-slate-800">
                      <Building2 className="w-3.5 h-3.5 text-slate-400" /> {app.company}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-slate-400" /> {app.location}
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-slate-400" /> Applied: {app.applied_at}
                    </span>
                  </div>
                </div>

                <div className="text-right bg-indigo-50/60 p-3.5 rounded-2xl border border-indigo-100 shrink-0">
                  <span className="text-xs font-bold text-slate-500 block">Candidate Match</span>
                  <span className="text-xl font-black text-indigo-600">{app.match_score}%</span>
                </div>
              </div>

              {/* VISUAL APPLICATION JOURNEY STEPPER */}
              <div className="space-y-2 pt-2">
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 block">
                  Application Journey Status
                </span>

                <div className="grid grid-cols-4 gap-2 relative">
                  {/* Stage 1: Applied */}
                  <div className={`p-3 rounded-2xl border text-center transition-all ${
                    currentStage >= 1 ? 'bg-indigo-50 border-indigo-200 text-indigo-900 font-bold' : 'bg-slate-50 border-slate-200 text-slate-400'
                  }`}>
                    <div className={`w-7 h-7 mx-auto rounded-full font-bold text-xs flex items-center justify-center mb-1.5 ${
                      currentStage >= 1 ? 'bg-indigo-600 text-white' : 'bg-slate-200 text-slate-500'
                    }`}>
                      ✓
                    </div>
                    <span className="text-xs block truncate">Applied</span>
                    <span className="text-[9px] text-slate-500 block font-normal mt-0.5">{app.applied_at}</span>
                  </div>

                  {/* Stage 2: Shortlisted */}
                  <div className={`p-3 rounded-2xl border text-center transition-all ${
                    currentStage >= 2 ? 'bg-purple-50 border-purple-200 text-purple-900 font-bold' : 'bg-slate-50 border-slate-200 text-slate-400'
                  }`}>
                    <div className={`w-7 h-7 mx-auto rounded-full font-bold text-xs flex items-center justify-center mb-1.5 ${
                      currentStage >= 2 ? 'bg-purple-600 text-white' : 'bg-slate-200 text-slate-500'
                    }`}>
                      {currentStage >= 2 ? '✓' : '2'}
                    </div>
                    <span className="text-xs block truncate">Shortlisted</span>
                    <span className="text-[9px] text-slate-500 block font-normal mt-0.5">Resume Verified</span>
                  </div>

                  {/* Stage 3: Interview */}
                  <div className={`p-3 rounded-2xl border text-center transition-all ${
                    currentStage >= 3 ? 'bg-amber-50 border-amber-300 ring-2 ring-amber-500/20 text-amber-900 font-bold' : 'bg-slate-50 border-slate-200 text-slate-400'
                  }`}>
                    <div className={`w-7 h-7 mx-auto rounded-full font-bold text-xs flex items-center justify-center mb-1.5 ${
                      currentStage >= 3 ? 'bg-amber-600 text-white shadow-md animate-pulse-subtle' : 'bg-slate-200 text-slate-500'
                    }`}>
                      {currentStage >= 3 ? '●' : '3'}
                    </div>
                    <span className="text-xs block truncate">Interview</span>
                    <span className="text-[9px] text-amber-700 block font-normal mt-0.5">Aug 18, 2 PM</span>
                  </div>

                  {/* Stage 4: Selected */}
                  <div className={`p-3 rounded-2xl border text-center transition-all ${
                    currentStage >= 4 ? 'bg-emerald-50 border-emerald-200 text-emerald-900 font-bold' : 'bg-slate-50 border-slate-200 text-slate-400'
                  }`}>
                    <div className={`w-7 h-7 mx-auto rounded-full font-bold text-xs flex items-center justify-center mb-1.5 ${
                      currentStage >= 4 ? 'bg-emerald-600 text-white' : 'bg-slate-200 text-slate-500'
                    }`}>
                      {currentStage >= 4 ? '✓' : '4'}
                    </div>
                    <span className="text-xs block truncate">Selected</span>
                    <span className="text-[9px] text-slate-500 block font-normal mt-0.5">Offer Release</span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
