import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send } from 'lucide-react';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export const FloatingChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Sistema de FAQ local como fallback
  const getFallbackResponse = (question: string): string => {
    const q = question.toLowerCase();
    
    if (q.includes('preço') || q.includes('valor') || q.includes('quanto custa') || q.includes('plano')) {
      return `💰 **Nossos Planos:**\n\n🟣 **Plano Essencial** - R$ 297/mês\n• 10 artes profissionais\n• Copy estratégica\n• Ideal para pequenos negócios\n\n⚡ **Plano Performance** - R$ 497/mês\n• 16 artes + Tráfego pago incluso\n• 1 campanha/mês\n• Melhor custo-benefício!\n\n👑 **Plano Dominância** - R$ 997/mês\n• 25 artes + Tráfego completo\n• 2-3 campanhas + Landing Page\n• Suporte VIP\n\n📱 Para orçamento personalizado: (41) 99895-1738`;
    }
    
    if (q.includes('serviço') || q.includes('o que faz') || q.includes('trabalha')) {
      return `🎨 **Nossos Serviços:**\n\n• Branding & Identidade Visual\n• Web Design & Desenvolvimento\n• Gestão de Mídias Sociais\n• Marketing Digital Estratégico\n• Tráfego Pago (Meta Ads)\n• Landing Pages\n\n💬 Quer saber mais sobre algum serviço específico? Me pergunte ou fale direto no WhatsApp: (41) 99895-1738`;
    }
    
    if (q.includes('contato') || q.includes('whatsapp') || q.includes('falar') || q.includes('telefone')) {
      return `📱 **Entre em contato:**\n\nWhatsApp: (41) 99895-1738\n🌐 Site: costa-gavron.com\n\nEstamos prontos para atender você! 🚀`;
    }
    
    if (q.includes('oi') || q.includes('olá') || q.includes('hello') || q.includes('hi')) {
      return `👋 Olá! Bem-vindo à Costa Gavron!\n\nSomos uma agência especializada em marketing digital e branding. Como posso ajudar você hoje?\n\n💡 Posso falar sobre:\n• Nossos serviços\n• Planos e preços\n• Como podemos ajudar seu negócio\n\nOu se preferir, fale direto no WhatsApp: (41) 99895-1738`;
    }
    
    return `Obrigado pela sua mensagem! 😊\n\nPara melhor atendê-lo, entre em contato:\n\n📱 WhatsApp: (41) 99895-1738\n🌐 Site: costa-gavron.com\n\nOu me pergunte sobre:\n• Serviços\n• Planos e preços\n• Branding e Marketing Digital`;
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const sendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage = { role: 'user' as const, content: input };
    setMessages(prev => [...prev, userMessage]);
    const currentInput = input;
    setInput('');
    setIsLoading(true);

    // Usa apenas FAQ local por enquanto (mais rápido e confiável)
    setTimeout(() => {
      const fallbackResponse = getFallbackResponse(currentInput);
      setMessages(prev => [...prev, { 
        role: 'assistant', 
        content: fallbackResponse
      }]);
      setIsLoading(false);
    }, 500); // Simula um pequeno delay para parecer natural
  };

  return (
    <>
      {/* Botão flutuante */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-[#C9A962] text-[#0A0A0A] rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
        title="Assistente Gemini"
      >
        {isOpen ? <X size={24} /> : <MessageCircle size={24} />}
      </button>

      {/* Janela de chat */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 z-50 w-96 h-[500px] bg-white rounded-2xl shadow-2xl flex flex-col border border-zinc-200 overflow-hidden">
          {/* Header */}
          <div className="bg-[#C9A962] text-[#0A0A0A] p-4 font-bold text-center">
            🤖 Assistente Costa Gavron
          </div>

          {/* Mensagens */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-zinc-50">
            {messages.length === 0 && (
              <div className="text-center py-8">
                <p className="text-zinc-600 text-sm font-semibold mb-2">✨ Olá! Sou o assistente virtual da Costa Gavron</p>
                <p className="text-zinc-500 text-xs mt-3 leading-relaxed">
                  Posso ajudar com informações sobre:<br/>
                  • Nossos serviços<br/>
                  • Planos e preços<br/>
                  • Como podemos ajudar seu negócio
                </p>
                <p className="text-zinc-400 text-xs mt-4">💬 Faça sua pergunta abaixo!</p>
              </div>
            )}
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-xs px-4 py-2 rounded-lg text-sm leading-relaxed whitespace-pre-wrap ${
                    msg.role === 'user'
                      ? 'bg-[#C9A962] text-[#0A0A0A] rounded-br-none'
                      : 'bg-zinc-200 text-zinc-900 rounded-bl-none'
                  }`}
                >
                  {msg.content}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-zinc-200 text-zinc-900 px-4 py-2 rounded-lg text-sm rounded-bl-none">
                  <span className="inline-block animate-pulse">⏳ Pensando...</span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <form onSubmit={sendMessage} className="border-t border-zinc-200 p-4 flex gap-2 bg-white">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Digite sua pergunta..."
              className="flex-1 bg-zinc-100 border border-zinc-300 p-3 rounded-lg text-sm focus:outline-none focus:border-[#C9A962] transition-colors"
              disabled={isLoading}
            />
            <button
              type="submit"
              disabled={isLoading}
              className="bg-[#C9A962] text-[#0A0A0A] p-3 rounded-lg hover:bg-[#B8935A] transition-colors disabled:opacity-50 font-bold"
            >
              <Send size={18} />
            </button>
          </form>
        </div>
      )}
    </>
  );
};

export default FloatingChatBot;




