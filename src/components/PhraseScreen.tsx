import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Quote, ArrowLeft, Heart, Share2, Zap } from 'lucide-react';

interface PhraseScreenProps {
  phrase: string;
  tokens: number;
  onBack: () => void;
}

export default function PhraseScreen({ phrase, tokens, onBack }: PhraseScreenProps) {
  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('savedPhrases') || '[]');
    setIsSaved(saved.includes(phrase));
  }, [phrase]);

  const handleSave = () => {
    let saved = JSON.parse(localStorage.getItem('savedPhrases') || '[]');
    if (isSaved) {
      saved = saved.filter((p: string) => p !== phrase);
    } else {
      saved.push(phrase);
    }
    localStorage.setItem('savedPhrases', JSON.stringify(saved));
    setIsSaved(!isSaved);
  };

  return (
    <motion.div 
      className="min-h-screen pt-24 px-6 flex flex-col items-center relative z-10 pb-32"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
    >
      <header className="fixed top-0 left-0 w-full z-40 bg-[#111317]/80 backdrop-blur-xl flex justify-between items-center px-6 py-4 border-b border-white/5">
        <div className="flex items-center gap-4">
          <button onClick={onBack} className="p-2 bg-white/5 rounded-full hover:bg-white/10 transition-colors">
            <ArrowLeft className="w-5 h-5 text-on-surface" />
          </button>
          <h1 className="font-headline text-xl font-semibold tracking-tight text-on-surface">Reflexión</h1>
        </div>
        <div className="bg-surface px-4 py-1.5 rounded-full border border-white/10 flex items-center gap-2">
          <Zap className="text-primary w-4 h-4 fill-current" />
          <span className="font-headline font-bold text-primary">{tokens}</span>
        </div>
      </header>

      <div className="flex flex-col items-center text-center space-y-12 mb-16 mt-12 w-full max-w-2xl">
        <span className="font-body text-xs uppercase tracking-[0.3em] text-primary/60 font-bold">Daily Revelation</span>
        <div className="relative px-4 w-full">
          <Quote className="absolute -top-8 -left-4 w-16 h-16 text-primary/10 rotate-180" />
          <h2 className="font-headline text-[2.5rem] leading-[1.1] md:text-5xl font-bold tracking-tight text-on-surface">
            {phrase}
          </h2>
          <p className="font-body text-on-surface-variant/70 mt-8 text-lg font-light italic">
            — El Guerrero Interior
          </p>
        </div>
      </div>

      <div className="glass-panel rounded-xl p-8 w-full max-w-md mx-auto shadow-2xl relative overflow-hidden group">
        <div className="flex items-center justify-between relative z-10">
          <div className="flex items-center gap-4">
            <button 
              onClick={handleSave}
              className="flex flex-col items-center gap-1 group/btn transition-transform active:scale-90"
            >
              <div className="p-3 rounded-full bg-white/5 group-hover/btn:bg-tertiary/20 transition-colors">
                <Heart className={`w-5 h-5 transition-colors ${isSaved ? 'fill-tertiary text-tertiary' : 'text-on-surface-variant group-hover/btn:text-tertiary'}`} />
              </div>
              <span className="font-body text-[10px] text-on-surface-variant uppercase tracking-wider">Save</span>
            </button>
            <button className="flex flex-col items-center gap-1 group/btn transition-transform active:scale-90">
              <div className="p-3 rounded-full bg-white/5 group-hover/btn:bg-secondary/20 transition-colors">
                <Share2 className="w-5 h-5 text-on-surface-variant group-hover/btn:text-secondary transition-colors" />
              </div>
              <span className="font-body text-[10px] text-on-surface-variant uppercase tracking-wider">Share</span>
            </button>
          </div>
          <div className="h-10 w-[1px] bg-white/10 mx-2"></div>
          <button 
            onClick={onBack}
            className="flex-1 ml-4 bg-gradient-to-r from-primary to-[#aa8f00] text-[#3a3000] font-headline font-bold py-3 px-6 rounded-lg transition-all hover:opacity-90 active:scale-[0.98] shadow-[0_0_20px_rgba(233,196,0,0.2)]"
          >
            CONTINUAR
          </button>
        </div>
      </div>
    </motion.div>
  );
}
