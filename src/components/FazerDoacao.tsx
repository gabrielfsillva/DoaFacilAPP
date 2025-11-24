import { ArrowLeft, Heart, CheckCircle } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { useState } from 'react';

interface FazerDoacaoProps {
  onBack: () => void;
  instituicao: string;
}

export function FazerDoacao({ onBack, instituicao }: FazerDoacaoProps) {
  const [item, setItem] = useState('');
  const [enviado, setEnviado] = useState(false);

  const handleEnviar = () => {
    if (item.trim()) {
      setEnviado(true);
    }
  };

  if (enviado) {
    return (
      <div className="min-h-screen">
        <div className="bg-blue-600 text-white px-6 py-6 shadow-lg">
          <button onClick={onBack} className="mb-4">
            <ArrowLeft className="w-6 h-6" />
          </button>
          <h2 className="flex items-center gap-2">
            <Heart className="w-6 h-6" />
            Fazer Doação
          </h2>
        </div>

        <div className="px-6 py-8 max-w-4xl mx-auto flex items-center justify-center min-h-[60vh]">
          <Card className="w-full">
            <CardContent className="p-8 text-center space-y-6">
              <div className="flex justify-center">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center">
                  <CheckCircle className="w-12 h-12 text-green-600" />
                </div>
              </div>
              
              <div className="space-y-3">
                <h3 className="text-green-600">Doação Confirmada!</h3>
                <p className="text-gray-700">
                  O item "{item}" foi enviado com sucesso para {instituicao}.
                </p>
                <p className="text-gray-600">
                  Muito obrigado pela sua generosidade! Sua doação fará a diferença na vida de muitas pessoas.
                </p>
              </div>

              <Button 
                className="w-full bg-blue-600 hover:bg-blue-700"
                onClick={onBack}
              >
                Voltar
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <div className="bg-blue-600 text-white px-6 py-6 shadow-lg">
        <button onClick={onBack} className="mb-4">
          <ArrowLeft className="w-6 h-6" />
        </button>
        <h2 className="flex items-center gap-2">
          <Heart className="w-6 h-6" />
          Fazer Doação
        </h2>
        <p className="text-blue-100 mt-2">
          {instituicao}
        </p>
      </div>

      <div className="px-6 py-8 max-w-4xl mx-auto">
        <Card>
          <CardHeader>
            <CardTitle>Informe o item que deseja doar</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <input
                type="text"
                value={item}
                onChange={(e) => setItem(e.target.value)}
                placeholder="digite o nome do item"
                className="w-full border border-gray-300 rounded-lg p-3"
              />
            </div>

            <Button 
              className="w-full h-12 bg-blue-600 hover:bg-blue-700"
              onClick={handleEnviar}
            >
              Enviar
            </Button>

            <p className="text-center text-gray-600">
              A doação será enviada para nossa base de dados.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}