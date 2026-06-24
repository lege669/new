import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { AlertCircle, AlertTriangle, Info, X, ChevronLeft, ChevronRight, RefreshCw, Eye } from 'lucide-react';
import { safeFetch } from '../../utils';
import { type EmergencyAlert } from '../../types';

export const EmergencyBanner = () => {
  const [alerts, setAlerts] = useState<EmergencyAlert[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [dismissedIds, setDismissedIds] = useState<number[]>([]);
  const [showAllHistory, setShowAllHistory] = useState(false);

  useEffect(() => {
    // Load dismissed alerts from local storage
    try {
      const saved = localStorage.getItem('portfolio_dismissed_alerts');
      if (saved) {
        setDismissedIds(JSON.parse(saved));
      }
    } catch (err) {
      console.error("Failed to load dismissed alerts from local storage:", err);
    }

    // Fetch alerts from API
    safeFetch('/api/alerts')
      .then(data => {
        if (data && Array.isArray(data)) {
          setAlerts(data);
        }
      })
      .catch(err => console.error("Alerts sync failed:", err));
  }, []);

  // Filter alerts that are active
  const activeAlerts = alerts.filter(alert => alert.active && !dismissedIds.includes(alert.id));

  // If no active alerts, we don't render the top banner bar
  if (activeAlerts.length === 0) {
    return (
      <AnimatePresence>
        {alerts.length > 0 && (
          <div className="bg-slate-50 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 text-xs text-slate-550 py-1.5 px-4 text-center flex items-center justify-center gap-4">
            <span className="font-semibold text-slate-500 dark:text-slate-400">All emergency alerts resolved.</span>
            <button
              onClick={() => {
                setDismissedIds([]);
                localStorage.removeItem('portfolio_dismissed_alerts');
              }}
              className="inline-flex items-center gap-1 text-emerald-500 hover:underline font-bold text-[10px] uppercase tracking-wider"
            >
              <RefreshCw size={10} className="animate-spin" />
              Reset Dismissed Alerts
            </button>
          </div>
        )}
      </AnimatePresence>
    );
  }

  const currentAlert = activeAlerts[currentIndex % activeAlerts.length];

  const handleDismiss = (id: number) => {
    const updated = [...dismissedIds, id];
    setDismissedIds(updated);
    localStorage.setItem('portfolio_dismissed_alerts', JSON.stringify(updated));
    // Reset index back to 0 if we dismiss the last item
    if (currentIndex >= activeAlerts.length - 1) {
      setCurrentIndex(0);
    }
  };

  const getAlertStyle = (type: 'info' | 'warning' | 'danger') => {
    switch (type) {
      case 'danger':
        return {
          bg: 'bg-red-500 text-white dark:bg-red-950/90 dark:text-red-200 border-red-400/20',
          badge: 'bg-white text-red-650 hover:bg-slate-50',
          icon: <AlertCircle size={16} className="text-white dark:text-red-400 animate-pulse shrink-0" />
        };
      case 'warning':
        return {
          bg: 'bg-amber-500 text-slate-950 dark:bg-amber-950/90 dark:text-amber-200 border-amber-400/20',
          badge: 'bg-slate-950 text-white hover:bg-slate-900',
          icon: <AlertTriangle size={16} className="text-slate-950 dark:text-amber-400 animate-bounce shrink-0" />
        };
      default:
        return {
          bg: 'bg-blue-600 text-white dark:bg-slate-900 dark:text-blue-200 border-blue-500/20',
          badge: 'bg-white text-blue-700 hover:bg-slate-100',
          icon: <Info size={16} className="text-white dark:text-blue-400 shrink-0" />
        };
    }
  };

  const styles = getAlertStyle(currentAlert.type);

  return (
    <>
      <div className={`relative z-50 border-b ${styles.bg} transition-colors duration-350`}>
        <div className="max-w-7xl mx-auto px-4 py-3 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm">
          
          {/* Main Info Row */}
          <div className="flex items-center gap-3 text-left w-full sm:w-auto">
            <span className="p-1 bg-black/10 rounded-lg shrink-0">
              {styles.icon}
            </span>
            <div className="flex-1">
              <span className="font-extrabold uppercase tracking-widest text-[10px] bg-black/20 text-white px-2 py-0.5 rounded mr-2 inline-block">
                {currentAlert.type}
              </span>
              <strong className="font-black tracking-tight text-white dark:text-white mr-1.5">{currentAlert.title}:</strong>
              <span className="font-medium opacity-95 text-xs">{currentAlert.message}</span>
            </div>
          </div>

          {/* Interactive controls row */}
          <div className="flex items-center gap-3 shrink-0 self-end sm:self-auto">
            {activeAlerts.length > 1 && (
              <div className="flex items-center gap-1.5 bg-black/15 px-2.5 py-1 rounded-xl text-xs text-white">
                <button 
                  onClick={() => setCurrentIndex((currentIndex - 1 + activeAlerts.length) % activeAlerts.length)}
                  className="hover:scale-110 active:scale-95 transition-all p-0.5"
                  title="Previous Warning"
                >
                  <ChevronLeft size={14} />
                </button>
                <span className="font-mono font-bold">{currentIndex + 1}/{activeAlerts.length}</span>
                <button 
                  onClick={() => setCurrentIndex((currentIndex + 1) % activeAlerts.length)}
                  className="hover:scale-110 active:scale-95 transition-all p-0.5"
                  title="Next Warning"
                >
                  <ChevronRight size={14} />
                </button>
              </div>
            )}

            <button
              onClick={() => setShowAllHistory(true)}
              className="px-2.5 py-1 text-[10px] font-black uppercase tracking-wider bg-black/10 hover:bg-black/20 text-white dark:text-slate-300 rounded-lg transition-all"
            >
              Alerts Board ({alerts.length})
            </button>

            <button
              onClick={() => handleDismiss(currentAlert.id)}
              className="p-1.5 hover:bg-black/10 rounded-full transition-all text-white dark:text-white"
              title="Acknowledge and Dismiss Banner"
            >
              <X size={16} />
            </button>
          </div>

        </div>
      </div>

      {/* History Modal of Alerts */}
      <AnimatePresence>
        {showAllHistory && (
          <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-2xl bg-white dark:bg-slate-900 rounded-[2.5rem] border border-slate-200 dark:border-slate-800 p-8 shadow-2xl relative text-slate-800 dark:text-white max-h-[80vh] overflow-y-auto"
            >
              <button 
                onClick={() => setShowAllHistory(false)}
                className="absolute top-6 right-6 p-2 bg-slate-100 hover:bg-rose-500 hover:text-white text-slate-400 dark:bg-slate-950 rounded-full transition-colors"
              >
                <X size={16} />
              </button>

              <div className="text-left">
                <span className="inline-block px-3 py-1 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-[10px] font-extrabold text-emerald-500 uppercase tracking-widest mb-3">
                  Safety Board
                </span>
                <h3 className="text-2xl font-black mb-1">Notice & Announcement Ledger</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mb-6 font-medium">Archive of active alerts, service notices, and system logs published by Legese Tsegaye.</p>

                <div className="space-y-4">
                  {alerts.map(alert => {
                    const isDismissed = dismissedIds.includes(alert.id);
                    return (
                      <div 
                        key={alert.id}
                        className={`p-5 rounded-2xl border transition-all ${
                          alert.active 
                            ? 'bg-slate-50 dark:bg-slate-950 border-slate-100 dark:border-slate-850' 
                            : 'bg-slate-50/50 dark:bg-slate-950/30 border-slate-100 dark:border-slate-900 opacity-60'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <div className="flex items-center gap-2 flex-wrap mb-1.5">
                              <span className={`px-2 py-0.5 rounded text-[8px] font-extrabold uppercase tracking-widest ${
                                alert.type === 'danger' 
                                  ? 'bg-red-500/10 text-red-500 border border-red-505 border-red-500/25' 
                                  : alert.type === 'warning'
                                  ? 'bg-amber-500/10 text-amber-500 border border-amber-500/25'
                                  : 'bg-blue-500/10 text-blue-500 border border-blue-500/25'
                              }`}>
                                {alert.type}
                              </span>

                              <h4 className="text-md font-black tracking-tight">{alert.title}</h4>

                              {!alert.active && (
                                <span className="text-[9px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wide">
                                  Resolved
                                </span>
                              )}
                            </div>
                            <p className="text-xs text-slate-600 dark:text-slate-355 dark:text-slate-300 font-light leading-relaxed mb-2">{alert.message}</p>
                            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                              Published: {new Date(alert.createdAt).toLocaleString()}
                            </span>
                          </div>

                          {alert.active && isDismissed && (
                            <button
                              onClick={() => {
                                const updated = dismissedIds.filter(id => id !== alert.id);
                                setDismissedIds(updated);
                                localStorage.setItem('portfolio_dismissed_alerts', JSON.stringify(updated));
                              }}
                              className="px-2.5 py-1 text-[9px] font-bold text-emerald-500 hover:bg-emerald-500/10 border border-emerald-500/25 rounded-md shrink-0 transition-colors uppercase"
                            >
                              Restore Banner
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}

                  {alerts.length === 0 && (
                    <p className="text-center p-6 text-slate-400 font-semibold text-xs">No notifications registered at this moment.</p>
                  )}
                </div>

                <div className="mt-8 flex justify-end">
                  <button
                    onClick={() => setShowAllHistory(false)}
                    className="px-5 py-2.5 bg-slate-950 dark:bg-white text-white dark:text-slate-950 text-xs font-black uppercase tracking-wider rounded-xl transition-all"
                  >
                    Close Ledger Panel
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
