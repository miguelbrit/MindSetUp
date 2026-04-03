// Diccionario centralizado de traducciones para toda la UI
// Claves de idioma: es, en, pt, it (coinciden con langMap del Dashboard)

export const uiTranslations: Record<string, Record<string, any>> = {
  es: {
    // Navbar
    navbar: {
      home: 'Inicio',
      favorites: 'Favoritos',
      settings: 'Ajustes'
    },
    // Dashboard - Módulos
    modules: {
      tiburon: { title: 'Tiburón', desc: 'Mentalidad de ataque constante y resiliencia implacable.' },
      estoicismo: { title: 'Estoicismo', desc: 'Controla lo que puedes. Ignora lo demás.' },
      amor: { title: 'Amor', desc: 'Empatía radical y conexión humana como motor.' },
      reto21: { title: '21 Días', desc: 'Protocolo de transformación de hábitos.' }
    },
    // Dashboard - Header
    dashboard: {
      greeting: 'Hola, soy',
      mindMotor: 'TU MENTE ES EL',
      motor: 'MOTOR',
      calibrate: 'Calibra tu enfoque. Selecciona tu dosis de sabiduría para hoy.'
    },
    // Dashboard - Daily Revelation
    dailyRevelation: {
      label: 'Daily Revelation',
      saved: 'Guardado',
      save: 'Guardar',
      reflect: 'REFLEXIONAR'
    },
    // Dashboard - Badges
    badges: {
      premium: 'Premium',
      active: 'Activo',
      dayProgress: 'Día 14/21'
    },
    // Dashboard - Footers
    footers: {
      minutes: '12 MINUTOS',
      continueSession: 'CONTINUAR SESIÓN',
      highEnergy: 'ALTA ENERGÍA',
      startToday: 'EMPEZAR HOY'
    },
    // AdModal
    adModal: {
      lockedBadge: 'Módulo Bloqueado',
      title: 'Desbloquea',
      description: 'Accede ahora a las técnicas maestras de concentración y reprogramación mental.',
      unlockBtn: 'Ver para Revelar 📺',
      loadingBtn: 'Visualizando...',
      laterBtn: 'Quizás más tarde'
    },
    // PhraseScreen
    phraseScreen: {
      backLabel: 'Reflexión',
      dailyRevelation: 'Daily Revelation',
      save: 'Guardar',
      share: 'Compartir',
      download: 'Descargar',
      continue: 'CONTINUAR',
      author: '— El Guerrero Interior',
      generating: 'Generando imagen...',
      shareError: 'No se pudo compartir la imagen',
      downloaded: 'Imagen descargada'
    },
    // Favorites
    favorites: {
      title: 'Favoritos',
      empty: 'No tienes frases guardadas aún.',
      emptyHint: 'Explora los módulos y guarda tus reflexiones favoritas.'
    },
    // Settings
    settings: {
      title: 'Ajustes',
      notifications: 'Notificaciones',
      notificationsDesc: 'Recordatorios diarios',
      language: 'Idioma',
      credits: 'Créditos',
      creditsDesc: 'MindSetUp v1.0',
      reset: 'Reiniciar Progreso',
      resetDesc: 'Volver a 0 Tokens',
      langModal: {
        title: 'Selecciona tu Idioma',
        cancel: 'Cancelar'
      },
      resetModal: {
        title: '¿Estás seguro?',
        desc: 'Esta acción reseteará tus Tokens de Sabiduría a 0 y no se puede deshacer.',
        cancel: 'Cancelar',
        confirm: 'Resetear'
      }
    }
  },
  en: {
    navbar: {
      home: 'Home',
      favorites: 'Favorites',
      settings: 'Settings'
    },
    modules: {
      tiburon: { title: 'Shark', desc: 'Constant attack mindset and relentless resilience.' },
      estoicismo: { title: 'Stoicism', desc: 'Control what you can. Ignore the rest.' },
      amor: { title: 'Love', desc: 'Radical empathy and human connection as a driver.' },
      reto21: { title: '21 Days', desc: 'Habit transformation protocol.' }
    },
    dashboard: {
      greeting: 'Hello, I am',
      mindMotor: 'YOUR MIND IS THE',
      motor: 'ENGINE',
      calibrate: 'Calibrate your focus. Select your dose of wisdom for today.'
    },
    dailyRevelation: {
      label: 'Daily Revelation',
      saved: 'Saved',
      save: 'Save',
      reflect: 'REFLECT'
    },
    badges: {
      premium: 'Premium',
      active: 'Active',
      dayProgress: 'Day 14/21'
    },
    footers: {
      minutes: '12 MINUTES',
      continueSession: 'CONTINUE SESSION',
      highEnergy: 'HIGH ENERGY',
      startToday: 'START TODAY'
    },
    adModal: {
      lockedBadge: 'Locked Module',
      title: 'Unlock',
      description: 'Access now the master techniques of concentration and mental reprogramming.',
      unlockBtn: 'Watch to Reveal 📺',
      loadingBtn: 'Visualizing...',
      laterBtn: 'Maybe later'
    },
    phraseScreen: {
      backLabel: 'Reflection',
      dailyRevelation: 'Daily Revelation',
      save: 'Save',
      share: 'Share',
      download: 'Download',
      continue: 'CONTINUE',
      author: '— The Inner Warrior',
      generating: 'Generating image...',
      shareError: 'Could not share image',
      downloaded: 'Image downloaded'
    },
    favorites: {
      title: 'Favorites',
      empty: 'You don\'t have any saved phrases yet.',
      emptyHint: 'Explore the modules and save your favorite reflections.'
    },
    settings: {
      title: 'Settings',
      notifications: 'Notifications',
      notificationsDesc: 'Daily reminders',
      language: 'Language',
      credits: 'Credits',
      creditsDesc: 'MindSetUp v1.0',
      reset: 'Reset Progress',
      resetDesc: 'Back to 0 Tokens',
      langModal: {
        title: 'Select your Language',
        cancel: 'Cancel'
      },
      resetModal: {
        title: 'Are you sure?',
        desc: 'This action will reset your Wisdom Tokens to 0 and cannot be undone.',
        cancel: 'Cancel',
        confirm: 'Reset'
      }
    }
  },
  pt: {
    navbar: {
      home: 'Início',
      favorites: 'Favoritos',
      settings: 'Configurações'
    },
    modules: {
      tiburon: { title: 'Tubarão', desc: 'Mentalidade de ataque constante e resiliência implacável.' },
      estoicismo: { title: 'Estoicismo', desc: 'Controle o que você pode. Ignore o resto.' },
      amor: { title: 'Amor', desc: 'Empatia radical e conexão humana como motor.' },
      reto21: { title: '21 Dias', desc: 'Protocolo de transformação de hábitos.' }
    },
    dashboard: {
      greeting: 'Olá, eu sou',
      mindMotor: 'SUA MENTE É O',
      motor: 'MOTOR',
      calibrate: 'Calibre seu foco. Selecione sua dose de sabedoria para hoje.'
    },
    dailyRevelation: {
      label: 'Revelação Diária',
      saved: 'Salvo',
      save: 'Salvar',
      reflect: 'REFLETIR'
    },
    badges: {
      premium: 'Premium',
      active: 'Ativo',
      dayProgress: 'Dia 14/21'
    },
    footers: {
      minutes: '12 MINUTOS',
      continueSession: 'CONTINUAR SESSÃO',
      highEnergy: 'ALTA ENERGIA',
      startToday: 'COMEÇAR HOJE'
    },
    adModal: {
      lockedBadge: 'Módulo Bloqueado',
      title: 'Desbloquear',
      description: 'Acesse agora as técnicas mestras de concentração e reprogramação mental.',
      unlockBtn: 'Assistir para Revelar 📺',
      loadingBtn: 'Visualizando...',
      laterBtn: 'Talvez mais tarde'
    },
    phraseScreen: {
      backLabel: 'Reflexão',
      dailyRevelation: 'Revelação Diária',
      save: 'Salvar',
      share: 'Compartilhar',
      download: 'Baixar',
      continue: 'CONTINUAR',
      author: '— O Guerreiro Interior',
      generating: 'Gerando imagem...',
      shareError: 'Não foi possível compartilhar a imagem',
      downloaded: 'Imagem baixada'
    },
    favorites: {
      title: 'Favoritos',
      empty: 'Você não tem frases salvas ainda.',
      emptyHint: 'Explore os módulos e salve suas reflexões favoritas.'
    },
    settings: {
      title: 'Configurações',
      notifications: 'Notificações',
      notificationsDesc: 'Lembretes diários',
      language: 'Idioma',
      credits: 'Créditos',
      creditsDesc: 'MindSetUp v1.0',
      reset: 'Reiniciar Progresso',
      resetDesc: 'Voltar a 0 Tokens',
      langModal: {
        title: 'Selecione seu Idioma',
        cancel: 'Cancelar'
      },
      resetModal: {
        title: 'Tem certeza?',
        desc: 'Esta ação resetará seus Tokens de Sabedoria para 0 e não pode ser desfeita.',
        cancel: 'Cancelar',
        confirm: 'Reiniciar'
      }
    }
  },
  it: {
    navbar: {
      home: 'Inizio',
      favorites: 'Preferiti',
      settings: 'Impostazioni'
    },
    modules: {
      tiburon: { title: 'Squalo', desc: 'Mentalità di attacco costante e resilienza implacabile.' },
      estoicismo: { title: 'Stoicismo', desc: 'Controlla ciò che puoi. Ignora il resto.' },
      amor: { title: 'Amore', desc: 'Empatia radicale e connessione umana come motore.' },
      reto21: { title: '21 Giorni', desc: 'Protocollo di trasformazione delle abitudini.' }
    },
    dashboard: {
      greeting: 'Ciao, sono',
      mindMotor: 'LA TUA MENTE È IL',
      motor: 'MOTORE',
      calibrate: 'Calibra il tuo focus. Seleziona la tua dose di saggezza per oggi.'
    },
    dailyRevelation: {
      label: 'Rivelazione Quotidiana',
      saved: 'Salvato',
      save: 'Salva',
      reflect: 'RIFLETTI'
    },
    badges: {
      premium: 'Premium',
      active: 'Attivo',
      dayProgress: 'Giorno 14/21'
    },
    footers: {
      minutes: '12 MINUTI',
      continueSession: 'CONTINUA SESSIONE',
      highEnergy: 'ALTA ENERGIA',
      startToday: 'INIZIA OGGI'
    },
    adModal: {
      lockedBadge: 'Modulo Bloccato',
      title: 'Sblocca',
      description: 'Accedi ora alle tecniche maestre di concentrazione e riprogrammazione mentale.',
      unlockBtn: 'Guarda per Rivelare 📺',
      loadingBtn: 'Visualizzando...',
      laterBtn: 'Forse più tardi'
    },
    phraseScreen: {
      backLabel: 'Riflessione',
      dailyRevelation: 'Rivelazione Quotidiana',
      save: 'Salva',
      share: 'Condividi',
      download: 'Scarica',
      continue: 'CONTINUA',
      author: '— Il Guerriero Interiore',
      generating: 'Generazione immagine...',
      shareError: 'Impossibile condividere l\'immagine',
      downloaded: 'Immagine scaricata'
    },
    favorites: {
      title: 'Preferiti',
      empty: 'Non hai ancora frasi salvate.',
      emptyHint: 'Esplora i moduli e salva le tue riflessioni preferite.'
    },
    settings: {
      title: 'Impostazioni',
      notifications: 'Notifiche',
      notificationsDesc: 'Promemoria giornalieri',
      language: 'Lingua',
      credits: 'Crediti',
      creditsDesc: 'MindSetUp v1.0',
      reset: 'Ripristina Progressi',
      resetDesc: 'Torna a 0 Token',
      langModal: {
        title: 'Seleziona la tua Lingua',
        cancel: 'Annulla'
      },
      resetModal: {
        title: 'Sei sicuro?',
        desc: 'Questa azione resetterà i tuoi Token Saggezza a 0 e non può essere annullata.',
        cancel: 'Annulla',
        confirm: 'Ripristina'
      }
    }
  }
};

// Mapeo de nombre de idioma (Settings) → código de idioma (translations)
export const langNameToCode: Record<string, string> = {
  'Español': 'es',
  'Inglés': 'en',
  'Portugués': 'pt',
  'Italiano': 'it'
};

// Helper para obtener traducciones del idioma actual
export function getTranslations(language: string): Record<string, any> {
  const code = langNameToCode[language] || 'es';
  return uiTranslations[code] || uiTranslations['es'];
}
