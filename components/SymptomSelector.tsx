
import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ClipboardList, CheckCircle2, ChevronRight, Stethoscope } from 'lucide-react';
import { SYMPTOMS_LIST } from '../constants';
import { Symptom } from '../types';

interface Props {
  onAnalyze: (symptoms: string[]) => void;
  isLoading: boolean;
}

const SymptomSelector: React.FC<Props> = ({ onAnalyze, isLoading }) => {
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [search, setSearch] = useState('');

  const toggleSymptom = (id: string) => {
    setSelectedIds(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const filteredSymptoms = useMemo(() => 
    SYMPTOMS_LIST.filter(s => s.name.toLowerCase().includes(search.toLowerCase())),
    [search]
  );

  const categories = useMemo(() => {
    const cats = Array.from(new Set(SYMPTOMS_LIST.map(s => s.category)));
    return cats.sort();
  }, []);

  const handleAnalyze = () => {
    const symptomNames = SYMPTOMS_LIST
      .filter(s => selectedIds.includes(s.id))
      .map(s => s.name);
    onAnalyze(symptomNames);
  };

  const containerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { 
        duration: 0.6, 
        ease: "easeOut",
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: { opacity: 1, scale: 1 }
  };

  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className="bg-white dark:bg-slate-900 rounded-[2.5rem] shadow-2xl shadow-blue-500/5 border border-slate-100 dark:border-slate-800 p-8 md:p-12 relative overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl -mr-32 -mt-32"></div>

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-12 relative z-10">
        <div>
          <motion.div 
            initial={{ x: -20 }}
            animate={{ x: 0 }}
            className="flex items-center gap-3 mb-2"
          >
            <div className="w-12 h-12 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-2xl flex items-center justify-center">
              <ClipboardList className="w-7 h-7" />
            </div>
            <h2 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">Symptom Intake</h2>
          </motion.div>
          <p className="text-slate-500 dark:text-slate-400 font-medium ml-15">Precisely identify your current indicators.</p>
        </div>
        
        <div className="relative w-full md:w-96">
          <input 
            type="text" 
            placeholder="Search symptoms (e.g. fatigue)..."
            className="w-full pl-12 pr-4 py-4 bg-slate-50 dark:bg-slate-800/50 border-none rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none transition-all placeholder:text-slate-400 dark:text-white font-medium shadow-inner"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
        </div>
      </div>

      <div className="space-y-12 max-h-[550px] overflow-y-auto px-2 custom-scrollbar pr-6">
        {categories.map(category => {
          const categorySymptoms = filteredSymptoms.filter(s => s.category === category);
          if (categorySymptoms.length === 0) return null;

          return (
            <motion.div key={category} variants={itemVariants}>
              <h3 className="text-xs font-black text-slate-400 dark:text-slate-500 uppercase tracking-[0.2em] mb-6 flex items-center gap-3">
                {category}
                <div className="h-px flex-grow bg-slate-100 dark:bg-slate-800"></div>
              </h3>
              <div className="flex flex-wrap gap-3">
                {categorySymptoms.map((symptom) => {
                  const isSelected = selectedIds.includes(symptom.id);
                  return (
                    <motion.button
                      key={symptom.id}
                      onClick={() => toggleSymptom(symptom.id)}
                      whileHover={{ scale: 1.05, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                      className={`group px-6 py-3.5 rounded-2xl text-sm font-bold transition-all duration-300 border-2 ${
                        isSelected 
                        ? 'bg-blue-600 border-blue-600 text-white shadow-xl shadow-blue-500/20' 
                        : 'bg-white dark:bg-slate-800 border-slate-100 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:border-blue-400 dark:hover:border-blue-500'
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        {symptom.name}
                        <AnimatePresence>
                          {isSelected && (
                            <motion.div
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                              exit={{ scale: 0 }}
                            >
                              <CheckCircle2 className="w-4 h-4" />
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </span>
                    </motion.button>
                  );
                })}
              </div>
            </motion.div>
          );
        })}
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-between gap-8 pt-12 mt-12 border-t border-slate-100 dark:border-slate-800 relative z-10">
        <div className="flex items-center gap-4">
          <div className="flex -space-x-3">
            {[1, 2, 3, 4].map(i => (
              <motion.div 
                key={i} 
                whileHover={{ y: -5, zIndex: 10 }}
                className="w-10 h-10 rounded-2xl border-2 border-white dark:border-slate-900 bg-blue-100 overflow-hidden shadow-lg cursor-pointer"
              >
                <img src={`https://api.dicebear.com/7.x/shapes/svg?seed=${i + 42}`} alt="AI Node" />
              </motion.div>
            ))}
          </div>
          <div className="text-sm">
            <span className="font-black text-slate-900 dark:text-white block leading-tight">{selectedIds.length} Indicators</span>
            <span className="text-blue-500 dark:text-blue-400 font-bold text-[10px] uppercase tracking-wider">Ready for Engine Analysis</span>
          </div>
        </div>
        
        <motion.button
          onClick={handleAnalyze}
          disabled={selectedIds.length === 0 || isLoading}
          whileHover={!isLoading && selectedIds.length > 0 ? { scale: 1.02 } : {}}
          whileTap={!isLoading && selectedIds.length > 0 ? { scale: 0.98 } : {}}
          className="w-full sm:w-auto bg-gradient-to-r from-blue-600 to-indigo-700 text-white px-12 py-5 rounded-[1.5rem] font-black hover:shadow-2xl hover:shadow-blue-500/30 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-4 group"
        >
          {isLoading ? (
            <>
              <motion.div 
                animate={{ rotate: 360 }} 
                transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
              >
                <Stethoscope className="w-6 h-6" />
              </motion.div>
              <span>Running Neural Scan...</span>
            </>
          ) : (
            <>
              <span>Execute Diagnostic Engine</span>
              <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </>
          )}
        </motion.button>
      </div>
    </motion.div>
  );
};

export default SymptomSelector;
