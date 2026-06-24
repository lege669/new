import React, { useState, useEffect } from 'react';
import { Search, Github, ExternalLink, Grid, Monitor, Cpu, Code2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { safeFetch } from '../../utils';
import { type Project } from '../../types';

export const SpacesSection = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [activeCategory, setActiveCategory] = useState('All');
  const [search, setSearch] = useState('');

  const fetchProjects = () => {
    safeFetch('/api/projects')
      .then(data => {
        if (data && data.length > 0) {
          setProjects(data);
        }
      })
      .catch(err => console.error("Projects fetch failed:", err));
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const categories = ['All', 'Full-Stack Development', 'Website Development', 'IoT Development'];

  const filteredProjects = projects.filter(p => {
    const matchesCategory = activeCategory === 'All' || p.category.toLowerCase() === activeCategory.toLowerCase();
    const matchesSearch = p.title.toLowerCase().includes(search.toLowerCase()) || 
                          p.description.toLowerCase().includes(search.toLowerCase()) ||
                          p.technologies.some(tech => tech.toLowerCase().includes(search.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="projects" className="py-24 bg-white dark:bg-slate-950 text-slate-900 dark:text-white transition-colors relative">
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top,rgba(16,185,129,0.03),transparent_60%)] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Block */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 gap-8 text-left">
          <div className="max-w-2xl">
            <span className="text-emerald-500 font-bold uppercase tracking-[0.2em] text-xs">My Engineering Portfolio</span>
            <h2 className="text-4xl md:text-5xl font-black mt-2 tracking-tight">Recent Projects Showcase</h2>
            <p className="text-slate-500 dark:text-slate-400 font-light mt-4 leading-relaxed">
              Browse through a curation of expert full-stack business applications, industrial Espressif smart boards, and customized dashboard systems.
            </p>
          </div>
        </div>

        {/* Filter controls and Search */}
        <div className="bg-slate-50 dark:bg-slate-900 p-6 rounded-[2rem] border border-slate-100 dark:border-slate-800 mb-12 flex flex-col md:flex-row gap-6 justify-between items-center">
          
          {/* Categories list */}
          <div className="flex flex-wrap gap-2 justify-center md:justify-start w-full md:w-auto">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${
                  activeCategory === cat
                    ? "bg-slate-950 dark:bg-slate-555 bg-emerald-500 text-slate-950 font-black shadow-lg shadow-emerald-500/20"
                    : "bg-white dark:bg-slate-950 text-slate-600 dark:text-slate-400 border border-slate-200/50 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-900"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search box */}
          <div className="relative w-full md:max-w-xs">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-600" size={16} />
            <input
              type="text"
              placeholder="Search by tech or name..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-11 pr-4 py-3 bg-white dark:bg-slate-950 border border-slate-200/50 dark:border-slate-800 rounded-xl text-xs font-bold focus:outline-none focus:ring-2 focus:ring-emerald-550/20 focus:border-emerald-500 text-slate-900 dark:text-white"
            />
          </div>
        </div>

        {/* Projects Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => (
              <motion.div
                layout
                key={project.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="group bg-slate-50 dark:bg-slate-900 rounded-[2.5rem] overflow-hidden border border-slate-100 dark:border-slate-800 hover:border-emerald-500/30 dark:hover:border-emerald-500/30 hover:shadow-2xl hover:shadow-emerald-950/10 transition-all flex flex-col justify-between"
              >
                {/* Product/App Header mockup frame */}
                <div className="aspect-[4/3] overflow-hidden relative bg-slate-900 flex items-center justify-center p-2">
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover rounded-2xl group-hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  {/* Category overlay label */}
                  <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1 bg-slate-950/80 backdrop-blur-md rounded-xl text-[10px] font-extrabold text-emerald-400 uppercase tracking-widest border border-slate-800">
                    <Code2 size={10} />
                    {project.category}
                  </span>
                </div>

                {/* Body Details */}
                <div className={`p-8 text-left flex-1 flex flex-col justify-between ${idx === 2 ? 'bg-white dark:bg-slate-950 rounded-b-[2.5rem]' : ''}`}>
                  <div>
                    <h3 className="text-xl font-black text-slate-900 dark:text-white tracking-tight mb-3 group-hover:text-emerald-400 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-slate-500 dark:text-slate-400 text-xs font-light leading-relaxed mb-6">
                      {project.description}
                    </p>
                  </div>

                  <div>
                    {/* Tech tags list */}
                    <div className="flex flex-wrap gap-1.5 mb-6">
                      {project.technologies.map((tech, tIdx) => (
                        <span key={tIdx} className="px-2.5 py-1 bg-white dark:bg-slate-950 text-slate-600 dark:text-slate-400 rounded-lg text-[10px] font-bold border border-slate-200/50 dark:border-slate-800">
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="h-px bg-slate-100 dark:bg-slate-800 mb-6" />

                    {/* Footer Button trigger Links */}
                    <div className="flex justify-between items-center">
                      <a 
                        href={project.githubUrl} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-slate-500 dark:text-slate-400 hover:text-emerald-400 dark:hover:text-emerald-400 transition-colors"
                      >
                        <Github size={14} /> Repository Link
                      </a>

                      {project.demoUrl && (
                        <a 
                          href={project.demoUrl} 
                          target="_blank" 
                          rel="noopener noreferrer" 
                          className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest text-emerald-500 hover:text-emerald-400 transition-colors"
                        >
                          Live Demo <ExternalLink size={12} />
                        </a>
                      )}
                    </div>
                  </div>
                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {filteredProjects.length === 0 && (
          <div className="text-center py-24 select-none">
            <p className="text-slate-400 font-medium">No engineering projects match your current lookup.</p>
          </div>
        )}

      </div>
    </section>
  );
};
