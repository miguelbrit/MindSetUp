import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Unlock, Zap, Loader2 } from 'lucide-react';
import { getTranslations } from '../constants/translations';

interface AdModalProps {
  isOpen: boolean;
  onClose: () => void;
  moduleName: string;
  onUnlock: () => void;
}

// Componente helper para texto animado al cambiar idioma
function AnimatedText({ text, className }: { text: string; className?: string }) {
  return (
    <motion.span
      key={text}
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className={className}
    >
      {text}
    </motion.span>
  );
}

export default function AdModal({ isOpen, onClose, moduleName, onUnlock }: AdModalProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [currentLanguage, setCurrentLanguage] = useState<string>('Español');

  useEffect(() => {
    const settings = localStorage.getItem('mindset_settings');
    if (settings) {
      try {
        const parsed = JSON.parse(settings);
        if (parsed.language) {
          setCurrentLanguage(parsed.language);
        }
      } catch (e) {
        console.error("Error parsing settings", e);
      }
    }

    // Listener para cambios de idioma en la misma pestaña (evento personalizado)
    const handleLanguageChange = (e: Event) => {
      const customEvent = e as CustomEvent;
      if (customEvent.detail && customEvent.detail.language) {
        setCurrentLanguage(customEvent.detail.language);
      }
    };

    // Listener para cambios de idioma en otras pestañas (evento storage)
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'mindset_settings') {
        try {
          const parsed = JSON.parse(e.newValue || '{}');
          if (parsed.language) {
            setCurrentLanguage(parsed.language);
          }
        } catch (err) {
          console.error("Error parsing settings from storage event", err);
        }
      }
    };

    window.addEventListener('languageChanged', handleLanguageChange);
    window.addEventListener('storage', handleStorageChange);
    return () => {
      window.removeEventListener('languageChanged', handleLanguageChange);
      window.removeEventListener('storage', handleStorageChange);
    };
  }, []);

  const t = getTranslations(currentLanguage).adModal;

  const handleUnlock = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      onUnlock();
    }, 2000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="absolute inset-0 bg-[#0F1115]/80 backdrop-blur-md" onClick={!isLoading ? onClose : undefined}></div>

          <motion.div
            className="relative glass-panel w-full max-w-md p-8 flex flex-col items-center text-center overflow-hidden"
            initial={{ scale: 0.9, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.9, y: 20 }}
          >
            <div className="flex items-center gap-2 px-3 py-1 bg-primary/10 rounded-full mb-8">
              <Unlock className="text-primary w-4 h-4" />
              <span className="font-body text-xs font-semibold uppercase tracking-wider text-primary">
                <AnimatedText text={t.lockedBadge} />
              </span>
            </div>

            <div className="relative w-24 h-24 mb-8">
              <div className="absolute inset-0 bg-primary/20 rounded-full blur-2xl animate-pulse"></div>
              <div className="relative flex items-center justify-center w-full h-full rounded-full bg-gradient-to-tr from-[#FFD700] to-[#aa8f00] shadow-[0_0_40px_rgba(255,215,0,0.3)]">
                <Zap className="text-[#3a3000] w-12 h-12 fill-current" />
              </div>
            </div>

            <h2 className="font-headline text-3xl font-bold tracking-tight text-on-surface mb-4">
              <AnimatedText text={`${t.title} ${moduleName}`} />
            </h2>
            <p className="font-body text-on-surface-variant mb-8">
              <AnimatedText text={t.description} />
            </p>

            <button
              className="w-full py-4 bg-gradient-to-r from-primary to-[#aa8f00] text-[#3a3000] font-headline text-lg font-bold rounded-xl shadow-[0_10px_30px_rgba(255,215,0,0.2)] transition-transform active:scale-95 flex items-center justify-center gap-2 disabled:opacity-80 disabled:scale-100"
              onClick={handleUnlock}
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-6 h-6 animate-spin" />
                  <AnimatedText text={t.loadingBtn} />
                </>
              ) : (
                <AnimatedText text={t.unlockBtn} />
              )}
            </button>

            <button
              className="mt-6 font-body text-sm font-semibold text-on-surface-variant hover:text-on-surface transition-colors disabled:opacity-50"
              onClick={onClose}
              disabled={isLoading}
            >
              <AnimatedText text={t.laterBtn} />
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
