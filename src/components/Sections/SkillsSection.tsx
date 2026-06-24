import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Code, Server, Database, Cpu, Sparkles, CheckCircle2, 
  Layers, BadgeAlert, Orbit, HardDrive, Network 
} from 'lucide-react';

interface Skill {
  name: string;
  level: number; // percentage
  badges: string[];
}

interface SkillCategory {
  title: string;
  description: string;
  icon: React.ElementType;
  accentClass: string;
  bgClass: string;
  skills: Skill[];
}

export const SkillsSection: React.FC = () => {
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

  const categories: SkillCategory[] = [
    {
      title: "Electrical & IoT Engineering",
      description: "Hardware micro-controller integration, analog telemetry networks, and telemetry dashboards built on ECE protocols.",
      icon: Cpu,
      accentClass: "text-amber-500 border-amber-500/30 bg-amber-500/10",
      bgClass: "from-amber-500/5 to-transparent",
      skills: [
        { name: "ESP32 / Arduino C++ Prototyping", level: 95, badges: ["GPIO", "I2C", "SPI", "Wi-Fi OTA"] },
        { name: "Cisco Routing & CCNA Configuration", level: 92, badges: ["VLANs", "Subnetting", "OSPF", "Cabling"] },
        { name: "IoT Flow & Sensor Telemetry", level: 94, badges: ["Soil Moisture", "Flow Rates", "calibration"] },
        { name: "Hardware Power Management", level: 88, badges: ["Deep Sleep", "LiPo charging", "Regulators"] }
      ]
    },
    {
      title: "Frontend Engineering",
      description: "Interactive and pixel-perfect high-fidelity client applications, transitions, and state containers.",
      icon: Code,
      accentClass: "text-emerald-500 border-emerald-500/30 bg-emerald-500/10",
      bgClass: "from-emerald-500/5 to-transparent",
      skills: [
        { name: "React & Vite Systems", level: 96, badges: ["Hooks", "Context API", "SPA Speed"] },
        { name: "TypeScript Type Safety", level: 93, badges: ["Strict types", "Generics", "Narrowing"] },
        { name: "Tailwind CSS Design System", level: 96, badges: ["Utility-First", "Dark Theme", "Responsive"] },
        { name: "Framer Motion (motion/react)", level: 88, badges: ["Layout Animations", "Gestures"] }
      ]
    },
    {
      title: "Backend Services & API Layer",
      description: "Solid, scalable application controllers using Node.js and object relational maps with deep protection schemas.",
      icon: Server,
      accentClass: "text-blue-500 border-blue-500/30 bg-blue-500/10",
      bgClass: "from-blue-500/5 to-transparent",
      skills: [
        { name: "Node.js & Express Server", level: 94, badges: ["REST standard", "Event Loop", "Vite SSR"] },
        { name: "JWT Securing & Authentication", level: 92, badges: ["Auth Guards", "Roles", "Cookie Sessions"] },
        { name: "Relational DB (PostgreSQL & MySQL)", level: 90, badges: ["Indexing", "Foreign keys", "Drizzle"] },
        { name: "PHP & Laravel Architectures", level: 85, badges: ["MVC Pattern", "Migrations"] }
      ]
    },
    {
      title: "Data Systems & Infrastructure",
      description: "Automated analysis suites, structured indexing logs, server administration, and continuous integration engines.",
      icon: Database,
      accentClass: "text-indigo-500 border-indigo-500/30 bg-indigo-500/10",
      bgClass: "from-indigo-500/5 to-transparent",
      skills: [
        { name: "Advanced Data Entry & Automation", level: 95, badges: ["Excel macros", "Pandas cleanup", "CSV schemas"] },
        { name: "Linux Server Administration", level: 88, badges: ["PM2 logs", "Nginx proxy", "Cron tasks"] },
        { name: "Docker Container Deployments", level: 82, badges: ["Dockerfiles", "Layer caching"] },
        { name: "NoSQL Caching Systems (MongoDB / Redis)", level: 85, badges: ["Aggregations", "Pub/Sub"] }
      ]
    }
  ];

  return (
    <section id="expert-skills" className="py-24 bg-white dark:bg-slate-950 border-t border-slate-100 dark:border-slate-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 text-left sm:text-center">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-500/10 border border-emerald-500/25 rounded-full text-[10px] font-extrabold text-emerald-600 dark:text-emerald-400 uppercase tracking-widest mb-3">
            <Orbit size={11} className="animate-spin-slow text-emerald-500" />
            Core Capabilities
          </span>
          <h2 className="text-3xl md:text-5xl font-black tracking-tight text-slate-900 dark:text-white leading-tight">
            Interdisciplinary Skills Index
          </h2>
          <p className="text-xs md:text-sm text-slate-500 dark:text-slate-400 font-medium mt-3 max-w-2xl mx-auto leading-relaxed">
            As an <strong className="text-slate-900 dark:text-white">Electrical & Computer Engineer</strong>, Legese bridges physical telecommunication layers with advanced browser applications, modern databases, and AI runtimes.
          </p>
        </div>

        {/* Categories Grid layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {categories.map((category, catIndex) => {
            const Icon = category.icon;
            return (
              <motion.div
                key={catIndex}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.4, delay: catIndex * 0.1 }}
                className={`p-6 sm:p-8 bg-slate-50 dark:bg-slate-900/40 border border-slate-200/50 dark:border-slate-800/60 rounded-[2rem] shadow-sm hover:shadow-md transition-all flex flex-col relative overflow-hidden bg-gradient-to-br ${category.bgClass}`}
              >
                {/* Visual glow backdrop elements */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/5 rounded-full blur-2xl pointer-events-none" />

                <div className="flex items-start gap-4 mb-6">
                  <div className={`p-3.5 rounded-2xl border ${category.accentClass} shrink-0`}>
                    <Icon size={22} />
                  </div>
                  <div className="text-left">
                    <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">{category.title}</h3>
                    <p className="text-xs text-slate-550 dark:text-slate-400 font-medium mt-1 leading-relaxed">
                      {category.description}
                    </p>
                  </div>
                </div>

                {/* Skills indicators cluster */}
                <div className="space-y-6 flex-1">
                  {category.skills.map((skill, skillIdx) => {
                    const isHovered = hoveredSkill === skill.name;
                    return (
                      <div 
                        key={skillIdx}
                        className="space-y-2 text-left"
                        onMouseEnter={() => setHoveredSkill(skill.name)}
                        onMouseLeave={() => setHoveredSkill(null)}
                      >
                        {/* Title and Percentage indicator */}
                        <div className="flex justify-between items-center text-xs font-bold uppercase tracking-wide">
                          <span className="text-slate-800 dark:text-slate-200 flex items-center gap-1.5 transition-colors">
                            <CheckCircle2 size={13} className="text-emerald-500 shrink-0" />
                            {skill.name}
                          </span>
                          <span className="text-emerald-600 dark:text-emerald-400 font-black">{skill.level}%</span>
                        </div>

                        {/* Progress Bar Container */}
                        <div className="h-2 bg-slate-200/60 dark:bg-slate-800/80 rounded-full overflow-hidden relative border border-slate-200/30 dark:border-slate-800/20">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${skill.level}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, ease: "easeOut", delay: skillIdx * 0.05 }}
                            className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 rounded-full relative"
                          >
                            {/* Scanning overlay dynamic shimmer */}
                            <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent_0%,rgba(255,255,255,0.15)_50%,transparent_100%)] animate-pulse-progress" />
                          </motion.div>
                        </div>

                        {/* Badges Drawer list */}
                        <div className="flex flex-wrap gap-1 pt-1">
                          {skill.badges.map((badge, bIdx) => (
                            <span
                              key={bIdx}
                              className={`px-2 py-0.5 rounded-md text-[10px] font-semibold transition-all ${
                                isHovered 
                                  ? "bg-emerald-500/20 text-emerald-600 dark:text-emerald-300 border border-emerald-500/25 scale-[1.02]"
                                  : "bg-slate-100 dark:bg-slate-900/60 text-slate-500 dark:text-slate-400 border border-transparent"
                              }`}
                            >
                              #{badge}
                            </span>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>

              </motion.div>
            );
          })}
        </div>

        {/* ECE Collaboration Pitch Banner */}
        <div className="mt-12 p-6 md:p-8 bg-slate-950 dark:bg-slate-950 border border-slate-850 dark:border-slate-900 rounded-[2.5rem] flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden text-left shadow-xl">
          <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/5 to-transparent pointer-events-none" />
          <div className="relative z-10 flex gap-4">
            <div className="w-12 h-12 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl flex items-center justify-center text-emerald-400 shrink-0 mt-1">
              <Network size={20} />
            </div>
            <div>
              <h3 className="text-base font-black text-white">Need a dynamic hardware + fullstack engineer?</h3>
              <p className="text-xs text-slate-400 font-medium max-w-2xl mt-1">
                Legese crafts custom multi-tier micro-services, sensor monitoring interfaces, and industrial network router configurations for agricultural telemetry or remote automation installations. Let's discuss your specification scopes!
              </p>
            </div>
          </div>
          <button
            onClick={() => {
              const contactSection = document.getElementById('contact');
              if (contactSection) {
                contactSection.scrollIntoView({ behavior: 'smooth' });
              }
            }}
            className="px-6 py-3 bg-emerald-500 hover:bg-emerald-400 active:scale-95 text-slate-950 font-black text-xs uppercase tracking-wider rounded-xl transition-all shadow-lg shrink-0 w-full md:w-auto text-center"
          >
            Contact Legese
          </button>
        </div>

      </div>
    </section>
  );
};
