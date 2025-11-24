import { useState } from 'react';
import { Home } from './components/Home';
import { DoarAgora } from './components/DoarAgora';
import { ItensPrioritarios } from './components/ItensPrioritarios';
import { PontosColeta } from './components/PontosColeta';

type Screen = 'home' | 'doar' | 'itens' | 'pontos';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('home');

  const renderScreen = () => {
    switch (currentScreen) {
      case 'home':
        return <Home onNavigate={setCurrentScreen} />;
      case 'doar':
        return <DoarAgora onBack={() => setCurrentScreen('home')} />;
      case 'itens':
        return <ItensPrioritarios onBack={() => setCurrentScreen('home')} />;
      case 'pontos':
        return <PontosColeta onBack={() => setCurrentScreen('home')} />;
      default:
        return <Home onNavigate={setCurrentScreen} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {renderScreen()}
    </div>
  );
}
