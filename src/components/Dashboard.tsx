import { useState, useEffect } from 'react';
import { Droplet, Landmark, Heart, Calendar, Quote, Zap, Bookmark } from 'lucide-react';
import Card from './Card';
import AdModal from './AdModal';
import { motion } from 'motion/react';

interface DashboardProps {
  tokens: number;
  setTokens: (val: number) => void;
  onShowPhrase: (phrase: string) => void;
}

import { supabase } from '../lib/supabase';

interface DashboardProps {
  tokens: number;
  setTokens: (val: number) => void;
  onShowPhrase: (phrase: string) => void;
}

export default function Dashboard({ tokens, setTokens, onShowPhrase }: DashboardProps) {
  const [selectedModule, setSelectedModule] = useState<string | null>(null);
  const [quoteSeen, setQuoteSeen] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [phrases, setPhrases] = useState<Record<string, string>>({});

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

    // Fetch phrases from Supabase
    const fetchPhrases = async () => {
      const { data, error } = await supabase
        .from('frases')
        .select('categoria, contenido');
      
      if (data && !error) {
        const phrasesMap: Record<string, string> = {};
        data.forEach((item: any) => {
          phrasesMap[item.categoria] = item.contenido;
        });
        setPhrases(phrasesMap);
      }
    };

    fetchPhrases();
  }, []);

  const handleReflect = () => {
    setQuoteSeen(true);
    localStorage.setItem('quoteSeen', 'true');
  };

  const handleUnlock = () => {
    if (selectedModule) {
      setTokens(tokens + 10);
      onShowPhrase(phrases[selectedModule] || 'Frase no encontrada');
      setSelectedModule(null);
    }
  };


  return (
    <div className="pt-24 pb-32 px-6 max-w-5xl mx-auto">
      <header className="fixed top-0 left-0 w-full z-40 bg-[#111317]/80 backdrop-blur-xl flex justify-between items-center px-6 py-4 border-b border-white/5">
        <div className="flex items-center gap-4">
          <h1 className="font-headline text-xl font-semibold tracking-tight text-on-surface">
            Hola, soy <span className="bg-gradient-to-r from-[#FFD700] to-[#aa8f00] bg-clip-text text-transparent">MindsetUp</span>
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
          TU MENTE ES EL <span className="text-primary italic">MOTOR</span>
        </h2>
        <p className="text-on-surface-variant text-lg max-w-sm">
          Calibra tu enfoque. Selecciona tu dosis de sabiduría para hoy.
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
            <span className="font-body text-xs uppercase tracking-[0.3em] text-primary/80 font-bold mb-4 block">Daily Revelation</span>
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
                  {isSaved ? 'Guardado' : 'Guardar'}
                </span>
              </button>
              <button 
                onClick={handleReflect}
                className="w-full sm:w-auto bg-gradient-to-r from-primary to-[#aa8f00] text-[#3a3000] font-headline font-bold py-3 px-8 rounded-xl transition-transform active:scale-95 shadow-[0_0_20px_rgba(255,215,0,0.2)]"
              >
                REFLEXIONAR
              </button>
            </div>
          </div>
        </motion.section>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card
          title="Tiburón"
          description="Mentalidad de ataque constante y resiliencia implacable."
          icon={<Droplet className="w-8 h-8" />}
          colorClass="text-primary"
          isLocked={true}
          badgeText="Premium"
          footerText="12 MINUTOS"
          onClick={() => setSelectedModule('Tiburón')}
        />
        <Card
          title="Estoicismo"
          description="Controla lo que puedes. Ignora lo demás."
          icon={<Landmark className="w-8 h-8" />}
          colorClass="text-secondary"
          badgeText="Activo"
          footerText="CONTINUAR SESIÓN"
          progress={65}
          onClick={() => setSelectedModule('Estoicismo')}
        />
        <Card
          title="Amor"
          description="Empatía radical y conexión humana como motor."
          icon={<Heart className="w-8 h-8" />}
          colorClass="text-tertiary"
          footerText="ALTA ENERGÍA"
          onClick={() => setSelectedModule('Amor')}
        />
        <Card
          title="21 Días"
          description="Protocolo de transformación de hábitos."
          icon={<Calendar className="w-8 h-8" />}
          colorClass="text-positive"
          badgeText="Día 14/21"
          footerText="EMPEZAR HOY"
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
