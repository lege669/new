import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ShieldAlert, ArrowRight, Lock, User, Info } from 'lucide-react';
import { safeFetch } from '../../utils';
import { Logo } from '../Logo';

interface LoginPageProps {
  onLogin: (user: any) => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({ onLogin }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    try {
      const res = await safeFetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });
      if (res && res.token) {
        localStorage.setItem('admin_token', res.token);
        onLogin(res.user);
      } else {
        setError('Invalid credentials');
      }
    } catch (err) {
      setError('Invalid credentials. Check your username/password');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-6 text-white relative overflow-hidden">
      {/* Background decoration elements */}
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-emerald-500/10 to-transparent pointer-events-none" />
      <div className="absolute -top-30 -right-30 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md relative z-10"
      >
        <div className="text-center mb-10">
          <Logo className="mx-auto mb-6" variant="dark" />
          <h1 className="text-3xl font-black bg-gradient-to-r from-emerald-400 to-teal-350 bg-clip-text text-transparent tracking-tight">Admin Portal</h1>
          <p className="text-slate-400 mt-2 text-sm leading-relaxed">Legese Tsegaye's Secure Portfolio Panel</p>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-10 rounded-[2.5rem] shadow-2xl">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="text-left">
              <label className="block text-xs font-extrabold text-slate-400 uppercase tracking-widest mb-2 ml-1">Username (Email)</label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                <input 
                  type="text" 
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 bg-slate-950 border border-slate-800 rounded-2xl text-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all font-semibold text-sm"
                  placeholder="name@email.com"
                  required
                />
              </div>
            </div>

            <div className="text-left">
              <label className="block text-xs font-extrabold text-slate-400 uppercase tracking-widest mb-2 ml-1">Password</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                <input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 bg-slate-950 border border-slate-800 rounded-2xl text-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all font-semibold text-sm"
                  placeholder="••••••••"
                  required
                />
              </div>
            </div>

            {error && (
              <motion.p 
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="text-rose-450 text-rose-500 text-xs font-black text-center"
              >
                {error}
              </motion.p>
            )}

            <button 
              type="submit"
              disabled={isLoading}
              className="w-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 py-4 rounded-2xl font-black tracking-wider text-xs uppercase flex items-center justify-center gap-2 transition-all shadow-lg shadow-emerald-555/10 disabled:opacity-50"
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  Sign In to Panel
                  <ArrowRight size={16} />
                </>
              )}
            </button>
          </form>

          {/* Prompt / Credentials Indicator */}
          <div className="mt-6 flex items-start gap-2.5 bg-slate-950/70 p-4 rounded-xl border border-slate-800 text-slate-450 text-[10px] text-slate-400 leading-relaxed text-left font-semibold">
            <Info size={14} className="text-emerald-400 shrink-0 mt-0.5" />
            <div>
              <p className="font-bold text-emerald-400 uppercase mb-0.5">Mock Database Credentials:</p>
              <p>Email: <span className="font-mono text-white">legesetsegaye41@gmail.com</span></p>
              <p>Password: <span className="font-mono text-white">legesepass2026</span></p>
            </div>
          </div>
        </div>

        <p className="text-center text-slate-500 text-xs mt-8 font-semibold uppercase tracking-wider">
          Secured & Managed Console
        </p>
      </motion.div>
    </div>
  );
};
