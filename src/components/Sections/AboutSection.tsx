import React from 'react';
import { Briefcase, Calendar, GraduationCap, Award, CheckCircle } from 'lucide-react';
import { motion } from 'motion/react';

export const AboutSection = () => {
  const experiences = [
    {
      role: "Lead IT Consultant & Full-Stack Developer",
      company: "Ethio Tech Solutions & Enterprise Services",
      period: "2022 - Present",
      desc: "Architecting micro-telemetry water monitoring modules, designing school portals, inventory ERP systems, and supervising LAN installations."
    },
    {
      role: "Freelance Software Engineer & IoT Integrator",
      company: "Independent Consultancy (Ethiopia & Global Platforms)",
      period: "2020 - 2022",
      desc: "Delivered modern corporate business sites, e-commerce systems, database routing schemes, and custom diagnostic toolkits."
    },
    {
      role: "Network Security & Hardware Support Officer",
      company: "Enterprise IT Services Addis Ababa",
      period: "2018 - 2020",
      desc: "Oversaw computer system assembly, network routing switches configuration, server backups, and technical helpdesk tasks."
    }
  ];

  const certifications = [
    "Cisco Certified Network Associate (CCNA)",
    "Professional Cert in Full-Stack Scripting (Node/React/SQL)",
    "IoT Device Prototyping & Firmware Engineering Certification",
    "Expert Database Design & SQL Security Shield Certification"
  ];

  return (
    <section id="about" className="py-24 bg-white dark:bg-slate-950 text-slate-900 dark:text-white transition-colors relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-emerald-500 font-bold uppercase tracking-[0.2em] text-xs">Biography</span>
          <h2 className="text-4xl md:text-5xl font-black mt-2 tracking-tight">The Story Behind the Solutions</h2>
          <p className="text-slate-500 dark:text-slate-400 font-light mt-4">Discover how Legese Tsegaye combines full-stack software expertise with physical IoT networks to build real business value.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Biography Column */}
          <div className="lg:col-span-5 space-y-8 text-left">
            <h3 className="text-2xl font-black tracking-tight">Who is Legese Tsegaye?</h3>
            <p className="text-slate-600 dark:text-slate-300 font-normal leading-relaxed text-sm">
              Legese is an East African technologist, solution builder, and innovator of web software and microcontroller telemetry. With over 8 years of hardware assembly, database design, and structured system architecture, his core strengths reside in building production-ready portals that solve regional issues.
            </p>
            <p className="text-slate-600 dark:text-slate-300 font-normal leading-relaxed text-sm">
              Whether integrating ESP32 smart water flow boards, constructing secure PostgreSQL ERP databases, or setting up structured Gigabit routers for modern offices, Legese guarantees robust, fast execution paired with strict security compliance.
            </p>

            {/* Certifications Card */}
            <div className="p-8 bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl">
              <h4 className="flex items-center gap-2 text-md font-bold mb-4">
                <Award className="text-emerald-500" size={18} />
                Certifications
              </h4>
              <ul className="space-y-3">
                {certifications.map((cert, i) => (
                  <li key={i} className="flex items-start gap-2 text-xs font-semibold text-slate-600 dark:text-slate-400">
                    <CheckCircle size={14} className="text-emerald-500 mt-0.5 shrink-0" />
                    <span>{cert}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Chronological Timeline Experience Column */}
          <div className="lg:col-span-7 space-y-10 text-left">
            <h3 className="text-2xl font-black tracking-tight flex items-center gap-3">
              <Briefcase className="text-emerald-500" />
              Professional Career Timeline
            </h3>

            <div className="relative border-l border-slate-200 dark:border-slate-800 pl-8 space-y-8">
              {experiences.map((exp, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="relative group"
                >
                  {/* Timeline Indicator Node */}
                  <span className="absolute -left-12 top-1.5 w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 flex items-center justify-center text-slate-400 group-hover:bg-emerald-500 group-hover:border-emerald-600 group-hover:text-slate-950 transition-all">
                    <Calendar size={12} />
                  </span>

                  <span className="text-[10px] uppercase font-extrabold tracking-widest text-slate-400 dark:text-slate-500">{exp.period}</span>
                  <h4 className="text-lg font-extrabold text-slate-900 dark:text-white mt-1 group-hover:text-emerald-400 transition-colors">{exp.role}</h4>
                  <p className="text-xs font-bold text-emerald-600 dark:text-emerald-400 mt-1">{exp.company}</p>
                  <p className="text-sm font-light text-slate-500 dark:text-slate-400 mt-3 leading-relaxed">{exp.desc}</p>
                </motion.div>
              ))}
            </div>

            {/* Education Sub-card */}
            <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
              <h4 className="text-lg font-bold flex items-center gap-2">
                <GraduationCap className="text-emerald-500" />
                Academic Background
              </h4>
              <div className="mt-4 p-6 bg-slate-50 dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800">
                <p className="text-sm font-extrabold text-slate-900 dark:text-white">B.Sc. in Electrical and Computer Engineering</p>
                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mt-1">Focus on Embedded Hardware-Software Systems, Real-Time Ingest Systems, Digital Signal Telemetry, and Structured Enterprise Architectures</p>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
