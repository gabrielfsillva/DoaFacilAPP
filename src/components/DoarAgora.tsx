import { ArrowLeft, Heart, Shirt, Book, Utensils, Home, Gamepad2, CheckCircle } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { useState } from 'react';

interface DoarAgoraProps {
  onBack: () => void;
}

const categorias = [
  { id: 'roupas', nome: 'Roupas', icon: Shirt, cor: 'bg-purple-100 text-purple-600' },
  { id: 'alimentos', nome: 'Alimentos', icon: Utensils, cor: 'bg-green-100 text-green-600' },
  { id: 'livros', nome: 'Livros', icon: Book, cor: 'bg-blue-100 text-blue-600' },
  { id: 'moveis', nome: 'Móveis', icon: Home, cor: 'bg-orange-100 text-orange-600' },
  { id: 'brinquedos', nome: 'Brinquedos', icon: Gamepad2, cor: 'bg-pink-100 text-pink-600' },
];

const instituicoes = [
  { id: 1, nome: 'Asilo São José' },
  { id: 2, nome: 'Orfanato Esperança' },
  { id: 3, nome: 'Lar dos Meninos' },
];

export function DoarAgora({ onBack }: DoarAgoraProps) {
  const [categoriaSelecionada, setCategoriaSelecionada] = useState<string | null>(null);
  const [descricao, setDescricao] = useState('');
  const [quantidade, setQuantidade] = useState('');
  const [condicao, setCondicao] = useState('Novo');
  const [instituicaoSelecionada, setInstituicaoSelecionada] = useState<number | null>(null);
  const [enviado, setEnviado] = useState(false);

  const handleConfirmar = () => {
    if (descricao.trim() && quantidade && instituicaoSelecionada) {
      setEnviado(true);
    }
  };

  const instituicaoNome = instituicoes.find(i => i.id === instituicaoSelecionada)?.nome;

  if (enviado) {
    return (
      <div className="min-h-screen">
        <div className="bg-blue-600 text-white px-6 py-6 shadow-lg">
          <button onClick={onBack} className="mb-4">
            <ArrowLeft className="w-6 h-6" />
          </button>
          <h2 className="flex items-center gap-2">
            <Heart className="w-6 h-6" />
            Doar Agora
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
                  Sua doação foi enviada com sucesso para {instituicaoNome}.
                </p>
                <p className="text-gray-600">
                  Muito obrigado pela sua generosidade! Sua doação fará a diferença na vida de muitas pessoas.
                </p>
              </div>

              <Button 
                className="w-full bg-blue-600 hover:bg-blue-700"
                onClick={onBack}
              >
                Voltar para Início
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
          Doar Agora
        </h2>
        <p className="text-blue-100 mt-2">
          Selecione a categoria da sua doação
        </p>
      </div>

      <div className="px-6 py-8 max-w-4xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
          {categorias.map((categoria) => {
            const Icon = categoria.icon;
            return (
              <Card
                key={categoria.id}
                className={`cursor-pointer transition-all hover:shadow-lg ${
                  categoriaSelecionada === categoria.id ? 'ring-2 ring-blue-600' : ''
                }`}
                onClick={() => setCategoriaSelecionada(categoria.id)}
              >
                <CardContent className="p-6 flex flex-col items-center justify-center text-center space-y-2">
                  <div className={`w-16 h-16 rounded-full ${categoria.cor} flex items-center justify-center`}>
                    <Icon className="w-8 h-8" />
                  </div>
                  <p>{categoria.nome}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {categoriaSelecionada && (
          <Card>
            <CardHeader>
              <CardTitle>Informações da Doação</CardTitle>
              <CardDescription>
                Preencha os detalhes sobre o item que você deseja doar
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="block mb-2">Descrição do item</label>
                <textarea
                  className="w-full border border-gray-300 rounded-lg p-3 min-h-24"
                  placeholder="Ex: Roupas infantis em bom estado, tamanho 4-6 anos"
                  value={descricao}
                  onChange={(e) => setDescricao(e.target.value)}
                />
              </div>
              <div>
                <label className="block mb-2">Quantidade</label>
                <input
                  type="number"
                  className="w-full border border-gray-300 rounded-lg p-3"
                  placeholder="1"
                  min="1"
                  value={quantidade}
                  onChange={(e) => setQuantidade(e.target.value)}
                />
              </div>
              <div>
                <label className="block mb-2">Condição</label>
                <select 
                  className="w-full border border-gray-300 rounded-lg p-3"
                  value={condicao}
                  onChange={(e) => setCondicao(e.target.value)}
                >
                  <option>Novo</option>
                  <option>Seminovo</option>
                  <option>Usado em bom estado</option>
                </select>
              </div>
              
              <div>
                <label className="block mb-2">Instituição</label>
                <p className="text-gray-600 mb-3">Selecione para qual instituição deseja doar</p>
                <div className="space-y-2">
                  {instituicoes.map((instituicao) => (
                    <div
                      key={instituicao.id}
                      className={`p-4 border-2 rounded-lg cursor-pointer transition-all hover:border-blue-400 ${
                        instituicaoSelecionada === instituicao.id
                          ? 'border-blue-600 bg-blue-50'
                          : 'border-gray-300'
                      }`}
                      onClick={() => setInstituicaoSelecionada(instituicao.id)}
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                            instituicaoSelecionada === instituicao.id
                              ? 'border-blue-600 bg-blue-600'
                              : 'border-gray-300'
                          }`}
                        >
                          {instituicaoSelecionada === instituicao.id && (
                            <div className="w-2 h-2 rounded-full bg-white"></div>
                          )}
                        </div>
                        <span className={instituicaoSelecionada === instituicao.id ? 'text-blue-600' : 'text-gray-700'}>
                          {instituicao.nome}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <Button 
                className="w-full bg-blue-600 hover:bg-blue-700"
                onClick={handleConfirmar}
              >
                Confirmar Doação
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}