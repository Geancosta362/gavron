import React from 'react';
import Button from '../components/Button';
import { Link } from 'react-router-dom';
import { Check, ArrowRight, Eye, MessageCircle, Zap, Palette, Globe, TrendingUp, Play } from 'lucide-react';
import { motion } from 'framer-motion';

const Services = () => {

  const plans = [
    {
      name: "🟣 Plano Social Media Light",
      price: "R$ 297/mês",
      altPrice: "Ideal para quem quer presença consistente e profissional nas redes.",
      description: "Para negócios que precisam manter Instagram atualizado, bonito e alinhado com a marca, sem se preocupar com criação de artes e textos.",
      features: [
        "10 artes profissionais por mês",
        "Copy estratégica para cada arte",
        "Calendário mensal de conteúdo",
        "Ajustes básicos ilimitados",
        "Suporte via WhatsApp (horário comercial)",
        "Direcionamento para campanha de vendas futura"
      ],
      ideal: "Ideal para: pequenos negócios, autônomos, comércios locais e quem precisa tirar o Instagram do improviso.",
      highlight: false
    },
    {
      name: "⚡ Plano Vendas",
      price: "R$ 497/mês",
      altPrice: "Nosso plano mais indicado para quem quer vender usando anúncios.",
      description: "Plano completo para empresas que querem usar tráfego pago + criativos estratégicos para gerar leads, orçamentos e pedidos todos os meses.",
      features: [
        "16 artes profissionais por mês (feed + stories)",
        "Copy estratégica focada em conversão",
        "Gestão de tráfego pago inclusa",
        "Criação e gestão de 1 campanha principal",
        "Segmentação por público e região",
        "Otimizações semanais na campanha",
        "Relatório mensal simples (principais métricas)",
        "Ajustes ilimitados nos criativos",
        "Suporte via WhatsApp com prioridade"
      ],
      ideal: "Ideal para: empresas que já têm produto validado, negócios locais, clínicas, prestadores de serviço e quem quer crescer com previsibilidade.",
      highlight: true
    },
    {
      name: "👑 Plano Escala",
      price: "R$ 997/mês",
      altPrice: "Para quem quer acelerar e escalar campanhas que já dão resultado.",
      description: "Plano avançado para empresas que desejam crescer mais rápido, com múltiplas campanhas, funil estruturado e acompanhamento mais próximo.",
      features: [
        "25 artes profissionais por mês (feed, stories e variações para anúncios)",
        "Copy avançada com testes A/B",
        "Gestão completa de tráfego pago (Meta Ads)",
        "Criação e otimização de 2–3 campanhas simultâneas",
        "Landing page inclusa (1 por trimestre) focada em conversão",
        "Funil simples (Anúncio → Landing → WhatsApp ou agendamento)",
        "Reuniões quinzenais (30 min) para análise de resultados",
        "Relatório avançado com insights de otimização",
        "Suporte VIP com prioridade máxima"
      ],
      ideal: "Ideal para: empresas que já investem em mídia, negócios com equipe comercial ativa, infoprodutores e quem precisa de volume e escala.",
      highlight: false
    }
  ];

  return (
    <div className="bg-[#FAFAFA] min-h-screen">
      {/* Header Section */}
      <div className="bg-[#0A0A0A] text-white pt-48 pb-24 md:pt-60 md:pb-32 text-center relative">
        <div className="container mx-auto px-6 relative z-10">
          <span className="bg-[#2A2A2A] text-[#C9A962] px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wide inline-block mb-6">
            Nossos Serviços
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Tráfego pago, criativos<br />e campanhas que vendem
          </h1>
          <p className="text-zinc-400 max-w-2xl mx-auto text-lg">
            Da criação das artes até a configuração dos anúncios e análise de resultados,
            cuidamos de tudo para que você foque em atender os clientes que chegam.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-6 py-16 relative z-20">
        {/* 3 Pilares (lado a lado) */}
        <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto mb-32">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0 }}
            viewport={{ once: true }}
            className="bg-white/60 backdrop-blur-sm p-10 rounded-[2.5rem] border border-zinc-100 shadow-lg hover:shadow-xl transition-all duration-300"
          >
            <div className="w-12 h-12 rounded-2xl bg-[#D4B978] flex items-center justify-center mb-6">
              <Eye size={24} className="text-[#0A0A0A]" />
            </div>
            <h3 className="text-2xl font-bold text-[#0A0A0A] mb-3">Posicionamento & Presença</h3>
            <p className="text-[#C9A962] font-semibold text-sm mb-4">
              "Sua marca aparecendo todos os dias para as pessoas certas."
            </p>
            <p className="text-zinc-600 text-sm leading-relaxed">
              Construímos uma presença digital consistente, profissional e alinhada com o que você vende.
              Do visual ao texto, cada peça ajuda a preparar o terreno para as campanhas de vendas.
            </p>
            <p className="text-zinc-400 text-xs mt-4 italic">
              Foco: credibilidade, reconhecimento, alinhamento com seu público.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            viewport={{ once: true }}
            className="bg-white/60 backdrop-blur-sm p-10 rounded-[2.5rem] border border-zinc-100 shadow-lg hover:shadow-xl transition-all duration-300"
          >
            <div className="w-12 h-12 rounded-2xl bg-[#D4B978] flex items-center justify-center mb-6">
              <MessageCircle size={24} className="text-[#0A0A0A]" />
            </div>
            <h3 className="text-2xl font-bold text-[#0A0A0A] mb-3">Conteúdo & Criativos</h3>
            <p className="text-[#C9A962] font-semibold text-sm mb-4">
              "Criativos que param o scroll e colocam o cliente no seu funil."
            </p>
            <p className="text-zinc-600 text-sm leading-relaxed">
              Produzimos posts, artes e vídeos que falam a língua do seu cliente, geram curiosidade
              e levam para a próxima etapa: clicar, chamar no WhatsApp ou pedir um orçamento.
            </p>
            <p className="text-zinc-400 text-xs mt-4 italic">
              Foco: engajamento qualificado, cliques, intenção de compra.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            viewport={{ once: true }}
            className="bg-white/60 backdrop-blur-sm p-10 rounded-[2.5rem] border border-zinc-100 shadow-lg hover:shadow-xl transition-all duration-300"
          >
            <div className="w-12 h-12 rounded-2xl bg-[#D4B978] flex items-center justify-center mb-6">
              <Zap size={24} className="text-[#0A0A0A]" />
            </div>
            <h3 className="text-2xl font-bold text-[#0A0A0A] mb-3">Tráfego & Performance</h3>
            <p className="text-[#C9A962] font-semibold text-sm mb-4">
              "Anúncios configurados do jeito certo, com foco em retorno."
            </p>
            <p className="text-zinc-600 text-sm leading-relaxed">
              Configuramos, acompanhamos e otimizamos campanhas em Meta Ads.
              Você acompanha os resultados, sem precisar entender de gerenciador.
            </p>
            <p className="text-zinc-400 text-xs mt-4 italic">
              Foco: leads, agendamentos, vendas, faturamento.
            </p>
          </motion.div>
        </div>

        {/* Pricing Grid Section */}
        <div className="max-w-7xl mx-auto mb-32">
          <div className="text-center mb-16">
            <span className="bg-[#F5F5F0] text-[#C9A962] px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wide inline-block mb-6">
              Planos mensais
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-[#0A0A0A]">
              Escolha o plano<br />
              <span className="text-[#C9A962]">mais adequado ao seu momento</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8 items-center">
            {plans.map((plan, idx) => (
              <div 
                key={idx} 
                className={`relative rounded-[2rem] p-10 transition-all duration-300 h-full flex flex-col ${
                  plan.highlight 
                    ? 'bg-[#0A0A0A] text-white shadow-2xl scale-105 z-10 border border-zinc-800 ring-1 ring-[#D4B978]/40' 
                    : 'bg-white text-[#0A0A0A] shadow-xl border border-zinc-100 hover:shadow-2xl hover:-translate-y-1 ring-1 ring-transparent hover:ring-[#D4B978]/40'
                }`}
              >
                {plan.highlight && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#D4B978] text-[#0A0A0A] text-xs font-bold px-4 py-1.5 rounded-full flex items-center gap-1 shadow-lg whitespace-nowrap">
                    <span>★</span> Mais escolhido
                  </div>
                )}

                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                {plan.price && (
                  <p className="text-lg font-semibold mb-1 text-[#C9A962]">
                    {plan.price}
                  </p>
                )}
                {plan.altPrice && (
                  <p className={`text-xs mb-4 ${plan.highlight ? 'text-zinc-400' : 'text-zinc-500'}`}>
                    {plan.altPrice}
                  </p>
                )}
                <p className={`text-sm mb-10 ${plan.highlight ? 'text-zinc-400' : 'text-zinc-500'}`}>
                  {plan.description}
                </p>

                <ul className="space-y-5 mb-10 flex-grow">
                  {plan.features.map((feature, fIdx) => (
                    <li key={fIdx} className="flex items-start text-sm">
                      <Check size={18} className={`mr-3 mt-0.5 text-[#C9A962]`} />
                      <span className={plan.highlight ? 'text-zinc-200' : 'text-zinc-600'}>{feature}</span>
                    </li>
                  ))}
                </ul>

                {plan.ideal && (
                  <p className={`text-xs mb-6 italic ${plan.highlight ? 'text-zinc-400' : 'text-zinc-500'}`}>
                    {plan.ideal}
                  </p>
                )}

                <a href="https://wa.me/5541998951738" target="_blank" rel="noopener noreferrer">
                  <button 
                    className={`w-full py-4 rounded-full font-bold text-sm transition-all flex items-center justify-center gap-2 ${
                      plan.highlight 
                        ? 'gold-gradient text-[#0A0A0A] hover:opacity-90 hover:-translate-y-0.5 hover:shadow-[0_12px_30px_rgba(201,169,98,0.35)]' 
                        : 'bg-transparent border border-[#C9A962] text-[#0A0A0A] hover:bg-[#C9A962] hover:text-[#0A0A0A] hover:-translate-y-0.5'
                    }`}
                  >
                    Falar sobre este plano <ArrowRight size={16} />
                  </button>
                </a>
              </div>
            ))}
          </div>
        </div>

        {/* Serviços Avulsos - Bloco Resumido */}
        <div className="max-w-4xl mx-auto mb-24">
          <div className="bg-white p-10 md:p-12 rounded-[2.5rem] shadow-xl border border-zinc-100">
            <div className="text-center mb-8">
              <h3 className="text-2xl md:text-3xl font-bold text-[#0A0A0A] mb-3">Serviços Avulsos</h3>
              <p className="text-zinc-500 text-sm">
                Perfeito para quem precisa de um projeto pontual ou quer testar antes de entrar em um plano mensal.
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="flex items-center justify-between p-5 rounded-2xl bg-[#FAFAFA] border border-zinc-100">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#D4B978] flex items-center justify-center">
                    <Palette size={20} className="text-[#0A0A0A]" />
                  </div>
                  <span className="font-semibold text-[#0A0A0A]">Pacote de Criativos</span>
                </div>
                <span className="text-[#C9A962] font-bold text-sm whitespace-nowrap">
                  R$ 40–90 / peça
                </span>
              </div>

              <div className="flex items-center justify-between p-5 rounded-2xl bg-[#FAFAFA] border border-zinc-100">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#D4B978] flex items-center justify-center">
                    <TrendingUp size={20} className="text-[#0A0A0A]" />
                  </div>
                  <span className="font-semibold text-[#0A0A0A]">Setup de Campanha</span>
                </div>
                <span className="text-[#C9A962] font-bold text-sm whitespace-nowrap">
                  R$ 250–450
                </span>
              </div>

              <div className="flex items-center justify-between p-5 rounded-2xl bg-[#FAFAFA] border border-zinc-100">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#D4B978] flex items-center justify-center">
                    <Globe size={20} className="text-[#0A0A0A]" />
                  </div>
                  <span className="font-semibold text-[#0A0A0A]">Landing Page</span>
                </div>
                <span className="text-[#C9A962] font-bold text-sm whitespace-nowrap">
                  R$ 300–600
                </span>
              </div>

              <div className="flex items-center justify-between p-5 rounded-2xl bg-[#FAFAFA] border border-zinc-100">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#D4B978] flex items-center justify-center">
                    <Play size={20} className="text-[#0A0A0A]" />
                  </div>
                  <span className="font-semibold text-[#0A0A0A]">Vídeo curto / Reels</span>
                </div>
                <span className="text-[#C9A962] font-bold text-sm whitespace-nowrap">
                  R$ 80–150
                </span>
              </div>
            </div>

            <div className="text-center mt-8">
              <a href="https://wa.me/5541998951738" target="_blank" rel="noopener noreferrer">
                <button className="inline-flex items-center gap-2 px-8 py-3 rounded-full border-2 border-[#C9A962] text-[#0A0A0A] font-bold hover:bg-[#C9A962] transition-all">
                  Solicitar serviço avulso <ArrowRight size={16} />
                </button>
              </a>
            </div>
          </div>
        </div>

        {/* Not Found / CTA Section */}
        <div className="bg-[#0A0A0A] rounded-[3rem] p-12 md:p-20 text-center max-w-5xl mx-auto relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-80 h-80 bg-[#C9A962]/10 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
          
          <div className="relative z-10">
            <h3 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Não sabe qual plano é o ideal?
            </h3>
            <p className="text-zinc-400 max-w-2xl mx-auto mb-10 text-lg leading-relaxed">
              Fale com a nossa equipe e vamos analisar o seu momento, ticket médio, tipo de negócio e metas
              para recomendar a melhor estratégia de tráfego e criativos para você.
            </p>
            <Link to="/contact">
              <Button className="gold-gradient !text-[#0A0A0A] border-none font-bold px-10 py-4 text-base hover:scale-105 rounded-full">
                Falar com um especialista <ArrowRight size={20} className="ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Services;
