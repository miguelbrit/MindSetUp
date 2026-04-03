import { useState, useEffect } from 'react';
import { Droplet, Landmark, Heart, Calendar, Quote, Zap, Bookmark } from 'lucide-react';
import Card from './Card';
import AdModal from './AdModal';
import { motion } from 'motion/react';
import { supabase } from '../lib/supabase';
import { getTranslations } from '../constants/translations';

interface DashboardProps {
  tokens: number;
  setTokens: (val: number) => void;
  onShowPhrase: (phrase: string) => void;
}

// Mapeo de nombres de idioma en español a códigos de Supabase
const langMap: Record<string, string> = {
  'Español': 'es',
  'Inglés': 'en',
  'Portugués': 'pt',
  'Italiano': 'it'
};

// Mapeo de nombres visuales a valores "slug" de la base de datos
const categoryMap: Record<string, string> = {
  'Tiburón': 'tiburon',
  'Estoicismo': 'estoicismo',
  'Amor': 'amor',
  'Reto 21 Días': '21dias'
};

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

export default function Dashboard({ tokens, setTokens, onShowPhrase }: DashboardProps) {
  const [selectedModule, setSelectedModule] = useState<string | null>(null);
  const [quoteSeen, setQuoteSeen] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [currentLanguage, setCurrentLanguage] = useState<string>(() => {
    try {
      const settings = localStorage.getItem('mindset_settings');
      if (settings) {
        const parsed = JSON.parse(settings);
        if (parsed.language) return parsed.language;
      }
    } catch (e) {
      console.error("Error reading language from localStorage", e);
    }
    return 'Español';
  });

  // Obtener textos traducidos según el idioma actual
  const t = getTranslations(currentLanguage);

  // useEffect 1: Sincronización de idioma desde localStorage + listener de storage
  useEffect(() => {
    const settings = localStorage.getItem('mindset_settings');
    if (settings) {
      try {
        const parsed = JSON.parse(settings);
        if (parsed.language && parsed.language !== currentLanguage) {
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
        console.log('🔄 Dashboard: idioma cambiado a', customEvent.detail.language);
        setCurrentLanguage(customEvent.detail.language);
      }
    };

    // Listener para cambios de idioma en otras pestañas (evento storage)
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'mindset_settings') {
        try {
          const parsed = JSON.parse(e.newValue || '{}');
          if (parsed.language) {
            console.log('🔄 Idioma cambiado desde otra pestaña:', parsed.language);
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
  }, [currentLanguage]);

  const handleSave = () => {
    const phrase = "Tu disciplina es el puente entre tus metas y tus logros.";
    let saved = JSON.parse(localStorage.getItem('savedPhrases') || '[]');

    if (isSaved) {
      saved = saved.filter((p: string) => p !== phrase);
    } else {
      saved.push(phrase);
    }

    localStorage.setItem('savedPhrases', JSON.stringify(saved));
    setIsSaved(!isSaved);
  };

  useEffect(() => {
    const seen = localStorage.getItem('quoteSeen');
    if (seen === 'true') {
      setQuoteSeen(true);
    }

    const phrase = "Tu disciplina es el puente entre tus metas y tus logros.";
    const saved = JSON.parse(localStorage.getItem('savedPhrases') || '[]');
    if (saved.includes(phrase)) {
      setIsSaved(true);
    }
  }, []);

  const handleReflect = () => {
    setQuoteSeen(true);
    localStorage.setItem('quoteSeen', 'true');
  };

  const handleUnlock = async () => {
    if (selectedModule) {
      setTokens(tokens + 10);

      const langCode = langMap[currentLanguage] || 'es';
      const categorySlug = categoryMap[selectedModule];

      console.log(`🔍 Buscando frase para: ${categorySlug} en idioma: ${langCode}`);

      if (!categorySlug) {
        console.error(`❌ categoryMap no tiene entrada para: "${selectedModule}"`);
        onShowPhrase('Frase no encontrada');
        setSelectedModule(null);
        return;
      }

      if (!langMap[currentLanguage]) {
        console.warn(`⚠️ langMap no tiene entrada para: "${currentLanguage}", usando 'es'`);
      }

      const { data, error } = await supabase
        .from('frases')
        .select('*')
        .eq('categoria', categorySlug)
        .eq('idioma', langCode)
        .limit(1)
        .maybeSingle();

      if (data) {
        console.log('✅ Frase encontrada:', data.contenido);
        onShowPhrase(data.contenido);
      } else {
        if (error) {
          console.error('❌ Error de Supabase:', error.message, error.details);
        } else {
          console.warn(`⚠️ No se encontró frase para categoria="${categorySlug}", idioma="${langCode}"`);
        }
        onShowPhrase('Frase no encontrada');
      }

      setSelectedModule(null);
    }
  };


  return (
    <div className="pt-24 pb-32 px-6 max-w-5xl mx-auto">
      <header className="fixed top-0 left-0 w-full z-40 bg-[#111317]/80 backdrop-blur-xl flex justify-between items-center px-6 py-4 border-b border-white/5">
        <div className="flex items-center gap-4">
          <h1 className="font-headline text-xl font-semibold tracking-tight text-on-surface">
            <AnimatedText text={`${t.dashboard.greeting} `} className="inline" />
            <span className="bg-gradient-to-r from-[#FFD700] to-[#aa8f00] bg-clip-text text-transparent">MindSetUp</span>
          </h1>
        </div>
        <div className="bg-surface px-4 py-1.5 rounded-full border border-white/10 flex items-center gap-2">
          <Zap className="text-primary w-4 h-4 fill-current" />
          <span className="font-headline font-bold text-primary">{tokens}</span>
        </div>
      </header>

      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-12 mt-8"
      >
        <h2 className="font-headline text-4xl md:text-5xl font-bold tracking-tighter mb-4">
          <AnimatedText text={t.dashboard.mindMotor} />{' '}
          <span className="text-primary italic">
            <AnimatedText text={t.dashboard.motor} />
          </span>
        </h2>
        <p className="text-on-surface-variant text-lg max-w-sm">
          <AnimatedText text={t.dashboard.calibrate} />
        </p>
      </motion.section>

      {!quoteSeen && (
        <motion.section
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mb-12 glass-panel p-8 relative overflow-hidden"
        >
          <Quote className="absolute -top-4 -left-2 w-24 h-24 text-primary/10 rotate-180" />
          <div className="relative z-10 text-center">
            <span className="font-body text-xs uppercase tracking-[0.3em] text-primary/80 font-bold mb-4 block">
              <AnimatedText text={t.dailyRevelation.label} />
            </span>
            <h3 className="font-headline text-2xl md:text-3xl font-bold mb-6">
              Tu disciplina es el puente entre tus metas y tus logros.
            </h3>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={handleSave}
                className="flex items-center gap-2 px-4 py-3 rounded-xl bg-white/5 hover:bg-white/10 transition-colors text-on-surface-variant"
              >
                <Bookmark className={`w-5 h-5 ${isSaved ? 'fill-primary text-primary' : ''}`} />
                <span className="font-body text-sm font-semibold uppercase tracking-wider">
                  <AnimatedText text={isSaved ? t.dailyRevelation.saved : t.dailyRevelation.save} />
                </span>
              </button>
              <button
                onClick={handleReflect}
                className="w-full sm:w-auto bg-gradient-to-r from-primary to-[#aa8f00] text-[#3a3000] font-headline font-bold py-3 px-8 rounded-xl transition-transform active:scale-95 shadow-[0_0_20px_rgba(255,215,0,0.2)]"
              >
                <AnimatedText text={t.dailyRevelation.reflect} />
              </button>
            </div>
          </div>
        </motion.section>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card
          title={t.modules.tiburon.title}
          description={t.modules.tiburon.desc}
          icon={<Droplet className="w-8 h-8" />}
          colorClass="text-primary"
          isLocked={true}
          badgeText={t.badges.premium}
          footerText={t.footers.minutes}
          onClick={() => setSelectedModule('Tiburón')}
        />
        <Card
          title={t.modules.estoicismo.title}
          description={t.modules.estoicismo.desc}
          icon={<Landmark className="w-8 h-8" />}
          colorClass="text-secondary"
          badgeText={t.badges.active}
          footerText={t.footers.continueSession}
          progress={65}
          onClick={() => setSelectedModule('Estoicismo')}
        />
        <Card
          title={t.modules.amor.title}
          description={t.modules.amor.desc}
          icon={<Heart className="w-8 h-8" />}
          colorClass="text-tertiary"
          footerText={t.footers.highEnergy}
          onClick={() => setSelectedModule('Amor')}
        />
        <Card
          title={t.modules.reto21.title}
          description={t.modules.reto21.desc}
          icon={<Calendar className="w-8 h-8" />}
          colorClass="text-positive"
          badgeText={t.badges.dayProgress}
          footerText={t.footers.startToday}
          onClick={() => setSelectedModule('Reto 21 Días')}
        />
      </div>

      <AdModal
        isOpen={!!selectedModule}
        onClose={() => setSelectedModule(null)}
        moduleName={selectedModule || ''}
        onUnlock={handleUnlock}
      />
    </div>
  );
}
