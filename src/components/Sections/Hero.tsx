import React, { useState } from 'react';
import { ArrowRight, Code, Cpu, Globe, MessageSquare, Download, Check, ExternalLink } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../../utils';

export const Hero = () => {
  const [showCvModal, setShowCvModal] = useState(false);
  const [downloaded, setDownloaded] = useState(false);

  const handleDownloadCv = () => {
    setDownloaded(true);
    // Dynamic print window trigger for professional CV representation
    setTimeout(() => {
      window.print();
      setDownloaded(false);
    }, 1000);
  };

  const techStack = [
    { name: "React / Next.js", icon: Code, color: "text-blue-400" },
    { name: "Node / Express", icon: Globe, color: "text-green-400" },
    { name: "PostgreSQL / MySQL", icon: Check, color: "text-indigo-400" },
    { name: "ESP32 / IoT Devices", icon: Cpu, color: "text-amber-400" }
  ];

  return (
    <section id="home" className="relative min-h-[90vh] flex items-center justify-center bg-slate-950 text-white overflow-hidden py-24 transition-colors">
      {/* Dynamic Ambient Background Nodes */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-emerald-500/10 rounded-full filter blur-[100px] animate-pulse" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-teal-500/10 rounded-full filter blur-[100px] animate-pulse delay-700" />
        {/* Subtle matrix-like grid layout */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-20" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Main Info Column */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold uppercase tracking-[0.15em] mb-8"
            >
              <Cpu size={14} className="animate-spin" />
              Legese Tsegaye | IT Specialist
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-5xl md:text-7xl font-black mb-6 tracking-tight leading-[1.0]"
            >
              Building <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-green-400 bg-clip-text text-transparent">Full-Stack</span> Systems & <span className="bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">IoT</span> Blueprints
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg md:text-xl text-slate-300 mb-10 leading-relaxed font-light max-w-2xl"
            >
              Innovative technologist from Ethiopia specialized in secure reactive web apps, Espressif board controllers, routing infrastructure, diagnostics maintenance, and structured database architectures.
            </motion.p>

            {/* Quick Action CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap gap-4 mb-12 w-full"
            >
              <a 
                href="#contact"
                className="px-8 py-4 bg-emerald-555 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold rounded-2xl transition-all flex items-center gap-2.5 group shadow-xl shadow-emerald-500/20"
              >
                Hire Me Now
                <ArrowRight className="group-hover:translate-x-1 transition-transform" size={18} />
              </a>

              <button 
                onClick={() => setShowCvModal(true)}
                className="px-8 py-4 bg-slate-900 hover:bg-slate-800 border border-slate-800 text-white font-bold rounded-2xl transition-all flex items-center gap-2.5 shadow-md"
              >
                <Download size={18} />
                View & Download CV
              </button>
            </motion.div>

            {/* Micro Tech Stack Badges */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex flex-wrap gap-6 items-center"
            >
              <span className="text-xs uppercase font-extrabold tracking-widest text-slate-500">Core Stack</span>
              <div className="flex flex-wrap gap-3">
                {techStack.map((tech, idx) => (
                  <div key={idx} className="flex items-center gap-1.5 px-3.5 py-1.5 bg-slate-900 border border-slate-800 rounded-xl text-xs font-semibold text-slate-300">
                    <tech.icon className={cn("w-3.5 h-3.5", tech.color)} />
                    {tech.name}
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Graphical Avatar / Project mockup Column */}
          <div className="lg:col-span-5 flex justify-center items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 0.7 }}
              className="relative w-80 h-80 md:w-96 md:h-96 rounded-[3rem] overflow-hidden bg-gradient-to-br from-slate-900 to-slate-950 border border-slate-800 flex items-center justify-center p-8 shadow-2xl shadow-emerald-950/20 group cursor-pointer"
            >
              {/* Profile mockup frame */}
              <div className="absolute inset-2 rounded-[2.5rem] bg-slate-950/80 border border-slate-800/80 p-6 flex flex-col justify-between overflow-hidden">
                <div className="flex justify-between items-center z-10">
                  <div className="flex gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                  </div>
                  <span className="text-[10px] font-mono text-emerald-450 text-emerald-400 font-bold">LEGESE.sh</span>
                </div>

                <div className="flex-1 flex flex-col justify-center text-left my-6 z-10">
                  <code className="text-xs text-slate-400 font-mono mb-2">&gt; cat profile.json</code>
                  <pre className="text-xs text-emerald-300 font-mono leading-relaxed overflow-x-auto whitespace-pre-wrap">
{`{
  "name": "Legese Tsegaye",
  "role": "IT Professional",
  "email": "legesetsegaye41@gmail.com",
  "skills": ["Web", "IoT", "Cabling"],
  "location": "Ethiopia"
}`}
                  </pre>
                </div>

                <div className="flex gap-3 justify-start items-center z-10 border-t border-slate-900 pt-3">
                  <div className="w-5 h-5 bg-emerald-500 text-slate-950 rounded-full flex items-center justify-center text-[10px] font-bold">✓</div>
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Cloud Connected & Live</span>
                </div>

                {/* Animated tech ring effect */}
                <div className="absolute -bottom-10 -right-10 w-44 h-44 bg-emerald-500/20 rounded-full blur-2xl group-hover:bg-emerald-555 transition-colors" />
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Dynamic CV representation Modal */}
      <AnimatePresence>
        {showCvModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 overflow-y-auto bg-slate-950/50 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-4xl bg-white text-slate-900 rounded-[2.5rem] shadow-2xl p-8 md:p-12 max-h-[90vh] overflow-y-auto custom-scrollbar"
            >
              {/* Print View Wrapper */}
              <div id="cv-print-area">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-slate-200 pb-8 mb-8 gap-4">
                  <div>
                    <h2 className="text-3xl font-black text-slate-905 tracking-tight">Legese Tsegaye</h2>
                    <p className="text-emerald-600 font-bold text-sm uppercase tracking-wider mt-1">Innovative Full-Stack Software Developer & IoT Professional</p>
                    <p className="text-slate-555 text-xs text-slate-500 mt-2">Addis Ababa, Ethiopia | legesetsegaye41@gmail.com</p>
                  </div>
                  <div className="flex gap-3 no-print">
                    <button
                      onClick={handleDownloadCv}
                      className="px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold flex items-center gap-2 shadow-md"
                    >
                      {downloaded ? "Formatting..." : "Print & Save PDF"}
                    </button>
                    <button
                      onClick={() => setShowCvModal(false)}
                      className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl text-xs font-bold"
                    >
                      Close Window
                    </button>
                  </div>
                </div>

                {/* CV Body Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                  
                  {/* CV Left Profile Sidebar */}
                  <div className="md:col-span-1 space-y-8">
                    <div>
                      <h3 className="font-extrabold text-xs uppercase tracking-widest text-slate-400 mb-3 border-b pb-1">Professional Core</h3>
                      <ul className="space-y-1.5 text-xs text-slate-600 font-medium">
                        <li>• Web Apps & Enterprise ERPs</li>
                        <li>• ESP32/Arduino Hardware Modelling</li>
                        <li>• Smart Water Flow Ingestion</li>
                        <li>• LAN/WAN Switching Topology</li>
                        <li>• Relational Database Operations</li>
                        <li>• Structured Maintenance & Auditing</li>
                      </ul>
                    </div>

                    <div>
                      <h3 className="font-extrabold text-xs uppercase tracking-widest text-slate-400 mb-3 border-b pb-1">Expert Technology Stack</h3>
                      <p className="text-xs text-slate-600 leading-relaxed font-bold">
                        React, Node.js, Express, NextJS, Python (ESP IDF), Laravel PHP, MySQL, PostgreSQL, TailwindCSS, Bootstrap, AWS, Git.
                      </p>
                    </div>

                    <div>
                      <h3 className="font-extrabold text-xs uppercase tracking-widest text-slate-400 mb-3 border-b pb-1">Education Certification</h3>
                      <div className="space-y-3">
                        <div>
                          <p className="text-xs font-bold text-slate-900 leading-tight font-sans">B.Sc. in Electrical & Computer Engineering</p>
                          <p className="text-[10px] text-slate-500 font-medium">Major in Embedded Systems, IoT Architectures & Full-Stack Systems</p>
                        </div>
                        <div>
                          <p className="text-xs font-bold text-slate-900 leading-tight">Cisco Certified Network Associate (CCNA)</p>
                          <p className="text-[10px] text-slate-500">Cisco switching, security topologies</p>
                        </div>
                        <div>
                          <p className="text-xs font-bold text-slate-900 leading-tight">Certified IoT Architect (ESP32 / LoRa)</p>
                          <p className="text-[10px] text-slate-500">Firmware diagnostics and smart telemetry</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* CV Right Body Content */}
                  <div className="md:col-span-2 space-y-8 text-left">
                    <div>
                      <h3 className="font-extrabold text-xs uppercase tracking-widest text-slate-400 mb-4 border-b pb-1">Professional Chronological Timeline</h3>
                      <div className="space-y-6">
                        <div className="relative pl-6 border-l-2 border-emerald-500">
                          <span className="absolute -left-1.5 top-1.5 w-2.5 h-2.5 bg-emerald-500 rounded-full" />
                          <div className="flex justify-between items-center mb-1">
                            <span className="text-xs font-black text-slate-900">Lead IoT & Software Architect at Ethio Tech Solutions</span>
                            <span className="text-[10px] bg-slate-100 text-slate-600 font-bold px-2 py-0.5 rounded">2022 - Present</span>
                          </div>
                          <p className="text-xs text-slate-600 leading-relaxed">
                            Lead engineering team in designing full-stack IoT web monitors, client school enrollment dashboards, inventory modules, and city-wide network setup configurations. Optimized application server efficiency by 35% with proper asynchronous handling.
                          </p>
                        </div>

                        <div className="relative pl-6 border-l-2 border-slate-200">
                          <span className="absolute -left-1.5 top-1.5 w-2.5 h-2.5 bg-slate-400 rounded-full" />
                          <div className="flex justify-between items-center mb-1">
                            <span className="text-xs font-black text-slate-900">Full-Stack Web Craftsman Freelance (Africa & Remote)</span>
                            <span className="text-[10px] bg-slate-100 text-slate-600 font-bold px-2 py-0.5 rounded">2020 - 2022</span>
                          </div>
                          <p className="text-xs text-slate-600 leading-relaxed">
                            Designed robust landing sites, database-backed CRM platforms, and interactive map displays using leaflet APIs, NextJS, and Postgres for more than 20 local business clients.
                          </p>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h3 className="font-extrabold text-xs uppercase tracking-widest text-slate-400 mb-3 border-b pb-1">Primary Career Objective</h3>
                      <p className="text-xs text-slate-600 leading-relaxed font-medium">
                        Deliver high-performance, secure software applications integrated with hardware controllers to enhance real-time efficiency and automation in emerging business hubs across East Africa.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
