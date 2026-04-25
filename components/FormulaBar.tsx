'use client';

import { useEffect, useState } from 'react';
import { motion } from 'motion/react';

export function FormulaBar() {
  const [activeSection, setActiveSection] = useState('Hero');

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const height = window.innerHeight;

      if (scrollY < height * 0.5) {
        setActiveSection('Hero');
      } else if (scrollY < height * 1.5) {
        setActiveSection('About');
      } else {
        setActiveSection('Resources');
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const getFormula = (section: string) => {
    switch (section) {
      case 'Hero':
        return 'lim(r→0) ∇×V_space = 0';
      case 'About':
        return '|M| = (Logic × Metrics) - (Focus × Precision)';
      case 'Resources':
        return 'V_hub = Σ(v_i) for i=1 to ∞';
      default:
        return 'ƒ(x) = undefined';
    }
  };

  return (
    <motion.header 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 300, damping: 30, delay: 0.2 }}
      className="fixed top-6 left-1/2 -translate-x-1/2 w-[90%] max-w-2xl z-40"
    >
      <div className="bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-full flex items-center justify-between h-12 px-6 shadow-[0_8px_32px_rgba(0,0,0,0.4)]">
        
        {/* Status Indicator */}
        <div className="flex items-center gap-2 md:gap-3 shrink-0">
          <div className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-neon-orange opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-neon-orange"></span>
          </div>
          <span className="font-sans text-[10px] md:text-xs font-medium text-slate-300 uppercase tracking-widest truncate max-w-[80px] md:max-w-none">{activeSection}</span>
        </div>
        
        {/* Formula Display */}
        <div className="flex items-center gap-2 md:gap-3 overflow-hidden">
          <div className="hidden sm:block text-slate-500 font-mono text-xs md:text-sm leading-none opacity-50">ƒ(x) =</div>
          <motion.div
            key={activeSection}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="font-mono text-[10px] md:text-sm tracking-wider text-neon-orange whitespace-nowrap overflow-hidden pr-2 font-medium text-ellipsis"
          >
            {getFormula(activeSection)}
          </motion.div>
        </div>

      </div>
    </motion.header>
  );
}
