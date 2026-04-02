import { motion } from 'motion/react';
import { ArrowUp } from 'lucide-react';

export default function Splash({ onComplete }: { onComplete: () => void }) {
  return (
    <motion.div 
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-background"
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.5 } }}
      onAnimationComplete={() => {
        setTimeout(onComplete, 2000);
      }}
    >
      {/* Background Ambient Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(255,215,0,0.15)_0%,rgba(255,215,0,0)_70%)] blur-[80px] pointer-events-none"></div>
      
      {/* Central Logo Section */}
      <div className="relative mb-12">
        {/* Minimalist Geometric Logo */}
        <motion.div 
          className="relative w-24 h-24 md:w-32 md:h-32 flex items-center justify-center"
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        >
          {/* Isometric Diamond Shell */}
          <div className="absolute inset-0 border-2 border-primary/20 rotate-45 rounded-xl"></div>
          <div className="absolute inset-2 border-2 border-primary/40 rotate-45 rounded-lg"></div>
          
          {/* Stylized Upward Arrow (Isotype) */}
          <div className="relative z-10 flex flex-col items-center">
            <ArrowUp className="text-primary w-12 h-12 md:w-16 md:h-16" strokeWidth={3} />
          </div>
        </motion.div>
        
        {/* Logo Container Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-[140%] bg-[radial-gradient(circle,rgba(255,215,0,0.2)_0%,rgba(255,215,0,0)_70%)] blur-[20px] -z-10"></div>
      </div>

      {/* Branding Section */}
      <div className="space-y-4 text-center z-10">
        <motion.h1 
          className="font-headline text-5xl md:text-6xl font-bold tracking-tight text-on-surface"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          Mindset<span className="text-primary">Up</span>
        </motion.h1>
        <motion.p 
          className="font-body text-on-surface-variant text-lg md:text-xl font-light tracking-wide max-w-xs mx-auto opacity-80"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          Elevate your consciousness. Command your focus.
        </motion.p>
      </div>

      {/* Editorial Detail */}
      <motion.div 
        className="absolute bottom-16 w-full flex flex-col items-center gap-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
      >
        {/* High-Energy Progress Indicator (Minimalist) */}
        <div className="flex gap-2">
          <div className="w-1.5 h-1.5 rounded-full bg-primary shadow-[0_0_8px_#FFD700]"></div>
          <div className="w-1.5 h-1.5 rounded-full bg-[#333539]"></div>
          <div className="w-1.5 h-1.5 rounded-full bg-[#333539]"></div>
        </div>
        <div className="text-[10px] font-body uppercase tracking-[0.4em] text-on-surface-variant/40 font-semibold">
          The Ethereal Command System v1.0
        </div>
      </motion.div>

      {/* Decorative Corner Gradients */}
      <div className="fixed top-0 right-0 w-64 h-64 opacity-20 pointer-events-none bg-[radial-gradient(circle_at_100%_0%,#FFD700_0%,transparent_70%)] blur-[60px]"></div>
      <div className="fixed bottom-0 left-0 w-96 h-96 opacity-10 pointer-events-none bg-[radial-gradient(circle_at_0%_100%,#4A90E2_0%,transparent_70%)] blur-[80px]"></div>
    </motion.div>
  );
}
