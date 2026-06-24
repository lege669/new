import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, MessageCircle, AlertCircle, CheckCircle, Smartphone } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { safeFetch } from '../../utils';

interface FormState {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  subject?: string;
  message?: string;
}

export const ContactSection = () => {
  const [formData, setFormData] = useState<FormState>({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [successMsg, setSuccessMsg] = useState('');

  const validate = (): boolean => {
    const newErrors: FormErrors = {};
    
    if (formData.name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters';
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (formData.phone.trim() && formData.phone.trim().length < 9) {
      newErrors.phone = 'Please provide a valid contact number';
    }
    
    if (formData.subject.trim().length < 4) {
      newErrors.subject = 'Subject must be at least 4 characters';
    }
    
    if (formData.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    
    setStatus('sending');
    try {
      const res = await safeFetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      if (res && res.success) {
        setStatus('success');
        setSuccessMsg(res.message || 'Thank you! Your message has been saved to the database.');
        setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
        setTimeout(() => setStatus('idle'), 4000);
      } else {
        setStatus('error');
      }
    } catch (err) {
      console.error(err);
      setStatus('error');
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
  };

  return (
    <section id="contact" className="py-24 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white transition-colors relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-left">
        
        {/* Header Block */}
        <div className="max-w-3xl mb-16">
          <span className="text-emerald-500 font-bold uppercase tracking-[0.2em] text-xs">Collaboration Hub</span>
          <h2 className="text-4xl md:text-5xl font-black mt-2 tracking-tight">Let's Discuss Your Project</h2>
          <p className="text-slate-500 dark:text-slate-400 font-light mt-4">
            Whether launching a full-scale reactive web dashboard, automating flow metrics telemetry, or configuring enterprise server environments.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Contact Details & Map */}
          <div className="lg:col-span-5 space-y-8">
            <div className="p-8 bg-white dark:bg-slate-950 border border-slate-100 dark:border-slate-800 rounded-[2.5rem] shadow-xl space-y-6">
              <h3 className="text-xl font-bold tracking-tight">Direct Touchpoints</h3>
              
              <div className="space-y-4">
                <a href="mailto:legesetsegaye41@gmail.com" className="flex items-center gap-4 group">
                  <div className="p-3 bg-emerald-50 dark:bg-slate-900 text-emerald-500 rounded-xl group-hover:scale-105 transition-transform border border-slate-100/50 dark:border-slate-800">
                    <Mail size={18} />
                  </div>
                  <div>
                    <p className="text-[9px] font-extrabold text-slate-400 uppercase tracking-widest">Email Address</p>
                    <p className="text-sm font-bold text-slate-700 dark:text-slate-200">legesetsegaye41@gmail.com</p>
                  </div>
                </a>

                <div className="flex items-center gap-4">
                  <div className="p-3 bg-blue-50 dark:bg-slate-900 text-blue-500 rounded-xl border border-slate-100/50 dark:border-slate-800">
                    <Smartphone size={18} />
                  </div>
                  <div>
                    <p className="text-[9px] font-extrabold text-slate-400 uppercase tracking-widest">Phone / Hotlines</p>
                    <p className="text-sm font-bold text-slate-700 dark:text-slate-200">+251 960 049640 / +251 925 768755</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="p-3 bg-amber-50 dark:bg-slate-900 text-amber-500 rounded-xl border border-slate-100/50 dark:border-slate-800">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <p className="text-[9px] font-extrabold text-slate-400 uppercase tracking-widest">Physical Studio</p>
                    <p className="text-sm font-bold text-slate-700 dark:text-slate-200">Addis Ababa, Ethiopia</p>
                  </div>
                </div>

                <a href="https://wa.me/251960049640" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 group">
                  <div className="p-3 bg-emerald-100/50 dark:bg-slate-900 text-emerald-600 rounded-xl group-hover:scale-105 transition-transform border border-slate-100/50 dark:border-slate-800">
                    <MessageCircle size={18} />
                  </div>
                  <div>
                    <p className="text-[9px] font-extrabold text-slate-400 uppercase tracking-widest">WhatsApp Direct Chat</p>
                    <p className="text-sm font-bold text-emerald-500 hover:underline">Chat with Legese on WhatsApp</p>
                  </div>
                </a>
              </div>
            </div>

            {/* Structured Google Map placeholder */}
            <div className="h-64 rounded-[2.5rem] overflow-hidden border border-slate-100 dark:border-slate-800 shadow-xl relative">
              <iframe 
                title="Office Location Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d12613.567086815343!2d38.7525381!3d9.0192!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x164b85ceaf0b040d%3A0x633e9bf045caef11!2sAddis%20Ababa%2C%20Ethiopia!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus"
                className="w-full h-full border-0 grayscale dark:invert"
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Core Interactive Contact Form */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white dark:bg-slate-950 p-8 md:p-12 rounded-[2.5rem] shadow-2xl border border-slate-100 dark:border-slate-800"
            >
              <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  
                  {/* Full Name input */}
                  <div className="space-y-2">
                    <label className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest ml-4">Full Name *</label>
                    <div className="relative">
                      <input 
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className={`w-full px-6 py-4 bg-slate-50 dark:bg-slate-900 border rounded-2xl focus:outline-none focus:ring-2 transition-all text-slate-900 dark:text-white font-medium ${
                          errors.name 
                            ? 'border-rose-300 focus:ring-rose-500/10 focus:border-rose-500' 
                            : 'border-slate-105 border-slate-200/50 dark:border-slate-800 focus:ring-emerald-500/10 focus:border-emerald-500'
                        }`}
                        placeholder="John Doe"
                      />
                      <AnimatePresence>
                        {errors.name && (
                          <motion.div
                            initial={{ opacity: 0, y: -5 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="flex items-center gap-1.5 text-rose-500 text-[10px] font-extrabold mt-1.5 ml-4"
                          >
                            <AlertCircle size={12} />
                            {errors.name}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>

                  {/* Email Address input */}
                  <div className="space-y-2">
                    <label className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest ml-4">Email Address *</label>
                    <div className="relative">
                      <input 
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className={`w-full px-6 py-4 bg-slate-50 dark:bg-slate-900 border rounded-2xl focus:outline-none focus:ring-2 transition-all text-slate-900 dark:text-white font-medium ${
                          errors.email 
                            ? 'border-rose-300 focus:ring-rose-500/10 focus:border-rose-500' 
                            : 'border-slate-105 border-slate-200/50 dark:border-slate-800 focus:ring-emerald-500/10 focus:border-emerald-500'
                        }`}
                        placeholder="john@example.com"
                      />
                      <AnimatePresence>
                        {errors.email && (
                          <motion.div
                            initial={{ opacity: 0, y: -5 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="flex items-center gap-1.5 text-rose-500 text-[10px] font-extrabold mt-1.5 ml-4"
                          >
                            <AlertCircle size={12} />
                            {errors.email}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>

                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  
                  {/* Phone number input */}
                  <div className="space-y-2">
                    <label className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest ml-4">Phone Number</label>
                    <div className="relative">
                      <input 
                        type="text"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-6 py-4 bg-slate-50 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 rounded-2xl focus:outline-none focus:ring-2 focus:ring-emerald-500/10 focus:border-emerald-500 transition-all text-slate-900 dark:text-white font-medium"
                        placeholder="+251-960-049640"
                      />
                    </div>
                  </div>

                  {/* Subject input */}
                  <div className="space-y-2">
                    <label className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest ml-4">Proposal Subject *</label>
                    <div className="relative">
                      <input 
                        type="text"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        className={`w-full px-6 py-4 bg-slate-50 dark:bg-slate-900 border rounded-2xl focus:outline-none focus:ring-2 transition-all text-slate-900 dark:text-white font-medium ${
                          errors.subject 
                            ? 'border-rose-300 focus:ring-rose-500/10 focus:border-rose-500' 
                            : 'border-slate-105 border-slate-200/50 dark:border-slate-800 focus:ring-emerald-500/10 focus:border-emerald-500'
                        }`}
                        placeholder="Project Consultation"
                      />
                      <AnimatePresence>
                        {errors.subject && (
                          <motion.div
                            initial={{ opacity: 0, y: -5 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="flex items-center gap-1.5 text-rose-500 text-[10px] font-extrabold mt-1.5 ml-4"
                          >
                            <AlertCircle size={12} />
                            {errors.subject}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>

                </div>

                {/* Message input */}
                <div className="space-y-2">
                  <label className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest ml-4">Scope Specifications *</label>
                  <div className="relative">
                    <textarea 
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={5}
                      className={`w-full px-6 py-4 bg-slate-50 dark:bg-slate-900 border rounded-2xl focus:outline-none focus:ring-2 transition-all text-slate-900 dark:text-white font-medium resize-none ${
                        errors.message 
                          ? 'border-rose-300 focus:ring-rose-500/10 focus:border-rose-500' 
                          : 'border-slate-105 border-slate-200/50 dark:border-slate-800 focus:ring-emerald-500/10 focus:border-emerald-500'
                      }`}
                      placeholder="Please details your project timelines, budget constraints or structural specifications..."
                    />
                    <AnimatePresence>
                      {errors.message && (
                        <motion.div
                          initial={{ opacity: 0, y: -5 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="flex items-center gap-1.5 text-rose-500 text-[10px] font-extrabold mt-1.5 ml-4"
                        >
                          <AlertCircle size={12} />
                          {errors.message}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>

                <button 
                  type="submit"
                  disabled={status === 'sending'}
                  className={`w-full group flex items-center justify-center gap-2.5 px-8 py-4 bg-slate-950 dark:bg-slate-100 hover:bg-emerald-500 dark:hover:bg-emerald-500 text-white dark:text-slate-950 hover:text-slate-950 font-bold rounded-2xl transition-all shadow-xl disabled:opacity-75`}
                >
                  {status === 'idle' && (
                    <>
                      Submit Project Inquiry
                      <Send size={16} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    </>
                  )}
                  {status === 'sending' && (
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 border-2 border-slate-450 border-t-slate-800 rounded-full animate-spin" />
                      Saving to PostgreSQL Database...
                    </div>
                  )}
                  {status === 'success' && (
                    <div className="flex items-center gap-2 text-emerald-500">
                      <CheckCircle size={16} />
                      Inquiry Stored Successfully!
                    </div>
                  )}
                  {status === 'error' && 'Failed to Submit Message. Please try again.'}
                </button>
              </form>
            </motion.div>
          </div>

        </div>

      </div>
    </section>
  );
};
