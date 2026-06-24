import React from 'react';

interface LogoProps {
  className?: string;
  variant?: 'light' | 'dark';
}

export const Logo: React.FC<LogoProps> = ({ className, variant = 'light' }) => (
  <div className={`flex items-center gap-3 ${className}`}>
    <div className="relative group">
      <div className="w-11 h-11 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl flex items-center justify-center shadow-lg transform group-hover:rotate-12 transition-all duration-300">
        <span className="text-white font-black text-xl tracking-tighter">LT</span>
      </div>
      <div className="absolute -inset-0.5 bg-emerald-500/20 blur rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
    </div>
    <div className="flex flex-col">
      <span className={`text-xl font-black tracking-tight leading-none ${variant === 'light' ? 'text-slate-900 dark:text-white' : 'text-white'}`}>
        LEGESE TSEGAYE
      </span>
      <div className="flex items-center gap-1.5 mt-1">
        <div className="h-px w-3 bg-emerald-500" />
        <span className="text-[9px] font-bold text-emerald-500 tracking-wider uppercase leading-none">
          IT Professional
        </span>
      </div>
    </div>
  </div>
);
