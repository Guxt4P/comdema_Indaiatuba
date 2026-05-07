import React, { useState, useEffect } from 'react';
import { 
  Megaphone, 
  Newspaper, 
  GraduationCap, 
  TreeDeciduous, 
  Calendar, 
  Users, 
  Camera, 
  ChevronRight, 
  Menu, 
  Bell, 
  Monitor, 
  CalendarDays,
  ArrowLeft,
  Send,
  ThumbsUp,
  MessageSquare,
  Share2,
  MapPin,
  Home,
  Plus
} from 'lucide-react';

// --- Componentes de UI Auxiliares ---

const Card = ({ icon: Icon, title, color, onClick }) => (
  <button 
    onClick={onClick}
    className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex flex-col items-center justify-center gap-3 hover:shadow-md transition-all active:scale-95 text-center h-32 group"
    style={{ borderBottom: `4px solid ${color}` }}
  >
    <div className="p-2.5 rounded-2xl transition-transform group-hover:scale-110" style={{ backgroundColor: `${color}10` }}>
      <Icon size={32} style={{ color: color }} />
    </div>
    <span className="text-sm font-bold text-gray-700 leading-tight tracking-tight">{title}</span>
  </button>
);

const Header = () => (
  <div className="bg-white/80 backdrop-blur-md border-b border-gray-100 p-4 sticky top-0 z-50">
    <div className="flex justify-between items-center max-w-2xl mx-auto">
      <button className="p-2 text-gray-600 hover:bg-gray-100 rounded-full transition-colors"><Menu size={24} /></button>
      <div className="flex items-center gap-2">
        <div className="h-10 w-10 flex items-center justify-center">
           <svg viewBox="0 0 100 100" className="w-10 h-10 shadow-sm rounded-lg overflow-hidden">
              <rect x="0" y="0" width="100" height="100" fill="#e11d48" />
              <path d="M50 20 L85 80 L15 80 Z" fill="white" />
           </svg>
        </div>
        <div className="flex flex-col items-start leading-none">
          <span className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Portal</span>
          <span className="text-xl font-black text-blue-950 tracking-tighter">COMDEMA</span>
        </div>
      </div>
      <div className="flex gap-1.5">
        <div className="bg-green-600 p-2.5 rounded-xl text-white shadow-lg shadow-green-100 cursor-pointer active:scale-90 transition-all"><Monitor size={18} /></div>
        <div className="bg-blue-600 p-2.5 rounded-xl text-white shadow-lg shadow-blue-100 cursor-pointer active:scale-90 transition-all"><CalendarDays size={18} /></div>
        <div className="relative bg-gray-50 p-2.5 rounded-xl text-gray-400 cursor-pointer active:scale-90 transition-all border border-gray-100">
          <Bell size={18} />
          <span className="absolute top-2 right-2 bg-red-600 w-2 h-2 rounded-full border-2 border-white"></span>
        </div>
      </div>
    </div>
  </div>
);

// --- Telas Principais ---

const HomeView = ({ onNavigate }) => (
  <div className="p-4 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-10">
    <div className="mb-6 px-2">
      <p className="text-sm font-bold text-blue-600/60 uppercase tracking-widest mb-1">Indaiatuba sustentável</p>
      <h1 className="text-3xl font-light text-gray-900 leading-tight">Olá, <span className="font-bold">Cidadão</span></h1>
    </div>

    <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
      <Card icon={Megaphone} title="Denunciar" color="#e11d48" onClick={() => onNavigate('denuncia')} />
      <Card icon={Newspaper} title="Comunicação" color="#2563eb" onClick={() => onNavigate('comunicacao')} />
      <Card icon={GraduationCap} title="Educação Ambiental" color="#059669" onClick={() => onNavigate('educacao')} />
      <Card icon={TreeDeciduous} title="Árvores e Pragas" color="#d97706" onClick={() => onNavigate('arvores')} />
      <Card icon={Calendar} title="Eventos" color="#7c3aed" onClick={() => onNavigate('eventos')} />
      <Card icon={Users} title="Ser Voluntário" color="#0891b2" onClick={() => onNavigate('voluntario')} />
    </div>

    <div className="bg-gradient-to-br from-green-50 to-white rounded-3xl border border-green-100 overflow-hidden shadow-sm relative group">
      <div className="absolute right-0 top-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
        <TreeDeciduous size={100} />
      </div>
      <div className="bg-green-600 px-4 py-1.5 text-white inline-block rounded-br-2xl shadow-sm">
        <span className="font-black uppercase text-[10px] tracking-widest">Destaque do Mês</span>
      </div>
      <div className="p-5">
        <h3 className="text-xl font-black text-gray-800 mb-2">Plantio no Parque Ecológico</h3>
        <p className="text-sm text-gray-500 mb-6 leading-relaxed">Junte-se ao COMDEMA para o maior mutirão de reflorestamento urbano da história de Indaiatuba.</p>
        <button className="w-full bg-white border border-gray-200 rounded-2xl p-4 flex justify-between items-center hover:bg-gray-50 transition-colors shadow-sm">
          <span className="font-bold text-gray-700">Ver cronograma completo</span>
          <ChevronRight size={20} className="text-green-600" />
        </button>
      </div>
    </div>
  </div>
);

const DenunciaView = ({ onBack }) => {
  const [denuncias, setDenuncias] = useState([
    { id: 1, user: 'Maria Oliveira', local: 'Parque Ecológico', categoria: 'Poda Drástica', descricao: 'Árvore centenária sendo cortada sem autorização na área de lazer.', likes: 45, comments: 8, status: 'Em Fiscalização' },
    { id: 2, user: 'João Silva', local: 'Jardim Morada do Sol', categoria: 'Descarte Irregular', descricao: 'Entulho jogado na margem do Rio Jundiaí próximo à ponte.', likes: 12, comments: 3, status: 'Em análise' },
  ]);

  const [newDenuncia, setNewDenuncia] = useState({ categoria: '', descricao: '', local: '' });
  const [showShareMsg, setShowShareMsg] = useState(false);

  const handlePost = () => {
    if (!newDenuncia.descricao || !newDenuncia.local) return;
    const item = {
      id: Date.now(),
      user: 'Você (Anônimo)',
      local: newDenuncia.local,
      categoria: newDenuncia.categoria || 'Outros',
      descricao: newDenuncia.descricao,
      likes: 0,
      comments: 0,
      status: 'Recebido'
    };
    setDenuncias([item, ...denuncias]);
    setNewDenuncia({ categoria: '', descricao: '', local: '' });
  };

  const handleLike = (id) => {
    setDenuncias(prev => prev.map(d => d.id === id ? { ...d, likes: d.likes + 1 } : d));
  };

  const handleShare = () => {
    setShowShareMsg(true);
    setTimeout(() => setShowShareMsg(false), 3000);
  };

  const sortedDenuncias = [...denuncias].sort((a, b) => b.likes - a.likes);

  return (
    <div className="min-h-screen bg-gray-50 pb-32">
      <div className="bg-white/80 backdrop-blur-md p-4 flex items-center gap-4 border-b sticky top-[73px] z-40">
        <button onClick={onBack} className="p-2 hover:bg-gray-100 rounded-full transition-colors"><ArrowLeft size={20} /></button>
        <h2 className="text-xl font-black text-gray-800 tracking-tight">Voz do Cidadão</h2>
      </div>

      {showShareMsg && (
        <div className="fixed top-24 left-1/2 -translate-x-1/2 bg-gray-900 text-white px-6 py-2.5 rounded-full text-xs font-black z-50 shadow-2xl animate-in fade-in zoom-in slide-in-from-top-4">
          LINK COPIADO PARA COMPARTILHAR! 🚀
        </div>
      )}

      <div className="p-4 max-w-2xl mx-auto space-y-8">
        {/* Formulário Novo */}
        <div className="bg-white p-6 rounded-[2.5rem] shadow-xl shadow-red-100/40 border border-red-50 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-red-50 rounded-full -mr-16 -mt-16 opacity-50"></div>
          
          <h3 className="text-lg font-black text-gray-800 mb-6 flex items-center gap-2">
            <Plus className="text-red-600" /> Nova Denúncia
          </h3>

          <div className="space-y-4 relative z-10">
            <div className="flex gap-4">
              <button className="bg-red-50 w-24 h-24 rounded-3xl flex flex-col items-center justify-center text-red-600 hover:bg-red-100 transition-colors shrink-0 border-2 border-dashed border-red-200 group">
                <Camera size={28} className="group-hover:scale-110 transition-transform" />
                <span className="text-[10px] font-black mt-2">ANEXAR</span>
              </button>
              
              <div className="flex-1 space-y-3">
                <div className="relative group">
                  <MapPin size={16} className="absolute left-3.5 top-3.5 text-gray-400 group-focus-within:text-red-500 transition-colors" />
                  <input 
                    type="text"
                    placeholder="Onde está acontecendo?"
                    className="w-full bg-gray-50 border border-gray-100 rounded-2xl p-3 pl-11 text-sm outline-none focus:bg-white focus:ring-4 focus:ring-red-500/5 focus:border-red-200 transition-all"
                    value={newDenuncia.local}
                    onChange={(e) => setNewDenuncia({...newDenuncia, local: e.target.value})}
                  />
                </div>

                <select 
                  className="w-full bg-gray-50 border border-gray-100 rounded-2xl p-3 text-sm outline-none focus:bg-white focus:ring-4 focus:ring-red-500/5 focus:border-red-200 transition-all appearance-none"
                  value={newDenuncia.categoria}
                  onChange={(e) => setNewDenuncia({...newDenuncia, categoria: e.target.value})}
                >
                  <option value="">Selecione o tipo de ocorrência</option>
                  <option>Descarte Irregular de Lixo</option>
                  <option>Queimadas Urbanas</option>
                  <option>Poda ou Corte Drástico</option>
                  <option>Maus tratos a Animais</option>
                  <option>Poluição de Rios/Córregos</option>
                  <option>Outros (Descreva abaixo)</option>
                </select>
              </div>
            </div>

            <textarea 
              placeholder="Descreva detalhes que ajudem a fiscalização..."
              className="w-full bg-gray-50 border border-gray-100 rounded-2xl p-4 text-sm h-28 resize-none outline-none focus:bg-white focus:ring-4 focus:ring-red-500/5 focus:border-red-200 transition-all"
              value={newDenuncia.descricao}
              onChange={(e) => setNewDenuncia({...newDenuncia, descricao: e.target.value})}
            ></textarea>

            <button 
              onClick={handlePost}
              disabled={!newDenuncia.descricao || !newDenuncia.local}
              className={`w-full py-4 rounded-[1.5rem] font-black text-white shadow-lg transition-all flex items-center justify-center gap-3 ${(!newDenuncia.descricao || !newDenuncia.local) ? 'bg-gray-200 cursor-not-allowed shadow-none' : 'bg-red-600 hover:bg-red-700 shadow-red-200 active:scale-95'}`}
            >
              <Send size={20} /> ENVIAR PARA O CONSELHO
            </button>
          </div>
        </div>

        {/* Feed Destaques */}
        <div>
          <div className="flex justify-between items-center mb-6 px-2">
            <div>
              <h3 className="font-black text-gray-900 text-lg tracking-tight">Denúncias Ativas</h3>
              <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Ordenado por relevância popular</p>
            </div>
            <div className="bg-gray-100 p-2 rounded-lg"><Megaphone size={16} className="text-gray-400" /></div>
          </div>
          
          <div className="space-y-6">
            {sortedDenuncias.map(d => (
              <div key={d.id} className="bg-white rounded-[2rem] border border-gray-100 shadow-sm hover:shadow-md transition-shadow overflow-hidden group">
                <div className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center font-bold text-gray-400 border border-gray-100">
                        {d.user[0]}
                      </div>
                      <div>
                        <p className="font-black text-gray-800 text-sm">{d.user}</p>
                        <div className="flex items-center gap-1 text-[11px] text-gray-400 font-bold">
                          <MapPin size={10} className="text-red-400" /> {d.local}
                        </div>
                      </div>
                    </div>
                    <span className="text-[10px] font-black text-blue-600 bg-blue-50 px-3 py-1.5 rounded-full uppercase border border-blue-100">
                      {d.status}
                    </span>
                  </div>
                  
                  <div className="inline-block text-[10px] bg-red-50 text-red-600 font-black px-3 py-1 rounded-lg uppercase mb-4 tracking-wider">
                    {d.categoria}
                  </div>
                  
                  <p className="text-gray-600 text-sm mb-6 leading-relaxed font-medium italic">"{d.descricao}"</p>
                  
                  <div className="flex items-center justify-between border-t border-gray-50 pt-4">
                    <div className="flex items-center gap-2">
                      <button 
                        onClick={() => handleLike(d.id)}
                        className={`flex items-center gap-2 px-4 py-2 rounded-xl text-[11px] font-black transition-all ${d.likes > 20 ? 'bg-red-600 text-white shadow-lg shadow-red-100' : 'bg-gray-50 text-gray-500 hover:bg-red-50 hover:text-red-600'}`}
                      >
                        <ThumbsUp size={16} className={d.likes > 20 ? 'fill-white' : ''} /> 
                        {d.likes} {d.likes === 1 ? 'Apoio' : 'Apoios'}
                      </button>
                      <button className="flex items-center gap-2 px-3 py-2 rounded-xl bg-gray-50 text-gray-500 text-[11px] font-black hover:bg-gray-100 transition-all">
                        <MessageSquare size={16} /> {d.comments}
                      </button>
                    </div>
                    
                    <button 
                      onClick={handleShare}
                      className="p-3 text-gray-300 hover:text-green-600 hover:bg-green-50 rounded-full transition-all active:scale-90"
                    >
                      <Share2 size={18} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const ContentListView = ({ title, items, color, onBack }) => (
  <div className="min-h-screen bg-gray-50 pb-24">
    <div className="bg-white/80 backdrop-blur-md p-4 flex items-center gap-4 border-b sticky top-[73px] z-40">
      <button onClick={onBack} className="p-2 hover:bg-gray-100 rounded-full transition-colors"><ArrowLeft size={20} /></button>
      <h2 className="text-xl font-black text-gray-800 tracking-tight">{title}</h2>
    </div>
    <div className="p-4 space-y-4 max-w-2xl mx-auto">
      {items.map((item, idx) => (
        <div key={idx} className="bg-white p-5 rounded-[2rem] border border-gray-100 shadow-sm flex flex-col gap-3 hover:shadow-md transition-all group">
          <div className="flex justify-between items-center">
             <span className="text-[10px] font-black uppercase px-3 py-1 rounded-full tracking-wider" style={{ backgroundColor: `${color}15`, color: color }}>
               {item.tag || 'Informativo'}
             </span>
             <span className="text-[10px] text-gray-400 font-bold">{item.date || 'Recente'}</span>
          </div>
          <h4 className="font-black text-gray-800 leading-tight text-lg group-hover:text-blue-900 transition-colors">{item.title}</h4>
          <p className="text-sm text-gray-500 leading-relaxed font-medium line-clamp-3">{item.desc}</p>
          <div className="flex justify-end pt-2">
            <div className="bg-gray-50 p-2 rounded-full group-hover:bg-blue-50 transition-colors">
                <ChevronRight size={18} className="text-gray-300 group-hover:text-blue-600 transition-colors" />
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const VolunteerFormView = ({ onBack }) => {
  const [sent, setSent] = useState(false);
  
  if (sent) return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center p-8 text-center animate-in zoom-in duration-500">
       <div className="w-24 h-24 bg-cyan-100 text-cyan-600 rounded-[2.5rem] flex items-center justify-center mb-8 shadow-xl shadow-cyan-100 animate-bounce">
         <Users size={48} />
       </div>
       <h2 className="text-3xl font-black text-gray-900 mb-4 tracking-tighter">Bem-vindo à Equipe!</h2>
       <p className="text-gray-500 mb-10 leading-relaxed font-medium">Sua vontade de ajudar Indaiatuba nos move. O conselho COMDEMA analisará seu perfil e chamará você pelo WhatsApp em até 48h.</p>
       <button onClick={onBack} className="bg-cyan-600 text-white font-black px-10 py-4 rounded-3xl shadow-xl shadow-cyan-100 hover:bg-cyan-700 active:scale-95 transition-all">VOLTAR AO PORTAL</button>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      <div className="bg-white/80 backdrop-blur-md p-4 flex items-center gap-4 border-b sticky top-[73px] z-40">
        <button onClick={onBack} className="p-2 hover:bg-gray-100 rounded-full transition-colors"><ArrowLeft size={20} /></button>
        <h2 className="text-xl font-black text-gray-800 tracking-tight">Membro Voluntário</h2>
      </div>
      <div className="p-6 max-w-md mx-auto">
        <div className="bg-white p-8 rounded-[3rem] shadow-2xl shadow-cyan-100/40 border border-cyan-50 space-y-6">
          <p className="text-sm text-gray-500 mb-6 font-medium leading-relaxed bg-cyan-50/50 p-4 rounded-2xl italic border-l-4 border-cyan-400">"Nenhum de nós é tão bom quanto todos nós juntos em prol do meio ambiente de nossa cidade."</p>
          
          <div className="space-y-4">
            <div className="group">
                <label className="text-[10px] font-black text-gray-400 uppercase ml-2 tracking-widest group-focus-within:text-cyan-600 transition-colors">Nome Completo</label>
                <input type="text" className="w-full bg-gray-50 border border-gray-100 rounded-[1.5rem] p-4 outline-none focus:bg-white focus:ring-4 focus:ring-cyan-500/5 focus:border-cyan-200 transition-all" placeholder="Como quer ser chamado?" />
            </div>
            
            <div className="group">
                <label className="text-[10px] font-black text-gray-400 uppercase ml-2 tracking-widest group-focus-within:text-cyan-600 transition-colors">WhatsApp</label>
                <input type="tel" className="w-full bg-gray-50 border border-gray-100 rounded-[1.5rem] p-4 outline-none focus:bg-white focus:ring-4 focus:ring-cyan-500/5 focus:border-cyan-200 transition-all" placeholder="(19) 99999-9999" />
            </div>

            <div className="group">
                <label className="text-[10px] font-black text-gray-400 uppercase ml-2 tracking-widest group-focus-within:text-cyan-600 transition-colors">Foco de Atuação</label>
                <select className="w-full bg-gray-50 border border-gray-100 rounded-[1.5rem] p-4 outline-none focus:bg-white focus:ring-4 focus:ring-cyan-500/5 focus:border-cyan-200 transition-all appearance-none">
                <option>Educação Ambiental Escolar</option>
                <option>Plantio e Manejo de Mudas</option>
                <option>Apoio na Fiscalização</option>
                <option>Gestão de Eventos Eco</option>
                </select>
            </div>
          </div>

          <button 
            onClick={() => setSent(true)}
            className="w-full bg-cyan-600 text-white font-black py-5 rounded-[2rem] shadow-xl shadow-cyan-200 hover:bg-cyan-700 hover:-translate-y-1 active:translate-y-0 transition-all uppercase tracking-widest text-sm"
          >
            SOLICITAR ADMISSÃO
          </button>
        </div>
      </div>
    </div>
  );
};

// --- App Principal ---

export default function App() {
  const [view, setView] = useState('home');

  const renderView = () => {
    switch (view) {
      case 'home': return <HomeView onNavigate={setView} />;
      case 'denuncia': return <DenunciaView onBack={() => setView('home')} />;
      case 'voluntario': return <VolunteerFormView onBack={() => setView('home')} />;
      case 'comunicacao': return (
        <ContentListView 
          title="Comunicação" 
          color="#2563eb"
          onBack={() => setView('home')}
          items={[
            { title: "Preservação das Matas Ciliares", desc: "O COMDEMA publica novas diretrizes rígidas para proprietários rurais sobre a proteção das margens de rios locais.", tag: "NOTA OFICIAL" },
            { title: "Resultados Plenária de Maio", desc: "Confira as decisões votadas para o novo zoneamento ambiental de Indaiatuba na 24ª reunião ordinária.", tag: "REUNIÃO" },
            { title: "Manual de Poda Responsável", desc: "Guia completo sobre quando e como solicitar a autorização da prefeitura para intervir em árvores urbanas.", tag: "UTILIDADE" }
          ]}
        />
      );
      case 'educacao': return (
        <ContentListView 
          title="Educação Ambiental" 
          color="#059669"
          onBack={() => setView('home')}
          items={[
            { title: "Projeto Escola Sustentável", desc: "Como transformar o ambiente escolar em um laboratório vivo de ecologia e reciclagem.", tag: "PROJETO" },
            { title: "Compostagem Urbana 101", desc: "Guia prático para reduzir 50% do seu lixo doméstico utilizando técnicas de compostagem em apartamentos.", tag: "TUTORIAL" },
            { title: "Patrimônio: O Salto do Itici", desc: "Uma jornada pela história natural da nossa cachoeira mais icônica e por que ela precisa de nós.", tag: "PATRIMÔNIO" }
          ]}
        />
      );
      case 'arvores': return (
        <ContentListView 
          title="Árvores e Pragas" 
          color="#d97706"
          onBack={() => setView('home')}
          items={[
            { title: "Alerta: Invasão de Leucenas", desc: "Esta espécie exótica está sufocando as árvores nativas de Indaiatuba. Saiba como identificar e reportar.", tag: "ALERTA" },
            { title: "Saúde das Paineiras", desc: "Monitoramento anual das paineiras do Parque Ecológico contra pragas de cupins e fungos sazonais.", tag: "MANUTENÇÃO" },
            { title: "O que plantar na minha calçada?", desc: "Lista atualizada de espécies autorizadas pela Secretaria de Meio Ambiente para calçamentos estreitos.", tag: "RECOMENDAÇÃO" }
          ]}
        />
      );
      case 'eventos': return (
        <ContentListView 
          title="Eventos Eco" 
          color="#7c3aed"
          onBack={() => setView('home')}
          items={[
            { title: "Fórum de Sustentabilidade", desc: "Debate aberto sobre o impacto das mudanças climáticas no regime de chuvas da bacia do Rio Capivari.", date: "15 Jun", tag: "FÓRUM" },
            { title: "Eco-Trilha: Nascentes Urbanas", desc: "Expedição guiada para conhecer os olhos d'água que alimentam nossos lagos. Vagas limitadas.", date: "22 Jun", tag: "TRILHA" },
            { title: "Eco-Troca Solidária", desc: "Troque seus recicláveis por mudas de árvores frutíferas e nativas na Praça Dom Pedro.", date: "05 Jul", tag: "SOCIAL" }
          ]}
        />
      );
      default: return <HomeView onNavigate={setView} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans selection:bg-blue-100">
      <div className="max-w-2xl mx-auto bg-white min-h-screen shadow-2xl relative flex flex-col">
        <Header />
        
        <main className="flex-1 overflow-y-auto">
          {renderView()}
        </main>
        
        {/* BARRA DE NAVEGAÇÃO SUPERIOR (DOCK) */}
        <div className="fixed bottom-0 left-0 right-0 z-50 pointer-events-none">
          <div className="max-w-2xl mx-auto px-6 pb-6">
            <nav className="bg-white/90 backdrop-blur-xl border border-gray-100 rounded-[2.5rem] shadow-2xl shadow-blue-900/10 flex justify-around items-center p-3 pointer-events-auto relative">
              
              <button 
                onClick={() => setView('home')} 
                className={`flex flex-col items-center gap-1.5 px-4 transition-all duration-300 ${view === 'home' ? 'text-blue-600 scale-110' : 'text-gray-400 hover:text-gray-600'}`}
              >
                <div className={`p-1 rounded-lg ${view === 'home' ? 'bg-blue-50' : ''}`}>
                    <Home size={22} className={view === 'home' ? 'fill-blue-100' : ''} />
                </div>
                <span className="text-[10px] font-black uppercase tracking-tighter">Início</span>
              </button>

              <button 
                onClick={() => setView('voluntario')} 
                className={`flex flex-col items-center gap-1.5 px-4 transition-all duration-300 ${view === 'voluntario' ? 'text-cyan-600 scale-110' : 'text-gray-400 hover:text-gray-600'}`}
              >
                <div className={`p-1 rounded-lg ${view === 'voluntario' ? 'bg-cyan-50' : ''}`}>
                    <Users size={22} />
                </div>
                <span className="text-[10px] font-black uppercase tracking-tighter">Membro</span>
              </button>

              {/* BOTÃO PRINCIPAL CENTRAL: DENUNCIAR */}
              <div className="relative -top-10 group">
                <div className="absolute inset-0 bg-red-400 blur-2xl opacity-20 group-hover:opacity-40 transition-opacity rounded-full"></div>
                <button 
                  onClick={() => setView('denuncia')}
                  className={`w-20 h-20 rounded-[2rem] flex flex-col items-center justify-center text-white shadow-2xl transition-all active:scale-90 relative z-10 ${view === 'denuncia' ? 'bg-red-700 ring-4 ring-red-50' : 'bg-red-600 hover:bg-red-500'}`}
                >
                  <Megaphone size={28} className="drop-shadow-lg" />
                  <span className="text-[8px] font-black uppercase mt-1 tracking-widest">Alerta</span>
                </button>
              </div>

              <button 
                onClick={() => setView('eventos')} 
                className={`flex flex-col items-center gap-1.5 px-4 transition-all duration-300 ${view === 'eventos' ? 'text-purple-600 scale-110' : 'text-gray-400 hover:text-gray-600'}`}
              >
                <div className={`p-1 rounded-lg ${view === 'eventos' ? 'bg-purple-50' : ''}`}>
                    <Calendar size={22} />
                </div>
                <span className="text-[10px] font-black uppercase tracking-tighter">Agenda</span>
              </button>

              <button className="flex flex-col items-center gap-1.5 px-4 text-gray-400 hover:text-gray-600">
                <div className="p-1">
                    <Menu size={22} />
                </div>
                <span className="text-[10px] font-black uppercase tracking-tighter">Menu</span>
              </button>

            </nav>
          </div>
        </div>

        {/* Botão flutuante 'COMDEMA Opinião' flutuando acima da barra */}
        {view === 'home' && (
          <button className="fixed bottom-32 right-6 bg-blue-950 text-white px-5 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest flex items-center gap-2 shadow-xl shadow-blue-200 animate-in slide-in-from-right-10 duration-700 hover:bg-blue-900">
            Dê sua Opinião <MessageSquare size={16} className="text-blue-400" />
          </button>
        )}
      </div>
    </div>
  );
}