'use client';

import { motion, useScroll, useTransform } from 'motion/react';
import Image from 'next/image';
import { useRef } from 'react';

const coreData = [
  {
    id: 'logic',
    title: 'Axiomatic Logic',
    math: '∀x ∈ Real : Solve(x) = True',
    content: 'Eliminating guesswork. Every theorem and geometric proof is derived from absolute fundamentals. If you understand the axiom, you never need to memorize the formula.',
    coordinates: '[1, 0, 0]',
    color: '#ef4444' // axis-x
  },
  {
    id: 'precision',
    title: 'Absolute Precision',
    math: 'lim_{error → 0} (Strategy)',
    content: 'Thanaweya Amma demands more than intuition. It demands a surgical approach to time management and error reduction through hyper-calculated steps.',
    coordinates: '[0, 1, 0]',
    color: '#22c55e' // axis-y
  },
  {
    id: 'metrics',
    title: 'Empirical Metrics',
    math: 'Σ(Success) / N = 99.9%',
    content: 'Over 5,000 geometric paradigms simulated. By identifying the exact patterns of the examiners, we construct the optimal vector path to maximum scores.',
    coordinates: '[0, 0, 1]',
    color: '#3b82f6' // axis-z
  }
];

export function About() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end end"]
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section ref={containerRef} className="relative min-h-[150vh] w-full py-24 z-10" id="about-section">
      
      <div className="absolute inset-0 bg-gradient-to-b from-obsidian/0 via-obsidian/80 to-obsidian -z-10" />

      <div className="max-w-7xl mx-auto w-full px-6 flex flex-col md:flex-row gap-12 relative">
        
        {/* Left Sticky Profile Panel */}
        <div className="w-full md:w-[40%] flex flex-col pt-12 md:pt-24 relative z-20">
           <div className="md:sticky md:top-32 flex flex-col group cursor-none">
              
              <div className="absolute -inset-4 bg-neon-orange/5 blur-xl max-w-sm mx-auto rounded-[3rem] opacity-0 group-hover:opacity-100 transition-opacity duration-1000 pointer-events-none" />
              
              <div className="relative border border-white/10 rounded-[2rem] overflow-hidden bg-white/[0.02] backdrop-blur-xl p-4 shadow-[0_20px_50px_rgba(0,0,0,0.5)] max-w-md mx-auto w-full">
                 <div className="relative aspect-square md:aspect-[3/4] w-full rounded-2xl overflow-hidden mb-4">
                    <Image 
                        src="/profile.jpg" 
                        alt="Eng Shehab Elebady" 
                        fill 
                        className="object-cover object-top opacity-80 mix-blend-luminosity group-hover:mix-blend-normal group-hover:scale-105 transition-all duration-700 ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-transparent pointer-events-none" />
                    
                    {/* Targeting Overlays */}
                    <div className="absolute top-4 left-4 w-4 h-4 border-t-2 border-l-2 border-neon-orange/80 pointer-events-none" />
                    <div className="absolute top-4 right-4 w-4 h-4 border-t-2 border-r-2 border-neon-orange/80 pointer-events-none" />
                    <div className="absolute bottom-4 left-4 w-4 h-4 border-b-2 border-l-2 border-neon-orange/80 pointer-events-none" />
                    <div className="absolute bottom-4 right-4 w-4 h-4 border-b-2 border-r-2 border-neon-orange/80 pointer-events-none" />
                    
                    <div className="absolute top-0 left-0 w-full h-[2px] bg-neon-orange/40 shadow-[0_0_15px_rgba(255,94,0,1)] animate-scan opacity-0 group-hover:opacity-100 mix-blend-screen pointer-events-none" />
                    <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:15px_15px] mix-blend-overlay opacity-30 pointer-events-none group-hover:opacity-10 transition-opacity" />
                 </div>

                 <div className="px-2 pb-2">
                    <div className="font-mono text-[10px] text-neon-orange uppercase tracking-[0.2em] mb-1">
                      Primary Node
                    </div>
                    <h3 className="font-sans text-2xl text-white font-medium">Eng. Shehab <span className="font-light text-slate-400">Elebady</span></h3>
                    <div className="mt-4 flex flex-col gap-2 font-mono text-[10px] text-slate-500 border-t border-white/10 pt-4">
                       <div className="flex justify-between"><span>Rank</span><span className="text-slate-300">Master Level</span></div>
                       <div className="flex justify-between"><span>Subject</span><span className="text-slate-300">Solid Geometry & Calc</span></div>
                       <div className="flex justify-between"><span>Status</span><span className="text-green-400">Active Mentorship</span></div>
                    </div>
                 </div>
              </div>
           </div>
        </div>

        {/* Right Content Timeline */}
        <div className="w-full md:w-[60%] relative flex flex-col py-16 md:py-32">
           
           {/* Central Axis Line */}
           <div className="absolute left-6 md:left-12 top-0 bottom-0 w-px bg-white/5">
              <motion.div 
                className="w-full bg-gradient-to-b from-neon-orange via-neon-orange/50 to-transparent" 
                style={{ height: lineHeight }}
              />
           </div>

           <div className="flex flex-col gap-16 md:gap-24 relative z-10 pl-16 md:pl-32">
             
             <div className="mb-8 md:mb-12">
               <div className="font-mono text-neon-orange text-xs uppercase tracking-widest mb-4 flex items-center gap-4">
                 <span className="w-8 h-px bg-neon-orange" />
                 Phase Space Analysis
               </div>
               <h2 className="text-4xl md:text-5xl font-sans font-light text-slate-200">
                  Engineering the <br/>
                  <span className="font-medium text-white">Perfect Solve</span>
               </h2>
             </div>

             {coreData.map((node, i) => (
                <motion.div 
                  key={node.id}
                  initial={{ opacity: 0, x: 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.8, delay: i * 0.2 }}
                  className="relative group cursor-none"
                >
                   {/* Connection point to axis */}
                   <div className="absolute -left-10 md:-left-20 top-8 flex items-center w-10 md:w-20">
                      <div className="w-3 h-3 rounded-full bg-obsidian border-2 z-10 shadow-[0_0_10px_rgba(0,0,0,0.5)] transition-colors duration-300 shrink-0" style={{ borderColor: node.color, backgroundColor: 'rgba(11,15,25,1)' }} />
                      <div className="flex-1 h-px bg-white/10 group-hover:bg-white/30 transition-colors duration-300 relative">
                         <div className="absolute inset-0 bg-gradient-to-r transition-opacity duration-300 opacity-0 group-hover:opacity-100" style={{ backgroundImage: `linear-gradient(to right, ${node.color}, transparent)` }} />
                      </div>
                   </div>

                   {/* Content Card */}
                   <div className="bg-white/[0.02] border border-white/5 hover:border-white/20 p-6 md:p-8 rounded-2xl backdrop-blur-md transition-all duration-300 hover:bg-white/[0.04]">
                      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6 border-b border-white/5 pb-4">
                         <div className="flex flex-col">
                           <span className="font-mono text-[10px] text-slate-500 uppercase tracking-widest mb-1">Vector Component</span>
                           <h3 className="text-xl md:text-2xl font-sans text-white font-medium">{node.title}</h3>
                         </div>
                         <div className="font-mono text-[10px] md:text-xs px-2 py-1 rounded bg-black/40 border border-white/10 text-slate-400">
                           {node.coordinates}
                         </div>
                      </div>
                      
                      <p className="text-slate-300 font-sans leading-relaxed text-lg mb-6 font-light">
                         {node.content}
                      </p>

                      <div className="inline-block px-4 py-2 bg-black/50 rounded-lg border border-white/5 font-mono text-[11px] text-slate-400">
                         <span style={{ color: node.color }}>ƒ(x) = </span> {node.math}
                      </div>
                   </div>
                </motion.div>
             ))}

           </div>

        </div>

      </div>
    </section>
  );
}
