import React, { useState } from 'react';
import { mockJobs } from '../../mock/mockData';
import { Briefcase, Plus, Search, MapPin, DollarSign, Edit, ToggleLeft, ToggleRight } from 'lucide-react';

export const HRJobManagement: React.FC = () => {
  const [jobs, setJobs] = useState(mockJobs);
  const [searchTerm, setSearchTerm] = useState<string>('');

  const toggleJobStatus = (id: number) => {
    setJobs(
      jobs.map((j) => (j.id === id ? { ...j, is_active: !j.is_active } : j))
    );
  };

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <span className="text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-full bg-amber-100 text-amber-800">
            Recruiter Job Portal
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-jakarta mt-1">
            Job Postings Management
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Manage your open career opportunities, track application volume, and toggle active hiring status.
          </p>
        </div>

        <button className="px-4 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold shadow-md shadow-amber-600/20 transition-all flex items-center gap-1.5">
          <Plus className="w-4 h-4" /> Create New Job Posting
        </button>
      </div>

      {/* Table List */}
      <div className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm">
        <div className="p-4 border-b border-slate-100 flex items-center justify-between">
          <div className="relative w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3 pointer-events-none" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Filter jobs..."
              className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:border-amber-600"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-700">
            <thead className="bg-slate-50 border-b border-slate-200 font-bold uppercase text-[10px] text-slate-500 tracking-wider">
              <tr>
                <th className="p-4">Position Title</th>
                <th className="p-4">Location</th>
                <th className="p-4">Salary Range</th>
                <th className="p-4">Applicants</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {jobs.map((job) => (
                <tr key={job.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="p-4 font-bold text-slate-900">{job.title}</td>
                  <td className="p-4 text-slate-600">{job.location}</td>
                  <td className="p-4 font-bold text-emerald-700">{job.salary_range}</td>
                  <td className="p-4 font-bold text-indigo-600">38 Applicants</td>
                  <td className="p-4">
                    <span
                      className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                        job.is_active ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-500'
                      }`}
                    >
                      {job.is_active ? 'Active Hiring' : 'Paused'}
                    </span>
                  </td>
                  <td className="p-4 text-right">
                    <button
                      onClick={() => toggleJobStatus(job.id)}
                      className="p-1.5 text-slate-500 hover:text-amber-600 transition-colors"
                      title="Toggle Active Status"
                    >
                      {job.is_active ? (
                        <ToggleRight className="w-6 h-6 text-emerald-600" />
                      ) : (
                        <ToggleLeft className="w-6 h-6 text-slate-400" />
                      )}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
