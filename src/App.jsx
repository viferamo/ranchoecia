import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  Zap, 
  Wrench, 
  Leaf, 
  Paintbrush, 
  Settings, 
  Camera, 
  Shield, 
  Home,
  Star,
  MessageCircle,
  Menu,
  X,
  ArrowLeft,
  Search,
  Filter,
  Heart,
  Share,
  Calendar,
  User,
  Bell,
  ChevronRight,
  Plus
} from 'lucide-react';
import './App.css';

// Importar imagens
import logoVerde from './assets/logo-verde.png';
import bannerPt from './assets/rancho_cia_banner_pt_corrigido.png';
import servicoEletrica from './assets/servico-eletrica.webp';
import servicoHidraulica from './assets/servico-hidraulica.jpg';
import servicoJardinagem from './assets/servico-jardinagem.jpg';
import servicoPintura from './assets/servico-pintura.jpeg';
import servicoReparos from './assets/servico-reparos.png';
import servicoCameras from './assets/servico-cameras.jpg';
import servicoAlarmes from './assets/servico-alarmes.png';
import servicoAlugueis from './assets/servico-alugueis.jpeg';
import rancho1 from './assets/rancho-1.jpg';
import rancho2 from './assets/rancho-2.jpg';
import rancho3 from './assets/rancho-3.jpg';
import rancho4 from './assets/rancho-4.jpeg';

function App() {
  const [telaAtiva, setTelaAtiva] = useState('home'); // 'home', 'servicos', 'alugueis', 'perfil'
  const [servicoSelecionado, setServicoSelecionado] = useState(null);
  const [ranchoSelecionado, setRanchoSelecionado] = useState(null);
  const [pesquisa, setPesquisa] = useState('');
  const [favoritos, setFavoritos] = useState([]);

  const servicos = [
    {
      id: 'eletrica',
      titulo: 'Elétrica',
      descricao: 'Instalações elétricas, manutenção e reparos',
      icone: Zap,
      imagem: servicoEletrica,
      cor: 'bg-yellow-500',
      detalhes: [
        'Instalação de tomadas e interruptores',
        'Quadros elétricos e disjuntores',
        'Iluminação LED e decorativa',
        'Chuveiros e aquecedores elétricos',
        'Diagnóstico de problemas elétricos'
      ]
    },
    {
      id: 'hidraulica',
      titulo: 'Hidráulica',
      descricao: 'Instalação e reparo de sistemas hidráulicos',
      icone: Wrench,
      imagem: servicoHidraulica,
      cor: 'bg-blue-500',
      detalhes: [
        'Instalação de tubulações',
        'Reparo de vazamentos',
        'Desentupimentos',
        'Instalação de torneiras e registros',
        'Sistemas de irrigação'
      ]
    },
    {
      id: 'jardinagem',
      titulo: 'Jardinagem',
      descricao: 'Paisagismo e manutenção de áreas verdes',
      icone: Leaf,
      imagem: servicoJardinagem,
      cor: 'bg-green-500',
      detalhes: [
        'Paisagismo e design de jardins',
        'Plantio e manutenção de gramados',
        'Poda de árvores e arbustos',
        'Sistemas de irrigação automática',
        'Limpeza e conservação de áreas verdes'
      ]
    },
    {
      id: 'pintura',
      titulo: 'Pintura',
      descricao: 'Pintura residencial e comercial',
      icone: Paintbrush,
      imagem: servicoPintura,
      cor: 'bg-purple-500',
      detalhes: [
        'Pintura interna e externa',
        'Preparação de superfícies',
        'Texturas decorativas',
        'Pintura de portões e grades',
        'Consultoria em cores'
      ]
    },
    {
      id: 'reparos',
      titulo: 'Reparos',
      descricao: 'Manutenção geral e pequenos reparos',
      icone: Settings,
      imagem: servicoReparos,
      cor: 'bg-gray-500',
      detalhes: [
        'Reparos em portas e janelas',
        'Conserto de fechaduras',
        'Pequenos reparos estruturais',
        'Manutenção preventiva',
        'Serviços de marcenaria'
      ]
    },
    {
      id: 'cameras',
      titulo: 'Câmeras',
      descricao: 'Sistemas de segurança e monitoramento',
      icone: Camera,
      imagem: servicoCameras,
      cor: 'bg-red-500',
      detalhes: [
        'Câmeras de segurança HD/4K',
        'Sistemas de monitoramento remoto',
        'Instalação de DVR/NVR',
        'Configuração de aplicativos móveis',
        'Manutenção preventiva'
      ]
    },
    {
      id: 'alarmes',
      titulo: 'Alarmes',
      descricao: 'Sistemas de alarme e segurança',
      icone: Shield,
      imagem: servicoAlarmes,
      cor: 'bg-orange-500',
      detalhes: [
        'Alarmes residenciais e comerciais',
        'Sensores de movimento e abertura',
        'Centrais de monitoramento',
        'Sistemas sem fio',
        'Integração com aplicativos'
      ]
    },
    {
      id: 'alugueis',
      titulo: 'Aluguéis',
      descricao: 'Ranchos e propriedades para lazer',
      icone: Home,
      imagem: servicoAlugueis,
      cor: 'bg-green-600',
      detalhes: [
        'Ranchos para fins de semana',
        'Propriedades para eventos',
        'Casas de campo por temporada',
        'Estrutura completa de lazer',
        'Suporte durante a estadia'
      ]
    }
  ];

  const ranchosDisponiveis = [
    {
      id: 1,
      nome: 'Rancho Vista Verde',
      localizacao: 'Santa Fé do Sul - SP',
      preco: 'R$ 350/dia',
      capacidade: '8 pessoas',
      imagem: rancho1,
      comodidades: ['Piscina', 'Churrasqueira', 'Wi-Fi', 'Ar Condicionado', 'Cozinha Completa'],
      descricao: 'Rancho aconchegante com vista para a natureza, perfeito para relaxar com a família.',
      disponivel: true,
      avaliacao: 4.8,
      avaliacoes: 24
    },
    {
      id: 2,
      nome: 'Sítio Águas Claras',
      localizacao: 'Jales - SP',
      preco: 'R$ 280/dia',
      capacidade: '6 pessoas',
      imagem: rancho2,
      comodidades: ['Piscina', 'Campo de Futebol', 'Área Gourmet', 'Estacionamento'],
      descricao: 'Propriedade rural com ampla área verde e estrutura completa para eventos.',
      disponivel: true,
      avaliacao: 4.6,
      avaliacoes: 18
    },
    {
      id: 3,
      nome: 'Casa de Campo Serenidade',
      localizacao: 'Santa Fé do Sul - SP',
      preco: 'R$ 450/dia',
      capacidade: '12 pessoas',
      imagem: rancho3,
      comodidades: ['Piscina Aquecida', 'Sauna', 'Academia', 'Jardim', 'Sala de Jogos'],
      descricao: 'Casa de luxo no campo com todas as comodidades para uma estadia inesquecível.',
      disponivel: false,
      avaliacao: 4.9,
      avaliacoes: 31
    },
    {
      id: 4,
      nome: 'Chácara Bela Vista',
      localizacao: 'Jales - SP',
      preco: 'R$ 320/dia',
      capacidade: '10 pessoas',
      imagem: rancho4,
      comodidades: ['Piscina', 'Quadra Poliesportiva', 'Playground', 'Cozinha Gourmet'],
      descricao: 'Chácara familiar com excelente estrutura para lazer e descanso.',
      disponivel: true,
      avaliacao: 4.7,
      avaliacoes: 22
    }
  ];

  const toggleFavorito = (id) => {
    setFavoritos(prev => 
      prev.includes(id) 
        ? prev.filter(fav => fav !== id)
        : [...prev, id]
    );
  };

  const enviarWhatsApp = (mensagem) => {
    const whatsappUrl = `https://wa.me/5517992174138?text=${encodeURIComponent(mensagem)}`;
    window.open(whatsappUrl, '_blank');
  };

  // Tela Home
  const TelaHome = () => (
    <div className="pb-20">
      {/* Header */}
      <div className="bg-green-700 text-white p-4 rounded-b-3xl">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <img src={logoVerde} alt="Rancho & Cia" className="h-10 w-10 bg-white rounded-full p-1" />
            <div>
              <h1 className="text-lg font-bold">Rancho & Cia</h1>
              <p className="text-sm text-green-100">Tudo pro seu rancho!</p>
            </div>
          </div>
          <Button 
            variant="ghost" 
            size="sm" 
            className="text-white hover:bg-green-600"
            onClick={() => setTelaAtiva('perfil')}
          >
            <Bell className="h-5 w-5" />
          </Button>
        </div>
        
        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
          <Input
            placeholder="Buscar serviços..."
            value={pesquisa}
            onChange={(e) => setPesquisa(e.target.value)}
            className="pl-10 bg-white/10 border-white/20 text-white placeholder:text-green-100"
          />
        </div>
      </div>

      {/* Quick Actions */}
      <div className="p-4">
        <h2 className="text-lg font-semibold mb-3">Serviços Rápidos</h2>
        <div className="grid grid-cols-4 gap-3">
          {servicos.slice(0, 8).map((servico) => {
            const IconeServico = servico.icone;
            return (
              <button
                key={servico.id}
                onClick={() => {
                  setServicoSelecionado(servico);
                  setTelaAtiva('servico-detalhes');
                }}
                className="flex flex-col items-center p-3 bg-white rounded-xl shadow-sm border hover:shadow-md transition-shadow"
              >
                <div className={`p-2 rounded-lg ${servico.cor} text-white mb-2`}>
                  <IconeServico className="h-5 w-5" />
                </div>
                <span className="text-xs text-center font-medium">{servico.titulo}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Featured Ranchos */}
      <div className="p-4">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-semibold">Ranchos em Destaque</h2>
          <Button 
            variant="ghost" 
            size="sm"
            onClick={() => setTelaAtiva('alugueis')}
          >
            Ver todos
            <ChevronRight className="h-4 w-4 ml-1" />
          </Button>
        </div>
        
        <div className="flex space-x-4 overflow-x-auto pb-2">
          {ranchosDisponiveis.filter(r => r.disponivel).slice(0, 3).map((rancho) => (
            <Card 
              key={rancho.id} 
              className="min-w-[280px] cursor-pointer hover:shadow-lg transition-shadow"
              onClick={() => {
                setRanchoSelecionado(rancho);
                setTelaAtiva('rancho-detalhes');
              }}
            >
              <div className="relative">
                <img 
                  src={rancho.imagem} 
                  alt={rancho.nome}
                  className="w-full h-40 object-cover rounded-t-lg"
                />
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleFavorito(rancho.id);
                  }}
                  className="absolute top-2 right-2 p-2 bg-white/80 rounded-full"
                >
                  <Heart 
                    className={`h-4 w-4 ${
                      favoritos.includes(rancho.id) 
                        ? 'fill-red-500 text-red-500' 
                        : 'text-gray-600'
                    }`} 
                  />
                </button>
              </div>
              <CardContent className="p-3">
                <h3 className="font-semibold text-sm mb-1">{rancho.nome}</h3>
                <div className="flex items-center text-xs text-gray-600 mb-2">
                  <MapPin className="h-3 w-3 mr-1" />
                  {rancho.localizacao}
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-bold text-green-700">{rancho.preco}</span>
                  <div className="flex items-center">
                    <Star className="h-3 w-3 fill-yellow-400 text-yellow-400 mr-1" />
                    <span className="text-xs">{rancho.avaliacao}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Contact Button */}
      <div className="p-4">
        <Button 
          onClick={() => enviarWhatsApp('Olá! Gostaria de mais informações sobre os serviços da Rancho & Cia.')}
          className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl"
        >
          <MessageCircle className="mr-2 h-5 w-5" />
          Falar no WhatsApp
        </Button>
      </div>
    </div>
  );

  // Tela de Detalhes do Serviço
  const TelaServicoDetalhes = () => (
    <div className="pb-20">
      {/* Header */}
      <div className="bg-green-700 text-white p-4 flex items-center">
        <Button 
          variant="ghost" 
          size="sm" 
          className="text-white hover:bg-green-600 mr-3"
          onClick={() => setTelaAtiva('home')}
        >
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <h1 className="text-lg font-semibold">{servicoSelecionado?.titulo}</h1>
      </div>

      {servicoSelecionado && (
        <div>
          {/* Service Image */}
          <div className="relative">
            <img 
              src={servicoSelecionado.imagem} 
              alt={servicoSelecionado.titulo}
              className="w-full h-48 object-cover"
            />
            <div className="absolute inset-0 bg-black/20"></div>
          </div>

          {/* Service Info */}
          <div className="p-4">
            <div className="flex items-center mb-4">
              <div className={`p-3 rounded-lg ${servicoSelecionado.cor} text-white mr-3`}>
                <servicoSelecionado.icone className="h-6 w-6" />
              </div>
              <div>
                <h2 className="text-xl font-bold">{servicoSelecionado.titulo}</h2>
                <p className="text-gray-600">{servicoSelecionado.descricao}</p>
              </div>
            </div>

            {/* Service Details */}
            <Card className="mb-4">
              <CardHeader>
                <CardTitle className="text-lg">O que fazemos</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {servicoSelecionado.detalhes.map((detalhe, index) => (
                    <li key={index} className="flex items-start">
                      <div className="w-2 h-2 bg-green-600 rounded-full mr-3 mt-2"></div>
                      <span className="text-sm">{detalhe}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Action Buttons */}
            <div className="space-y-3">
              <Button 
                onClick={() => enviarWhatsApp(`Olá! Gostaria de solicitar um orçamento para o serviço de ${servicoSelecionado.titulo}.`)}
                className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl"
              >
                <MessageCircle className="mr-2 h-5 w-5" />
                Solicitar Orçamento
              </Button>
              
              <Button 
                variant="outline"
                onClick={() => enviarWhatsApp(`Olá! Tenho algumas dúvidas sobre o serviço de ${servicoSelecionado.titulo}. Podem me ajudar?`)}
                className="w-full border-green-600 text-green-600 hover:bg-green-50 py-3 rounded-xl"
              >
                <Phone className="mr-2 h-5 w-5" />
                Tirar Dúvidas
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );

  // Tela de Aluguéis
  const TelaAlugueis = () => (
    <div className="pb-20">
      {/* Header */}
      <div className="bg-green-700 text-white p-4">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-lg font-semibold">Ranchos para Aluguel</h1>
          <Button 
            variant="ghost" 
            size="sm" 
            className="text-white hover:bg-green-600"
          >
            <Filter className="h-5 w-5" />
          </Button>
        </div>
        
        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
          <Input
            placeholder="Buscar ranchos..."
            className="pl-10 bg-white/10 border-white/20 text-white placeholder:text-green-100"
          />
        </div>
      </div>

      {/* Ranchos List */}
      <div className="p-4 space-y-4">
        {ranchosDisponiveis.map((rancho) => (
          <Card 
            key={rancho.id} 
            className="cursor-pointer hover:shadow-lg transition-shadow"
            onClick={() => {
              setRanchoSelecionado(rancho);
              setTelaAtiva('rancho-detalhes');
            }}
          >
            <div className="flex">
              <div className="relative">
                <img 
                  src={rancho.imagem} 
                  alt={rancho.nome}
                  className="w-24 h-24 object-cover rounded-l-lg"
                />
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleFavorito(rancho.id);
                  }}
                  className="absolute top-1 right-1 p-1 bg-white/80 rounded-full"
                >
                  <Heart 
                    className={`h-3 w-3 ${
                      favoritos.includes(rancho.id) 
                        ? 'fill-red-500 text-red-500' 
                        : 'text-gray-600'
                    }`} 
                  />
                </button>
              </div>
              
              <div className="flex-1 p-3">
                <div className="flex items-start justify-between mb-1">
                  <h3 className="font-semibold text-sm">{rancho.nome}</h3>
                  <Badge 
                    variant={rancho.disponivel ? "default" : "secondary"}
                    className={`text-xs ${rancho.disponivel ? "bg-green-600" : "bg-gray-500"}`}
                  >
                    {rancho.disponivel ? "Disponível" : "Ocupado"}
                  </Badge>
                </div>
                
                <div className="flex items-center text-xs text-gray-600 mb-2">
                  <MapPin className="h-3 w-3 mr-1" />
                  {rancho.localizacao}
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="font-bold text-green-700 text-sm">{rancho.preco}</span>
                  <div className="flex items-center">
                    <Star className="h-3 w-3 fill-yellow-400 text-yellow-400 mr-1" />
                    <span className="text-xs">{rancho.avaliacao} ({rancho.avaliacoes})</span>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Add Rancho Button */}
      <div className="fixed bottom-24 right-4">
        <Button 
          onClick={() => enviarWhatsApp('Olá! Gostaria de cadastrar meu rancho para aluguel. Podem me ajudar?')}
          className="bg-green-600 hover:bg-green-700 text-white rounded-full p-4 shadow-lg"
        >
          <Plus className="h-6 w-6" />
        </Button>
      </div>
    </div>
  );

  // Tela de Detalhes do Rancho
  const TelaRanchoDetalhes = () => (
    <div className="pb-20">
      {/* Header */}
      <div className="relative">
        <img 
          src={ranchoSelecionado?.imagem} 
          alt={ranchoSelecionado?.nome}
          className="w-full h-64 object-cover"
        />
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
          <Button 
            variant="ghost" 
            size="sm" 
            className="text-white bg-black/20 hover:bg-black/40"
            onClick={() => setTelaAtiva('alugueis')}
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div className="flex space-x-2">
            <Button 
              variant="ghost" 
              size="sm" 
              className="text-white bg-black/20 hover:bg-black/40"
              onClick={() => toggleFavorito(ranchoSelecionado?.id)}
            >
              <Heart 
                className={`h-5 w-5 ${
                  favoritos.includes(ranchoSelecionado?.id) 
                    ? 'fill-red-500 text-red-500' 
                    : 'text-white'
                }`} 
              />
            </Button>
            <Button 
              variant="ghost" 
              size="sm" 
              className="text-white bg-black/20 hover:bg-black/40"
            >
              <Share className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>

      {ranchoSelecionado && (
        <div className="p-4">
          {/* Rancho Info */}
          <div className="mb-4">
            <div className="flex items-start justify-between mb-2">
              <div>
                <h1 className="text-xl font-bold">{ranchoSelecionado.nome}</h1>
                <div className="flex items-center text-gray-600 mb-1">
                  <MapPin className="h-4 w-4 mr-1" />
                  <span className="text-sm">{ranchoSelecionado.localizacao}</span>
                </div>
                <div className="flex items-center">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400 mr-1" />
                  <span className="text-sm">{ranchoSelecionado.avaliacao} ({ranchoSelecionado.avaliacoes} avaliações)</span>
                </div>
              </div>
              <Badge 
                variant={ranchoSelecionado.disponivel ? "default" : "secondary"}
                className={ranchoSelecionado.disponivel ? "bg-green-600" : "bg-gray-500"}
              >
                {ranchoSelecionado.disponivel ? "Disponível" : "Ocupado"}
              </Badge>
            </div>
            
            <p className="text-gray-700 mb-4">{ranchoSelecionado.descricao}</p>
            
            <div className="flex items-center justify-between mb-4">
              <div className="text-2xl font-bold text-green-700">{ranchoSelecionado.preco}</div>
              <div className="text-gray-600">{ranchoSelecionado.capacidade}</div>
            </div>
          </div>

          {/* Comodidades */}
          <Card className="mb-4">
            <CardHeader>
              <CardTitle className="text-lg">Comodidades</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-2">
                {ranchoSelecionado.comodidades.map((comodidade, index) => (
                  <div key={index} className="flex items-center">
                    <div className="w-2 h-2 bg-green-600 rounded-full mr-2"></div>
                    <span className="text-sm">{comodidade}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="space-y-3">
            {ranchoSelecionado.disponivel ? (
              <>
                <Button 
                  onClick={() => enviarWhatsApp(`Olá! Tenho interesse no ${ranchoSelecionado.nome} em ${ranchoSelecionado.localizacao}. Gostaria de mais informações sobre disponibilidade e reserva.`)}
                  className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl"
                >
                  <Calendar className="mr-2 h-5 w-5" />
                  Reservar Agora
                </Button>
                
                <Button 
                  variant="outline"
                  onClick={() => enviarWhatsApp(`Olá! Gostaria de mais informações sobre o ${ranchoSelecionado.nome}. Podem me ajudar?`)}
                  className="w-full border-green-600 text-green-600 hover:bg-green-50 py-3 rounded-xl"
                >
                  <MessageCircle className="mr-2 h-5 w-5" />
                  Mais Informações
                </Button>
              </>
            ) : (
              <Button 
                disabled
                className="w-full bg-gray-400 cursor-not-allowed py-3 rounded-xl"
              >
                Indisponível no momento
              </Button>
            )}
          </div>
        </div>
      )}
    </div>
  );

  // Tela de Perfil
  const TelaPerfil = () => (
    <div className="pb-20">
      {/* Header */}
      <div className="bg-green-700 text-white p-4">
        <div className="flex items-center justify-between">
          <h1 className="text-lg font-semibold">Perfil</h1>
          <Button 
            variant="ghost" 
            size="sm" 
            className="text-white hover:bg-green-600"
            onClick={() => setTelaAtiva('home')}
          >
            <X className="h-5 w-5" />
          </Button>
        </div>
      </div>

      {/* Profile Content */}
      <div className="p-4">
        <div className="text-center mb-6">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
            <User className="h-10 w-10 text-green-700" />
          </div>
          <h2 className="text-xl font-bold">Bem-vindo!</h2>
          <p className="text-gray-600">Rancho & Cia App</p>
        </div>

        {/* Menu Options */}
        <div className="space-y-2">
          <Card className="cursor-pointer hover:shadow-md transition-shadow">
            <CardContent className="p-4 flex items-center justify-between">
              <div className="flex items-center">
                <Heart className="h-5 w-5 text-red-500 mr-3" />
                <span>Favoritos ({favoritos.length})</span>
              </div>
              <ChevronRight className="h-5 w-5 text-gray-400" />
            </CardContent>
          </Card>

          <Card className="cursor-pointer hover:shadow-md transition-shadow">
            <CardContent className="p-4 flex items-center justify-between">
              <div className="flex items-center">
                <Calendar className="h-5 w-5 text-blue-500 mr-3" />
                <span>Minhas Reservas</span>
              </div>
              <ChevronRight className="h-5 w-5 text-gray-400" />
            </CardContent>
          </Card>

          <Card className="cursor-pointer hover:shadow-md transition-shadow">
            <CardContent className="p-4 flex items-center justify-between">
              <div className="flex items-center">
                <Bell className="h-5 w-5 text-yellow-500 mr-3" />
                <span>Notificações</span>
              </div>
              <ChevronRight className="h-5 w-5 text-gray-400" />
            </CardContent>
          </Card>

          <Card 
            className="cursor-pointer hover:shadow-md transition-shadow"
            onClick={() => enviarWhatsApp('Olá! Preciso de ajuda com o aplicativo da Rancho & Cia.')}
          >
            <CardContent className="p-4 flex items-center justify-between">
              <div className="flex items-center">
                <MessageCircle className="h-5 w-5 text-green-500 mr-3" />
                <span>Suporte</span>
              </div>
              <ChevronRight className="h-5 w-5 text-gray-400" />
            </CardContent>
          </Card>
        </div>

        {/* Contact Info */}
        <Card className="mt-6">
          <CardHeader>
            <CardTitle className="text-lg">Contato</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center">
              <Phone className="h-4 w-4 text-green-600 mr-2" />
              <span className="text-sm">(17) 99217-4138</span>
            </div>
            <div className="flex items-center">
              <MapPin className="h-4 w-4 text-green-600 mr-2" />
              <span className="text-sm">Santa Fé & Jales - SP</span>
            </div>
            <div className="flex items-center">
              <Clock className="h-4 w-4 text-green-600 mr-2" />
              <span className="text-sm">Segunda a Sábado: 8h às 18h</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );

  // Bottom Navigation
  const BottomNav = () => (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-4 py-2">
      <div className="flex justify-around">
        <button
          onClick={() => setTelaAtiva('home')}
          className={`flex flex-col items-center p-2 ${
            telaAtiva === 'home' ? 'text-green-600' : 'text-gray-400'
          }`}
        >
          <Home className="h-5 w-5" />
          <span className="text-xs mt-1">Início</span>
        </button>
        
        <button
          onClick={() => setTelaAtiva('servicos')}
          className={`flex flex-col items-center p-2 ${
            telaAtiva === 'servicos' ? 'text-green-600' : 'text-gray-400'
          }`}
        >
          <Settings className="h-5 w-5" />
          <span className="text-xs mt-1">Serviços</span>
        </button>
        
        <button
          onClick={() => setTelaAtiva('alugueis')}
          className={`flex flex-col items-center p-2 ${
            telaAtiva === 'alugueis' ? 'text-green-600' : 'text-gray-400'
          }`}
        >
          <Calendar className="h-5 w-5" />
          <span className="text-xs mt-1">Aluguéis</span>
        </button>
        
        <button
          onClick={() => setTelaAtiva('perfil')}
          className={`flex flex-col items-center p-2 ${
            telaAtiva === 'perfil' ? 'text-green-600' : 'text-gray-400'
          }`}
        >
          <User className="h-5 w-5" />
          <span className="text-xs mt-1">Perfil</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Render tela ativa */}
      {telaAtiva === 'home' && <TelaHome />}
      {telaAtiva === 'servico-detalhes' && <TelaServicoDetalhes />}
      {telaAtiva === 'alugueis' && <TelaAlugueis />}
      {telaAtiva === 'rancho-detalhes' && <TelaRanchoDetalhes />}
      {telaAtiva === 'perfil' && <TelaPerfil />}
      
      {/* Bottom Navigation */}
      <BottomNav />
    </div>
  );
}

export default App;
