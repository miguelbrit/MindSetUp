import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Heart, Trash2 } from 'lucide-react';

export default function Favorites() {
  const [phrases, setPhrases] = useState<string[]>([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('savedPhrases') || '[]');
    setPhrases(saved);
  }, []);

  const removePhrase = (phraseToRemove: string) => {
    const updated = phrases.filter(p => p !== phraseToRemove);
    setPhrases(updated);
    localStorage.setItem('savedPhrases', JSON.stringify(updated));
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
        <Heart className="text-tertiary w-8 h-8 fill-current" /> Favoritos
      </h2>
      
      {phrases.length === 0 ? (
        <div className="glass-panel p-12 text-center flex flex-col items-center justify-center">
          <Heart className="w-12 h-12 text-on-surface-variant/30 mb-4" />
          <p className="text-on-surface-variant text-lg">No tienes frases guardadas aún.</p>
          <p className="text-sm text-on-surface-variant/70 mt-2">Explora los módulos y guarda tus reflexiones favoritas.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {phrases.map((phrase, idx) => (
            <motion.div 
              key={idx} 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="glass-panel p-6 flex justify-between items-start gap-4 group"
            >
              <p className="font-headline text-lg font-medium leading-relaxed">"{phrase}"</p>
              <button 
                onClick={() => removePhrase(phrase)} 
                className="text-on-surface-variant hover:text-tertiary transition-colors p-2 bg-white/5 rounded-full opacity-100 md:opacity-0 md:group-hover:opacity-100"
              >
                <Trash2 className="w-5 h-5" />
              </button>
            </motion.div>
          ))}
        </div>
      )}
    </motion.div>
  );
}
