import React, { useState, useEffect } from 'react';
import { BookOpen, ArrowRight, Calendar, Clock, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { safeFetch } from '../../utils';
import { type BlogPost } from '../../types';

export const NewsSection = () => {
  const [blogs, setBlogs] = useState<BlogPost[]>([]);
  const [selectedBlog, setSelectedBlog] = useState<BlogPost | null>(null);

  const fetchBlogs = () => {
    safeFetch('/api/blog')
      .then(data => {
        if (data && data.length > 0) {
          setBlogs(data);
        }
      })
      .catch(err => console.error("Blog fetch failed:", err));
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  return (
    <section id="blog" className="py-24 bg-white dark:bg-slate-950 text-slate-900 dark:text-white transition-colors relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Block */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16 text-left">
          <div className="max-w-2xl">
            <span className="text-emerald-555 text-emerald-500 font-bold uppercase tracking-[0.2em] text-xs">Featured Research Publications</span>
            <h2 className="text-4xl md:text-5xl font-black mt-2 tracking-tight">Recent Insights & Blog</h2>
            <p className="text-slate-500 dark:text-slate-400 font-light mt-4 leading-relaxed">
              In-depth technical architecture concepts, database optimization studies, and step-by-step firmware debugging instructions.
            </p>
          </div>
        </div>

        {/* Blog Post Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {blogs.map((post, idx) => (
            <motion.div
              key={post.id || idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              onClick={() => setSelectedBlog(post)}
              className="group cursor-pointer bg-slate-50 dark:bg-slate-900 rounded-[2.5rem] overflow-hidden border border-slate-100 dark:border-slate-800 hover:border-emerald-500/30 dark:hover:border-emerald-500/30 hover:shadow-2xl transition-all flex flex-col justify-between"
            >
              <div>
                {/* Responsive banner frame */}
                <div className="aspect-video overflow-hidden relative">
                  <img 
                    src={post.image} 
                    alt={post.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1 bg-slate-950/80 backdrop-blur-md border border-slate-800 rounded-xl text-[10px] font-extrabold text-emerald-400 uppercase tracking-widest">
                    {post.category}
                  </span>
                </div>

                {/* Body details info */}
                <div className="p-8 text-left">
                  <div className="flex items-center gap-4 text-slate-400 text-[10px] font-extrabold uppercase tracking-widest mb-4">
                    <span className="flex items-center gap-1.5">
                      <Calendar size={12} className="text-emerald-555 text-emerald-500" />
                      {new Date(post.createdAt).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Clock size={12} className="text-emerald-500" />
                      4 min read
                    </span>
                  </div>

                  <h3 className="text-xl font-black text-slate-900 dark:text-white tracking-tight leading-snug mb-3 group-hover:text-emerald-400 transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-slate-500 dark:text-slate-400 text-xs font-light leading-relaxed line-clamp-3">
                    {post.content}
                  </p>
                </div>
              </div>

              {/* Read button link footer bar */}
              <div className="p-8 pt-0 text-left">
                <div className="h-px bg-slate-100 dark:bg-slate-800 mb-6" />
                <button className="text-slate-900 dark:text-white font-black text-xs uppercase tracking-widest flex items-center gap-2 group-hover:text-emerald-400 dark:group-hover:text-emerald-400 transition-colors">
                  Read Full Publication
                  <ArrowRight size={14} className="group-hover:translate-x-1.5 transition-transform" />
                </button>
              </div>

            </motion.div>
          ))}
        </div>

      </div>

      {/* Dynamic Pop-up Modal representing Selected Blog Post */}
      <AnimatePresence>
        {selectedBlog && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/65 backdrop-blur-md overflow-y-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-3xl bg-white dark:bg-slate-950 text-slate-900 dark:text-white rounded-[2.5rem] shadow-2xl p-8 md:p-12 max-h-[85vh] overflow-y-auto custom-scrollbar border border-slate-100 dark:border-slate-800"
            >
              {/* Header Close triggers */}
              <button
                onClick={() => setSelectedBlog(null)}
                className="absolute top-6 right-6 p-2.5 bg-slate-100 dark:bg-slate-900 hover:bg-rose-500 hover:text-white text-slate-500 dark:text-slate-400 rounded-full transition-all"
                title="Close Info Pane"
              >
                <X size={18} />
              </button>

              <div className="text-left mt-4">
                <span className="inline-block px-3 py-1 bg-emerald-500/10 border border-emerald-500/30 rounded-xl text-[10px] font-extrabold text-emerald-500 uppercase tracking-widest mb-4">
                  {selectedBlog.category}
                </span>

                <h2 className="text-3xl md:text-4xl font-black text-slate-900 dark:text-white tracking-tight mb-4">
                  {selectedBlog.title}
                </h2>

                <div className="flex items-center gap-4 text-slate-400 text-xs font-semibold uppercase tracking-widest mb-8 border-b border-slate-100 dark:border-slate-800 pb-4">
                  <span>{new Date(selectedBlog.createdAt).toDateString()}</span>
                  <span>•</span>
                  <span>Senior IT Publication</span>
                </div>

                {/* Banner representation */}
                <div className="w-full aspect-video rounded-3xl overflow-hidden mb-8 shadow-inner">
                  <img src={selectedBlog.image} alt="Banner" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>

                {/* Markdown representation body text */}
                <div className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed font-light space-y-4 whitespace-pre-wrap">
                  {selectedBlog.content}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
