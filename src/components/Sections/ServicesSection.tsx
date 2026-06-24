import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  Globe, Laptop, Cpu, Server, FileSpreadsheet, 
  Settings, ArrowRight, Star, HardDrive 
} from 'lucide-react';
import { safeFetch } from '../../utils';

export const ServicesSection = () => {
  const [services, setServices] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    safeFetch('/api/services')
      .then(data => {
        if (data && data.length > 0) {
          setServices(data);
        } else {
          // Fallback static services with proper details
          setServices([
            {
              id: 1,
              title: "Full-Stack Development",
              description: "High-performance business systems tailored for operational excellence.",
              subservices: ["Web Applications", "Business Systems", "SaaS Platforms", "ERP Systems"]
            },
            {
              id: 2,
              title: "Website Development",
              description: "SEO-optimized, conversion focused digital storefronts and responsive pages.",
              subservices: ["Company Websites", "E-Commerce Stores", "Portfolio Sites", "Speed Landing Pages"]
            },
            {
              id: 3,
              title: "IoT Development",
              description: "Custom circuit integration, firmware compiling, and live sensory web boards.",
              subservices: ["ESP32 Projects", "Arduino Systems", "Smart Water Monitors", "GPS Trackers"]
            },
            {
              id: 4,
              title: "Hardware & Networking",
              description: "Gigabit switching topologies, onsite host assembly, and server routing schemes.",
              subservices: ["Computer Maintenance", "Network Installations", "Active Server Config", "Helpdesk Support"]
            },
            {
              id: 5,
              title: "Data Entry Services",
              description: "Professional database sanitation, bulk file sorting, and excel automated script tools.",
              subservices: ["Data Processing", "Excel Management", "Data Sanitization", "Admin Assistance"]
            }
          ]);
        }
      })
      .catch(() => {
        setLoading(false);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  // Icon selector based on service items
  const getIcon = (title: string) => {
    const t = title.toLowerCase();
    if (t.includes('full-stack') || t.includes('full stack')) return Globe;
    if (t.includes('website')) return Laptop;
    if (t.includes('iot') || t.includes('sensing') || t.includes('water')) return Cpu;
    if (t.includes('hardware') || t.includes('network') || t.includes('server')) return Server;
    if (t.includes('data') || t.includes('excel')) return FileSpreadsheet;
    return Settings;
  };

  const getGradient = (id: number) => {
    const gradients = [
      "from-blue-500/10 to-emerald-500/10",
      "from-purple-500/10 to-indigo-500/10",
      "from-amber-500/10 to-orange-500/10",
      "from-rose-500/10 to-pink-500/10",
      "from-teal-500/10 to-emerald-500/10"
    ];
    return gradients[(id - 1) % gradients.length];
  };

  const getIconColor = (id: number) => {
    const colors = [
      "text-blue-550 text-blue-500",
      "text-indigo-500",
      "text-amber-500",
      "text-rose-500",
      "text-emerald-500"
    ];
    return colors[(id - 1) % colors.length];
  };

  return (
    <section id="services" className="py-24 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white transition-colors relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-emerald-500 font-bold uppercase tracking-[0.2em] text-xs">Specializations</span>
          <h2 className="text-4xl md:text-5xl font-black mt-2 tracking-tight">Professional IT Solutions</h2>
          <p className="text-slate-500 dark:text-slate-400 font-light mt-4">
            A comprehensive suite of bespoke hardware and software capabilities built to enhance local and enterprise performance.
          </p>
        </div>

        {/* Services Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, idx) => {
            const IconComponent = getIcon(service.title);
            const gradient = getGradient(service.id);
            const iconColor = getIconColor(service.id);

            return (
              <motion.div
                key={service.id || idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                className="group relative bg-white dark:bg-slate-950 p-8 rounded-[2.5rem] border border-slate-100 dark:border-slate-800 hover:border-emerald-500/30 hover:shadow-2xl hover:shadow-emerald-950/20 transition-all flex flex-col justify-between"
              >
                <div>
                  {/* Decorative Gradient Overlay */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-0 group-hover:opacity-100 transition-all rounded-[2.5rem]`} />

                  {/* Icon Block */}
                  <div className="relative z-10 w-14 h-14 bg-slate-50 dark:bg-slate-900 rounded-2xl flex items-center justify-center text-slate-800 mb-8 border border-slate-100/50 dark:border-slate-800 group-hover:scale-110 transition-transform">
                    <IconComponent size={24} className={iconColor} />
                  </div>

                  {/* Title & Description */}
                  <h3 className="relative z-10 text-xl font-extrabold text-slate-900 dark:text-white mb-3 tracking-tight group-hover:text-emerald-400 transition-colors">
                    {service.title}
                  </h3>
                  <p className="relative z-10 text-slate-500 dark:text-slate-400 text-sm font-light leading-relaxed mb-6">
                    {service.description}
                  </p>

                  <div className="h-px bg-slate-100 dark:bg-slate-9ml dark:bg-slate-900 my-4 relative z-10" />

                  {/* Sub-services Tags */}
                  <div className="relative z-10 space-y-2 mb-6">
                    {service.subservices && service.subservices.map((sub: string, sIdx: number) => (
                      <div key={sIdx} className="flex items-center gap-2.5 text-xs text-slate-600 dark:text-slate-300 font-semibold">
                        <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full shrink-0" />
                        <span>{sub}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom CTA Block */}
                <div className="relative z-10 flex items-center justify-between mt-auto pt-4">
                  <a 
                    href="#contact" 
                    className="flex items-center gap-2 text-xs font-extrabold text-emerald-600 dark:text-emerald-400 uppercase tracking-widest group-hover:translate-x-1 transition-transform"
                  >
                    Request Quote 
                    <ArrowRight size={14} />
                  </a>
                  <div className="flex gap-0.5">
                    {[1,2,3,4,5].map((_, starI) => (
                      <Star key={starI} size={10} className="fill-amber-400 stroke-amber-400" />
                    ))}
                  </div>
                </div>

              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
