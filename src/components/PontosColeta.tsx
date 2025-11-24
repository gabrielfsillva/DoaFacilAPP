import { ArrowLeft, MapPin, Clock, Phone, Navigation } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { useState } from 'react';
import { FazerDoacao } from './FazerDoacao';

interface PontosColetaProps {
  onBack: () => void;
}

const pontosColeta = [
  {
    id: 1,
    nome: 'Asilo São José',
    endereco: 'Rua das Alamedas, 123',
    horario: 'Segunda a Sexta: 8h às 17h',
    telefone: '(11) 3456-7890',
    descricao: 'Instituição dedicada ao cuidado de idosos, oferecendo moradia, alimentação e assistência médica.',
    itensNecessarios: ['Fraldas Geriátricas', 'Alimentos', 'Produtos de Higiene', 'Roupas de Cama'],
  },
  {
    id: 2,
    nome: 'Orfanato Esperança',
    endereco: 'Av. Atlântica, 456',
    horario: 'Segunda a Sábado: 9h às 18h',
    telefone: '(11) 3456-7891',
    descricao: 'Casa de acolhimento para crianças e adolescentes em situação de vulnerabilidade social.',
    itensNecessarios: ['Roupas Infantis', 'Brinquedos', 'Material Escolar', 'Alimentos', 'Livros'],
  },
  {
    id: 3,
    nome: 'Lar dos Meninos',
    endereco: 'Rua da Alegria, 789',
    horario: 'Segunda a Sexta: 8h às 18h | Sábado: 8h às 12h',
    telefone: '(11) 3456-7892',
    descricao: 'Organização que oferece educação, alimentação e atividades recreativas para crianças carentes.',
    itensNecessarios: ['Alimentos', 'Material Escolar', 'Roupas', 'Produtos de Limpeza', 'Água'],
  },
];

export function PontosColeta({ onBack }: PontosColetaProps) {
  const [instituicaoSelecionada, setInstituicaoSelecionada] = useState<number | null>(null);
  const [fazerDoacao, setFazerDoacao] = useState(false);

  const instituicao = pontosColeta.find(p => p.id === instituicaoSelecionada);

  if (fazerDoacao && instituicao) {
    return (
      <FazerDoacao 
        onBack={() => setFazerDoacao(false)} 
        instituicao={instituicao.nome}
      />
    );
  }

  if (instituicaoSelecionada && instituicao) {
    return (
      <div className="min-h-screen">
        <div className="bg-blue-600 text-white px-6 py-6 shadow-lg">
          <button onClick={() => setInstituicaoSelecionada(null)} className="mb-4">
            <ArrowLeft className="w-6 h-6" />
          </button>
          <h2>{instituicao.nome}</h2>
          <p className="text-blue-100 mt-2 flex items-center gap-1">
            <MapPin className="w-4 h-4" />
            {instituicao.endereco}
          </p>
        </div>

        <div className="px-6 py-8 max-w-4xl mx-auto space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Informações</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-gray-700">{instituicao.descricao}</p>
              
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-gray-600">
                  <Clock className="w-5 h-5 text-blue-600" />
                  <span>{instituicao.horario}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <Phone className="w-5 h-5 text-blue-600" />
                  <span>{instituicao.telefone}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Itens Necessários</CardTitle>
              <CardDescription>
                Estes são os itens que a instituição mais precisa no momento
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-3">
                {instituicao.itensNecessarios.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-2 p-3 bg-blue-50 rounded-lg border border-blue-200"
                  >
                    <div className="w-2 h-2 rounded-full bg-blue-600 flex-shrink-0"></div>
                    <span className="text-gray-700">{item}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Button 
            className="w-full h-14 bg-blue-600 hover:bg-blue-700" 
            size="lg"
            onClick={() => setFazerDoacao(true)}
          >
            Fazer Doação
          </Button>

          <p className="text-center text-gray-600 mt-6">
            Doações mais rápidas, claras e eficientes
          </p>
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
          <MapPin className="w-6 h-6" />
          Pontos de Coleta
        </h2>
        <p className="text-blue-100 mt-2">
          Encontre o local mais próximo para realizar sua doação
        </p>
      </div>

      <div className="px-6 py-8 max-w-4xl mx-auto">
        <div className="space-y-4">
          {pontosColeta.map((ponto) => (
            <Card 
              key={ponto.id} 
              className="hover:shadow-lg transition-shadow cursor-pointer"
              onClick={() => setInstituicaoSelecionada(ponto.id)}
            >
              <CardHeader>
                <CardTitle>{ponto.nome}</CardTitle>
                <CardDescription className="mt-1 flex items-center gap-1">
                  <MapPin className="w-4 h-4" />
                  {ponto.endereco}
                </CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>

        <p className="text-center text-gray-600 mt-8">
          Doações mais rápidas, claras e eficientes
        </p>
      </div>
    </div>
  );
}