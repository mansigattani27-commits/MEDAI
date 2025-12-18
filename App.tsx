
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useSpring } from 'framer-motion';
import { RefreshCw, ArrowRight, ShieldCheck, Heart, Binary, AlertCircle } from 'lucide-react';
import Header from './components/Header';
import SymptomSelector from './components/SymptomSelector';
import MedicalReport from './components/MedicalReport';
import { analyzeSymptoms } from './services/geminiService';
import { AnalysisState } from './types';
import { MEDICAL_DISCLAIMER } from './constants';

const App: React.FC = () => {
  const [analysis, setAnalysis] = useState<AnalysisState>({
    isLoading: false,
    result: null,
    error: null,
  });

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // Hero animations
  const textMoveX = useTransform(scrollYProgress, [0, 0.4], [0, 200]);
  const primaryTextColor = useTransform(scrollYProgress, [0, 0.3], ["#0f172a", "#2563eb"]);
  const secondaryTextColor = useTransform(scrollYProgress, [0, 0.3], ["#2563eb", "#94a3b8"]);

  const handleAnalysis = async (selectedSymptoms: string[]) => {
    setAnalysis({ isLoading: true, result: null, error: null });
    window.scrollTo({ top: 0, behavior: 'smooth' });
    try {
      const result = await analyzeSymptoms(selectedSymptoms);
      setAnalysis({ isLoading: false, result, error: null });
      // Small delay to ensure rendering before scroll
      setTimeout(() => {
        const element = document.getElementById('medical-report-root');
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }, 500);
    } catch (err) {
      setAnalysis({ 
        isLoading: false, 
        result: null, 
        error: err instanceof Error ? err.message : "An unexpected error occurred." 
      });
    }
  };

  const resetAnalysis = () => {
    setAnalysis({ isLoading: false, result: null, error: null });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col selection:bg-blue-500/30 overflow-x-hidden">
      <motion.div 
        className="fixed top-0 left-0 right-0 h-1 bg-blue-600 z-[100] origin-left"
        style={{ scaleX }}
      />
      
      <Header />
      
      <main className="flex-grow max-w-7xl mx-auto w-full px-6 py-20 md:py-32 relative">
        <div className="flex flex-col items-center text-center mb-32 md:mb-48">
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-3 bg-white/40 dark:bg-blue-900/10 backdrop-blur-2xl border border-white/50 dark:border-blue-500/10 px-6 py-3 rounded-full text-blue-600 dark:text-blue-400 text-[10px] font-black uppercase tracking-[0.3em] mb-12 shadow-xl shadow-blue-500/5"
          >
            <div className="w-2 h-2 bg-blue-600 rounded-full animate-ping"></div>
            Intelligence System Active
          </motion.div>
          
          <motion.div style={{ x: textMoveX }} className="relative">
            <motion.h1 
              style={{ color: primaryTextColor }}
              className="text-7xl md:text-9xl font-black mb-8 tracking-tighter max-w-5xl leading-[0.85] transition-colors duration-300"
            >
              MedAI <br/>
              <motion.span style={{ color: secondaryTextColor }} className="italic font-light">
                Redefined
              </motion.span>
            </motion.h1>
          </motion.div>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl md:text-2xl text-slate-500 dark:text-slate-400 max-w-3xl mx-auto font-bold leading-relaxed mb-16 px-4"
          >
            The intersection of neural computing and clinical expertise. Experience a diagnostic engine that evolves with every interaction.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="flex flex-wrap justify-center gap-12"
          >
            {[
              { icon: ShieldCheck, label: 'Bio-Secure' },
              { icon: Heart, label: 'Empathy-Driven' },
              { icon: Binary, label: 'Real-time Sync' }
            ].map(item => (
              <motion.div 
                key={item.label} 
                whileHover={{ y: -5, color: '#2563eb' }}
                className="flex items-center gap-3 font-black uppercase text-[11px] tracking-[0.2em] text-slate-400 dark:text-slate-500 cursor-default"
              >
                <item.icon className="w-5 h-5" />
                {item.label}
              </div>
            ))}
          </motion.div>
        </div>

        <div className="relative z-10">
          <AnimatePresence mode="wait">
            {!analysis.result ? (
              <motion.div 
                key="input-screen"
                initial={{ opacity: 0, y: 100 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, filter: 'blur(20px)' }}
                transition={{ type: "spring", damping: 20 }}
                className="max-w-5xl mx-auto w-full mb-20"
              >
                <SymptomSelector 
                  onAnalyze={handleAnalysis} 
                  isLoading={analysis.isLoading} 
                />
              </motion.div>
            ) : (
              <motion.div 
                key="report-screen"
                initial={{ opacity: 0, x: -100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 100 }}
                className="max-w-6xl mx-auto w-full"
              >
                <div className="flex justify-between items-center mb-16">
                  <motion.button 
                    whileHover={{ scale: 1.05, x: -10 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={resetAnalysis}
                    className="flex items-center gap-4 text-slate-500 dark:text-slate-400 hover:text-blue-600 transition-all group font-black uppercase text-xs tracking-[0.2em]"
                  >
                    <div className="w-16 h-16 rounded-[1.5rem] bg-white dark:bg-slate-800 shadow-2xl shadow-blue-500/10 flex items-center justify-center group-hover:rotate-[-15deg] transition-transform border border-slate-100 dark:border-slate-700">
                      <RefreshCw className="w-7 h-7" />
                    </div>
                    <span>Reset Diagnostic Stack</span>
                  </motion.button>
                </div>
                <MedicalReport result={analysis.result} />
              </motion.div>
            )}
          </AnimatePresence>

          <AnimatePresence>
            {analysis.error && (
              <motion.div 
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 40 }}
                className="bg-rose-600 text-white p-10 rounded-[2.5rem] flex items-center gap-8 max-w-2xl mx-auto mt-16 shadow-3xl shadow-rose-500/40 relative overflow-hidden"
              >
                <motion.div 
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                  className="w-16 h-16 bg-white/20 rounded-2xl flex-shrink-0 flex items-center justify-center backdrop-blur-xl border border-white/20"
                >
                  <AlertCircle className="w-8 h-8" />
                </motion.div>
                <div>
                  <h5 className="font-black text-2xl mb-2 tracking-tight">Engine Failure</h5>
                  <p className="font-bold text-sm opacity-90 leading-relaxed">{analysis.error}</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 100 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="mt-60 max-w-5xl mx-auto"
        >
          <div className="bg-slate-950 text-white p-16 md:p-24 rounded-[4rem] shadow-4xl shadow-slate-900/30 overflow-hidden relative group">
            <motion.div 
              animate={{ 
                scale: [1, 1.2, 1],
                rotate: [0, 5, 0]
              }}
              transition={{ duration: 10, repeat: Infinity }}
              className="absolute -bottom-20 -left-20 w-96 h-96 bg-blue-600 rounded-full opacity-10 blur-[120px] pointer-events-none"
            ></motion.div>
            
            <div className="flex flex-col md:flex-row items-center md:items-start gap-16 relative z-10 text-center md:text-left">
              <div className="w-24 h-24 rounded-[2rem] bg-blue-600 flex-shrink-0 flex items-center justify-center text-white font-black text-5xl shadow-2xl shadow-blue-600/50 group-hover:scale-110 transition-transform duration-500">
                !
              </div>
              <div className="space-y-8">
                <h4 className="font-black text-blue-500 uppercase text-xs tracking-[0.5em] opacity-80">Legal Transparency Protocol</h4>
                <p className="text-slate-300 text-2xl font-bold leading-snug max-w-3xl tracking-tight italic">
                  "{MEDICAL_DISCLAIMER}"
                </p>
                <motion.button 
                  whileHover={{ x: 15 }}
                  className="text-white font-black uppercase tracking-[0.3em] text-[10px] flex items-center gap-4 group/btn bg-white/5 px-8 py-4 rounded-full border border-white/10"
                >
                  Compliance Roadmap
                  <ArrowRight className="w-5 h-5 text-blue-500" />
                </motion.button>
              </div>
            </div>
          </div>
        </motion.div>
      </main>

      <footer className="bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 py-32 relative">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-20">
          <div className="md:col-span-2 space-y-10">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center text-white font-black shadow-lg shadow-blue-500/20 text-xl">M</div>
              <span className="text-4xl font-black tracking-tighter dark:text-white">MedAI</span>
            </div>
            <p className="text-slate-400 dark:text-slate-500 text-xl font-bold leading-relaxed max-w-md">
              The vanguard of digital health diagnostics. Secure, precise, and decentralized.
            </p>
          </div>
          
          <div className="grid grid-cols-2 gap-12 font-black text-[10px] uppercase tracking-[0.3em] text-slate-400">
            <div className="space-y-8">
              <a href="#" className="block hover:text-blue-600 transition-colors">Safety Ops</a>
              <a href="#" className="block hover:text-blue-600 transition-colors">Neural Net</a>
              <a href="#" className="block hover:text-blue-600 transition-colors">Governance</a>
            </div>
            <div className="space-y-8">
              <a href="#" className="block hover:text-blue-600 transition-colors">SDK Core</a>
              <a href="#" className="block hover:text-blue-600 transition-colors">Nodes</a>
              <a href="#" className="block hover:text-blue-600 transition-colors">Pricing</a>
            </div>
          </div>

          <div className="space-y-10">
            <h6 className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-400">Network Sync</h6>
            <div className="flex gap-3">
              <input type="text" placeholder="Access key..." className="bg-slate-50 dark:bg-slate-800/50 border-2 border-transparent focus:border-blue-500/20 rounded-2xl px-6 py-5 text-sm flex-grow outline-none dark:text-white font-bold transition-all shadow-inner" />
              <motion.button 
                whileHover={{ scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                className="bg-slate-950 dark:bg-blue-600 text-white p-5 rounded-2xl shadow-2xl transition-all"
              >
                <ArrowRight className="w-6 h-6" />
              </motion.button>
            </div>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto px-6 mt-32 pt-12 border-t border-slate-50 dark:border-slate-800/50 flex flex-col md:flex-row justify-between items-center gap-10">
          <p className="text-[9px] font-black text-slate-300 dark:text-slate-700 uppercase tracking-[0.6em]">
            © 2024 MEDAI NEURAL ARCHITECTURE — FORWARD ONLY
          </p>
          <div className="flex gap-10 text-[9px] font-black text-slate-300 dark:text-slate-700 uppercase tracking-widest">
            <span className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></div> GLOBAL GRID: OK</span>
            <span>Uptime: 99.999%</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
