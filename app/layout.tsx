import type {Metadata} from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css'; // Global styles

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
});

// Avoid using full 3d cursor text on layout directly
import { CoordinateTracker } from '@/components/CoordinateTracker';
import { FormulaBar } from '@/components/FormulaBar';
import { CartesianSpace } from '@/components/CartesianSpace';

export const metadata: Metadata = {
  title: 'Eng. Shehab Elebady | The Math Star',
  description: 'Portfolio of Eng. Shehab Elebady - The Math Star. Vector Space & Solid Geometry representation.',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable} scroll-smooth`}>
      <body className="bg-obsidian text-slate-200 antialiased font-mono overflow-x-hidden selection:bg-neon-orange/30 cursor-none" suppressHydrationWarning>
        <CoordinateTracker />
        <CartesianSpace />
        <FormulaBar />
        {children}
      </body>
    </html>
  );
}
