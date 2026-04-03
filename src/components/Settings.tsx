import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Settings as SettingsIcon, Bell, Globe, Info, ChevronRight, RefreshCcw, AlertTriangle } from 'lucide-react';
import { getTranslations } from '../constants/translations';

interface SettingsProps {
  setTokens: (val: number) => void;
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

const LANGUAGES = [
  { name: 'Español', flag: '🇪🇸' },
  { name: 'Inglés', flag: '🇺🇸' },
  { name: 'Portugués', flag: '🇧🇷' },
  { name: 'Italiano', flag: '🇮🇹' }
];

export default function Settings({ setTokens }: SettingsProps) {
  const [notifications, setNotifications] = useState(true);
  const [language, setLanguage] = useState('Español');
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const [showLanguageModal, setShowLanguageModal] = useState(false);

  const t = getTranslations(language).settings;

  // Cargar ajustes desde LocalStorage al montar el componente
  useEffect(() => {
    const savedSettings = localStorage.getItem('mindset_settings');
    if (savedSettings) {
      try {
        const parsed = JSON.parse(savedSettings);
        if (typeof parsed.notifications === 'boolean') {
          setNotifications(parsed.notifications);
        }
        if (typeof parsed.language === 'string') {
          setLanguage(parsed.language);
        }
      } catch (e) {
        console.error("Error parsing settings", e);
      }
    }
  }, []);

  // Manejar el cambio del switch y guardar en LocalStorage
  const toggleNotifications = () => {
    const newValue = !notifications;
    setNotifications(newValue);
    localStorage.setItem('mindset_settings', JSON.stringify({ notifications: newValue, language }));
  };

  // Manejar la selección de idioma
  const handleLanguageSelect = (selectedLang: string) => {
    setLanguage(selectedLang);
    localStorage.setItem('mindset_settings', JSON.stringify({ notifications, language: selectedLang }));
    // Disparar evento personalizado para componentes en la misma pestaña
    window.dispatchEvent(new CustomEvent('languageChanged', { detail: { language: selectedLang } }));
    setShowLanguageModal(false);
  };

  // Lógica para resetear los tokens
  const handleReset = () => {
    setTokens(0);
    setShowResetConfirm(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.3 }}
      className="pt-24 pb-32 px-6 max-w-2xl mx-auto min-h-screen"
    >
      <h2 className="font-headline text-3xl font-bold mb-8 flex items-center gap-3">
        <SettingsIcon className="text-secondary w-8 h-8" />{' '}
        <AnimatedText text={t.title} />
      </h2>

      <div className="space-y-4">
        {/* Tarjeta de Notificaciones con Switch Animado */}
        <div
          onClick={toggleNotifications}
          className="glass-panel p-6 flex justify-between items-center cursor-pointer hover:bg-white/5 transition-colors"
        >
          <div className="flex items-center gap-4">
            <div className="p-3 bg-secondary/10 rounded-full">
              <Bell className="text-secondary w-6 h-6" />
            </div>
            <div>
              <h3 className="font-headline font-semibold">
                <AnimatedText text={t.notifications} />
              </h3>
              <p className="text-sm text-on-surface-variant">
                <AnimatedText text={t.notificationsDesc} />
              </p>
            </div>
          </div>

          {/* Switch Animado con Framer Motion */}
          <motion.div
            className={`w-14 h-7 rounded-full relative flex items-center px-1 transition-colors duration-300 ${notifications ? 'bg-primary shadow-[0_0_15px_rgba(255,215,0,0.3)]' : 'bg-white/20'}`}
          >
            <motion.div
              className={`w-5 h-5 rounded-full shadow-md ${notifications ? 'bg-[#3a3000]' : 'bg-white'}`}
              animate={{ x: notifications ? 28 : 0 }}
              transition={{ type: "spring", stiffness: 500, damping: 30 }}
            />
          </motion.div>
        </div>

        {/* Tarjeta de Idioma */}
        <div
          onClick={() => setShowLanguageModal(true)}
          className="glass-panel p-6 flex justify-between items-center cursor-pointer hover:bg-white/5 transition-colors"
        >
          <div className="flex items-center gap-4">
            <div className="p-3 bg-tertiary/10 rounded-full">
              <Globe className="text-tertiary w-6 h-6" />
            </div>
            <div>
              <h3 className="font-headline font-semibold">
                <AnimatedText text={t.language} />
              </h3>
              <p className="text-sm text-on-surface-variant">{language}</p>
            </div>
          </div>
          <ChevronRight className="text-on-surface-variant w-5 h-5" />
        </div>

        {/* Tarjeta de Créditos */}
        <div className="glass-panel p-6 flex justify-between items-center cursor-pointer hover:bg-white/5 transition-colors">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-positive/10 rounded-full">
              <Info className="text-positive w-6 h-6" />
            </div>
            <div>
              <h3 className="font-headline font-semibold">
                <AnimatedText text={t.credits} />
              </h3>
              <p className="text-sm text-on-surface-variant">
                <AnimatedText text={t.creditsDesc} />
              </p>
            </div>
          </div>
          <ChevronRight className="text-on-surface-variant w-5 h-5" />
        </div>

        {/* Tarjeta: Reiniciar Progreso */}
        <div
          onClick={() => setShowResetConfirm(true)}
          className="glass-panel p-6 flex justify-between items-center cursor-pointer hover:bg-white/5 transition-colors mt-8 border border-tertiary/30 group"
        >
          <div className="flex items-center gap-4">
            <div className="p-3 bg-tertiary/10 rounded-full group-hover:bg-tertiary/20 transition-colors">
              <RefreshCcw className="text-tertiary w-6 h-6" />
            </div>
            <div>
              <h3 className="font-headline font-semibold text-tertiary">
                <AnimatedText text={t.reset} />
              </h3>
              <p className="text-sm text-on-surface-variant">
                <AnimatedText text={t.resetDesc} />
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Modal de Selección de Idioma */}
      <AnimatePresence>
        {showLanguageModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-[#0F1115]/80 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="glass-panel p-6 max-w-sm w-full border border-white/10 shadow-2xl relative"
            >
              <h3 className="font-headline text-xl font-bold mb-6 text-center">
                <AnimatedText text={t.langModal.title} />
              </h3>
              <div className="space-y-3">
                {LANGUAGES.map((lang) => (
                  <button
                    key={lang.name}
                    onClick={() => handleLanguageSelect(lang.name)}
                    className={`w-full flex items-center justify-between p-4 rounded-xl transition-all ${
                      language === lang.name
                        ? 'bg-tertiary/20 border border-tertiary/50 shadow-[0_0_15px_rgba(255,107,107,0.2)]'
                        : 'bg-white/5 hover:bg-white/10 border border-transparent'
                    }`}
                  >
                    <span className="font-headline font-semibold text-on-surface">{lang.name}</span>
                    <span className="text-2xl">{lang.flag}</span>
                  </button>
                ))}
              </div>
              <button
                onClick={() => setShowLanguageModal(false)}
                className="mt-6 w-full py-3 rounded-xl bg-white/5 hover:bg-white/10 transition-colors font-semibold text-on-surface"
              >
                <AnimatedText text={t.langModal.cancel} />
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Modal de Confirmación de Reinicio */}
      <AnimatePresence>
        {showResetConfirm && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-[#0F1115]/80 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="glass-panel p-8 max-w-sm w-full border border-tertiary/30 text-center shadow-2xl"
            >
              <AlertTriangle className="w-12 h-12 text-tertiary mx-auto mb-4" />
              <h3 className="font-headline text-xl font-bold mb-2">
                <AnimatedText text={t.resetModal.title} />
              </h3>
              <p className="text-on-surface-variant mb-8">
                <AnimatedText text={t.resetModal.desc} />
              </p>
              <div className="flex gap-4">
                <button
                  onClick={() => setShowResetConfirm(false)}
                  className="flex-1 py-3 rounded-xl bg-white/5 hover:bg-white/10 transition-colors font-semibold text-on-surface"
                >
                  <AnimatedText text={t.resetModal.cancel} />
                </button>
                <button
                  onClick={handleReset}
                  className="flex-1 py-3 rounded-xl bg-tertiary text-white font-semibold hover:bg-tertiary/90 transition-colors shadow-[0_0_15px_rgba(255,107,107,0.4)]"
                >
                  <AnimatedText text={t.resetModal.confirm} />
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
