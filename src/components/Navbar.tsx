import { useState, useEffect } from 'react';
import { Home, Heart, Settings } from 'lucide-react';
import { motion } from 'motion/react';
import { getTranslations } from '../constants/translations';

export type TabType = 'home' | 'favorites' | 'settings';

interface NavbarProps {
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
}

export default function Navbar({ activeTab, setActiveTab }: NavbarProps) {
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
        console.log('🔄 Navbar: idioma cambiado a', customEvent.detail.language);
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

  const t = getTranslations(currentLanguage).navbar;

  return (
    <nav className="fixed bottom-0 left-0 w-full flex justify-around items-center px-8 pb-8 pt-4 bg-[#111317]/60 backdrop-blur-2xl z-50 border-t border-white/5">
      <button
        onClick={() => setActiveTab('home')}
        className={`flex flex-col items-center justify-center group transition-all duration-300 active:scale-90 ${activeTab === 'home' ? 'text-primary' : 'text-on-surface-variant hover:text-primary'}`}
      >
        <div className={`${activeTab === 'home' ? 'bg-primary/20 shadow-[0_0_20px_rgba(255,215,0,0.2)]' : 'bg-transparent'} p-3 rounded-2xl transition-all`}>
          <Home className="w-6 h-6" />
        </div>
        <motion.span
          key={`home-${currentLanguage}`}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          className="font-body text-[10px] font-semibold uppercase tracking-wider mt-1"
        >
          {t.home}
        </motion.span>
      </button>

      <button
        onClick={() => setActiveTab('favorites')}
        className={`flex flex-col items-center justify-center group transition-all duration-300 active:scale-90 ${activeTab === 'favorites' ? 'text-tertiary' : 'text-on-surface-variant hover:text-tertiary'}`}
      >
        <div className={`${activeTab === 'favorites' ? 'bg-tertiary/20 shadow-[0_0_20px_rgba(255,107,107,0.2)]' : 'bg-transparent'} p-3 rounded-2xl transition-all`}>
          <Heart className="w-6 h-6" />
        </div>
        <motion.span
          key={`favs-${currentLanguage}`}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          className="font-body text-[10px] font-semibold uppercase tracking-wider mt-1"
        >
          {t.favorites}
        </motion.span>
      </button>

      <button
        onClick={() => setActiveTab('settings')}
        className={`flex flex-col items-center justify-center group transition-all duration-300 active:scale-90 ${activeTab === 'settings' ? 'text-secondary' : 'text-on-surface-variant hover:text-secondary'}`}
      >
        <div className={`${activeTab === 'settings' ? 'bg-secondary/20 shadow-[0_0_20px_rgba(74,144,226,0.2)]' : 'bg-transparent'} p-3 rounded-2xl transition-all`}>
          <Settings className="w-6 h-6" />
        </div>
        <motion.span
          key={`settings-${currentLanguage}`}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          className="font-body text-[10px] font-semibold uppercase tracking-wider mt-1"
        >
          {t.settings}
        </motion.span>
      </button>
    </nav>
  );
}
