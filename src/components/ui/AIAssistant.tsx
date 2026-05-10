'use client';

import { useState, useRef, useEffect } from 'react';
import { Bot, X, Send, Sparkles, TrendingDown, RefreshCw, ShoppingBag } from 'lucide-react';

interface Message {
  role: 'assistant' | 'user';
  content: string;
  options?: { label: string; icon: string }[];
}

const initialMessages: Message[] = [
  {
    role: 'assistant',
    content: 'Salam ! \u{1F44B} Je suis votre assistant BâtiLien. Comment puis-je vous aider aujourd\'hui ?',
    options: [
      { label: 'Trouver le meilleur prix', icon: '\u{1F4B0}' },
      { label: 'Comparer les artisans', icon: '\u{1F4CA}' },
      { label: 'Optimiser mes coûts', icon: '\u{1F4C9}' },
      { label: 'Proposer des alternatives', icon: '\u{1F504}' },
    ]
  }
];

const aiResponses: Record<string, string> = {
  'Trouver le meilleur prix': '\u{1F4B0} **Analyse des prix en cours...**\n\nVoici les meilleurs prix actuels :\n\n\u{1F9F1} **Ciment CEM II** : 3 800F/sac chez Alpha Matériaux (Thiès) — *le moins cher du marché (-12%)*\n\u{1F9F0} **Fer à béton T12** : 4 500F/barre chez Diallo Électricité (Fatick)\n\u{1F3A8} **Peinture Acrylique 15L** : 18 000F chez Ba BTP (Kolda)\n\n\u{1F4A1} **Mon conseil** : Commandez le ciment chez Alpha et groupez avec le fer pour économiser sur le transport !',
  'Comparer les artisans': '\u{1F4CA} **Comparaison des artisans de votre zone :**\n\n\u{2B50} **Amadou Ba** (Kolda)\n• Note : 4.7/5 • Fiabilité : 98%\n• Spécialité : Gros Œuvre, Rénovation\n\n\u{2B50} **Mariama Sow** (Ziguinchor)\n• Note : 4.8/5 • Fiabilité : 99%\n• Spécialité : Peinture, Décoration\n\n\u{2B50} **Alpha Ndiaye** (Thiès)\n• Note : 4.3/5 • Fiabilité : 92%\n• Spécialité : Matériaux, Fourniture\n\n\u{1F3C6} **Recommandation** : Pour la qualité, privilégiez Mariama Sow. Pour le prix, Alpha Ndiaye.',
  'Optimiser mes coûts': '\u{1F4C9} **Analyse de vos habitudes d\'achat :**\n\n\u{1F50D} Vous commandez souvent des prestations carrelage et peinture séparément.\n\n\u{1F4A1} **3 conseils pour réduire vos coûts :**\n\n1\u{FE0F}\u{20E3} **Groupage** : Combinez vos travaux carrelage et peinture sur un même artisan. Économie estimée : **-15% sur le déplacement**.\n2\u{FE0F}\u{20E3} **Volume** : Commandez vos matériaux en gros pour débloquer le tarif négocié.\n3\u{FE0F}\u{20E3} **Saisonnalité** : Les artisans sont plus disponibles en janvier-février (tarifs -20%).\n\n\u{1F4B0} **Économie totale estimée : 45 000 FCFA/mois**',
  'Proposer des alternatives': '\u{1F504} **Alternatives intelligentes :**\n\nSi vous cherchez un **plombier** mais le tarif est trop élevé :\n\u{2192} \u{1F6E0}\u{FE0F} Un **plombier junior** certifié BâtiLien peut proposer -25%\n\u{2192} \u{1F4E6} Optez pour un **pack plomberie + électricité** groupé\n\nSi vous cherchez du **carrelage grès cérame** :\n\u{2192} \u{1F3A8} Le **grès émaillé** est une alternative esthétique à -30%\n\u{2192} \u{1F9F1} Le **carrelage PVC** offre un excellent rapport qualité/prix\n\n\u{1F4A1} **Astuce** : Activez les alertes de prix pour être notifié quand vos matériaux favoris baissent !',
};

export default function AIAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleOptionClick = (option: string) => {
    const userMsg: Message = { role: 'user', content: option };
    setMessages(prev => [...prev, userMsg]);
    setIsTyping(true);

    setTimeout(() => {
      const response = aiResponses[option] || 'Je suis en train d\'analyser votre demande. Fonctionnalité en développement ! \u{1F6A7}';
      setMessages(prev => [...prev, { role: 'assistant', content: response }]);
      setIsTyping(false);
    }, 1500);
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const userMsg: Message = { role: 'user', content: inputValue };
    setMessages(prev => [...prev, userMsg]);
    setInputValue('');
    setIsTyping(true);

    setTimeout(() => {
      const keywords = inputValue.toLowerCase();
      let response = '';
      if (keywords.includes('prix') || keywords.includes('combien') || keywords.includes('cher')) {
        response = '\u{1F4B0} D\'après mon analyse en temps réel, les meilleurs prix pour votre recherche :\n\n• **Ciment CEM II** : à partir de 3 800F/sac (Alpha Matériaux, Thiès)\n• **Fer à béton** : à partir de 4 500F/barre (Diallo Électricité, Fatick)\n\nSouhaitez-vous que je lance une négociation automatique ?';
      } else if (keywords.includes('livraison') || keywords.includes('transport')) {
        response = '\u{1F69B} Pour optimiser votre livraison, je recommande le groupage avec d\'autres clients de votre zone. Prochaine livraison groupée vers Dakar : **Mercredi 15 Mai**. Économie estimée : **-40% sur le transport**.';
      } else {
        response = `\u{1F916} J'ai bien noté votre demande : "${inputValue}". \n\nJe suis en train d'analyser les données du marché pour vous donner la meilleure réponse. En attendant, voici quelques actions rapides :`;
      }
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: response,
        options: [
          { label: 'Trouver le meilleur prix', icon: '\u{1F4B0}' },
          { label: 'Optimiser mes coûts', icon: '\u{1F4C9}' },
        ]
      }]);
      setIsTyping(false);
    }, 2000);
  };

  return (
    <>
      {/* FAB Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        style={{
          position: 'fixed', bottom: 72, right: 14, width: 44, height: 44,
          borderRadius: 22, background: 'linear-gradient(135deg, #16A34A, #22C55E)',
          color: '#fff', border: 'none', boxShadow: '0 4px 14px rgba(22, 163, 74, 0.35)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 90,
          transition: 'all 0.3s ease', transform: isOpen ? 'rotate(180deg)' : 'none'
        }}
      >
        {isOpen ? <X size={20} /> : <Sparkles size={20} />}
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div style={{
          position: 'fixed', bottom: 160, right: 12, left: 12, maxWidth: 400,
          height: 460, background: '#0F172A', borderRadius: 24, overflow: 'hidden',
          zIndex: 95, display: 'flex', flexDirection: 'column',
          border: '1px solid #334155', boxShadow: '0 20px 60px rgba(0,0,0,0.5)'
        }}>
          {/* Header */}
          <div style={{ padding: '16px 20px', background: '#1E293B', borderBottom: '1px solid #334155', display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ width: 36, height: 36, borderRadius: 18, background: 'linear-gradient(135deg, #38BDF8, #818CF8)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Bot size={20} color="#fff" />
            </div>
            <div style={{ flex: 1 }}>
              <h3 style={{ fontSize: 14, fontWeight: 700, color: '#F8FAFC' }}>BâtiBot IA</h3>
              <p style={{ fontSize: 11, color: '#38BDF8' }}>● En ligne — Assistant Premium</p>
            </div>
            <button onClick={() => setIsOpen(false)} style={{ color: '#94A3B8', background: 'none', border: 'none', padding: 4 }}>
              <X size={20} />
            </button>
          </div>

          {/* Messages */}
          <div style={{ flex: 1, overflowY: 'auto', padding: '16px', display: 'flex', flexDirection: 'column', gap: 12 }}>
            {messages.map((msg, i) => (
              <div key={i} style={{ display: 'flex', justifyContent: msg.role === 'user' ? 'flex-end' : 'flex-start' }}>
                <div style={{
                  maxWidth: '85%', padding: '12px 16px', borderRadius: 16,
                  background: msg.role === 'user' ? '#38BDF8' : '#1E293B',
                  color: msg.role === 'user' ? '#0F172A' : '#F8FAFC',
                  fontSize: 13, lineHeight: 1.6, whiteSpace: 'pre-line',
                  borderBottomRightRadius: msg.role === 'user' ? 4 : 16,
                  borderBottomLeftRadius: msg.role === 'assistant' ? 4 : 16,
                }}>
                  {msg.content}
                  {msg.options && (
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 12 }}>
                      {msg.options.map((opt, j) => (
                        <button key={j} onClick={() => handleOptionClick(opt.label)}
                          style={{ padding: '8px 12px', background: 'rgba(56, 189, 248, 0.15)', border: '1px solid rgba(56, 189, 248, 0.3)', borderRadius: 20, color: '#38BDF8', fontSize: 12, fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 4 }}
                        >
                          {opt.icon} {opt.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
            {isTyping && (
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '8px 12px', background: '#1E293B', borderRadius: 12, width: 'fit-content' }}>
                <div className="typing-dot" style={{ animationDelay: '0s' }} />
                <div className="typing-dot" style={{ animationDelay: '0.2s' }} />
                <div className="typing-dot" style={{ animationDelay: '0.4s' }} />
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <form onSubmit={handleSend} style={{ padding: '12px 16px', borderTop: '1px solid #334155', display: 'flex', gap: 8, background: '#1E293B' }}>
            <input
              value={inputValue}
              onChange={e => setInputValue(e.target.value)}
              placeholder="Demandez à l'IA..."
              style={{ flex: 1, padding: '10px 14px', background: '#0F172A', border: '1px solid #475569', borderRadius: 12, color: '#F8FAFC', fontSize: 13, outline: 'none' }}
            />
            <button type="submit" style={{ width: 40, height: 40, borderRadius: 12, background: '#38BDF8', border: 'none', color: '#0F172A', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Send size={18} />
            </button>
          </form>
        </div>
      )}

      <style dangerouslySetInnerHTML={{__html: `
        .typing-dot {
          width: 6px; height: 6px; border-radius: 50%; background: #38BDF8;
          animation: typingBounce 1.4s infinite ease-in-out;
        }
        @keyframes typingBounce {
          0%, 80%, 100% { transform: scale(0); opacity: 0.5; }
          40% { transform: scale(1); opacity: 1; }
        }
      `}} />
    </>
  );
}
