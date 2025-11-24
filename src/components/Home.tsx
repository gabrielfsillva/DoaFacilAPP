import { Heart, Package, MapPin } from 'lucide-react';
import { Button } from './ui/button';

type Screen = 'home' | 'doar' | 'itens' | 'pontos';

interface HomeProps {
  onNavigate: (screen: Screen) => void;
}

export function Home({ onNavigate }: HomeProps) {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-6 py-12 bg-gradient-to-b from-blue-900 to-blue-950">
      <div className="max-w-md w-full space-y-8">
        {/* Logo e Nome do App */}
        <div className="text-center space-y-4">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-white/10 rounded-full shadow-lg">
            <Heart className="w-10 h-10 text-white" />
          </div>
          <div>
            <h1 className="text-white text-5xl">DoaFácil</h1>
            <p className="text-white/90 mt-2">
              conectando você a quem mais precisa
            </p>
          </div>
        </div>

        {/* Botões Principais */}
        <div className="space-y-4">
          <Button
            onClick={() => onNavigate('doar')}
            className="w-full h-16 bg-blue-600 hover:bg-blue-700 text-white shadow-lg"
            size="lg"
          >
            <Heart className="w-5 h-5 mr-2" />
            Doar Agora
          </Button>

          <Button
            onClick={() => onNavigate('itens')}
            className="w-full h-16 bg-white hover:bg-gray-50 text-blue-600 border-2 border-blue-600 shadow-lg"
            variant="outline"
            size="lg"
          >
            <Package className="w-5 h-5 mr-2" />
            Itens Prioritários
          </Button>

          <Button
            onClick={() => onNavigate('pontos')}
            className="w-full h-16 bg-white hover:bg-gray-50 text-blue-600 border-2 border-blue-600 shadow-lg"
            variant="outline"
            size="lg"
          >
            <MapPin className="w-5 h-5 mr-2" />
            Pontos de Coleta
          </Button>
        </div>

        {/* Slogan */}
        <p className="text-center text-white/80 pt-4">
          Doações mais rápidas, claras e eficientes
        </p>
      </div>
    </div>
  );
}