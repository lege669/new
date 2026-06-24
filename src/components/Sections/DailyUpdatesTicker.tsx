import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { safeFetch } from '../../utils';
import { type UpdateItem } from '../../types';

export const DailyUpdatesTicker = () => {
  const [updates, setUpdates] = useState<UpdateItem[]>([]);

  useEffect(() => {
    safeFetch('/api/updates')
      .then(data => {
        if (data) setUpdates(data);
      })
      .catch(err => console.error("Updates fetch failed:", err));
  }, []);

  if (!updates || updates.length === 0) return null;

  return (
    <motion.div 
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-slate-900 text-white py-3 overflow-hidden whitespace-nowrap relative z-40 border-y border-white/5"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center">
        <div className="flex items-center gap-2 px-3 py-1 bg-emerald-600 rounded-full text-[10px] font-bold uppercase tracking-widest mr-8 shrink-0 animate-pulse">
          <div className="w-1.5 h-1.5 bg-white rounded-full" />
          Live Updates
        </div>
        <div className="flex animate-marquee items-center">
          {[...updates, ...updates, ...updates].map((update, idx) => (
            <div key={`${update.id}-${idx}`} className="flex items-center gap-4 mx-12">
              <span className="text-emerald-400 font-bold text-[10px] uppercase tracking-widest">
                [{update.type}]
              </span>
              <span className="text-sm font-medium text-slate-200">{update.title}</span>
              <span className="text-sm text-slate-400">— {update.content}</span>
              <div className="w-1.5 h-1.5 bg-slate-700 rounded-full" />
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};
