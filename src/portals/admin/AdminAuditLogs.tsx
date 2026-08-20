import React from 'react';
import { mockAuditLogs } from '../../mock/mockData';
import { Activity, ShieldCheck, Clock, User } from 'lucide-react';

export const AdminAuditLogs: React.FC = () => {
  return (
    <div className="space-y-8 animate-fade-in">
      <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm space-y-2">
        <span className="text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-full bg-rose-100 text-rose-800">
          Security Audit
        </span>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-jakarta mt-1">
          System Action Audit Logs
        </h1>
        <p className="text-xs text-slate-500">
          Timestamped security and administrative activity logs across all portal authentication and data mutations.
        </p>
      </div>

      <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-4">
        <div className="space-y-3">
          {mockAuditLogs.map((log) => (
            <div
              key={log.id}
              className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-slate-200 text-slate-700 flex items-center justify-center shrink-0">
                  <Activity className="w-5 h-5" />
                </div>
                <div>
                  <span className="font-extrabold text-slate-900 uppercase tracking-wider text-[10px] px-2 py-0.5 rounded bg-white border border-slate-200">
                    {log.action}
                  </span>
                  <h4 className="text-xs font-bold text-slate-800 mt-1">{log.target_entity}</h4>
                  <p className="text-[11px] text-slate-500">{log.details}</p>
                </div>
              </div>

              <div className="text-right sm:text-right text-slate-500 font-medium shrink-0">
                <span className="text-[10px] block font-bold text-slate-700">{log.user_email}</span>
                <span className="text-[10px] text-slate-400">{log.timestamp}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
