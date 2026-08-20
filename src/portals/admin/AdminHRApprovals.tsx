import React, { useState } from 'react';
import { mockHRPendingApprovals } from '../../mock/mockData';
import { ShieldCheck, Check, X, Building2, ExternalLink, Globe } from 'lucide-react';

export const AdminHRApprovals: React.FC = () => {
  const [pendingQueue, setPendingQueue] = useState(mockHRPendingApprovals);

  const handleAction = (id: number, status: 'APPROVED' | 'REJECTED') => {
    setPendingQueue(pendingQueue.filter((item) => item.id !== id));
  };

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm space-y-2">
        <span className="text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-full bg-rose-100 text-rose-800">
          Verification Governance
        </span>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-jakarta mt-1">
          HR Recruiter Verification Queue
        </h1>
        <p className="text-xs text-slate-500">
          Review company credentials, corporate emails, and website links before granting recruiter platform access.
        </p>
      </div>

      {pendingQueue.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-3xl p-8 text-center text-xs text-slate-500">
          No pending HR verification requests. All applications processed! 🎉
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {pendingQueue.map((item) => (
            <div
              key={item.id}
              className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm hover:shadow-md transition-all space-y-4 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] font-extrabold px-2 py-0.5 rounded bg-amber-100 text-amber-800 uppercase">
                    Pending Verification
                  </span>
                  <span className="text-[10px] text-slate-400">Submitted {item.applied_date}</span>
                </div>

                <h3 className="text-base font-extrabold text-slate-900 font-jakarta">
                  {item.full_name}
                </h3>
                <p className="text-xs font-semibold text-rose-600 mt-0.5">{item.designation}</p>
                <p className="text-xs text-slate-500 mt-0.5">{item.email}</p>

                <div className="mt-4 p-3 rounded-2xl bg-slate-50 border border-slate-200 space-y-1 text-xs">
                  <div className="flex items-center gap-1.5 font-bold text-slate-900">
                    <Building2 className="w-4 h-4 text-slate-400" /> {item.company_name}
                  </div>
                  <a
                    href={item.company_website}
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs font-semibold text-indigo-600 hover:underline inline-flex items-center gap-1 mt-1"
                  >
                    <Globe className="w-3.5 h-3.5" /> Visit Company Website <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-3 border-t border-slate-100">
                <button
                  onClick={() => handleAction(item.id, 'APPROVED')}
                  className="py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-xs transition-all flex items-center justify-center gap-1"
                >
                  <Check className="w-4 h-4" /> Approve HR
                </button>
                <button
                  onClick={() => handleAction(item.id, 'REJECTED')}
                  className="py-2.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold text-xs border border-rose-200 transition-all flex items-center justify-center gap-1"
                >
                  <X className="w-4 h-4" /> Reject
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
