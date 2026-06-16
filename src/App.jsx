import { useState } from 'react';
import { 
  Terminal, 
  Layers, 
  Cpu, 
  Unlink, 
  CloudLightning, 
  LifeBuoy, 
  ShieldCheck, 
  Zap, 
  BarChart3, 
  ArrowUpRight, 
  Menu, 
  X, 
  ChevronRight,
  MessageSquare,
  Mail,
  Globe,
  Code
} from 'lucide-react';

export default function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const services = [
    { icon: <Globe className="w-6 h-6 text-blue-500" />, title: "Desenvolvimento de Sites", desc: "Landing pages e portais institucionais otimizados para conversão e SEO." },
    { icon: <Code className="w-6 h-6 text-purple-500" />, title: "Sistemas Web", desc: "Aplicações robustas e personalizadas para a gestão do seu negócio." },
    { icon: <Cpu className="w-6 h-6 text-blue-500" />, title: "Automação de Processos", desc: "Elimine tarefas repetitivas com scripts e fluxos inteligentes de trabalho." },
    { icon: <Unlink className="w-6 h-6 text-purple-500" />, title: "Integrações", desc: "Conectamos seus sistemas via APIs seguras e de alta disponibilidade." },
    { icon: <CloudLightning className="w-6 h-6 text-blue-500" />, title: "Hospedagem e Deploy", desc: "Configuração de infraestrutura em nuvem moderna, rápida e escalável." },
    { icon: <LifeBuoy className="w-6 h-6 text-purple-500" />, title: "Suporte e Manutenção", desc: "Acompanhamento contínuo para garantir seu sistema sempre online." },
  ];

  const differentials = [
    { icon: <Layers className="w-5 h-5 text-purple-400" />, title: "Desenvolvimento sob medida", desc: "Soluções desenhadas especificamente para a realidade e dores da sua empresa." },
    { icon: <Terminal className="w-5 h-5 text-blue-400" />, title: "Tecnologias modernas", desc: "Utilizamos as stacks mais velozes e confiáveis do mercado global." },
    { icon: <Zap className="w-5 h-5 text-purple-400" />, title: "Alta performance", desc: "Código limpo e arquitetura planejada para carregamento instantâneo." },
    { icon: <ShieldCheck className="w-5 h-5 text-blue-400" />, title: "Segurança", desc: "Protocolos rígidos de proteção de dados e boas práticas de criptografia." },
    { icon: <BarChart3 className="w-5 h-5 text-purple-400" />, title: "Escalabilidade", desc: "Seu software pronto para crescer junto com o volume dos seus clientes." },
  ];

  const steps = [
    { num: "01", title: "Planejamento", desc: "Mapeamento de requisitos, escopo e arquitetura do projeto." },
    { num: "02", title: "Design", desc: "Criação de interfaces premium, intuitivas e focadas na experiência do usuário." },
    { num: "03", title: "Desenvolvimento", desc: "Transformação do design em código limpo, performático e testado." },
    { num: "04", title: "Entrega", desc: "Homologação, deploy em produção e lançamento oficial no mercado." },
    { num: "05", title: "Suporte", desc: "Monitoramento constante, atualizações e evolução da plataforma." },
  ];

  return (
    <div className="bg-[#0B0B0B] text-white font-sans antialiased selection:bg-blue-500/30 overflow-x-hidden">
      
      {/* EFEITOS DE LUZ NO FUNDO (GLOW) */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 w-[600px] h-[600px] bg-purple-600/10 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/3 w-[500px] h-[500px] bg-blue-600/5 rounded-full blur-[120px] pointer-events-none" />

      {/* HEADER / NAVIGATION */}
      <header className="fixed top-0 left-0 w-full z-50 backdrop-blur-md bg-[#0B0B0B]/70 border-b border-white/5 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          
          {/* LOGO OFICIAL DA REIS TECH INTEGRADA COM FORMATO DE MISTURA */}
          <div className="flex items-center gap-3">
            <img 
              src="/logo.png" 
              alt="Reis Tech Logo" 
              className="h-11 w-auto object-contain mix-blend-screen invert"
            />
          </div>

          {/* MENU DESKTOP */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-400">
            <a href="#servicos" className="hover:text-white transition-colors">Serviços</a>
            <a href="#diferenciais" className="hover:text-white transition-colors">Diferenciais</a>
            <a href="#portfolio" className="hover:text-white transition-colors">Portfólio</a>
            <a href="#processo" className="hover:text-white transition-colors">Processo</a>
          </nav>

          <div className="hidden md:flex items-center">
            <a href="#contato" className="px-5 py-2.5 rounded-full text-sm font-semibold bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all text-white">
              Solicitar orçamento
            </a>
          </div>

          {/* MENU MOBILE BOTÃO */}
          <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="md:hidden text-gray-400 hover:text-white transition-colors">
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* MENU MOBILE ABERTO */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-b border-white/5 bg-[#0B0B0B] px-6 py-6 flex flex-col gap-4">
            <a href="#servicos" onClick={() => setIsMobileMenuOpen(false)} className="text-gray-400 hover:text-white transition-colors py-2">Serviços</a>
            <a href="#diferenciais" onClick={() => setIsMobileMenuOpen(false)} className="text-gray-400 hover:text-white transition-colors py-2">Diferenciais</a>
            <a href="#portfolio" onClick={() => setIsMobileMenuOpen(false)} className="text-gray-400 hover:text-white transition-colors py-2">Portfólio</a>
            <a href="#processo" onClick={() => setIsMobileMenuOpen(false)} className="text-gray-400 hover:text-white transition-colors py-2">Processo</a>
            <a href="#contato" onClick={() => setIsMobileMenuOpen(false)} className="mt-2 w-full text-center px-5 py-3 rounded-xl text-sm font-semibold bg-gradient-to-r from-blue-600 to-purple-600 text-white">
              Solicitar orçamento
            </a>
          </div>
        )}
      </header>

      {/* HERO SECTION */}
      <section className="relative pt-36 pb-24 md:pt-48 md:pb-32 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-6 flex flex-col justify-center text-center lg:text-left z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold tracking-wider uppercase mb-6 self-center lg:self-start">
              <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
              Excelência como base, inovação como regra
            </div>
            
            <h1 className="font-montserrat font-black text-4xl sm:text-5xl xl:text-6xl tracking-tight leading-[1.1] mb-6 bg-gradient-to-b from-white via-white to-gray-500 bg-clip-text text-transparent">
              Transformamos ideias em software de alto desempenho.
            </h1>
            
            <p className="text-base sm:text-lg text-gray-400 max-w-xl mx-auto lg:mx-0 mb-10 leading-relaxed">
              Desenvolvemos sistemas, sites e automações que impulsionam o crescimento da sua empresa.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <a href="#contato" className="w-full sm:w-auto px-8 py-4 rounded-full font-semibold bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 shadow-lg shadow-blue-600/20 transition-all flex items-center justify-center gap-2 group text-white">
                Solicitar orçamento
                <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </a>
              <a href="#portfolio" className="w-full sm:w-auto px-8 py-4 rounded-full font-semibold bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 transition-all flex items-center justify-center text-white">
                Ver projetos
              </a>
            </div>
          </div>

          {/* DASHBOARD MOCKUP */}
          <div className="lg:col-span-6 relative z-10 w-full">
            <div className="relative mx-auto max-w-[540px] lg:max-w-none p-3 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl shadow-2xl shadow-black/80 group">
              <div className="absolute inset-0 bg-gradient-to-tr from-blue-600/10 to-purple-600/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
              
              <div className="flex items-center justify-between px-3 py-2 border-b border-white/5 text-xs text-gray-500 mb-4">
                <div className="flex items-center gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-500/40" />
                  <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/40" />
                  <div className="w-2.5 h-2.5 rounded-full bg-green-500/40" />
                </div>
                <div className="bg-white/5 px-4 py-1 rounded-md border border-white/5 text-[10px] tracking-wide text-gray-400">
                  dashboard.reistech.com.br
                </div>
                <div className="w-10" />
              </div>

              <div className="p-2 space-y-4">
                <div className="grid grid-cols-3 gap-3">
                  <div className="bg-white/[0.02] border border-white/5 p-3 rounded-xl">
                    <span className="text-[10px] text-gray-400 block uppercase tracking-wider mb-1">Faturamento</span>
                    <span className="text-lg font-montserrat font-bold text-white">R$ 142,8k</span>
                    <span className="text-[9px] text-green-400 block mt-1">▲ +12% esse mês</span>
                  </div>
                  <div className="bg-white/[0.02] border border-white/5 p-3 rounded-xl">
                    <span className="text-[10px] text-gray-400 block uppercase tracking-wider mb-1">Acessos Ativos</span>
                    <span className="text-lg font-montserrat font-bold text-white">3.842</span>
                    <span className="text-[9px] text-blue-400 block mt-1">● Tempo real</span>
                  </div>
                  <div className="bg-white/[0.02] border border-white/5 p-3 rounded-xl">
                    <span className="text-[10px] text-gray-400 block uppercase tracking-wider mb-1">Performance</span>
                    <span className="text-lg font-montserrat font-bold text-purple-400">99.8%</span>
                    <span className="text-[9px] text-purple-400 block mt-1">Otimização máxima</span>
                  </div>
                </div>

                <div className="bg-white/[0.02] border border-white/5 p-4 rounded-xl h-40 flex flex-col justify-between">
                  <div className="flex items-center justify-between text-xs text-gray-400">
                    <span>Visão Geral do Crescimento</span>
                    <span className="text-[10px] bg-blue-500/10 text-blue-400 px-2 py-0.5 rounded">Mensal</span>
                  </div>
                  <div className="flex items-end justify-between h-20 pt-4 gap-2">
                    <div className="w-full bg-white/5 h-[30%] rounded-sm hover:bg-blue-500/40 transition-all cursor-pointer" />
                    <div className="w-full bg-white/5 h-[45%] rounded-sm hover:bg-blue-500/40 transition-all cursor-pointer" />
                    <div className="w-full bg-white/5 h-[35%] rounded-sm hover:bg-blue-500/40 transition-all cursor-pointer" />
                    <div className="w-full bg-white/5 h-[65%] rounded-sm hover:bg-blue-500/40 transition-all cursor-pointer" />
                    <div className="w-full bg-gradient-to-t from-blue-600 to-purple-600 h-[90%] rounded-sm" />
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* SERVIÇOS */}
      <section id="servicos" className="py-24 px-6 border-t border-white/5 bg-white/[0.01]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-montserrat font-bold text-3xl sm:text-4xl mb-4 tracking-tight">
              Soluções fim a fim para seu ecossistema digital
            </h2>
            <p className="text-gray-400 text-sm sm:text-base">
              Construímos produtos robustos focados em conversão, velocidade e inteligência operacional.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((item, idx) => (
              <div key={idx} className="bg-white/[0.02] border border-white/5 p-8 rounded-2xl hover:bg-white/[0.04] hover:border-white/10 transition-all duration-300 flex flex-col justify-between group">
                <div>
                  <div className="mb-6 p-3 bg-white/5 rounded-xl w-fit group-hover:scale-110 transition-transform duration-300">
                    {item.icon}
                  </div>
                  <h3 className="font-montserrat font-bold text-lg mb-3 text-white">
                    {item.title}
                  </h3>
                  <p className="text-sm text-gray-400 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DIFERENCIAIS */}
      <section id="diferenciais" className="py-24 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-5">
            <h2 className="font-montserrat font-bold text-3xl sm:text-4xl mb-6 tracking-tight">
              Por que escolher a Reis Tech?
            </h2>
            <p className="text-gray-400 mb-8 leading-relaxed text-sm sm:text-base">
              Não entregamos apenas linhas de código. Desenvolvemos vantagens competitivas em formato digital para posicionar sua empresa à frente do mercado.
            </p>
            <a href="#contato" className="inline-flex items-center gap-2 text-sm font-semibold text-blue-400 hover:text-blue-300 transition-colors group">
              Agende uma consultoria técnica gratuita
              <ArrowUpRight size={16} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {differentials.map((item, idx) => (
              <div key={idx} className="p-6 rounded-2xl bg-white/[0.02] border border-white/5 flex gap-4">
                <div className="mt-1">{item.icon}</div>
                <div>
                  <h3 className="font-montserrat font-semibold text-sm mb-1.5 text-white">{item.title}</h3>
                  <p className="text-xs text-gray-400 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* PORTFÓLIO */}
      <section id="portfolio" className="py-24 px-6 border-t border-white/5 bg-white/[0.01]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="font-montserrat font-bold text-3xl sm:text-4xl mb-4 tracking-tight">
              Projetos em destaque
            </h2>
            <p className="text-gray-400 text-sm sm:text-base">
              Uma amostra das plataformas premium desenvolvidas e publicadas pelo nosso time.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="group relative rounded-2xl overflow-hidden bg-white/[0.02] border border-white/5 transition-all hover:border-white/10">
              <div className="p-8 pb-0">
                <span className="text-[10px] uppercase font-bold text-purple-400 tracking-widest block mb-2">SaaS / Dashboard</span>
                <h3 className="font-montserrat font-bold text-xl mb-3">Plataforma Nexus Analytics</h3>
                <p className="text-sm text-gray-400 mb-6 leading-relaxed">
                  Sistema de análise de dados corporativos integrado com Inteligência Artificial para previsibilidade de receita.
                </p>
              </div>
              <div className="px-8 pt-4 bg-white/5 border-t border-white/5 h-64 overflow-hidden relative">
                <div className="w-full h-full bg-[#0E0E10] rounded-t-xl border-t border-x border-white/10 p-4 space-y-4 transform group-hover:translate-y-[-8px] transition-transform duration-500">
                  <div className="flex items-center justify-between border-b border-white/5 pb-3">
                    <div className="w-24 h-2 bg-white/10 rounded" />
                    <div className="w-12 h-4 bg-purple-500/20 text-purple-400 rounded text-[9px] flex items-center justify-center font-bold">V2.4</div>
                  </div>
                  <div className="h-32 bg-white/[0.02] border border-white/5 rounded-lg p-3">
                    <div className="w-full h-full bg-gradient-to-tr from-purple-500/10 to-transparent rounded" />
                  </div>
                </div>
              </div>
            </div>

            <div className="group relative rounded-2xl overflow-hidden bg-white/[0.02] border border-white/5 transition-all hover:border-white/10">
              <div className="p-8 pb-0">
                <span className="text-[10px] uppercase font-bold text-blue-400 tracking-widest block mb-2">E-commerce de Alta Performance</span>
                <h3 className="font-montserrat font-bold text-xl mb-3">Vanguard Store</h3>
                <p className="text-sm text-gray-400 mb-6 leading-relaxed">
                  Experiência de compra ultra veloz construída com Next.js, headless CMS e checkout unificado em menos de 2 segundos.
                </p>
              </div>
              <div className="px-8 pt-4 bg-white/5 border-t border-white/5 h-64 overflow-hidden relative">
                <div className="w-full h-full bg-[#0E0E10] rounded-t-xl border-t border-x border-white/10 p-4 space-y-4 transform group-hover:translate-y-[-8px] transition-transform duration-500">
                  <div className="flex items-center justify-between border-b border-white/5 pb-3">
                    <div className="w-16 h-2 bg-white/10 rounded" />
                    <div className="flex gap-2"><div className="w-3 h-3 rounded-full bg-white/20" /><div className="w-3 h-3 rounded-full bg-white/20" /></div>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="h-28 bg-white/[0.02] border border-white/5 rounded-lg" />
                    <div className="h-28 bg-white/[0.02] border border-white/5 rounded-lg" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROCESSO DE TRABALHO */}
      <section id="processo" className="py-24 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="font-montserrat font-bold text-3xl sm:text-4xl mb-4 tracking-tight">
              Metodologia transparente e ágil
            </h2>
            <p className="text-gray-400 text-sm sm:text-base">
              Como transformamos seu plano de negócios em um software rodando perfeitamente em produção.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {steps.map((step, idx) => (
              <div key={idx} className="relative p-6 rounded-2xl bg-white/[0.01] border border-white/5 hover:bg-white/[0.02] transition-colors">
                <div className="font-montserrat font-black text-3xl bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent mb-4">
                  {step.num}
                </div>
                <h3 className="font-montserrat font-bold text-base mb-2 text-white">{step.title}</h3>
                <p className="text-xs text-gray-400 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ESTATÍSTICAS */}
      <section className="py-20 px-6 border-t border-white/5 bg-gradient-to-b from-transparent to-white/[0.01]">
        <div className="max-w-7xl mx-auto bg-white/[0.02] border border-white/5 rounded-3xl p-8 sm:p-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            <div>
              <span className="block font-montserrat font-black text-3xl sm:text-4xl lg:text-5xl bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent mb-2">+50</span>
              <span className="text-xs sm:text-sm text-gray-400 uppercase tracking-widest">Projetos entregues</span>
            </div>
            <div>
              <span className="block font-montserrat font-black text-3xl sm:text-4xl lg:text-5xl text-blue-500 mb-2">15 dias</span>
              <span className="text-xs sm:text-sm text-gray-400 uppercase tracking-widest">Tempo médio de entrega</span>
            </div>
            <div>
              <span className="block font-montserrat font-black text-3xl sm:text-4xl lg:text-5xl text-purple-500 mb-2">99.9%</span>
              <span className="text-xs sm:text-sm text-gray-400 uppercase tracking-widest">Disponibilidade</span>
            </div>
            <div>
              <span className="block font-montserrat font-black text-3xl sm:text-4xl lg:text-5xl bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent mb-2">100%</span>
              <span className="text-xs sm:text-sm text-gray-400 uppercase tracking-widest">Satisfação</span>
            </div>
          </div>
        </div>
      </section>

      {/* DEPOIMENTOS */}
      <section className="py-24 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="font-montserrat font-bold text-3xl sm:text-4xl mb-4 tracking-tight">
              Quem confia na nossa engenharia
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <div className="p-8 rounded-2xl bg-white/[0.02] border border-white/5 flex flex-col justify-between">
              <p className="text-gray-300 italic text-sm leading-relaxed mb-6">
                "A Reis Tech superou completamente nossas expectativas. Desenvolveram o nosso sistema interno sob medida com uma velocidade incrível e um nível de acabamento visual impecável."
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-blue-600 to-purple-600 flex items-center justify-center font-bold text-xs">
                  RC
                </div>
                <div>
                  <h4 className="font-semibold text-sm text-white">Ricardo Camargo</h4>
                  <span className="text-xs text-gray-500">Diretor de Operações, Logistics X</span>
                </div>
              </div>
            </div>

            <div className="p-8 rounded-2xl bg-white/[0.02] border border-white/5 flex flex-col justify-between">
              <p className="text-gray-300 italic text-sm leading-relaxed mb-6">
                "Nova landing page institucional escalou nossa conversão em mais de 40%. A performance e otimização para mobile ficaram excelentes."
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-purple-600 to-blue-600 flex items-center justify-center font-bold text-xs">
                  AM
                </div>
                <div>
                  <h4 className="font-semibold text-sm text-white">Amanda Martins</h4>
                  <span className="text-xs text-gray-500">Fundadora, Amanda Co.</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section id="contato" className="py-24 px-6 border-t border-white/5 relative">
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="font-montserrat font-black text-4xl sm:text-5xl mb-6 tracking-tight bg-gradient-to-b from-white to-gray-400 bg-clip-text text-transparent">
            Pronto para levar sua empresa para o próximo nível?
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto mb-10 text-sm sm:text-base">
            Entre em contato hoje mesmo. Nosso time de especialistas está pronto para transformar seu desafio em solução.
          </p>
          <a href="https://wa.me/5551989553254" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-bold bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 transition-all shadow-xl shadow-blue-600/10 text-white group">
            <MessageSquare size={18} />
            Solicitar orçamento
            <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
      </section>

      {/* RODAPÉ */}
      <footer className="border-t border-white/5 bg-[#070707] py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          
          {/* LOGO NO FOOTER TOTALMENTE INTEGRADA */}
          <div className="flex items-center gap-3">
            <img 
              src="/logo.png" 
              alt="Reis Tech Logo" 
              className="h-9 w-auto object-contain mix-blend-screen invert opacity-70"
            />
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-6 text-xs text-gray-400">
            <a href="https://wa.me/55519895532554" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-white transition-colors">
              <MessageSquare size={14} className="text-blue-500" />
              WhatsApp Contato
            </a>
            <a href="mailto:contato@reistech.com.br" className="flex items-center gap-1.5 hover:text-white transition-colors">
              <Mail size={14} className="text-purple-500" />
              contato@reistech.com.br
            </a>
          </div>

          <p className="text-[11px] text-gray-600">
            &copy; {new Date().getFullYear()} Reis Tech. Todos os direitos reservados.
          </p>
        </div>
      </footer>

    </div>
  );
}