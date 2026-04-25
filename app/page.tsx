import { Hero } from '@/components/Hero';
import { About } from '@/components/About';
import { ResourceHub } from '@/components/ResourceHub';

export default function Home() {
  return (
    <main className="relative w-full flex flex-col">
      {/* 
        The background CartesianSpace and the CoordinateTracker
        are rendered in the RootLayout so they persist across the entire app.
      */}
      
      <Hero />
      
      {/* Spacer to give room before content */}
      <div className="h-32 w-full" />
      
      <About />
      
      <div className="h-32 w-full" />
      
      <ResourceHub />
      
      <footer className="w-full py-8 text-center font-mono text-xs text-slate-500 border-t border-white/10 bg-obsidian/80 backdrop-blur-md z-10 relative">
        <p>VECTOR_SPACE_INITIALIZED // ENG. SHEHAB ELEBADY &copy; {new Date().getFullYear()}</p>
      </footer>
    </main>
  );
}
