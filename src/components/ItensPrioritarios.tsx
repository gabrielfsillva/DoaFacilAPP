import { ArrowLeft, Package, Shirt, Utensils, SprayCan, Droplets, Sparkles } from 'lucide-react';
import { Card, CardContent } from './ui/card';

interface ItensPrioritariosProps {
  onBack: () => void;
}

const itensPrioritarios = [
  {
    id: 1,
    nome: 'Roupas',
    icon: Shirt,
    cor: 'bg-purple-100 text-purple-600',
  },
  {
    id: 2,
    nome: 'Alimentos',
    icon: Utensils,
    cor: 'bg-green-100 text-green-600',
  },
  {
    id: 3,
    nome: 'Produtos de Higiene',
    icon: Sparkles,
    cor: 'bg-blue-100 text-blue-600',
  },
  {
    id: 4,
    nome: 'Materiais de Limpeza',
    icon: SprayCan,
    cor: 'bg-orange-100 text-orange-600',
  },
  {
    id: 5,
    nome: 'Água',
    icon: Droplets,
    cor: 'bg-cyan-100 text-cyan-600',
  },
];

export function ItensPrioritarios({ onBack }: ItensPrioritariosProps) {
  return (
    <div className="min-h-screen">
      <div className="bg-blue-600 text-white px-6 py-6 shadow-lg">
        <button onClick={onBack} className="mb-4">
          <ArrowLeft className="w-6 h-6" />
        </button>
        <h2 className="flex items-center gap-2">
          <Package className="w-6 h-6" />
          Itens Prioritários
        </h2>
        <p className="text-blue-100 mt-2">
          Veja o que mais precisamos receber
        </p>
      </div>

      <div className="px-6 py-8 max-w-4xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
          {itensPrioritarios.map((item) => {
            const Icon = item.icon;
            return (
              <Card key={item.id} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6 flex flex-col items-center justify-center text-center space-y-3">
                  <div className={`w-16 h-16 rounded-full ${item.cor} flex items-center justify-center`}>
                    <Icon className="w-8 h-8" />
                  </div>
                  <p>{item.nome}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <p className="text-center text-gray-600 mt-8">
          Doações mais rápidas, claras e eficientes
        </p>
      </div>
    </div>
  );
}