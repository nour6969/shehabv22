'use client';

import { useEffect, useState } from 'react';
import { motion, useSpring } from 'motion/react';

export function CoordinateTracker() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const springX = useSpring(0, { stiffness: 500, damping: 28 });
  const springY = useSpring(0, { stiffness: 500, damping: 28 });

  useEffect(() => {
    const updateMousePosition = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
      springX.set(e.clientX);
      springY.set(e.clientY);
    };

    window.addEventListener('mousemove', updateMousePosition);

    return () => {
      window.removeEventListener('mousemove', updateMousePosition);
    };
  }, [springX, springY]);

  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden mix-blend-screen opacity-70">
      {/* Horizontal Line */}
      <motion.div
        className="absolute left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-neon-orange/40 to-transparent"
        style={{ y: springY }}
      />
      
      {/* Vertical Line */}
      <motion.div
        className="absolute top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-neon-orange/40 to-transparent"
        style={{ x: springX }}
      />

      {/* Crosshair Center */}
      <motion.div
        className="absolute w-6 h-6 border border-neon-orange/50 rounded-full -ml-[12px] -mt-[12px] flex items-center justify-center transition-transform duration-300"
        style={{ x: springX, y: springY }}
      >
        <div className="w-1.5 h-1.5 bg-neon-orange rounded-full shadow-[0_0_10px_rgba(255,94,0,1)]" />
      </motion.div>

      {/* Coordinate Tag */}
      <motion.div
        className="absolute ml-6 mt-4 font-mono text-[10px] text-neon-orange tracking-widest px-2 py-1 bg-obsidian/40 backdrop-blur-md rounded-full border border-white/5 shadow-xl"
        style={{ x: springX, y: springY }}
      >
        <span className="opacity-50 mr-1">V</span>[{Math.round(mousePosition.x)}, {Math.round(mousePosition.y)}, 0]
      </motion.div>
    </div>
  );
}
