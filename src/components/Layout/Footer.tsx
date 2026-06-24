import React from 'react';
import { Github, Linkedin, MessageCircle, Send } from 'lucide-react';
import { translations, type Language } from '../../translations';

interface FooterProps {
  lang: Language;
}

export const Footer = ({ lang }: FooterProps) => {
  const t = translations[lang].nav;
  return (
    <footer className="bg-slate-950 text-white py-16 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-xl font-bold bg-gradient-to-r from-emerald-400 to-teal-300 bg-clip-text text-transparent mb-4">
              Legese Tsegaye
            </h3>
            <p className="text-slate-400 max-w-sm leading-relaxed text-sm">
              IT Professional specializing in secure full-stack cloud applications, Espressif microcontrollers IoT modeling, structured switching/routing topologies, and database sanitization.
            </p>
          </div>
          <div>
            <h4 className="font-bold mb-4 text-emerald-400 uppercase tracking-widest text-xs">Navigation</h4>
            <ul className="space-y-2 text-slate-400 text-sm">
              <li><a href="#about" className="hover:text-emerald-400 transition-colors">About Biography</a></li>
              <li><a href="#projects" className="hover:text-emerald-400 transition-colors">Portfolio Projects</a></li>
              <li><a href="#services" className="hover:text-emerald-400 transition-colors">Services</a></li>
              <li><a href="#contact" className="hover:text-emerald-400 transition-colors">Get In Touch</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4 text-emerald-400 uppercase tracking-widest text-xs">Social Connections</h4>
            <div className="flex gap-4">
              <a href="https://github.com/legese-tsegaye" target="_blank" rel="noopener noreferrer" className="p-2.5 bg-slate-900 rounded-xl hover:bg-emerald-500 hover:text-slate-950 transition-all text-slate-400" title="GitHub Profile">
                <Github size={18} />
              </a>
              <a href="https://linkedin.com/in/legese-tsegaye" target="_blank" rel="noopener noreferrer" className="p-2.5 bg-slate-900 rounded-xl hover:bg-emerald-500 hover:text-slate-950 transition-all text-slate-400" title="LinkedIn Connection">
                <Linkedin size={18} />
              </a>
              <a href="https://wa.me/251960049640" target="_blank" rel="noopener noreferrer" className="p-2.5 bg-slate-900 rounded-xl hover:bg-emerald-500 hover:text-slate-950 transition-all text-slate-400" title="WhatsApp Direct Chat">
                <MessageCircle size={18} />
              </a>
              <a href="https://t.me/legesetsegaye" target="_blank" rel="noopener noreferrer" className="p-2.5 bg-slate-900 rounded-xl hover:bg-emerald-500 hover:text-slate-950 transition-all text-slate-400" title="Telegram Profile">
                <Send size={18} />
              </a>
            </div>
            <p className="text-slate-500 text-xs mt-4">Email: legesetsegaye41@gmail.com</p>
          </div>
        </div>
        <div className="pt-8 border-t border-slate-900 flex flex-col md:flex-row justify-between items-center gap-4 text-slate-500 text-xs font-semibold">
          <p>© 2026 Legese Tsegaye. All professional rights reserved.</p>
          <div className="flex gap-6">
            <span className="hover:text-slate-400 transition-colors cursor-pointer">Security Audited</span>
            <span className="hover:text-slate-400 transition-colors cursor-pointer">Postgres Connected</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
