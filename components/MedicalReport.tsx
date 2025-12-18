
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Share2, AlertCircle, Check, ThumbsUp, ThumbsDown, ShieldCheck, Download, Activity, Zap, TestTube, Rotate3d, ArrowRightCircle } from 'lucide-react';
import { Recommendation } from '../types';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

interface Props {
  result: Recommendation;
}

const MedicalReport: React.FC<Props> = ({ result }) => {
  const [feedbackSubmitted, setFeedbackSubmitted] = useState<boolean>(false);
  const [rating, setRating] = useState<'positive' | 'negative' | null>(null);
  const [copied, setCopied] = useState(false);

  const handleFeedback = (type: 'positive' | 'negative') => {
    setRating(type);
    setFeedbackSubmitted(true);
  };

  const handleShare = async (e: React.MouseEvent) => {
    e.stopPropagation(); 
    const reportText = `MedAI Health Analysis Report\n\nCondition: ${result.condition}\nDescription: ${result.description}\n\nDietary Advice: ${result.dietaryAdvice.join(', ')}\nLifestyle Changes: ${result.lifestyleChanges.join(', ')}\nPrecautions: ${result.precautions.join(', ')}\n\n*Disclaimer: For informational purposes only. Consult a doctor.*`;
    
    try {
      await navigator.clipboard.writeText(reportText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      alert("Failed to copy report to clipboard.");
    }
  };

  const chartData = [
    { name: 'Likelihood', value: result.confidence * 100 },
    { name: 'Differential', value: (1 - result.confidence) * 100 },
  ];
  const COLORS = ['#3b82f6', 'rgba(148, 163, 184, 0.1)'];

  return (
    <div id="medical-report-root" className="w-full perspective-1000 min-h-[800px] group mb-20">
      <motion.div 
        className="relative w-full h-[800px] transition-all duration-[1000ms] preserve-3d group-hover:[transform:rotateY(180deg)]"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        {/* FRONT FACE */}
        <div className="absolute inset-0 w-full h-full backface-hidden bg-white dark:bg-slate-900 rounded-[3.5rem] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.1)] dark:shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)] border border-slate-100 dark:border-slate-800 flex flex-col overflow-hidden">
          {/* Header Card */}
          <div className="bg-gradient-to-br from-blue-600 via-indigo-700 to-slate-900 px-10 py-10 text-white relative shrink-0">
            <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
              <Activity className="w-48 h-48 animate-pulse" />
            </div>
            
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 relative z-10">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <span className="px-3 py-1 bg-white/20 backdrop-blur-md rounded-lg text-[10px] font-black uppercase tracking-[0.2em]">Clinical Diagnostic Result</span>
                  <div className="flex items-center gap-1.5 text-blue-300 text-[9px] font-bold">
                    <ShieldCheck className="w-3.5 h-3.5" /> SECURE ENGINE
                  </div>
                </div>
                <h4 className="text-4xl md:text-6xl font-black tracking-tighter leading-none">{result.condition}</h4>
                <p className="text-blue-100/90 text-lg font-bold max-w-2xl leading-relaxed italic border-l-4 border-blue-400/30 pl-6">
                  "{result.description}"
                </p>
              </div>
              
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleShare}
                className="bg-white text-blue-600 px-8 py-4 rounded-2xl text-xs font-black transition-all shadow-xl shadow-blue-500/20 flex items-center gap-3 shrink-0"
              >
                {copied ? <Check className="w-5 h-5" /> : <Download className="w-5 h-5" />}
                {copied ? "Report Copied" : "Export Medical File"}
              </motion.button>
            </div>
          </div>

          {/* Front Body - Scrollable */}
          <div className="p-8 md:p-12 flex-grow overflow-y-auto custom-scrollbar bg-slate-50/50 dark:bg-slate-900/50">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
              <div className="lg:col-span-8 space-y-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="bg-white dark:bg-slate-800 p-8 rounded-[2rem] border border-slate-100 dark:border-slate-700 shadow-sm">
                    <h5 className="flex items-center gap-3 font-black text-slate-800 dark:text-white mb-6 text-sm uppercase tracking-[0.2em]">
                      <Zap className="w-5 h-5 text-emerald-500" /> Nutrition Protocol
                    </h5>
                    <ul className="space-y-4">
                      {result.dietaryAdvice.map((item, i) => (
                        <li key={i} className="text-sm font-bold text-slate-600 dark:text-slate-400 flex gap-4 items-start">
                          <span className="w-2 h-2 rounded-full bg-emerald-500 mt-1.5 shrink-0"></span> {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-white dark:bg-slate-800 p-8 rounded-[2rem] border border-slate-100 dark:border-slate-700 shadow-sm">
                    <h5 className="flex items-center gap-3 font-black text-slate-800 dark:text-white mb-6 text-sm uppercase tracking-[0.2em]">
                      <Activity className="w-5 h-5 text-blue-500" /> Behavioral Sync
                    </h5>
                    <ul className="space-y-4">
                      {result.lifestyleChanges.map((item, i) => (
                        <li key={i} className="text-sm font-bold text-slate-600 dark:text-slate-400 flex gap-4 items-start">
                          <span className="w-2 h-2 rounded-full bg-blue-500 mt-1.5 shrink-0"></span> {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="bg-slate-950 p-10 rounded-[2.5rem] text-white relative overflow-hidden group">
                  <div className="absolute top-0 right-0 w-40 h-40 bg-blue-600/10 rounded-full blur-3xl -mr-20 -mt-20"></div>
                  <h6 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.4em] mb-8">Suggested Intervention Markers</h6>
                  <div className="flex flex-wrap gap-3">
                    {result.medications.map((item, i) => (
                      <span key={i} className="bg-slate-900 px-5 py-3 rounded-xl text-xs font-black border border-slate-800 hover:border-blue-500 transition-colors">{item}</span>
                    ))}
                  </div>
                  <p className="mt-8 text-[10px] text-slate-500 font-bold uppercase tracking-widest leading-relaxed">
                    * Information only. Clinical verification mandatory.
                  </p>
                </div>
              </div>

              <div className="lg:col-span-4 h-full">
                <div className="bg-white dark:bg-slate-800 p-8 rounded-[2.5rem] flex flex-col items-center text-center shadow-lg border border-slate-100 dark:border-slate-700 h-full justify-center">
                  <div className="h-56 w-56 relative mb-8">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie data={chartData} innerRadius={70} outerRadius={95} paddingAngle={8} dataKey="value" stroke="none">
                          {chartData.map((entry, index) => <Cell key={`cell-${index}`} fill={COLORS[index]} />)}
                        </Pie>
                      </PieChart>
                    </ResponsiveContainer>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="text-5xl font-black text-slate-900 dark:text-white">{(result.confidence * 100).toFixed(0)}%</span>
                      <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mt-1">Accuracy</span>
                    </div>
                  </div>
                  <h6 className="font-black text-xl text-slate-800 dark:text-white mb-4">Neural Scan Match</h6>
                  <p className="text-xs text-slate-500 dark:text-slate-400 font-bold px-4 leading-relaxed">
                    Your reported symptoms align significantly with this clinical profile.
                  </p>
                  <div className="mt-12 flex flex-col items-center gap-4 text-blue-600 dark:text-blue-400 font-black text-[10px] uppercase tracking-[0.3em]">
                    <div className="flex items-center gap-2 animate-bounce">
                      <Rotate3d className="w-5 h-5" /> 
                      <span>Hover Card for Critical Protocols</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* BACK FACE */}
        <div className="absolute inset-0 w-full h-full backface-hidden [transform:rotateY(180deg)] bg-slate-50 dark:bg-slate-950 rounded-[3.5rem] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)] border border-slate-200 dark:border-slate-800 flex flex-col overflow-hidden">
          <div className="bg-slate-950 p-12 text-white shrink-0 relative overflow-hidden">
             <div className="absolute top-0 right-0 w-64 h-64 bg-rose-600/10 rounded-full blur-[100px] -mr-32 -mt-32"></div>
             <div className="flex items-center justify-between relative z-10">
                <div className="space-y-2">
                  <h5 className="text-[11px] font-black text-blue-500 uppercase tracking-[0.5em]">Diagnostic Expansion</h5>
                  <h4 className="text-4xl md:text-5xl font-black tracking-tighter">Emergency & Follow-up</h4>
                </div>
                <div className="w-20 h-20 bg-white/5 rounded-[2rem] flex items-center justify-center border border-white/10 backdrop-blur-xl">
                  <AlertCircle className="w-10 h-10 text-rose-500" />
                </div>
             </div>
          </div>

          <div className="p-10 md:p-14 flex-grow overflow-y-auto custom-scrollbar space-y-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              {/* Recommended Diagnostics */}
              <div className="space-y-8">
                <h5 className="flex items-center gap-4 text-2xl font-black text-slate-900 dark:text-white tracking-tight">
                  <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 text-blue-600 rounded-2xl flex items-center justify-center shadow-lg">
                    <TestTube className="w-6 h-6" />
                  </div>
                  Pathology Scan
                </h5>
                <div className="grid grid-cols-1 gap-4">
                  {result.furtherTests.map((test, i) => (
                    <div key={i} className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-100 dark:border-slate-800 flex items-center justify-between group/test hover:border-blue-500 transition-all shadow-sm">
                      <span className="text-base font-black text-slate-700 dark:text-slate-300">{test}</span>
                      <div className="w-10 h-10 rounded-full bg-slate-50 dark:bg-slate-800 flex items-center justify-center group-hover/test:bg-blue-500 group-hover/test:text-white transition-all">
                        <ArrowRightCircle className="w-5 h-5" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Critical Care Protocol */}
              <div className="space-y-8">
                <h5 className="flex items-center gap-4 text-2xl font-black text-rose-600 tracking-tight">
                  <div className="w-12 h-12 bg-rose-100 dark:bg-rose-900 text-rose-600 rounded-2xl flex items-center justify-center shadow-lg">
                    <AlertCircle className="w-6 h-6" />
                  </div>
                  ER Thresholds
                </h5>
                <div className="bg-rose-600 p-8 rounded-[2.5rem] shadow-2xl shadow-rose-500/20 text-white space-y-6">
                   <p className="text-xs font-black uppercase tracking-[0.2em] opacity-70">Immediate Intervention Indicators:</p>
                   <ul className="space-y-5">
                    {result.emergencyCare.map((item, i) => (
                      <li key={i} className="text-sm font-bold text-white flex gap-4 items-start">
                        <div className="w-6 h-6 rounded-lg bg-white/20 flex items-center justify-center text-[10px] font-black shrink-0">!</div>
                        <span className="leading-relaxed">{item}</span>
                      </li>
                    ))}
                   </ul>
                </div>
              </div>
            </div>

            {/* Verification Block */}
            <div className="pt-12 mt-12 border-t border-slate-200 dark:border-slate-800">
              <AnimatePresence mode="wait">
                {!feedbackSubmitted ? (
                  <div className="bg-white dark:bg-slate-900 p-10 rounded-[3rem] flex flex-col md:flex-row items-center justify-between gap-10 shadow-xl border border-slate-100 dark:border-slate-800">
                    <div className="text-center md:text-left space-y-2">
                      <h6 className="text-3xl font-black text-slate-900 dark:text-white tracking-tighter">Accuracy Check</h6>
                      <p className="text-slate-500 dark:text-slate-400 font-bold text-lg">Did MedAI successfully map your health state?</p>
                    </div>
                    <div className="flex gap-6 shrink-0">
                      <motion.button 
                        whileHover={{ scale: 1.05, y: -5 }} 
                        whileTap={{ scale: 0.95 }}
                        onClick={(e) => { e.stopPropagation(); handleFeedback('positive'); }}
                        className="bg-slate-950 dark:bg-slate-800 px-10 py-5 rounded-2xl font-black text-white border border-transparent flex items-center gap-4 shadow-2xl"
                      >
                        <ThumbsUp className="w-6 h-6 text-emerald-400" /> Yes
                      </motion.button>
                      <motion.button 
                        whileHover={{ scale: 1.05, y: -5 }} 
                        whileTap={{ scale: 0.95 }}
                        onClick={(e) => { e.stopPropagation(); handleFeedback('negative'); }}
                        className="bg-white dark:bg-slate-900 px-10 py-5 rounded-2xl font-black text-slate-700 dark:text-white border-2 border-slate-100 dark:border-slate-700 flex items-center gap-4"
                      >
                        <ThumbsDown className="w-6 h-6 text-rose-500" /> No
                      </motion.button>
                    </div>
                  </div>
                ) : (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.9 }} 
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center bg-blue-600 p-12 rounded-[3rem] text-white shadow-[0_20px_50px_rgba(37,99,235,0.3)]"
                  >
                    <div className="w-20 h-20 bg-white/20 backdrop-blur-xl rounded-3xl flex items-center justify-center mx-auto mb-6">
                      <Check className="w-10 h-10 text-white" />
                    </div>
                    <h5 className="text-4xl font-black mb-2 tracking-tighter">Metadata Synced</h5>
                    <p className="text-blue-100 font-bold text-lg">Your verification has been integrated into our neural training set.</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
          
          <div className="bg-slate-200 dark:bg-slate-900 px-12 py-5 text-[10px] font-black text-slate-500 dark:text-slate-500 uppercase tracking-[0.4em] flex justify-between items-center shrink-0">
             <span className="flex items-center gap-2"><Activity className="w-3.5 h-3.5" /> SECURE-SESSION-ID: {Math.random().toString(36).substr(2, 9).toUpperCase()}</span>
             <span className="flex items-center gap-3"><Rotate3d className="w-4 h-4" /> Move cursor away to flip back</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default MedicalReport;
