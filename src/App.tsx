import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import Splash from './components/Splash';
import Dashboard from './components/Dashboard';
import Navbar, { TabType } from './components/Navbar';
import PhraseScreen from './components/PhraseScreen';
import Favorites from './components/Favorites';
import Settings from './components/Settings';

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [tokens, setTokens] = useState(850);
  const [activePhrase, setActivePhrase] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<TabType>('home');

  return (
    <div className="min-h-screen bg-background text-on-surface font-body overflow-x-hidden">
      <AnimatePresence mode="wait">
        {showSplash ? (
          <Splash key="splash" onComplete={() => setShowSplash(false)} />
        ) : activePhrase ? (
          <PhraseScreen 
            key="phrase" 
            phrase={activePhrase} 
            tokens={tokens}
            onBack={() => setActivePhrase(null)} 
          />
        ) : (
          <motion.div 
            key="main-content" 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }}
            className="h-full"
          >
            <AnimatePresence mode="wait">
              {activeTab === 'home' && (
                <motion.div key="home" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} transition={{ duration: 0.3 }}>
                  <Dashboard tokens={tokens} setTokens={setTokens} onShowPhrase={setActivePhrase} />
                </motion.div>
              )}
              {activeTab === 'favorites' && (
                <Favorites key="favorites" />
              )}
              {activeTab === 'settings' && (
                <Settings key="settings" setTokens={setTokens} />
              )}
            </AnimatePresence>
            <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
