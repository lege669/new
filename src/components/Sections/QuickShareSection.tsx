import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Code, Server, Database, Settings, ShieldCheck, Cpu, Sparkles, Check, Flame, ChevronRight, Bookmark } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

export const QuickShareSection = () => {
  const [activeTab, setActiveTab] = useState<'frontend' | 'backend' | 'database' | 'iot'>('frontend');
  
  // States for diagnostic recommender
  const [selectedSkills, setSelectedSkills] = useState<string[]>(['React', 'Node.js']);
  const [experienceLevel, setExperienceLevel] = useState<string>('Intermediate');
  const [isGenerating, setIsGenerating] = useState(false);
  const [aiRoadmap, setAiRoadmap] = useState<string>('');
  const [errorMessage, setErrorMessage] = useState<string>('');

  const skillGroups = {
    frontend: [
      { name: "React / Vite.js", value: 95 },
      { name: "Next.js / SSR", value: 90 },
      { name: "TypeScript Type Safety", value: 92 },
      { name: "Tailwind CSS & UI Polish", value: 96 },
      { name: "Framer Motion Animations", value: 88 },
      { name: "HTML5 / Responsive Canvas", value: 95 }
    ],
    backend: [
      { name: "Node.js Platform", value: 92 },
      { name: "Express REST APIs", value: 95 },
      { name: "PHP / Laravel Architectures", value: 85 },
      { name: "JWT Encryption Roles", value: 92 },
      { name: "Server Deployments (PM2/Linux)", value: 84 },
      { name: "Secure Middleware Sanitation", value: 90 }
    ],
    database: [
      { name: "PostgreSQL Engineering", value: 90 },
      { name: "MySQL Relational Setup", value: 92 },
      { name: "MongoDB NoSQL Caching", value: 85 },
      { name: "Optimized Query Architectures", value: 88 },
      { name: "Drizzle ORM & Migrations", value: 90 }
    ],
    iot: [
      { name: "ESP32 C++ Micro prototyping", value: 95 },
      { name: "Cisco Switching Configuration (CCNA)", value: 92 },
      { name: "Circuitry Diagnostics Mounting", value: 90 },
      { name: "Smart Water flow Telemetry Ingestion", value: 94 },
      { name: "Computer Hardware Diagnostics Maintenance", value: 95 }
    ]
  };

  const tabs = [
    { id: 'frontend' as const, label: 'Frontend Stack', icon: Code },
    { id: 'backend' as const, label: 'Backend Server', icon: Server },
    { id: 'database' as const, label: 'Database Architect', icon: Database },
    { id: 'iot' as const, label: 'Hardware / IoT', icon: Cpu }
  ];

  // Available selectable items categorized
  const selectableCatalog = [
    { category: 'Frontend Web', list: ['HTML5', 'CSS3', 'JavaScript', 'React', 'Next.js', 'Tailwind CSS', 'TypeScript'] },
    { category: 'Backend Server', list: ['Node.js', 'Express.js', 'PHP', 'Laravel', 'REST APIs', 'JWT Securing'] },
    { category: 'Databases', list: ['PostgreSQL', 'MySQL', 'MongoDB', 'Drizzle ORM', 'Redis'] },
    { category: 'IoT & Hardware', list: ['Arduino', 'ESP32', 'Sensors integration', 'C++ Circuits', 'WebSockets', 'Modbus'] },
    { category: 'Networks & Infra', list: ['LAN/WAN Network Routing', 'Cisco Switching', 'Server Admin', 'Docker Containers'] }
  ];

  const experienceTiers = [
    { name: 'Beginner', desc: 'Aspiring / learning core mechanics' },
    { name: 'Intermediate', desc: 'Developing clean apps & standard APIs' },
    { name: 'Professional', desc: 'Designing production corporate solutions' }
  ];

  // Toggle skills in diagnostic tracker
  const handleToggleSkill = (skill: string) => {
    if (selectedSkills.includes(skill)) {
      setSelectedSkills(selectedSkills.filter(s => s !== skill));
    } else {
      setSelectedSkills([...selectedSkills, skill]);
    }
  };

  // Submit trigger to API key proxy on server
  const handleGenerateRoadmap = async () => {
    if (selectedSkills.length === 0) {
      setErrorMessage("Please select at least one technology to analyze your skill set.");
      return;
    }
    
    setIsGenerating(true);
    setErrorMessage("");
    setAiRoadmap("");

    try {
      const response = await fetch("/api/ai/skill-suggestions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          selectedSkills,
          experienceLevel
        })
      });

      if (!response.ok) {
        throw new Error("HTTP response error generating custom roadmap.");
      }

      const data = await response.json();
      setAiRoadmap(data.response);
    } catch (err) {
      console.error(err);
      setErrorMessage("Failed to establish server contact to construct your custom advisory guidance. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <section id="skills" className="py-24 bg-slate-50 dark:bg-slate-900 border-y border-slate-100 dark:border-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-emerald-500 font-bold uppercase tracking-[0.2em] text-xs">Technical Proficiency</span>
          <h2 className="text-4xl md:text-5xl font-black mt-2 tracking-tight">Expert Skill Repository</h2>
          <p className="text-slate-500 dark:text-slate-400 font-light mt-4">
            Toggle categories below to audit my experience indices across frontend, full-stack server routing, relational schemas, and Espressif physical hardware.
          </p>
        </div>

        {/* Outer Tabs Shell */}
        <div className="max-w-4xl mx-auto">
          
          {/* Navigation selectors */}
          <div className="flex flex-wrap gap-2.5 justify-center mb-12 bg-white dark:bg-slate-950 p-3 rounded-2xl border border-slate-200/50 dark:border-slate-800/80 shadow-md">
            {tabs.map(tab => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-5 py-3 rounded-xl text-xs font-black uppercase tracking-wider transition-all duration-300 ${
                    activeTab === tab.id
                      ? "bg-slate-950 dark:bg-slate-100 text-white dark:text-slate-950 shadow-inner"
                      : "text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-900"
                  }`}
                >
                  <Icon size={14} className={activeTab === tab.id ? "text-emerald-400 dark:text-emerald-600" : "text-slate-400"} />
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Visual Indicator Progress Bars */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 bg-white dark:bg-slate-950 p-8 md:p-12 rounded-[2.5rem] border border-slate-100 dark:border-slate-800 shadow-xl mb-16">
            {skillGroups[activeTab].map((skill, index) => (
              <div key={index} className="space-y-2 text-left">
                <div className="flex justify-between items-center text-xs font-extrabold uppercase tracking-wide">
                  <span className="text-slate-800 dark:text-slate-200 flex items-center gap-2">
                    <ShieldCheck size={14} className="text-emerald-500" />
                    {skill.name}
                  </span>
                  <span className="text-emerald-600 dark:text-emerald-400">{skill.value}%</span>
                </div>
                
                {/* Visual indicator progress tracking line */}
                <div className="h-3 bg-slate-100 dark:bg-slate-900 rounded-full overflow-hidden border border-slate-200/20">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${skill.value}%` }}
                    transition={{ duration: 0.8, delay: index * 0.05 }}
                    className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 rounded-full"
                  />
                </div>
              </div>
            ))}
          </div>

          {/* AI-Powered Tech Stack Diagnostic and Suggestions */}
          <div className="bg-white dark:bg-slate-950 border border-slate-200/60 dark:border-slate-800/80 rounded-[2.5rem] shadow-xl p-8 md:p-12 transition-all">
            
            {/* Header sub block */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 border-b border-slate-100 dark:border-slate-900 pb-6 text-left">
              <div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-500/10 border border-emerald-500/25 rounded-full text-[10px] font-extrabold text-emerald-500 uppercase tracking-widest">
                  <Sparkles size={11} className="animate-spin-slow" />
                  AI Skill Diagnostics
                </span>
                <h3 className="text-2xl font-black mt-2 tracking-tight">Custom Tech-Stack Roadmap Builder</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5 font-medium">
                  Select your current tech stack catalog and experience tier below. Our AI engine will analyze your profile and suggest tailored practice projects, performance improvements, and collaboration paths with Legese.
                </p>
              </div>
            </div>

            {/* Step 1: Clickable capsules */}
            <div className="space-y-6 text-left">
              <div>
                <h4 className="text-xs font-extrabold uppercase tracking-widest text-slate-400 mb-3 flex items-center gap-2">
                  <Bookmark size={12} className="text-emerald-500" />
                  Step 1: Build Your Current Stack Inventory
                </h4>
                
                <div className="space-y-4">
                  {selectableCatalog.map((cat, idx) => (
                    <div key={idx} className="space-y-1.5 bg-slate-50 dark:bg-slate-900/40 p-4 rounded-2xl border border-slate-100 dark:border-slate-900/60">
                      <span className="text-[10px] font-black text-slate-500 dark:text-slate-400 uppercase tracking-wider block">{cat.category}</span>
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {cat.list.map(skill => {
                          const isSelected = selectedSkills.includes(skill);
                          return (
                            <button
                              key={skill}
                              onClick={() => handleToggleSkill(skill)}
                              className={`px-3 py-1.5 rounded-xl text-xs font-semibold tracking-tight transition-all duration-200 flex items-center gap-1.5 border ${
                                isSelected
                                  ? "bg-slate-950 dark:bg-white text-white dark:text-slate-950 border-transparent shadow-md font-bold scale-[1.02]"
                                  : "bg-white dark:bg-slate-900 text-slate-650 dark:text-slate-350 border-slate-200/65 dark:border-slate-800 hover:border-slate-350 dark:hover:border-slate-600 hover:bg-slate-100 dark:hover:bg-slate-800/80"
                              }`}
                            >
                              {isSelected && <Check size={11} className="text-emerald-400 dark:text-emerald-500" />}
                              <span>{skill}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Step 2: Experience Tier selection */}
              <div>
                <h4 className="text-xs font-extrabold uppercase tracking-widest text-slate-400 mb-3 flex items-center gap-2">
                  <Flame size={12} className="text-emerald-500 animate-pulse" />
                  Step 2: Define your Experience Tier
                </h4>
                
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {experienceTiers.map(tier => {
                    const isSelected = experienceLevel === tier.name;
                    return (
                      <button
                        key={tier.name}
                        onClick={() => setExperienceLevel(tier.name)}
                        className={`p-4 rounded-2xl border text-left transition-all ${
                          isSelected
                            ? "bg-emerald-500/10 dark:bg-emerald-500/5 border-emerald-500 hover:border-emerald-500 scale-[1.01]"
                            : "bg-slate-50/50 dark:bg-slate-900/20 border-slate-200/50 dark:border-slate-800/80 hover:border-slate-300 dark:hover:border-slate-700"
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className={`text-xs font-black uppercase tracking-wider ${isSelected ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-800 dark:text-slate-200'}`}>
                            {tier.name}
                          </span>
                          <div className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${isSelected ? 'border-emerald-500 text-emerald-500' : 'border-slate-300 dark:border-slate-700'}`}>
                            {isSelected && <div className="w-2 h-2 bg-emerald-500 rounded-full" />}
                          </div>
                        </div>
                        <p className="text-[10px] text-slate-500 dark:text-slate-400 font-medium mt-1.5 leading-tight">{tier.desc}</p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Trigger Button */}
              <div className="pt-4 flex flex-col items-center">
                <button
                  onClick={handleGenerateRoadmap}
                  disabled={isGenerating}
                  className={`relative w-full sm:w-auto px-10 py-4 rounded-2xl font-black text-xs uppercase tracking-wider shadow-lg flex items-center justify-center gap-2.5 transition-all ${
                    isGenerating
                      ? "bg-slate-800 text-slate-500 cursor-not-allowed"
                      : "bg-emerald-500 hover:bg-emerald-400 text-slate-950 hover:shadow-[0_8px_25px_rgba(16,185,129,0.25)] hover:scale-[1.02] active:scale-[0.98]"
                  }`}
                >
                  {isGenerating ? (
                    <>
                      <div className="w-5 h-5 border-2 border-slate-650 border-t-white rounded-full animate-spin" />
                      <span>Synthesizing custom guidance...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles size={15} />
                      <span>Formulate AI Tech-Stack Suggestions</span>
                    </>
                  )}
                </button>

                {errorMessage && (
                  <p className="text-xs text-red-500 font-bold mt-2.5">{errorMessage}</p>
                )}
              </div>

              {/* Roadmap Output Panel using ReactMarkdown */}
              <AnimatePresence>
                {(aiRoadmap || isGenerating) && (
                  <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.3 }}
                    className="mt-8 p-6 md:p-8 bg-slate-950 dark:bg-slate-950 rounded-[2rem] border border-slate-800 shadow-2xl relative overflow-hidden"
                  >
                    {/* Glowing corner backdrop decoration */}
                    <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-full blur-[40px] pointer-events-none" />
                    
                    <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-4">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-400">
                          <Cpu size={14} />
                        </div>
                        <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest">Advisory Suggestions Engine</span>
                      </div>
                      <span className="text-[9px] font-black uppercase text-emerald-500 tracking-widest px-2.5 py-0.5 bg-emerald-500/10 border border-emerald-500/20 rounded-md">
                        Active Generation
                      </span>
                    </div>

                    {isGenerating ? (
                      <div className="space-y-4 py-6 text-center flex flex-col items-center">
                        <Sparkles size={24} className="text-emerald-500 animate-pulse mb-2" />
                        <p className="text-xs text-slate-400 font-semibold max-w-sm">
                          Analyzing the synergy of {selectedSkills.join(", ")} at {experienceLevel} level and drafting optimized roadmap advice...
                        </p>
                        <div className="w-full max-w-xs bg-slate-900 h-1.5 rounded-full overflow-hidden">
                          <div className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 rounded-full animate-pulse-progress" style={{ width: '60%' }} />
                        </div>
                      </div>
                    ) : (
                      <div className="prose prose-sm prose-invert max-w-none text-slate-300 space-y-4 text-xs font-medium marker:text-emerald-400 leading-relaxed text-left text-sm md:text-xs">
                        <ReactMarkdown>{aiRoadmap}</ReactMarkdown>
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

