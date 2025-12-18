
import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sun, Moon, Activity, LayoutDashboard, Info, Microscope } from 'lucide-react';

const Header: React.FC = () => {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const root = window.document.documentElement;
    if (isDark) {
      root.classList.add('dark');
      root.classList.remove('light');
    } else {
      root.classList.add('light');
      root.classList.remove('dark');
    }
  }, [isDark]);

  return (
    <motion.header 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="glass sticky top-0 z-50 border-b border-slate-200/20"
    >
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <motion.div 
          whileHover={{ scale: 1.05 }}
          className="flex items-center gap-3 cursor-pointer"
        >
          <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/30">
            <Activity className="w-6 h-6 text-white" />
          </div>
          <div>
            <span className="text-2xl font-extrabold tracking-tight block leading-none dark:text-white">MedAI</span>
            <span className="text-[10px] font-bold text-blue-500 uppercase tracking-[0.2em]">Neural Intelligence</span>
          </div>
        </motion.div>
        
        <nav className="hidden lg:flex items-center gap-1">
          {[
            { name: 'Diagnostics', icon: LayoutDashboard },
            { name: 'Insights', icon: Microscope },
            { name: 'About', icon: Info }
          ].map((item) => (
            <motion.a 
              key={item.name} 
              href="#" 
              whileHover={{ backgroundColor: 'rgba(59, 130, 246, 0.1)' }}
              className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold text-slate-500 dark:text-slate-400 hover:text-blue-500 transition-all"
            >
              <item.icon className="w-4 h-4" />
              {item.name}
            </motion.a>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsDark(!isDark)}
            className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 transition-colors"
          >
            <AnimatePresence mode="wait">
              {isDark ? (
                <motion.div key="moon" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }}><Moon className="w-5 h-5" /></motion.div>
              ) : (
                <motion.div key="sun" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }}><Sun className="w-5 h-5" /></motion.div>
              )}
            </AnimatePresence>
          </motion.button>
          
          <button className="hidden sm:block text-sm font-bold text-slate-600 dark:text-slate-300 px-4 py-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
            Portal
          </button>
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-blue-600 text-white px-6 py-2.5 rounded-xl text-sm font-bold shadow-xl shadow-blue-500/20 active:shadow-none"
          >
            Analyze Now
          </motion.button>
        </div>
      </div>
    </motion.header>
  );
};

export default Header;
