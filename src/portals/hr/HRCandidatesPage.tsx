import React, { useState } from 'react';
import { mockHRApplicantsList } from '../../mock/mockData';
import { Search, Users, Sparkles, CheckCircle2, XCircle, FileText, ChevronRight, X } from 'lucide-react';

export const HRCandidatesPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [selectedCandidate, setSelectedCandidate] = useState<any | null>(null);
  const [candidates, setCandidates] = useState(mockHRApplicantsList);

  const filteredCandidates = candidates.filter(
    (c) =>
      c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.target_role.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleStatusChange = (id: number, newStatus: string) => {
    setCandidates(
      candidates.map((c) => (c.id === id ? { ...c, status: newStatus } : c))
    );
    if (selectedCandidate && selectedCandidate.id === id) {
      setSelectedCandidate({ ...selectedCandidate, status: newStatus });
    }
  };

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
        <div className="max-w-2xl space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 text-amber-800 text-xs font-bold">
            <Users className="w-4 h-4 text-amber-600" />
            AI Match Score Candidate Pool
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-jakarta tracking-tight">
            Candidate Matching & Evaluation
          </h1>
          <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">
            Search candidates, evaluate verified skill profiles, check readiness scores, and advance candidates through recruitment stages.
          </p>
        </div>

        {/* Search Bar */}
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5 pointer-events-none" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search candidate name, skills, or target role..."
            className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-xs text-slate-900 focus:outline-none focus:border-amber-600 focus:bg-white transition-all"
          />
        </div>
      </div>

      {/* Candidate Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredCandidates.map((candidate) => (
          <div
            key={candidate.id}
            className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm hover:shadow-md hover:border-amber-500 transition-all flex flex-col justify-between"
          >
            <div>
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-500 to-indigo-600 text-white font-extrabold text-sm flex items-center justify-center shadow-md">
                    {candidate.name.charAt(0)}
                  </div>
                  <div>
                    <h3 className="text-base font-extrabold text-slate-900 font-jakarta">
                      {candidate.name}
                    </h3>
                    <p className="text-xs font-semibold text-amber-700">{candidate.target_role}</p>
                    <p className="text-[10px] text-slate-500">{candidate.college}</p>
                  </div>
                </div>

                <div className="text-right">
                  <span className="text-lg font-black text-indigo-600">{candidate.match_score}%</span>
                  <span className="block text-[9px] font-bold text-slate-400">Match Score</span>
                </div>
              </div>

              {/* Skills Tags */}
              <div className="space-y-1.5 my-3">
                <span className="text-[10px] uppercase font-bold text-slate-400 block">
                  Top Skills
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {candidate.top_skills.map((skill, idx) => (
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

            <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between">
              <span className="text-[11px] font-bold px-2.5 py-0.5 rounded bg-slate-100 text-slate-700">
                Status: {candidate.status}
              </span>

              <button
                onClick={() => setSelectedCandidate(candidate)}
                className="px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold shadow-xs transition-all flex items-center gap-1"
              >
                View Full Profile <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Candidate Profile Drawer Modal */}
      {selectedCandidate && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 max-w-xl w-full shadow-2xl space-y-6 relative">
            <button
              onClick={() => setSelectedCandidate(null)}
              className="absolute top-4 right-4 p-2 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-700"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-indigo-600 text-white font-black text-xl flex items-center justify-center shadow-md">
                {selectedCandidate.name.charAt(0)}
              </div>
              <div>
                <h2 className="text-xl font-extrabold text-slate-900 font-jakarta">
                  {selectedCandidate.name}
                </h2>
                <p className="text-xs font-semibold text-indigo-600">{selectedCandidate.target_role}</p>
                <p className="text-xs text-slate-500">{selectedCandidate.degree}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs">
              <div>
                <span className="text-slate-400 font-semibold block">Candidate Match</span>
                <span className="text-lg font-black text-indigo-600">{selectedCandidate.match_score}%</span>
              </div>
              <div>
                <span className="text-slate-400 font-semibold block">Readiness Score</span>
                <span className="text-lg font-black text-emerald-600">{selectedCandidate.readiness}%</span>
              </div>
            </div>

            {/* Stage Actions */}
            <div className="space-y-2">
              <span className="text-xs font-bold text-slate-700 block">Recruiter Action Pipeline</span>
              <div className="grid grid-cols-4 gap-2">
                <button
                  onClick={() => handleStatusChange(selectedCandidate.id, 'Shortlisted')}
                  className={`py-2 rounded-xl text-xs font-bold transition-all ${
                    selectedCandidate.status === 'Shortlisted' ? 'bg-purple-600 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  Shortlist
                </button>
                <button
                  onClick={() => handleStatusChange(selectedCandidate.id, 'Interview')}
                  className={`py-2 rounded-xl text-xs font-bold transition-all ${
                    selectedCandidate.status === 'Interview' ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  Interview
                </button>
                <button
                  onClick={() => handleStatusChange(selectedCandidate.id, 'Selected')}
                  className={`py-2 rounded-xl text-xs font-bold transition-all ${
                    selectedCandidate.status === 'Selected' ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  Select
                </button>
                <button
                  onClick={() => handleStatusChange(selectedCandidate.id, 'Rejected')}
                  className={`py-2 rounded-xl text-xs font-bold transition-all ${
                    selectedCandidate.status === 'Rejected' ? 'bg-rose-600 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  Reject
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
