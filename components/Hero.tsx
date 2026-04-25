'use client';

import { Canvas, useFrame } from '@react-three/fiber';
import { OrthographicCamera, Html } from '@react-three/drei';
import { motion, AnimatePresence } from 'motion/react';
import { useRef, useState, useEffect } from 'react';
import * as THREE from 'three';

function OriginAxes() {
  const groupRef = useRef<THREE.Group>(null);
  const momentRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (momentRef.current) {
      momentRef.current.rotation.y = t * 0.8;
      momentRef.current.rotation.x = t * 0.5;
    }
  });

  return (
    <group ref={groupRef}>
      <pointLight position={[0,0,0]} intensity={5} color="#ff5e00" distance={20} />
      
      {/* X Axis */}
      <mesh position={[4, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.015, 0.015, 8]} />
        <meshStandardMaterial color="#ef4444" emissive="#ef4444" emissiveIntensity={0.5} transparent opacity={0.6} />
      </mesh>
      {/* Y Axis */}
      <mesh position={[0, 4, 0]}>
        <cylinderGeometry args={[0.015, 0.015, 8]} />
        <meshStandardMaterial color="#22c55e" emissive="#22c55e" emissiveIntensity={0.5} transparent opacity={0.6} />
      </mesh>
      {/* Z Axis */}
      <mesh position={[0, 0, 4]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.015, 0.015, 8]} />
        <meshStandardMaterial color="#3b82f6" emissive="#3b82f6" emissiveIntensity={0.5} transparent opacity={0.6} />
      </mesh>

      {/* Origin Core */}
      <mesh>
        <icosahedronGeometry args={[0.4, 1]} />
        <meshStandardMaterial color="#ff5e00" wireframe transparent opacity={0.5} />
      </mesh>
      <mesh>
        <sphereGeometry args={[0.15, 16, 16]} />
        <meshStandardMaterial color="#ffffff" emissive="#ff5e00" emissiveIntensity={3} />
      </mesh>

      {/* Moment about a point (Torque rings) */}
      <group ref={momentRef}>
         <mesh>
           <torusGeometry args={[2.5, 0.01, 16, 64, Math.PI * 1.5]} />
           <meshStandardMaterial color="#ff5e00" emissive="#ff5e00" emissiveIntensity={2} transparent opacity={0.8} />
         </mesh>
         <mesh rotation={[Math.PI/2, Math.PI/4, 0]}>
           <torusGeometry args={[3.5, 0.01, 16, 64, Math.PI * 1.2]} />
           <meshStandardMaterial color="#3b82f6" emissive="#3b82f6" emissiveIntensity={2} transparent opacity={0.4} />
         </mesh>
         {/* Particles on Moment Rings */}
         <mesh position={[2.5, 0, 0]}>
           <sphereGeometry args={[0.06, 8, 8]} />
           <meshBasicMaterial color="#ffffff" />
         </mesh>
      </group>
      
      {/* 3D Space Math Tags */}
      <Html position={[2, 2, 0]} center style={{ pointerEvents: 'none' }}>
        <div className="font-mono text-[10px] text-neon-orange/80 bg-obsidian/50 px-1 border border-neon-orange/30 backdrop-blur-md">
           v = ∫a dt
        </div>
      </Html>
      <Html position={[-3, 1, 2]} center style={{ pointerEvents: 'none' }}>
        <div className="font-mono text-[10px] text-axis-z/80 bg-obsidian/50 px-1 border border-axis-z/30 backdrop-blur-md">
           F = d(mv)/dt
        </div>
      </Html>
    </group>
  );
}

export function Hero() {
  const [loadingComplete, setLoadingComplete] = useState(false);

  useEffect(() => {
    // Simulate init sequence
    const t = setTimeout(() => setLoadingComplete(true), 1500);
    return () => clearTimeout(t);
  }, []);

  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      
      {/* 3D Origin Point */}
      <div className="absolute inset-0 z-0">
        <Canvas>
          <OrthographicCamera 
            makeDefault 
            position={[10, 10, 10]} 
            zoom={80}
            near={-100}
            far={100}
            onUpdate={c => c.lookAt(0, 0, 0)}
          />
          <OriginAxes />
        </Canvas>
      </div>

      {/* HUD OVERLAY - Corner Brackets */}
      <div className="absolute inset-4 md:inset-6 z-20 pointer-events-none flex flex-col justify-between">
         <div className="flex justify-between">
            <div className="w-8 h-8 md:w-16 md:h-16 border-t-2 border-l-2 border-neon-orange/50 relative">
              <div className="absolute top-1 left-1 md:top-2 md:left-2 text-[6px] md:text-[8px] font-mono text-neon-orange whitespace-nowrap">SYS.INIT_0x1</div>
            </div>
            <div className="w-8 h-8 md:w-16 md:h-16 border-t-2 border-r-2 border-neon-orange/50 relative">
              <div className="absolute top-1 right-1 md:top-2 md:right-2 text-[6px] md:text-[8px] font-mono text-neon-orange whitespace-nowrap">TARGET: ACQUIRED</div>
            </div>
         </div>
         <div className="flex justify-between items-end">
            <div className="w-8 h-8 md:w-16 md:h-16 border-b-2 border-l-2 border-neon-orange/50" />
            <div className="w-8 h-8 md:w-16 md:h-16 border-b-2 border-r-2 border-neon-orange/50" />
         </div>
      </div>

      {/* Cinematic Start Overlay */}
      <AnimatePresence>
        {!loadingComplete && (
          <motion.div 
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.1, filter: "blur(10px)" }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="absolute inset-0 z-50 bg-obsidian flex flex-col items-center justify-center"
          >
             <div className="w-32 h-px bg-neon-orange/30 overflow-hidden relative">
                <motion.div 
                  initial={{ x: "-100%" }}
                  animate={{ x: "100%" }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  className="w-1/2 h-full bg-neon-orange shadow-[0_0_10px_#ff5e00]" 
                />
             </div>
             <p className="mt-4 font-mono text-xs text-neon-orange tracking-[0.3em] uppercase animate-pulse">Initializing Vector Space</p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <div className="relative z-10 flex flex-col justify-center items-center pointer-events-none mt-12 w-full max-w-7xl px-6">
         <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: loadingComplete ? 1 : 0, scale: loadingComplete ? 1 : 0.9 }}
            transition={{ duration: 2, ease: "easeOut" }}
            className="flex flex-col items-center w-full relative"
         >
            {/* Elegant Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[30vh] bg-neon-orange/10 blur-[120px] rounded-full pointer-events-none" />

            {/* Target Reticle around text */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[150%] max-w-4xl border border-white/5 rounded-[100%] animate-spin-slow pointer-events-none" style={{ animationDuration: '40s' }} />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[130%] max-w-3xl border border-dashed border-white/[0.03] rounded-[100%] animate-spin-slow pointer-events-none" style={{ animationDuration: '60s', animationDirection: 'reverse' }} />

            <div className="bg-obsidian/40 backdrop-blur-md px-4 md:px-12 py-8 border-y border-white/10 w-full text-center relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-axis-x via-axis-y to-axis-z" />
                <div className="absolute right-0 top-0 bottom-0 w-1 bg-gradient-to-b from-axis-z via-axis-y to-axis-x" />
                
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: loadingComplete ? 0 : 20, opacity: loadingComplete ? 1 : 0 }}
                  transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
                  className="font-mono text-xs md:text-sm text-neon-orange tracking-[0.2em] md:tracking-[0.5em] uppercase mb-4"
                >
                  Architect of Logic
                </motion.div>

                <motion.h1 
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: loadingComplete ? 0 : 20, opacity: loadingComplete ? 1 : 0 }}
                  transition={{ duration: 1, delay: 0.7, ease: "easeOut" }}
                  className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-sans font-medium text-white tracking-wider md:tracking-widest drop-shadow-2xl uppercase leading-tight"
                >
                    <span className="font-light text-slate-400">Eng.</span> Shehab <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-neon-orange to-axis-x font-bold inline-block mt-2 md:mt-0">
                      Elebady
                    </span>
                </motion.h1>

                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: loadingComplete ? "100%" : 0 }}
                  transition={{ duration: 1.5, delay: 1.2, ease: "easeInOut" }}
                  className="h-px bg-gradient-to-r from-transparent via-neon-orange/50 to-transparent mt-6 md:mt-8 mb-4 md:mb-6 mx-auto max-w-2xl"
                />
                
                <motion.h2 
                  initial={{ y: 10, opacity: 0 }}
                  animate={{ y: loadingComplete ? 0 : 10, opacity: loadingComplete ? 1 : 0 }}
                  transition={{ duration: 1, delay: 1.5, ease: "easeOut" }}
                  className="text-xs sm:text-sm md:text-xl font-mono text-slate-300 tracking-[0.2em] md:tracking-[0.4em] uppercase bg-white/5 inline-block px-4 md:px-8 py-2 border border-white/10"
                >
                    The Math Star
                </motion.h2>
            </div>

            {/* Live Data Streams at bottom */}
            <div className="absolute -bottom-16 md:-bottom-24 w-full flex flex-col md:flex-row justify-between items-center md:items-end gap-2 md:gap-0 font-mono text-[9px] text-slate-500 opacity-70 px-4">
               <div className="flex w-full md:w-auto justify-between md:flex-col gap-1 text-left">
                 <span>POS: [0.000, 0.000, 0.000]</span>
                 <span className="text-axis-z md:text-inherit">VEL: 299,792 km/s</span>
               </div>
               <div className="flex w-full md:w-auto justify-between md:flex-col gap-1 text-right">
                 <span>T = 2π√(L/g)</span>
                 <span className="text-neon-orange md:text-inherit">E = mc²</span>
               </div>
            </div>
         </motion.div>
      </div>
    </section>
  );
}
