'use client';

import { Canvas, useFrame } from '@react-three/fiber';
import { Grid, OrthographicCamera } from '@react-three/drei';
import { useState, useRef, useEffect } from 'react';
import * as THREE from 'three';

function Scene() {
  const groupRef = useRef<THREE.Group>(null);
  
  // Pan camera slightly based on scroll
  useFrame((state) => {
    const scrollY = window.scrollY;
    // Map scroll position to X and Z translation to give a panning effect over the grid
    if (groupRef.current) {
      groupRef.current.position.x = scrollY * 0.005;
      groupRef.current.position.z = -scrollY * 0.005;
    }
  });

  return (
    <group ref={groupRef}>
      {/* 
        A massive grid to serve as the background.
        Cell size 1, section size 5.
      */}
      <Grid 
        infiniteGrid
        fadeDistance={80}
        cellColor="#1e293b"
        sectionColor="#334155"
        cellSize={1}
        sectionSize={4}
        position={[0, -2, 0]}
      />
      
      {/* Floating abstract mathematical vectors as decor */}
      {/* Random Vector 1 */}
      <group position={[5, 2, -10]} rotation={[Math.PI/4, 0, Math.PI/4]}>
        <mesh>
           <cylinderGeometry args={[0.02, 0.02, 3]} />
           <meshStandardMaterial color="#ef4444" emissive="#ef4444" emissiveIntensity={0.8} />
        </mesh>
        <mesh position={[0, 1.5, 0]}>
           <coneGeometry args={[0.1, 0.4, 16]} />
           <meshStandardMaterial color="#ef4444" emissive="#ef4444" emissiveIntensity={0.8} />
        </mesh>
      </group>
      
      {/* Random Vector 2 */}
      <group position={[-8, 4, 5]} rotation={[0, Math.PI/3, Math.PI/2]}>
        <mesh>
           <cylinderGeometry args={[0.02, 0.02, 4]} />
           <meshStandardMaterial color="#22c55e" emissive="#22c55e" emissiveIntensity={0.8} />
        </mesh>
        <mesh position={[0, 2, 0]}>
           <coneGeometry args={[0.1, 0.4, 16]} />
           <meshStandardMaterial color="#22c55e" emissive="#22c55e" emissiveIntensity={0.8} />
        </mesh>
      </group>
      
      {/* Random Vector 3 */}
      <group position={[12, -1, 8]} rotation={[-Math.PI/4, Math.PI/6, 0]}>
        <mesh>
           <cylinderGeometry args={[0.02, 0.02, 5]} />
           <meshStandardMaterial color="#3b82f6" emissive="#3b82f6" emissiveIntensity={0.8} />
        </mesh>
        <mesh position={[0, 2.5, 0]}>
           <coneGeometry args={[0.1, 0.4, 16]} />
           <meshStandardMaterial color="#3b82f6" emissive="#3b82f6" emissiveIntensity={0.8} />
        </mesh>
      </group>
    </group>
  );
}

export function CartesianSpace() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="fixed inset-0 z-[-1] bg-obsidian">
      <Canvas>
        {/* Isometric camera setup */}
        <OrthographicCamera 
          makeDefault 
          position={[20, 20, 20]} 
          zoom={40}
          near={-100}
          far={100}
          onUpdate={c => c.lookAt(0, 0, 0)}
        />
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 20, 5]} intensity={1} />
        <Scene />
      </Canvas>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-obsidian/20 to-obsidian pointer-events-none" />
    </div>
  );
}
