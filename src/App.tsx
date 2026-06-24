import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Layout/Navbar';
import { Footer } from './components/Layout/Footer';
import { AiAssistant } from './components/Layout/AiAssistant';
import { Hero } from './components/Sections/Hero';
import { AboutSection } from './components/Sections/AboutSection';
import { ServicesSection } from './components/Sections/ServicesSection';
import { SpacesSection } from './components/Sections/SpacesSection';
import { QuickShareSection } from './components/Sections/QuickShareSection';
import { SkillsSection } from './components/Sections/SkillsSection';
import { ComputedPortfolio } from './components/Sections/ComputedPortfolio';
import { EventsSection } from './components/Sections/EventsSection';
import { NewsSection } from './components/Sections/NewsSection';
import { ContactSection } from './components/Sections/ContactSection';
import { LoginPage } from './components/Admin/LoginPage';
import { AdminDashboard } from './components/Admin/AdminDashboard';
import { motion, AnimatePresence } from 'motion/react';

function AppContent() {
  const [activePage, setActivePage] = useState('home');
  const [adminUser, setAdminUser] = useState<any>(null);
  const [darkMode, setDarkMode] = useState<boolean>(true); // Default to clean modern dark mode
  const [showBackToTop, setShowBackToTop] = useState(false);

  // Initialize Dark Mode Class
  useEffect(() => {
    const saved = localStorage.getItem('theme_mode');
    if (saved === 'light') {
      setDarkMode(false);
      document.documentElement.classList.remove('dark');
    } else {
      setDarkMode(true);
      document.documentElement.classList.add('dark');
    }
  }, []);

  // Sync Dark Mode state changes to Document element
  const toggleDarkMode = (isDark: boolean) => {
    setDarkMode(isDark);
    if (isDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme_mode', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme_mode', 'light');
    }
  };

  // State persistence for administrator logins
  useEffect(() => {
    try {
      const savedUser = localStorage.getItem('admin_user');
      if (savedUser && savedUser.trim().startsWith('{')) {
        setAdminUser(JSON.parse(savedUser));
      }
    } catch (err) {
      console.error(err);
      localStorage.removeItem('admin_user');
    }
  }, []);

  const handleLogin = (user: any) => {
    setAdminUser(user);
    localStorage.setItem('admin_user', JSON.stringify(user));
  };

  const handleLogout = () => {
    setAdminUser(null);
    localStorage.removeItem('admin_user');
    localStorage.removeItem('admin_token');
    setActivePage('home');
  };

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 450);

      // Real-time navigation tracking to keep navbar indicator perfectly synced
      const sections = ['home', 'about', 'services', 'projects', 'skills', 'testimonials', 'blog', 'contact'];
      const scrollPosition = window.scrollY + 180; // Offset for sticky header clearances

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActivePage(sectionId);
            break;
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (activePage === 'admin') {
    if (!adminUser) {
      return (
        <div className="bg-slate-950 min-h-screen">
          <LoginPage onLogin={handleLogin} />
        </div>
      );
    }
    return <AdminDashboard user={adminUser} onLogout={handleLogout} />;
  }

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 text-slate-900 dark:text-gray-100 flex flex-col transition-colors duration-300">
      
      {/* Dynamic Header navbar */}
      <Navbar 
        activePage={activePage} 
        setActivePage={setActivePage} 
        darkMode={darkMode} 
        setDarkMode={toggleDarkMode} 
      />

      <main className="flex-1">
        {/* Continuous luxury portfolio stack */}
        <Hero />
        <AboutSection />
        <ServicesSection />
        <SpacesSection />
        <SkillsSection />
        <ComputedPortfolio />
        <QuickShareSection />
        <EventsSection />
        <NewsSection />
        <ContactSection />
      </main>

      <Footer lang="en" />

      {/* Embedded Portfolio AI Assistant */}
      <AiAssistant />

      {/* Floating Action items */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.5, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.5, y: 20 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="fixed bottom-8 right-8 z-50 w-12 h-12 bg-slate-950 dark:bg-white text-white dark:text-slate-950 rounded-full shadow-2xl flex items-center justify-center hover:scale-105 transition-all outline-none border border-slate-800 dark:border-slate-200"
            title="Upward Navigation"
          >
            <svg 
              width="18" 
              height="18" 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="3.5" 
              strokeLinecap="round" 
              strokeLinejoin="round"
            >
              <path d="m18 15-6-6-6 6"/>
            </svg>
          </motion.button>
        )}
      </AnimatePresence>

    </div>
  );
}

export default function App() {
  return <AppContent />;
}
