import { Home, Heart, Settings } from 'lucide-react';

export type TabType = 'home' | 'favorites' | 'settings';

interface NavbarProps {
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
}

export default function Navbar({ activeTab, setActiveTab }: NavbarProps) {
  return (
    <nav className="fixed bottom-0 left-0 w-full flex justify-around items-center px-8 pb-8 pt-4 bg-[#111317]/60 backdrop-blur-2xl z-50 border-t border-white/5">
      <button 
        onClick={() => setActiveTab('home')}
        className={`flex flex-col items-center justify-center group transition-all duration-300 active:scale-90 ${activeTab === 'home' ? 'text-primary' : 'text-on-surface-variant hover:text-primary'}`}
      >
        <div className={`${activeTab === 'home' ? 'bg-primary/20 shadow-[0_0_20px_rgba(255,215,0,0.2)]' : 'bg-transparent'} p-3 rounded-2xl transition-all`}>
          <Home className="w-6 h-6" />
        </div>
        <span className="font-body text-[10px] font-semibold uppercase tracking-wider mt-1">Home</span>
      </button>
      
      <button 
        onClick={() => setActiveTab('favorites')}
        className={`flex flex-col items-center justify-center group transition-all duration-300 active:scale-90 ${activeTab === 'favorites' ? 'text-tertiary' : 'text-on-surface-variant hover:text-tertiary'}`}
      >
        <div className={`${activeTab === 'favorites' ? 'bg-tertiary/20 shadow-[0_0_20px_rgba(255,107,107,0.2)]' : 'bg-transparent'} p-3 rounded-2xl transition-all`}>
          <Heart className="w-6 h-6" />
        </div>
        <span className="font-body text-[10px] font-semibold uppercase tracking-wider mt-1">Favoritos</span>
      </button>
      
      <button 
        onClick={() => setActiveTab('settings')}
        className={`flex flex-col items-center justify-center group transition-all duration-300 active:scale-90 ${activeTab === 'settings' ? 'text-secondary' : 'text-on-surface-variant hover:text-secondary'}`}
      >
        <div className={`${activeTab === 'settings' ? 'bg-secondary/20 shadow-[0_0_20px_rgba(74,144,226,0.2)]' : 'bg-transparent'} p-3 rounded-2xl transition-all`}>
          <Settings className="w-6 h-6" />
        </div>
        <span className="font-body text-[10px] font-semibold uppercase tracking-wider mt-1">Ajustes</span>
      </button>
    </nav>
  );
}
