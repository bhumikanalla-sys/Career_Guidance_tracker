import React, { useState } from 'react';
import { mockJobs } from '../../mock/mockData';
import { Job } from '../../types';
import { Search, Briefcase, MapPin, DollarSign, Clock, Sparkles, CheckCircle2, ChevronRight, X, Filter } from 'lucide-react';

export const UserJobsPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [appliedJobs, setAppliedJobs] = useState<number[]>([101, 102]);
  const [applySuccess, setApplySuccess] = useState<boolean>(false);

  const filteredJobs = mockJobs.filter((job) => {
    return (
      job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.description.toLowerCase().includes(searchTerm.toLowerCase())
    );
  });

  const handleApply = (jobId: number) => {
    setAppliedJobs([...appliedJobs, jobId]);
    setApplySuccess(true);
    setTimeout(() => {
      setApplySuccess(false);
      setSelectedJob(null);
    }, 1500);
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Search Header */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-10 shadow-sm space-y-6">
        <div className="max-w-2xl space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-bold">
            <Sparkles className="w-4 h-4 text-indigo-600" />
            Curated Job Marketplace
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 font-jakarta tracking-tight">
            Opportunities that match your journey.
          </h1>
          <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">
            Apply to verified software engineering and web developer roles with 1-click candidate profile matching.
          </p>
        </div>

        {/* Search Bar */}
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5 pointer-events-none" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search jobs, companies or required skills..."
            className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-xs text-slate-900 focus:outline-none focus:border-indigo-600 focus:bg-white transition-all"
          />
        </div>
      </div>

      {/* Job Cards List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredJobs.map((job) => {
          const isApplied = appliedJobs.includes(job.id);
          const matchScore = job.id === 104 ? 95 : job.id === 101 ? 92 : 88;

          return (
            <div
              key={job.id}
              className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm hover:shadow-md hover:border-indigo-500 transition-all flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="text-lg font-extrabold text-slate-900 font-jakarta group-hover:text-indigo-600 transition-colors">
                      {job.title}
                    </h3>
                    <p className="text-xs font-semibold text-slate-600 mt-0.5">{job.company}</p>
                  </div>
                  <span className="text-xs font-extrabold px-3 py-1 rounded-xl bg-indigo-50 text-indigo-700 border border-indigo-200">
                    {matchScore}% Match
                  </span>
                </div>

                <div className="flex flex-wrap gap-3 text-xs text-slate-500 my-3">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-slate-400" /> {job.location}
                  </span>
                  <span className="flex items-center gap-1">
                    <DollarSign className="w-3.5 h-3.5 text-emerald-600" /> {job.salary_range}
                  </span>
                  <span className="flex items-center gap-1">
                    <Briefcase className="w-3.5 h-3.5 text-slate-400" /> {job.employment_type}
                  </span>
                </div>

                <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">{job.description}</p>

                <div className="flex flex-wrap gap-1.5 mt-4">
                  {job.skills.map((s) => (
                    <span
                      key={s.id}
                      className="text-[10px] font-semibold px-2.5 py-0.5 rounded-lg bg-slate-100 text-slate-700"
                    >
                      {s.name}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                <span className="text-[10px] text-slate-400">Posted {job.created_at}</span>

                <button
                  onClick={() => setSelectedJob(job)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                    isApplied
                      ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                      : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-xs'
                  }`}
                >
                  {isApplied ? 'Application Submitted ✓' : 'View Job & Apply'}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Job Details Modal */}
      {selectedJob && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 max-w-xl w-full shadow-2xl space-y-6 relative">
            <button
              onClick={() => setSelectedJob(null)}
              className="absolute top-4 right-4 p-2 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-700"
            >
              <X className="w-5 h-5" />
            </button>

            <div>
              <span className="text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-700">
                {selectedJob.employment_type}
              </span>
              <h2 className="text-xl font-extrabold text-slate-900 font-jakarta mt-2">
                {selectedJob.title}
              </h2>
              <p className="text-xs font-semibold text-slate-600 mt-0.5">
                {selectedJob.company} • {selectedJob.location}
              </p>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed">{selectedJob.description}</p>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-500">Experience Level:</span>
                <span className="font-bold text-slate-800">{selectedJob.experience_required}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Compensation:</span>
                <span className="font-extrabold text-emerald-700">{selectedJob.salary_range}</span>
              </div>
            </div>

            {applySuccess ? (
              <div className="p-4 rounded-2xl bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-bold text-center">
                Application Successfully Submitted! 🎉
              </div>
            ) : (
              <button
                onClick={() => handleApply(selectedJob.id)}
                disabled={appliedJobs.includes(selectedJob.id)}
                className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:bg-emerald-600 text-white font-bold text-xs shadow-md transition-all"
              >
                {appliedJobs.includes(selectedJob.id)
                  ? 'Already Applied'
                  : '1-Click Submit Application'}
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
