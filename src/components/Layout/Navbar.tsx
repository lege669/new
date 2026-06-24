import React, { useState, useEffect } from 'react';
import { Menu, X, Sun, Moon, ShieldAlert, Clock, Activity, Globe, AppWindow, ExternalLink, RefreshCw, Sparkles, Bot } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../../utils';
import { Logo } from '../Logo';

interface NavbarProps {
  activePage: string;
  setActivePage: (p: string) => void;
  darkMode: boolean;
  setDarkMode: (d: boolean) => void;
}

export const Navbar = ({ activePage, setActivePage, darkMode, setDarkMode }: NavbarProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [localTime, setLocalTime] = useState('');

  // Track scrolling status to convert to floating layout
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Live Clock calibrated specifically for East Africa Time EAT (Africa/Addis_Ababa timezone)
  useEffect(() => {
    const updateTime = () => {
      try {
        const options: Intl.DateTimeFormatOptions = {
          timeZone: 'Africa/Addis_Ababa',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: true,
        };
        setLocalTime(new Date().toLocaleTimeString('en-US', options));
      } catch (err) {
        // Fallback for environments lacking localized timezone parameters
        setLocalTime(new Date().toLocaleTimeString());
      }
    };
    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'Biography' },
    { id: 'services', label: 'Services' },
    { id: 'projects', label: 'Projects' },
    { id: 'skills', label: 'Skills' },
    { id: 'testimonials', label: 'Testimonials' },
    { id: 'blog', label: 'Blog' },
    { id: 'contact', label: 'Contact' },
  ];

  return (
    <nav className={cn(
      "sticky top-0 z-40 w-full transition-all duration-300",
      scrolled 
        ? "bg-white/90 dark:bg-slate-950/90 backdrop-blur-md shadow-lg border-b border-slate-200/50 dark:border-slate-900/50 py-1"
        : "bg-white dark:bg-slate-950 border-b border-slate-200/60 dark:border-slate-900/60 py-3"
    )}>
      
      {/* Top micro-utility status bar */}
      <div className={cn(
        "hidden lg:block border-b text-[11px] pb-2 transition-all duration-300",
        scrolled 
          ? "opacity-0 h-0 overflow-hidden border-transparent pointer-events-none mb-0" 
          : "opacity-100 border-slate-100 dark:border-slate-900/50 text-slate-500 dark:text-slate-400 font-semibold mb-2"
      )}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="tracking-tight text-xs">
                Legese Core Dev: <span className="font-extrabold text-slate-800 dark:text-slate-200">Online</span>
              </span>
            </span>
            <span className="text-slate-300 dark:text-slate-800 font-light">|</span>
            <span className="flex items-center gap-1.5">
              <Activity size={12} className="text-indigo-400" />
              <span>App Status: <span className="font-mono text-indigo-500 dark:text-indigo-400 font-bold">Latency 14ms</span></span>
            </span>
          </div>
          
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5">
              <Clock size={12} className="text-emerald-500 animate-pulse" />
              <span>Ethiopia Local Time: <span className="font-mono font-bold text-slate-800 dark:text-slate-200">{localTime}</span></span>
            </span>
            <span className="text-slate-300 dark:text-slate-800 font-light">|</span>
            <span className="bg-emerald-500/10 dark:bg-emerald-950/40 text-[9px] text-emerald-600 dark:text-emerald-400 font-black tracking-widest uppercase px-2 py-0.5 rounded border border-emerald-500/15">
              ETHIOPIA (UTC+3)
            </span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 sm:h-18">
          
          {/* Logo Brand with click trigger & Live AI Status indicator */}
          <div className="flex items-center gap-6">
            <button 
              onClick={() => {
                setActivePage('home');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }} 
              className="flex items-center gap-2 hover:opacity-90 active:scale-95 transition-all text-left focus:outline-none"
              title="Return to Home"
            >
              <Logo />
            </button>

            {/* AI Active Pulse Indicator */}
            <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-[10px] font-black text-emerald-600 dark:text-emerald-400 uppercase tracking-widest">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 animate-bounce" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span className="flex items-center gap-1">
                AI Co-Pilot
                <Sparkles size={11} className="text-emerald-500 dark:text-emerald-400 animate-pulse" />
              </span>
            </div>

            {/* Desktop Navigation Link Cluster */}
            <div className="hidden xl:flex items-center gap-1 bg-slate-100/50 dark:bg-slate-900/30 p-1 rounded-2xl border border-slate-200/20">
              {navItems.map(item => (
                <button
                  key={item.id}
                  onMouseEnter={() => setHoveredId(item.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  onClick={() => {
                    setActivePage(item.id);
                    const element = document.getElementById(item.id);
                    if (element) {
                      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }
                  }}
                  className="relative px-3.5 py-2 rounded-xl text-xs font-bold transition-colors focus:outline-none"
                >
                  {/* Sliding Hover Underlay Pill */}
                  {hoveredId === item.id && (
                    <motion.span
                      layoutId="nav-hover-pill"
                      className="absolute inset-0 bg-slate-200/50 dark:bg-slate-900 rounded-xl -z-10"
                      transition={{ type: "spring", stiffness: 380, damping: 26 }}
                    />
                  )}
                  
                  {/* High Contrast Selected indicator */}
                  <span className={cn(
                    "relative transition-all duration-200",
                    activePage === item.id 
                      ? "text-emerald-600 dark:text-emerald-400 font-black tracking-wide" 
                      : "text-slate-650 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
                  )}>
                    {item.label}
                    {activePage === item.id && (
                      <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-1 h-1 bg-emerald-500 rounded-full" />
                    )}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Desktop Right Controller Shell */}
          <div className="hidden xl:flex items-center gap-3">
            {/* Dark & Light Theme Controller */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-900 dark:hover:bg-slate-850 text-slate-800 dark:text-slate-200 transition-all border border-slate-200/40 dark:border-slate-800/40"
              title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
            >
              {darkMode ? (
                <Sun size={15} className="text-amber-400 animate-pulse" />
              ) : (
                <Moon size={15} className="text-indigo-600" />
              )}
            </button>

            {/* Sparkly AI summon trigger */}
            <button
              onClick={() => window.dispatchEvent(new CustomEvent("open-portfolio-ai"))}
              className="flex items-center gap-2 px-4 py-2.5 bg-emerald-500/10 hover:bg-emerald-500 hover:text-slate-950 border border-emerald-500/20 text-emerald-500 text-xs font-black uppercase tracking-wider rounded-xl transition-all shadow-md active:scale-95"
              title="Activate Interactive Custom AI Assistant"
            >
              <Bot size={13} className="animate-bounce" />
              <span>Ask AI Co-Pilot</span>
            </button>

            {/* Quick Consultation Callout or Admin Access */}
            <button 
              onClick={() => setActivePage('admin')}
              className={cn(
                "relative overflow-hidden px-5 py-2.5 rounded-xl text-xs font-extrabold tracking-wide uppercase transition-all shadow-md flex items-center gap-2 group",
                activePage === 'admin'
                  ? "bg-emerald-600 text-white"
                  : "bg-slate-950 dark:bg-white text-white dark:text-slate-950 hover:bg-slate-900 dark:hover:bg-slate-100 hover:text-white"
              )}
            >
              <ShieldAlert size={14} className="group-hover:rotate-12 transition-transform" />
              <span>Admin Portal</span>
            </button>
          </div>

          {/* Mobile Navigation controls */}
          <div className="flex items-center gap-2 xl:hidden">
            {/* Sparkle shortcut for mobile */}
            <button
              onClick={() => window.dispatchEvent(new CustomEvent("open-portfolio-ai"))}
              className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-500 hover:bg-emerald-500 hover:text-slate-950 active:scale-90 transition-all outline-none"
              title="Open AI Chat"
            >
              <Bot size={16} className="animate-pulse" />
            </button>

            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-900 text-slate-800 dark:text-slate-200 hover:scale-105 active:scale-95 transition-all outline-none"
              title="Toggle theme"
            >
              {darkMode ? <Sun size={16} className="text-amber-400" /> : <Moon size={16} className="text-indigo-600" />}
            </button>
            
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-900 text-slate-900 dark:text-white hover:scale-105 active:scale-95 transition-all outline-none"
              aria-label="Toggle navigation menu"
            >
              {isMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>

        </div>
      </div>

      {/* Full scale sliding responsive layout panel */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="xl:hidden border-t border-slate-200 dark:border-slate-900 bg-white dark:bg-slate-950 overflow-hidden shadow-2xl"
          >
            <div className="px-4 py-6 space-y-4 max-h-[85vh] overflow-y-auto">
              <div className="grid grid-cols-2 gap-2">
                {navItems.map((item, idx) => (
                  <motion.button
                    key={item.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.04 }}
                    onClick={() => {
                      setActivePage(item.id);
                      setIsMenuOpen(false);
                      const element = document.getElementById(item.id);
                      if (element) {
                        element.scrollIntoView({ behavior: 'smooth' });
                      }
                    }}
                    className={cn(
                      "text-left px-4 py-3 rounded-2xl text-xs font-bold transition-all flex items-center justify-between border",
                      activePage === item.id 
                        ? "bg-emerald-50 text-emerald-600 border-emerald-500/30 dark:bg-emerald-950/20 dark:text-emerald-400 dark:border-emerald-500/20" 
                        : "bg-slate-50 dark:bg-slate-900/40 border-transparent text-slate-600 dark:text-slate-350 hover:bg-slate-100 dark:hover:bg-slate-900"
                    )}
                  >
                    <span>{item.label}</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-300 dark:bg-slate-800 shrink-0" />
                  </motion.button>
                ))}
              </div>

              {/* Mobile Meta Dashboard block */}
              <div className="p-4 bg-slate-50 dark:bg-slate-900/60 rounded-3xl border border-slate-100 dark:border-slate-900 space-y-3">
                <div className="flex justify-between items-center text-[10px] uppercase tracking-widest font-bold text-slate-400">
                  <span>Hub Metrics</span>
                  <span className="inline-block w-2 h-2 rounded-full bg-emerald-550 bg-emerald-500 animate-pulse" />
                </div>
                
                <div className="grid grid-cols-2 gap-4 pt-1">
                  <div>
                    <span className="text-[10px] text-slate-400 block font-semibold">Local Time</span>
                    <span className="text-xs font-mono font-bold text-slate-800 dark:text-slate-200">{localTime || "Retrieving..."}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 block font-semibold">Hub Location</span>
                    <span className="text-xs font-bold text-slate-800 dark:text-slate-200">Ethiopia</span>
                  </div>
                </div>
              </div>

              {/* Admin Portal mobile trigger */}
              <button 
                onClick={() => {
                  setActivePage('admin');
                  setIsMenuOpen(false);
                }}
                className="w-full bg-slate-950 dark:bg-white text-white dark:text-slate-950 py-3.5 px-4 rounded-2xl text-xs font-extrabold tracking-wide uppercase flex items-center justify-center gap-2 hover:opacity-90 transition-all border border-transparent dark:border-slate-150"
              >
                <ShieldAlert size={15} />
                <span>Admin Console</span>
              </button>

            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </nav>
  );
};
