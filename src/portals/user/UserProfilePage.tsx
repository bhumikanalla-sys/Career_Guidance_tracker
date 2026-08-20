import React, { useState } from 'react';
import { mockCurrentUser, mockUserSkills } from '../../mock/mockData';
import { User, GraduationCap, Briefcase, Award, Code, Globe, FileText, Sparkles, CheckCircle2, Edit2 } from 'lucide-react';

export const UserProfilePage: React.FC = () => {
  const [profile, setProfile] = useState(mockCurrentUser.profile);

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Top Banner Card */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex items-center gap-5">
          <div className="w-20 h-20 rounded-3xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-violet-600 text-white font-extrabold text-2xl flex items-center justify-center shadow-lg shadow-indigo-500/20 shrink-0">
            BN
          </div>

          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-extrabold text-slate-900 font-jakarta">
                {profile?.full_name || 'Bhumika Nalla'}
              </h1>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-800">
                Verified Student
              </span>
            </div>

            <p className="text-xs font-semibold text-indigo-600 mt-0.5">
              Target Role: {profile?.target_career_name || 'Software Engineer'}
            </p>
            <p className="text-xs text-slate-500 mt-0.5">{profile?.college}</p>
          </div>
        </div>

        {/* Readiness Index */}
        <div className="w-full md:w-auto bg-indigo-50/60 border border-indigo-100 p-4 rounded-2xl flex items-center gap-6 justify-between">
          <div>
            <span className="text-[10px] font-extrabold uppercase text-slate-500 tracking-wider">
              Career Readiness Index
            </span>
            <p className="text-2xl font-black text-indigo-600 mt-0.5">
              {profile?.readiness_score || 86}%
            </p>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-indigo-600 text-white flex items-center justify-center shadow-md">
            <Sparkles className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Profile Details Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: About & Education */}
        <div className="lg:col-span-8 space-y-6">
          {/* Bio */}
          <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-3">
            <h3 className="text-base font-extrabold text-slate-900 font-jakarta flex items-center justify-between">
              <span>About & Professional Summary</span>
              <button className="text-xs font-bold text-indigo-600 hover:underline flex items-center gap-1">
                <Edit2 className="w-3.5 h-3.5" /> Edit
              </button>
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">{profile?.bio}</p>
          </div>

          {/* Education */}
          <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-4">
            <h3 className="text-base font-extrabold text-slate-900 font-jakarta flex items-center gap-2">
              <GraduationCap className="w-5 h-5 text-indigo-600" />
              Education & Academic Track
            </h3>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-start justify-between">
              <div>
                <h4 className="text-sm font-bold text-slate-900">{profile?.college}</h4>
                <p className="text-xs font-semibold text-slate-600 mt-0.5">
                  {profile?.degree} in {profile?.branch}
                </p>
                <p className="text-xs text-slate-500 mt-1">Graduation Year: {profile?.graduation_year}</p>
              </div>
              <span className="text-xs font-black text-indigo-600 bg-indigo-50 px-3 py-1 rounded-xl border border-indigo-200">
                CGPA: {profile?.cgpa} / 10
              </span>
            </div>
          </div>

          {/* Verified Skills */}
          <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-4">
            <h3 className="text-base font-extrabold text-slate-900 font-jakarta">
              Verified Technical Skills
            </h3>

            <div className="flex flex-wrap gap-2">
              {mockUserSkills.map((s) => (
                <div
                  key={s.id}
                  className="px-3 py-1.5 rounded-xl bg-slate-100 text-slate-800 text-xs font-bold border border-slate-200 flex items-center gap-2"
                >
                  <span>{s.name}</span>
                  <span className="text-[10px] text-indigo-600 font-semibold bg-white px-1.5 py-0.5 rounded">
                    {s.user_level}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Links & Resume */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-4">
            <h3 className="text-base font-extrabold text-slate-900 font-jakarta">
              Social & Portfolio Links
            </h3>

            <div className="space-y-3">
              <a
                href={profile?.github_url}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 p-3 rounded-2xl bg-slate-50 border border-slate-200 text-xs font-bold text-slate-800 hover:border-indigo-500 transition-all"
              >
                <Code className="w-5 h-5 text-slate-700" />
                <span>GitHub Profile</span>
              </a>

              <a
                href={profile?.linkedin_url}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 p-3 rounded-2xl bg-slate-50 border border-slate-200 text-xs font-bold text-slate-800 hover:border-indigo-500 transition-all"
              >
                <Globe className="w-5 h-5 text-indigo-600" />
                <span>LinkedIn Profile</span>
              </a>

              <a
                href={profile?.resume_url}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 p-3 rounded-2xl bg-indigo-50 border border-indigo-200 text-xs font-bold text-indigo-900 hover:bg-indigo-100 transition-all"
              >
                <FileText className="w-5 h-5 text-indigo-600" />
                <span>Download Resume (PDF)</span>
              </a>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
