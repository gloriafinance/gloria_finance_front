import React, { useState, useRef, useEffect } from 'react';
import {
  Sparkles,
  X,
  Send,
  Bot,
  User,
  RefreshCw,
  HelpCircle,
  Lightbulb,
} from 'lucide-react';
import { marked } from 'marked';
import { ChurchTenant, BankAccount, FinancialRecord } from '../types/gloria';
import { resolveCurrencySymbol, isSameCurrency } from '../lib/formatters';

interface GloriaAssistantModalProps {
  isOpen: boolean;
  onClose: () => void;
  church: ChurchTenant;
  accounts: BankAccount[];
  records: FinancialRecord[];
  initialQuery?: string | null;
}

interface ChatMessage {
  id: string;
  sender: 'assistant' | 'user';
  text: string;
  timestamp: string;
}

export const GloriaAssistantModal: React.FC<GloriaAssistantModalProps> = ({
  isOpen,
  onClose,
  church,
  accounts,
  records,
  initialQuery,
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'assistant',
      text: `¡Paz y gracia! Soy el **Asistente de Gloria Finance** para **${church.name}**.\n\nPuedo orientarte en la interpretación de tu Demostrativo de Resultados (DRE), flujo de caja, control de diezmos de diezmos o planificación presupuestaria de los ministerios. ¿En qué te puedo colaborar hoy?`,
      timestamp: 'Ahora',
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen && initialQuery) {
      handleSend(initialQuery);
    }
  }, [isOpen, initialQuery]);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  if (!isOpen) return null;

  const defaultCurrencySymbol = resolveCurrencySymbol(church.currency || church.symbolFormatMoney || 'R$');
  const defaultAccounts = accounts.filter((a) =>
    isSameCurrency(a.symbol || defaultCurrencySymbol, defaultCurrencySymbol)
  );
  const totalBalance = defaultAccounts.reduce((sum, a) => sum + a.balance, 0);
  const totalIncome = records
    .filter((r) => r.type === 'income')
    .reduce((sum, r) => sum + r.amount, 0);
  const totalExpense = records
    .filter((r) => r.type === 'expense')
    .reduce((sum, r) => sum + r.amount, 0);

  const handleSend = async (userText?: string) => {
    const query = userText || input;
    if (!query.trim() || loading) return;

    const userMsg: ChatMessage = {
      id: Math.random().toString(36).slice(2),
      sender: 'user',
      text: query.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const response = await fetch('/api/ai/support-assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: query.trim(),
          context: {
            churchName: church.name,
            pastor: church.pastorName,
            city: church.city,
            totalDisponibilidad: totalBalance,
            totalEntradas: totalIncome,
            totalSalidas: totalExpense,
            cuentas: accounts.map((a) => ({ nombre: a.name, saldo: a.balance })),
          },
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Error al comunicarse con el asistente');
      }

      const botMsg: ChatMessage = {
        id: Math.random().toString(36).slice(2),
        sender: 'assistant',
        text: data.reply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, botMsg]);
    } catch (err: any) {
      const errorMsg: ChatMessage = {
        id: Math.random().toString(36).slice(2),
        sender: 'assistant',
        text: `Disculpa, ocurrió una dificultad: ${err.message || 'Error de conexión'}. Verifica que la variable GEMINI_API_KEY esté activa.`,
        timestamp: 'Error',
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setLoading(false);
    }
  };

  const suggestions = [
    '¿Cómo presentar el DRE a la asamblea anual de la iglesia?',
    '¿Cuál es el protocolo de seguridad para el conteo de ofrendas?',
    '¿Qué recomendaciones existen para el cuidado del patrimonio e inventario?',
    '¿Cómo balancear el presupuesto de alabanza y sonido con los fondos generales?',
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-2xl w-full max-w-2xl h-[85vh] shadow-2xl flex flex-col overflow-hidden border border-slate-200">
        {/* Header */}
        <div className="p-4 border-b border-slate-200 flex items-center justify-between bg-[#462371] text-white">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-purple-700/80 text-[#FF9E01]">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-sm font-bold tracking-tight">Asistente Gloria AI</h3>
                <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-[#FF9E01] text-[#321856]">
                  Mayordomía Eclesial
                </span>
              </div>
              <p className="text-[11px] text-purple-200">{church.name}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-purple-200 hover:text-white hover:bg-purple-700 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Message history */}
        <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-slate-50 text-xs">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex items-start gap-2.5 ${
                msg.sender === 'user' ? 'justify-end' : 'justify-start'
              }`}
            >
              {msg.sender === 'assistant' && (
                <div className="w-7 h-7 rounded-full bg-[#462371] text-[#FF9E01] flex items-center justify-center shrink-0 text-xs shadow-sm mt-0.5">
                  <Bot className="w-4 h-4" />
                </div>
              )}

              <div
                className={`max-w-[85%] rounded-2xl p-3.5 shadow-sm leading-relaxed ${
                  msg.sender === 'user'
                    ? 'bg-[#462371] text-white rounded-tr-none'
                    : 'bg-white border border-slate-200/90 text-slate-800 rounded-tl-none prose prose-sm prose-purple max-w-none'
                }`}
              >
                {msg.sender === 'assistant' ? (
                  <div
                    dangerouslySetInnerHTML={{
                      __html: marked.parse(msg.text) as string,
                    }}
                  />
                ) : (
                  <div>{msg.text}</div>
                )}
                <div
                  className={`text-[9px] mt-1 text-right ${
                    msg.sender === 'user' ? 'text-purple-200' : 'text-slate-400'
                  }`}
                >
                  {msg.timestamp}
                </div>
              </div>

              {msg.sender === 'user' && (
                <div className="w-7 h-7 rounded-full bg-slate-300 text-slate-700 flex items-center justify-center shrink-0 text-xs shadow-sm mt-0.5">
                  <User className="w-4 h-4" />
                </div>
              )}
            </div>
          ))}

          {loading && (
            <div className="flex items-center gap-2 text-slate-500 text-xs p-2">
              <RefreshCw className="w-4 h-4 animate-spin text-[#462371]" />
              <span>Gloria Assistant está formulando una orientación pastoral...</span>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Suggestion pills if few messages */}
        {messages.length <= 2 && (
          <div className="p-3 bg-white border-t border-slate-100 flex flex-wrap gap-1.5">
            <span className="text-[10px] text-slate-400 w-full flex items-center gap-1 font-semibold">
              <Lightbulb className="w-3 h-3 text-[#FF9E01]" /> Consultas frecuentes:
            </span>
            {suggestions.map((sug, idx) => (
              <button
                key={idx}
                onClick={() => handleSend(sug)}
                className="px-2.5 py-1 rounded-lg bg-purple-50 hover:bg-purple-100 text-[#462371] text-[11px] font-medium text-left border border-purple-100 transition-colors"
              >
                {sug}
              </button>
            ))}
          </div>
        )}

        {/* Input */}
        <div className="p-3 bg-white border-t border-slate-200 flex items-center gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Pregunta sobre presupuestos, DRE, mayordomía o compras..."
            className="flex-1 px-3.5 py-2.5 bg-slate-100 border border-slate-200 rounded-xl text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#462371]"
          />
          <button
            onClick={() => handleSend()}
            disabled={loading || !input.trim()}
            className="p-2.5 rounded-xl bg-[#462371] hover:bg-[#321856] active:bg-[#321856] disabled:opacity-50 text-white transition-colors shadow-xs shadow-purple-950/20"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
