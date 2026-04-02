import { motion } from 'motion/react';
import { ReactNode } from 'react';
import { Lock } from 'lucide-react';

interface CardProps {
  title: string;
  description: string;
  icon: ReactNode;
  colorClass: string;
  isLocked?: boolean;
  badgeText?: string;
  footerText?: string;
  footerIcon?: ReactNode;
  onClick?: () => void;
  progress?: number;
}

export default function Card({
  title,
  description,
  icon,
  colorClass,
  isLocked,
  badgeText,
  footerText,
  footerIcon,
  onClick,
  progress
}: CardProps) {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className="relative group cursor-pointer overflow-hidden glass-panel p-6 flex flex-col justify-between aspect-[4/3]"
    >
      {/* Background Decorative Glow */}
      <div className={`absolute -top-10 -left-10 w-32 h-32 ${colorClass} opacity-10 blur-[60px] rounded-full`}></div>
      
      <div className="z-10">
        <div className="flex justify-between items-start">
          <div className={`${colorClass} opacity-80`}>{icon}</div>
          {badgeText && (
            <div className={`${colorClass} bg-white/5 text-[10px] font-extrabold px-2 py-1 rounded tracking-widest uppercase`}>
              {badgeText}
            </div>
          )}
        </div>
        <h3 className={`font-headline text-2xl font-bold mt-4 ${colorClass}`}>{title}</h3>
        <p className="text-on-surface-variant mt-2 text-sm line-clamp-2">{description}</p>
      </div>

      <div className="z-10 flex justify-between items-center mt-4">
        <div className="flex items-center gap-2 text-on-surface-variant font-semibold text-xs">
          {footerIcon}
          {footerText}
        </div>
        {progress !== undefined && (
          <div className="w-12 h-1 bg-surface rounded-full overflow-hidden">
            <div className={`${colorClass} h-full`} style={{ width: `${progress}%` }}></div>
          </div>
        )}
      </div>

      {isLocked && (
        <div className="absolute inset-0 bg-[#111317]/60 backdrop-blur-[4px] flex items-center justify-center z-20">
          <div className="bg-surface/80 p-4 rounded-full shadow-2xl border border-white/5 group-hover:scale-110 transition-transform duration-500">
            <Lock className="text-primary w-8 h-8" />
          </div>
        </div>
      )}
    </motion.div>
  );
}
