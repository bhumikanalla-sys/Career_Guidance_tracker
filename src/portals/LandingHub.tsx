import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Logo } from '../components/brand/Logo';
import {
  Compass,
  User,
  Briefcase,
  ShieldCheck,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Zap,
  Lock,
  Mail,
  GraduationCap,
  TrendingUp,
  Award
} from 'lucide-react';

export const LandingHub: React.FC = () => {
  const { login, registerUser, setActivePortal } = useAuth();
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [fullName, setFullName] = useState<string>('');
  const [role, setRole] = useState<'USER' | 'HR'>('USER');
  const [companyName, setCompanyName] = useState<string>('');
  const [isRegistering, setIsRegistering] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  const handlePresetLogin = async (presetEmail: string, presetPass: string, portalRole: 'USER' | 'HR' | 'ADMIN') => {
    try {
      setLoading(true);
      setErrorMsg(null);
      await login(presetEmail, presetPass);
      setActivePortal(portalRole);
    } catch (err: any) {
      setErrorMsg(err.response?.data?.detail?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);
    try {
      setLoading(true);
      if (isRegistering) {
        const msg = await registerUser({
          email,
          password,
          full_name: fullName,
          role,
          company_name: role === 'HR' ? companyName : undefined
        });
        setSuccessMsg(msg || 'Registration complete! You can now sign in.');
        setIsRegistering(false);
      } else {
        await login(email, password);
      }
    } catch (err: any) {
      setErrorMsg(err.response?.data?.detail?.message || 'Authentication error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F8FC] flex flex-col justify-between p-4 sm:p-8 font-sans">
      {/* Top Header */}
      <header className="max-w-7xl w-full mx-auto flex items-center justify-between py-4">
        <Logo variant="full" />
        <div className="flex items-center gap-3">
          <span className="text-xs font-semibold text-slate-500 hidden sm:inline-block">
            Career Guidance Platform
          </span>
          <button
            onClick={() => handlePresetLogin('bhumika@student.edu', 'user123', 'USER')}
            className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-md shadow-indigo-600/20 transition-all flex items-center gap-1.5"
          >
            <Zap className="w-3.5 h-3.5 fill-current" /> Instant Demo Access
          </button>
        </div>
      </header>

      {/* Main 2-Column Section */}
      <div className="max-w-7xl w-full mx-auto my-auto py-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        
        {/* Left Column: Career Path Journey Visual */}
        <div className="lg:col-span-7 space-y-8 pr-0 lg:pr-8">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-700 text-xs font-bold">
            <Sparkles className="w-4 h-4 text-indigo-600" />
            Discover your path. Build your skills. Reach your career.
          </div>

          <div className="space-y-4">
            <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight font-jakarta">
              Your career journey <br className="hidden sm:inline" />
              starts <span className="bg-gradient-to-r from-indigo-600 via-violet-600 to-cyan-500 bg-clip-text text-transparent">right here.</span>
            </h1>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed max-w-xl">
              An intelligent, end-to-end Career Guidance Tracker matching students and job seekers with targeted roadmaps, skill gap visualizers, readiness tests, and recruiters.
            </p>
          </div>

          {/* Stepper Visual: Discover -> Learn -> Improve -> Apply -> Grow */}
          <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xl shadow-slate-200/50 relative overflow-hidden">
            <div className="absolute -top-12 -right-12 w-48 h-48 bg-gradient-to-br from-indigo-400/10 to-violet-500/10 rounded-full blur-2xl pointer-events-none"></div>

            <h3 className="text-xs uppercase font-extrabold text-slate-400 tracking-wider mb-6">
              The 5-Stage Career Path Transformation
            </h3>

            <div className="grid grid-cols-5 gap-2 relative">
              {/* Connector line */}
              <div className="absolute top-5 left-6 right-6 h-0.5 bg-slate-200 -z-0"></div>

              {/* Stage 1 */}
              <div className="flex flex-col items-center text-center space-y-2 relative z-10">
                <div className="w-10 h-10 rounded-2xl bg-indigo-600 text-white font-bold text-xs flex items-center justify-center shadow-md shadow-indigo-500/30 ring-4 ring-white">
                  1
                </div>
                <span className="text-xs font-bold text-slate-900">Discover</span>
                <span className="text-[10px] text-slate-500 hidden sm:block">AI Target Matching</span>
              </div>

              {/* Stage 2 */}
              <div className="flex flex-col items-center text-center space-y-2 relative z-10">
                <div className="w-10 h-10 rounded-2xl bg-violet-600 text-white font-bold text-xs flex items-center justify-center shadow-md shadow-violet-500/30 ring-4 ring-white">
                  2
                </div>
                <span className="text-xs font-bold text-slate-900">Learn</span>
                <span className="text-[10px] text-slate-500 hidden sm:block">Personalized Roadmaps</span>
              </div>

              {/* Stage 3 */}
              <div className="flex flex-col items-center text-center space-y-2 relative z-10">
                <div className="w-10 h-10 rounded-2xl bg-cyan-600 text-white font-bold text-xs flex items-center justify-center shadow-md shadow-cyan-500/30 ring-4 ring-white">
                  3
                </div>
                <span className="text-xs font-bold text-slate-900">Improve</span>
                <span className="text-[10px] text-slate-500 hidden sm:block">Skill Gap Visualizer</span>
              </div>

              {/* Stage 4 */}
              <div className="flex flex-col items-center text-center space-y-2 relative z-10">
                <div className="w-10 h-10 rounded-2xl bg-emerald-600 text-white font-bold text-xs flex items-center justify-center shadow-md shadow-emerald-500/30 ring-4 ring-white">
                  4
                </div>
                <span className="text-xs font-bold text-slate-900">Apply</span>
                <span className="text-[10px] text-slate-500 hidden sm:block">Smart Job Pipeline</span>
              </div>

              {/* Stage 5 */}
              <div className="flex flex-col items-center text-center space-y-2 relative z-10">
                <div className="w-10 h-10 rounded-2xl bg-amber-500 text-white font-bold text-xs flex items-center justify-center shadow-md shadow-amber-500/30 ring-4 ring-white">
                  5
                </div>
                <span className="text-xs font-bold text-slate-900">Grow</span>
                <span className="text-[10px] text-slate-500 hidden sm:block">Hired & Verified</span>
              </div>
            </div>
          </div>

          {/* Preset Demo Access Grid */}
          <div className="space-y-3">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
              Quick One-Click Preset Evaluation Portals
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <button
                onClick={() => handlePresetLogin('bhumika@student.edu', 'user123', 'USER')}
                className="p-3.5 rounded-2xl bg-white border border-slate-200 hover:border-indigo-500 text-left transition-all group shadow-xs hover:shadow-md"
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[10px] font-extrabold px-2 py-0.5 rounded bg-indigo-50 text-indigo-700 uppercase">
                    Student
                  </span>
                  <User className="w-4 h-4 text-indigo-600 group-hover:scale-110 transition-transform" />
                </div>
                <p className="text-xs font-bold text-slate-900">Student Portal</p>
                <p className="text-[10px] text-slate-500 mt-0.5">Bhumika Nalla (Student)</p>
              </button>

              <button
                onClick={() => handlePresetLogin('hr@techcorp.com', 'hrpass123', 'HR')}
                className="p-3.5 rounded-2xl bg-white border border-slate-200 hover:border-amber-500 text-left transition-all group shadow-xs hover:shadow-md"
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[10px] font-extrabold px-2 py-0.5 rounded bg-amber-50 text-amber-700 uppercase">
                    HR Recruiter
                  </span>
                  <Briefcase className="w-4 h-4 text-amber-600 group-hover:scale-110 transition-transform" />
                </div>
                <p className="text-xs font-bold text-slate-900">HR Recruiter Portal</p>
                <p className="text-[10px] text-slate-500 mt-0.5">TechCorp Recruitment</p>
              </button>

              <button
                onClick={() => handlePresetLogin('admin@careerguidance.com', 'admin123', 'ADMIN')}
                className="p-3.5 rounded-2xl bg-white border border-slate-200 hover:border-rose-500 text-left transition-all group shadow-xs hover:shadow-md"
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[10px] font-extrabold px-2 py-0.5 rounded bg-rose-50 text-rose-700 uppercase">
                    Admin
                  </span>
                  <ShieldCheck className="w-4 h-4 text-rose-600 group-hover:scale-110 transition-transform" />
                </div>
                <p className="text-xs font-bold text-slate-900">Admin Control</p>
                <p className="text-[10px] text-slate-500 mt-0.5">Platform Governance</p>
              </button>
            </div>
          </div>

        </div>

        {/* Right Column: Modern Authentication Card */}
        <div className="lg:col-span-5">
          <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-xl shadow-slate-200/60 relative">
            <div className="text-center space-y-1 mb-6">
              <h2 className="text-2xl font-extrabold text-slate-900 font-jakarta">
                {isRegistering ? 'Create Your Account 👋' : 'Welcome Back 👋'}
              </h2>
              <p className="text-xs text-slate-500">
                {isRegistering
                  ? 'Join as a Student or HR Recruiter to start tracking careers.'
                  : 'Continue your career journey with your existing credentials.'}
              </p>
            </div>

            {errorMsg && (
              <div className="mb-4 p-3 rounded-xl bg-rose-50 text-rose-700 border border-rose-200 text-xs font-semibold text-center">
                {errorMsg}
              </div>
            )}

            {successMsg && (
              <div className="mb-4 p-3 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-semibold text-center">
                {successMsg}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              {isRegistering && (
                <div>
                  <label className="block text-slate-700 font-bold mb-1">Full Name</label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-900 focus:outline-none focus:border-indigo-600 focus:bg-white transition-all"
                    placeholder="e.g. Bhumika Nalla"
                  />
                </div>
              )}

              <div>
                <label className="block text-slate-700 font-bold mb-1">Email Address</label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-9 bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-900 focus:outline-none focus:border-indigo-600 focus:bg-white transition-all"
                    placeholder="bhumika@student.edu"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-slate-700 font-bold">Password</label>
                  {!isRegistering && (
                    <a href="#" className="text-[11px] font-semibold text-indigo-600 hover:underline">
                      Forgot Password?
                    </a>
                  )}
                </div>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" />
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-9 bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-900 focus:outline-none focus:border-indigo-600 focus:bg-white transition-all"
                    placeholder="••••••••"
                  />
                </div>
              </div>

              {isRegistering && (
                <>
                  <div>
                    <label className="block text-slate-700 font-bold mb-1">Account Role</label>
                    <select
                      value={role}
                      onChange={(e: any) => setRole(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-900 focus:outline-none focus:border-indigo-600 focus:bg-white transition-all"
                    >
                      <option value="USER">Student / Job Seeker</option>
                      <option value="HR">HR Recruiter (Requires Verification)</option>
                    </select>
                  </div>

                  {role === 'HR' && (
                    <div>
                      <label className="block text-slate-700 font-bold mb-1">Company Name</label>
                      <input
                        type="text"
                        required
                        value={companyName}
                        onChange={(e) => setCompanyName(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-900 focus:outline-none focus:border-indigo-600 focus:bg-white transition-all"
                        placeholder="e.g. TechCorp Innovations"
                      />
                    </div>
                  )}
                </>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-indigo-600 via-violet-600 to-indigo-700 hover:opacity-95 text-white font-bold shadow-lg shadow-indigo-600/25 transition-all text-xs flex items-center justify-center gap-2"
              >
                {loading ? (
                  'Authenticating...'
                ) : isRegistering ? (
                  'Complete Account Registration'
                ) : (
                  <>
                    Sign In to Portal <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>

            <div className="mt-6 text-center border-t border-slate-100 pt-4">
              <button
                onClick={() => {
                  setIsRegistering(!isRegistering);
                  setErrorMsg(null);
                  setSuccessMsg(null);
                }}
                className="text-xs text-indigo-600 hover:underline font-bold"
              >
                {isRegistering
                  ? 'Already have an account? Sign In'
                  : "Don't have an account? Create Account"}
              </button>
            </div>
          </div>
        </div>

      </div>

      {/* Footer */}
      <footer className="max-w-7xl w-full mx-auto border-t border-slate-200 pt-4 text-center text-xs text-slate-500">
        © 2026 Career Guidance Tracker | CareerPath. Built for Students, HR Recruiters, and Platform Administrators.
      </footer>
    </div>
  );
};
