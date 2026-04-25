'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ExternalLink, MessageCircle, Youtube, Phone, Orbit } from 'lucide-react';

const resources = [
  {
    id: 'wa',
    title: 'Direct Guidance',
    type: 'WhatsApp',
    url: 'https://wa.me/201201212002',
    icon: Phone,
    color: '#22c55e', // axis-y
    orbitSize: { base: 200, md: 300 },
    speed: 30, // seconds per rotation
    startAngle: 0,
    mathDesc: 'v_y = 1',
  },
  {
    id: 'group',
    title: 'Study Matrix',
    type: 'WhatsApp Group',
    url: 'https://chat.whatsapp.com/EqW5kZnqCIG4i9viyVeMsb',
    icon: MessageCircle,
    color: '#3b82f6', // axis-z blue
    orbitSize: { base: 280, md: 450 },
    speed: 45,
    startAngle: 120,
    mathDesc: 'v_z = 1',
  },
  {
    id: 'yt',
    title: 'Archive Nexus',
    type: 'YouTube',
    url: 'https://www.youtube.com/@engshehabelebady1',
    icon: Youtube,
    color: '#ef4444', // axis-x red
    orbitSize: { base: 360, md: 600 },
    speed: 60,
    startAngle: 240,
    mathDesc: 'v_x = 1',
  }
];

export function ResourceHub() {
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize(); // Init
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <section className="relative min-h-[120vh] w-full flex flex-col items-center justify-center py-24 overflow-hidden z-10" id="resources-section">
      
      <div className="absolute inset-0 bg-obsidian/80 backdrop-blur-sm -z-10" />

      {/* Title */}
      <div className="absolute top-16 md:top-24 left-1/2 -translate-x-1/2 text-center z-30 w-full px-4">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-3 font-mono text-neon-orange text-[10px] md:text-xs uppercase tracking-[0.2em] md:tracking-[0.3em] mb-4 border border-neon-orange/30 px-3 md:px-4 py-2 bg-neon-orange/5"
          >
            <Orbit className="w-4 h-4" />
            Communication Orbits
          </motion.div>
          <h2 className="text-3xl md:text-6xl font-sans font-light text-slate-200">
              The <span className="font-normal text-white">Network</span>
          </h2>
      </div>

      {/* Orbital Radar System */}
      <div className="relative flex items-center justify-center w-full max-w-[800px] aspect-square mt-32 md:mt-24">
        
        {/* Core Generator */}
        <div className="absolute z-20 w-24 h-24 rounded-full bg-obsidian border-4 border-white/5 flex items-center justify-center shadow-[0_0_80px_rgba(255,255,255,0.1)]">
           <div className="w-16 h-16 rounded-full border border-neon-orange/50 flex flex-col items-center justify-center bg-neon-orange/5 relative group">
              <div className="absolute inset-0 bg-neon-orange/20 rounded-full animate-ping opacity-20" style={{ animationDuration: '3s' }} />
              <span className="font-mono text-neon-orange text-[8px] tracking-widest leading-none">CORE</span>
              <span className="font-mono text-[7px] text-slate-500 mt-1">v(0,0,0)</span>
           </div>
        </div>

        {/* Radar Sweep */}
        <div className="absolute inset-x-12 inset-y-12 rounded-full border border-white/5 overflow-hidden animate-spin-slow pointer-events-none" style={{ animationDuration: '10s' }}>
           <div className="w-[50%] h-[50%] origin-bottom-right bg-[conic-gradient(from_180deg,transparent_0deg,rgba(255,94,0,0.1)_90deg,rgba(255,94,0,0.4)_90deg,transparent_91deg)]" />
        </div>

        {/* Orbits & Nodes */}
        {resources.map((resource) => {
          const isHovered = hoveredNode === resource.id;
          const isAnyHovered = hoveredNode !== null;
          const Icon = resource.icon;
          const currentOrbitSize = isMobile ? resource.orbitSize.base : resource.orbitSize.md;

          return (
             <div key={resource.id} className="absolute inset-0 flex items-center justify-center pointer-events-none">
                {/* Orbit Path */}
                <div 
                   className="absolute rounded-full border transition-colors duration-500"
                   style={{ 
                     width: currentOrbitSize, 
                     height: currentOrbitSize,
                     borderColor: isHovered ? `${resource.color}80` : (isAnyHovered ? 'rgba(255,255,255,0.02)' : 'rgba(255,255,255,0.05)'),
                     borderStyle: isHovered ? 'solid' : 'dashed',
                     boxShadow: isHovered ? `inset 0 0 40px ${resource.color}10, 0 0 40px ${resource.color}10` : 'none'
                   }} 
                />
                
                {/* Rotating Container */}
                <div 
                   className="absolute pointer-events-none"
                   style={{ 
                     width: currentOrbitSize, 
                     height: currentOrbitSize,
                     transform: `rotate(${resource.startAngle}deg)`
                   }}
                >
                   <div 
                     className="absolute inset-0 pointer-events-none flex items-center justify-start"
                     style={{ animation: `spin ${resource.speed}s linear infinite` }}
                   >
                     {/* The Interactive Node */}
                     <div 
                       className="absolute pointer-events-auto"
                       style={{ left: -32 }}
                       onMouseEnter={() => setHoveredNode(resource.id)}
                       onMouseLeave={() => setHoveredNode(null)}
                     >
                       <a 
                         href={resource.url}
                         target="_blank"
                         rel="noopener noreferrer"
                         className="block cursor-none group relative"
                       >
                         {/* Counter-rotate the inner content so it stays upright */}
                         <div 
                           className="relative w-16 h-16"
                           style={{ animation: `spin ${resource.speed}s linear infinite reverse` }}
                         >
                           <div 
                             className="absolute inset-0 flex items-center justify-center rounded-full bg-obsidian border-2 shadow-2xl transition-transform duration-300 group-hover:scale-125"
                             style={{ 
                               borderColor: resource.color,
                               transform: `rotate(${-resource.startAngle}deg)`
                             }}
                           >
                             <div className="absolute inset-0 rounded-full blur-md opacity-0 group-hover:opacity-50 transition-opacity" style={{ backgroundColor: resource.color }} />
                             
                             <Icon className="w-6 h-6 relative z-10 transition-colors" style={{ color: isHovered ? '#fff' : resource.color }} />
                             
                             {/* Hover Data Card attached to the node */}
                             <AnimatePresence>
                                {isHovered && (
                                  <motion.div
                                    initial={{ opacity: 0, scale: 0.8, y: isMobile ? 10 : 0, x: isMobile ? 0 : 20 }}
                                    animate={{ opacity: 1, scale: 1, y: isMobile ? 20 : 0, x: isMobile ? 0 : 40 }}
                                    exit={{ opacity: 0, scale: 0.8, y: isMobile ? 10 : 0, x: isMobile ? 0 : 20 }}
                                    className="absolute top-full text-left left-1/2 -translate-x-1/2 md:left-full md:top-1/2 md:-translate-y-1/2 md:-translate-x-0 ml-0 md:ml-4 min-w-[180px] md:min-w-[200px] bg-obsidian/95 border backdrop-blur-xl p-3 md:p-4 z-50 rounded-lg pointer-events-none"
                                 style={{ borderColor: `${resource.color}50` }}
                               >
                                  <div className="flex justify-between items-center border-b pb-2 mb-3" style={{ borderBottomColor: `${resource.color}30` }}>
                                     <span className="font-mono text-[10px] uppercase tracking-widest text-slate-400">{resource.type}</span>
                                     <ExternalLink className="w-4 h-4 text-slate-500" />
                                  </div>
                                  <div className="font-sans font-medium text-white text-base mb-3 leading-tight overflow-hidden break-words">
                                     {resource.title}
                                  </div>
                                  <div className="bg-black/60 font-mono text-[9px] md:text-[11px] text-slate-400 p-2 rounded flex justify-between items-center border border-white/5 gap-2">
                                     <span className="text-slate-600">EQ_VAL</span>
                                     <span style={{ color: resource.color }}>{resource.mathDesc}</span>
                                  </div>
                               </motion.div>
                             )}
                          </AnimatePresence>
                           </div>
                         </div>
                       </a>
                     </div>
                   </div>
                </div>
              </div>
          );
        })}

        {/* Outer Measurement Ring */}
        <div className="absolute inset-0 border border-white/5 rounded-full pointer-events-none flex items-center justify-center max-w-[700px] max-h-[700px] m-auto">
            <div className="absolute top-0 -translate-y-1/2 font-mono text-[8px] text-slate-600 bg-obsidian px-1">π/2 rad</div>
            <div className="absolute bottom-0 translate-y-1/2 font-mono text-[8px] text-slate-600 bg-obsidian px-1">3π/2 rad</div>
            <div className="absolute right-0 translate-x-1/2 font-mono text-[8px] text-slate-600 bg-obsidian px-1">0 rad</div>
            <div className="absolute left-0 -translate-x-1/2 font-mono text-[8px] text-slate-600 bg-obsidian px-1">π rad</div>
        </div>

      </div>
    </section>
  );
}
