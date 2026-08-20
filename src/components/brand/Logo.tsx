import React from 'react';
import { Compass, TrendingUp, Sparkles } from 'lucide-react';

interface LogoProps {
  variant?: 'full' | 'icon' | 'compact';
  className?: string;
}

export const Logo: React.FC<LogoProps> = ({ variant = 'full', className = '' }) => {
  return (
    <div className={`flex items-center gap-3 select-none ${className}`}>
      {/* Icon Badge */}
      <div className="relative flex items-center justify-center w-10 h-10 rounded-2xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-violet-600 text-white shadow-md shadow-indigo-500/20 group">
        <Compass className="w-5 h-5 transition-transform duration-300 group-hover:rotate-45" />
        <TrendingUp className="w-3 h-3 text-cyan-300 absolute -top-1 -right-1 bg-violet-900 rounded-full p-0.5 border border-white" />
      </div>

      {variant !== 'icon' && (
        <div className="flex flex-col">
          <div className="flex items-center gap-1.5">
            <span className="text-lg font-extrabold text-slate-900 tracking-tight font-jakarta">
              Career<span className="text-indigo-600">Path</span>
            </span>
            <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-indigo-50 text-indigo-600 border border-indigo-200">
              PRO
            </span>
          </div>
          {variant === 'full' && (
            <span className="text-[10px] font-medium text-slate-500 tracking-normal -mt-0.5">
              Career Guidance Platform
            </span>
          )}
        </div>
      )}
    </div>
  );
};
