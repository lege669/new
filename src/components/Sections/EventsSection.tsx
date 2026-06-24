import React, { useState, useEffect } from 'react';
import { Quote, Star, MessageSquare } from 'lucide-react';
import { motion } from 'motion/react';
import { safeFetch } from '../../utils';
import { type Testimonial } from '../../types';

export const EventsSection = () => {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);

  useEffect(() => {
    safeFetch('/api/testimonials')
      .then(data => {
        if (data && data.length > 0) {
          setTestimonials(data);
        } else {
          // Fallback initial testimonials of Legese
          setTestimonials([
            {
              id: 1,
              clientName: "Abebe Kebede",
              company: "Water Engineering Bureau",
              rating: 5,
              comment: "Legese designed an ESP32 flow gauge board sending water stats to an active React console. Incredible telemetry knowledge and extremely fast full-stack implementation!",
              image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200"
            },
            {
              id: 2,
              clientName: "Martha Hailu",
              company: "East Capital Logistics",
              rating: 5,
              comment: "Very skilled engineer. Legese single-handedly completed our multi-branch inventory sync module on PostgreSQL. The responsive design on mobile and tablets looks fantastic.",
              image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200"
            }
          ]);
        }
      })
      .catch(err => console.error("Testimonials fetch failed:", err));
  }, []);

  return (
    <section id="testimonials" className="py-24 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white transition-colors relative overflow-hidden">
      {/* Decorative Blur Nodes */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-500/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-teal-500/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-20 text-left md:text-center">
          <span className="text-emerald-555 text-emerald-500 font-bold uppercase tracking-[0.2em] text-xs">Client Feedbacks</span>
          <h2 className="text-4xl md:text-5xl font-black mt-2 tracking-tight">Success Testimonials</h2>
          <p className="text-slate-500 dark:text-slate-400 font-light mt-4">
            Read comments from local utilities and logistics directors who partnered with Legese Tsegaye for automation modules or database installations.
          </p>
        </div>

        {/* Testimonials grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-5xl mx-auto">
          {testimonials.map((t, idx) => (
            <motion.div
              key={t.id || idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              className="group relative bg-white dark:bg-slate-950 p-10 rounded-[2.5rem] border border-slate-100 dark:border-slate-800 hover:border-emerald-500/30 dark:hover:border-emerald-500/30 hover:shadow-2xl transition-all flex flex-col justify-between"
            >
              {/* Giant Quote Icon */}
              <Quote size={40} className="absolute top-8 right-8 text-slate-100 dark:text-slate-900 pointer-events-none group-hover:text-emerald-500/10 transition-colors" />

              <div className="text-left">
                {/* Rating Stars indicators */}
                <div className="flex gap-1 mb-6">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} size={14} className="fill-amber-400 stroke-amber-400" />
                  ))}
                </div>

                <p className="text-slate-600 dark:text-slate-350 text-sm font-light leading-relaxed mb-8 italic">
                  "{t.comment}"
                </p>
              </div>

              {/* Client Avatar Block */}
              <div className="flex items-center gap-4 pt-6 border-t border-slate-50 dark:border-slate-900 mt-auto">
                <img 
                  src={t.image} 
                  alt={t.clientName} 
                  className="w-12 h-12 rounded-full object-cover border border-slate-200 dark:border-slate-800"
                  referrerPolicy="no-referrer"
                />
                <div className="text-left">
                  <h4 className="text-sm font-extrabold text-slate-900 dark:text-white leading-snug">{t.clientName}</h4>
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">{t.company}</p>
                </div>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
