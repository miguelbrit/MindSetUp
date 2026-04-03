import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Quote, ArrowLeft, Heart, Share2, Zap, Loader2, Download, X } from 'lucide-react';
import html2canvas from 'html2canvas';
import { getTranslations } from '../constants/translations';

interface PhraseScreenProps {
  phrase: string;
  tokens: number;
  onBack: () => void;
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

export default function PhraseScreen({ phrase, tokens, onBack }: PhraseScreenProps) {
  const [isSaved, setIsSaved] = useState(false);
  const [currentLanguage, setCurrentLanguage] = useState<string>('Español');
  const [isGenerating, setIsGenerating] = useState(false);
  const [showShareMenu, setShowShareMenu] = useState(false);
  const shareCanvasRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('savedPhrases') || '[]');
    setIsSaved(saved.includes(phrase));

    // Cargar idioma actual desde localStorage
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
  }, [phrase]);

  const t = getTranslations(currentLanguage).phraseScreen;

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

  // Generar el canvas y devolver el blob
  const generateImageBlob = async (): Promise<{ blob: Blob; canvas: HTMLCanvasElement }> => {
    if (!shareCanvasRef.current) throw new Error('No canvas reference');

    const canvas = await html2canvas(shareCanvasRef.current, {
      scale: 2,
      useCORS: true,
      allowTaint: true,
      backgroundColor: '#0D0F12',
      logging: false,
      imageTimeout: 0,
      foreignObjectRendering: false,
    });

    const blob = await new Promise<Blob>((resolve) => {
      canvas.toBlob((b) => resolve(b!), 'image/jpeg', 0.95);
    });

    return { blob, canvas };
  };

  // Compartir: abre el menú nativo del dispositivo
  const handleShare = async () => {
    setShowShareMenu(false);
    setIsGenerating(true);

    try {
      const { blob } = await generateImageBlob();
      const file = new File([blob], 'mindsetup_frase.jpg', { type: 'image/jpeg' });

      if (navigator.share && navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({
          files: [file],
          title: 'MindSetUp',
          text: phrase,
        });
      } else {
        // Fallback a descarga si no hay Web Share API
        downloadImage(blob);
      }
    } catch (err) {
      console.error('Error al compartir:', err);
      alert(`${t.shareError}. Usa la captura de pantalla de tu dispositivo.`);
    } finally {
      setIsGenerating(false);
    }
  };

  // Descargar imagen directamente al dispositivo
  const handleDownload = async () => {
    setShowShareMenu(false);
    setIsGenerating(true);

    try {
      const { blob, canvas } = await generateImageBlob();

      // Intentar descarga con Blob (mejor compatibilidad)
      downloadImage(blob);
    } catch (err) {
      console.error('Error al descargar:', err);
      // Fallback con dataURL
      try {
        if (!shareCanvasRef.current) throw new Error('No canvas ref');
        const canvas = await html2canvas(shareCanvasRef.current, {
          scale: 2,
          backgroundColor: '#0D0F12',
          logging: false,
        });
        const url = canvas.toDataURL('image/jpeg', 0.95);
        triggerDownload(url);
      } catch (fallbackErr) {
        console.error('Error fallback:', fallbackErr);
        alert(`${t.shareError}. Usa la captura de pantalla de tu dispositivo.`);
      }
    } finally {
      setIsGenerating(false);
    }
  };

  // Helpers de descarga
  const downloadImage = (blob: Blob) => {
    const url = URL.createObjectURL(blob);
    triggerDownload(url);
    URL.revokeObjectURL(url);
  };

  const triggerDownload = (url: string) => {
    const a = document.createElement('a');
    a.href = url;
    a.download = `mindsetup_${Date.now()}.jpg`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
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
          <h1 className="font-headline text-xl font-semibold tracking-tight text-on-surface">
            <AnimatedText text={t.backLabel} />
          </h1>
        </div>
        <div className="bg-surface px-4 py-1.5 rounded-full border border-white/10 flex items-center gap-2">
          <Zap className="text-primary w-4 h-4 fill-current" />
          <span className="font-headline font-bold text-primary">{tokens}</span>
        </div>
      </header>

      <div className="flex flex-col items-center text-center space-y-12 mb-16 mt-12 w-full max-w-2xl">
        <span className="font-body text-xs uppercase tracking-[0.3em] text-primary/60 font-bold">
          <AnimatedText text={t.dailyRevelation} />
        </span>
        <div className="relative px-4 w-full">
          <Quote className="absolute -top-8 -left-4 w-16 h-16 text-primary/10 rotate-180" />
          <h2 className="font-headline text-[2.5rem] leading-[1.1] md:text-5xl font-bold tracking-tight text-on-surface">
            {phrase}
          </h2>
          <p className="font-body text-on-surface-variant/70 mt-8 text-lg font-light italic">
            <AnimatedText text={t.author} />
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
              <span className="font-body text-[10px] text-on-surface-variant uppercase tracking-wider">
                <AnimatedText text={t.save} />
              </span>
            </button>
            <button
              onClick={() => setShowShareMenu(true)}
              disabled={isGenerating}
              className="flex flex-col items-center gap-1 group/btn transition-transform active:scale-90 disabled:opacity-50"
            >
              <div className="p-3 rounded-full bg-white/5 group-hover/btn:bg-secondary/20 transition-colors relative">
                {isGenerating ? (
                  <Loader2 className="w-5 h-5 text-secondary animate-spin" />
                ) : (
                  <Share2 className="w-5 h-5 text-on-surface-variant group-hover/btn:text-secondary transition-colors" />
                )}
              </div>
              <span className="font-body text-[10px] text-on-surface-variant uppercase tracking-wider">
                {isGenerating ? (
                  <AnimatedText text={t.generating} />
                ) : (
                  <AnimatedText text={t.share} />
                )}
              </span>
            </button>
          </div>
          <div className="h-10 w-[1px] bg-white/10 mx-2"></div>
          <button
            onClick={onBack}
            className="flex-1 ml-4 bg-gradient-to-r from-primary to-[#aa8f00] text-[#3a3000] font-headline font-bold py-3 px-6 rounded-lg transition-all hover:opacity-90 active:scale-[0.98] shadow-[0_0_20px_rgba(233,196,0,0.2)]"
          >
            <AnimatedText text={t.continue} />
          </button>
        </div>
      </div>

      {/* Menú emergente: Compartir / Descargar */}
      <AnimatePresence>
        {showShareMenu && (
          <motion.div
            className="fixed inset-0 z-[200] flex items-end sm:items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* Backdrop */}
            <div
              className="absolute inset-0 bg-[#0F1115]/70 backdrop-blur-sm"
              onClick={() => setShowShareMenu(false)}
            ></div>

            {/* Menu panel */}
            <motion.div
              className="relative glass-panel w-full max-w-sm mx-4 rounded-2xl overflow-hidden shadow-2xl border border-white/10"
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 40, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            >
              {/* Header */}
              <div className="flex items-center justify-between px-6 py-4 border-b border-white/5">
                <h3 className="font-headline text-lg font-semibold text-on-surface">
                  {t.share}
                </h3>
                <button
                  onClick={() => setShowShareMenu(false)}
                  className="p-1.5 rounded-full bg-white/5 hover:bg-white/10 transition-colors"
                >
                  <X className="w-4 h-4 text-on-surface-variant" />
                </button>
              </div>

              {/* Options */}
              <div className="p-4 space-y-2">
                {/* Compartir (Web Share API) */}
                <button
                  onClick={handleShare}
                  disabled={isGenerating}
                  className="w-full flex items-center gap-4 p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-colors disabled:opacity-50"
                >
                  <div className="p-2.5 rounded-full bg-secondary/10">
                    <Share2 className="w-5 h-5 text-secondary" />
                  </div>
                  <div className="text-left">
                    <p className="font-headline font-semibold text-on-surface text-sm">{t.share}</p>
                    <p className="text-xs text-on-surface-variant/70">WhatsApp, Instagram, etc.</p>
                  </div>
                </button>

                {/* Descargar imagen */}
                <button
                  onClick={handleDownload}
                  disabled={isGenerating}
                  className="w-full flex items-center gap-4 p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-colors disabled:opacity-50"
                >
                  <div className="p-2.5 rounded-full bg-primary/10">
                    <Download className="w-5 h-5 text-primary" />
                  </div>
                  <div className="text-left">
                    <p className="font-headline font-semibold text-on-surface text-sm">{t.download}</p>
                    <p className="text-xs text-on-surface-variant/70">Guardar como imagen .jpg</p>
                  </div>
                </button>
              </div>

              {/* Loading indicator */}
              {isGenerating && (
                <div className="px-6 py-3 border-t border-white/5 flex items-center gap-3">
                  <Loader2 className="w-4 h-4 text-primary animate-spin" />
                  <span className="text-xs text-on-surface-variant font-medium">{t.generating}</span>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Lienzo oculto para generar la imagen de compartir — diseño minimalista premium */}
      <div style={{ position: 'absolute', left: '-9999px', top: '0' }}>
        <div
          ref={shareCanvasRef}
          style={{
            width: '1080px',
            height: '1080px',
            backgroundColor: '#0D0F12',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '80px',
            position: 'relative',
            overflow: 'hidden',
            fontFamily: 'system-ui, -apple-system, sans-serif',
          }}
        >
          {/* Top gold accent line */}
          <div style={{ width: '60px', height: '2px', backgroundColor: '#FFD700', marginBottom: '60px' }}></div>

          {/* Decorative quote mark (text character, not SVG) */}
          <div style={{ fontSize: '100px', color: '#FFD700', lineHeight: '1', marginBottom: '40px', opacity: '0.3', fontFamily: 'Georgia, serif' }}>
            &ldquo;
          </div>

          {/* Phrase text */}
          <p style={{
            color: '#FFFFFF',
            fontSize: '62px',
            lineHeight: '1.4',
            fontWeight: '700',
            textAlign: 'center',
            maxWidth: '750px',
            marginBottom: '30px',
            letterSpacing: '-0.02em',
          }}>
            {phrase}
          </p>

          {/* Author */}
          <p style={{
            color: '#888888',
            fontSize: '32px',
            fontWeight: '300',
            fontStyle: 'italic',
            letterSpacing: '0.05em',
            marginBottom: '60px',
          }}>
            {t.author}
          </p>

          {/* Bottom gold accent line */}
          <div style={{ width: '60px', height: '2px', backgroundColor: '#FFD700', marginBottom: '50px' }}></div>

          {/* Logo: Diamond shape using pure CSS (no SVG, no Tailwind) */}
          <div style={{ position: 'relative', width: '80px', height: '80px', marginBottom: '20px' }}>
            {/* Outer diamond */}
            <div style={{
              position: 'absolute',
              inset: '0',
              border: '2px solid rgba(255,215,0,0.25)',
              transform: 'rotate(45deg)',
              borderRadius: '8px',
            }}></div>
            {/* Inner diamond */}
            <div style={{
              position: 'absolute',
              inset: '10px',
              border: '2px solid rgba(255,215,0,0.5)',
              transform: 'rotate(45deg)',
              borderRadius: '6px',
            }}></div>
            {/* Arrow character instead of SVG */}
            <div style={{
              position: 'relative',
              zIndex: 10,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '100%',
              height: '100%',
              fontSize: '36px',
              color: '#FFD700',
              lineHeight: '1',
            }}>
              &#x2191;
            </div>
          </div>

          {/* Brand name */}
          <p style={{
            color: 'rgba(255,255,255,0.7)',
            fontSize: '18px',
            fontWeight: '600',
            letterSpacing: '0.3em',
            textTransform: 'uppercase',
          }}>
            Mindset<span style={{ color: '#FFD700' }}>Up</span>
          </p>
        </div>
      </div>
    </motion.div>
  );
}
