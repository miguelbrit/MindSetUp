import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Settings as SettingsIcon, Bell, Globe, Info, ChevronRight, RefreshCcw, AlertTriangle } from 'lucide-react';

interface SettingsProps {
  setTokens: (val: number) => void;
}

// Estructura básica para futura internacionalización (i18n)
// Aquí definimos los diccionarios que la app usará dependiendo del estado 'language'
const i18n = {
  'Español': { 
    settings: 'Ajustes', 
    notifications: 'Notificaciones', 
    language: 'Idioma', 
    credits: 'Créditos', 
    reset: 'Reiniciar Progreso' 
  },
  'Inglés': { 
    settings: 'Settings', 
    notifications: 'Notifications', 
    language: 'Language', 
    credits: 'Credits', 
    reset: 'Reset Progress' 
  },
  'Portugués': { 
    settings: 'Configurações', 
    notifications: 'Notificações', 
    language: 'Idioma', 
    credits: 'Créditos', 
    reset: 'Reiniciar Progresso' 
  },
  'Italiano': { 
    settings: 'Impostazioni', 
    notifications: 'Notifiche', 
    language: 'Lingua', 
    credits: 'Crediti', 
    reset: 'Ripristina Progressi' 
  },
};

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
    setShowLanguageModal(false);
  };

  // Lógica para resetear los tokens
  const handleReset = () => {
    setTokens(0);
    setShowResetConfirm(false);
  };

  // Textos actuales basados en el idioma (i18n básico)
  const t = i18n[language as keyof typeof i18n] || i18n['Español'];

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.3 }}
      className="pt-24 pb-32 px-6 max-w-2xl mx-auto min-h-screen"
    >
      <h2 className="font-headline text-3xl font-bold mb-8 flex items-center gap-3">
        <SettingsIcon className="text-secondary w-8 h-8" /> {t.settings}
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
              <h3 className="font-headline font-semibold">{t.notifications}</h3>
              <p className="text-sm text-on-surface-variant">Recordatorios diarios</p>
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
              <h3 className="font-headline font-semibold">{t.language}</h3>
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
              <h3 className="font-headline font-semibold">{t.credits}</h3>
              <p className="text-sm text-on-surface-variant">MindsetUp v1.0</p>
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
              <h3 className="font-headline font-semibold text-tertiary">{t.reset}</h3>
              <p className="text-sm text-on-surface-variant">Volver a 0 Tokens</p>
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
              <h3 className="font-headline text-xl font-bold mb-6 text-center">Selecciona tu Idioma</h3>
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
                Cancelar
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
              <h3 className="font-headline text-xl font-bold mb-2">¿Estás seguro?</h3>
              <p className="text-on-surface-variant mb-8">Esta acción reseteará tus Tokens de Sabiduría a 0 y no se puede deshacer.</p>
              <div className="flex gap-4">
                <button 
                  onClick={() => setShowResetConfirm(false)} 
                  className="flex-1 py-3 rounded-xl bg-white/5 hover:bg-white/10 transition-colors font-semibold text-on-surface"
                >
                  Cancelar
                </button>
                <button 
                  onClick={handleReset} 
                  className="flex-1 py-3 rounded-xl bg-tertiary text-white font-semibold hover:bg-tertiary/90 transition-colors shadow-[0_0_15px_rgba(255,107,107,0.4)]"
                >
                  Resetear
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
