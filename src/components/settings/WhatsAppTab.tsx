import React, { useState } from 'react';
import { CheckCircle2, MessageSquare } from 'lucide-react';
import type { WhatsAppConfig } from '../../types/gloria';

interface WhatsAppTabProps {
  whatsappConfig: WhatsAppConfig;
  onUpdateWhatsAppConfig: (config: WhatsAppConfig) => void;
}

export const WhatsAppTab: React.FC<WhatsAppTabProps> = ({
  whatsappConfig,
  onUpdateWhatsAppConfig,
}) => {
  const [waForm, setWaForm] = useState<WhatsAppConfig>({ ...whatsappConfig });
  const [waSavedMsg, setWaSavedMsg] = useState(false);

  const handleSaveWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateWhatsAppConfig(waForm);
    setWaSavedMsg(true);
    setTimeout(() => setWaSavedMsg(false), 2500);
  };

  return (
    <form onSubmit={handleSaveWhatsApp} className="space-y-6">
      {waSavedMsg && (
        <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          <span>¡Configuración de WhatsApp guardada exitosamente!</span>
        </div>
      )}

      <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm space-y-4 text-xs">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div>
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-emerald-600" />
              <span>Integración Oficial de WhatsApp (Meta Cloud API)</span>
            </h3>
            <p className="text-slate-500 mt-0.5">
              Conexión directa con la API de Meta para enviar comprobantes de ofrendas y recordatorios
            </p>
          </div>
          <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase bg-emerald-100 text-emerald-800 border border-emerald-200">
            Conectado
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="font-semibold text-slate-700 block mb-1">Meta App ID</label>
            <input
              type="text"
              value={waForm.metaAppId}
              onChange={(e) => setWaForm({ ...waForm, metaAppId: e.target.value })}
              className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:outline-none focus:border-[#462371] font-mono"
            />
          </div>

          <div>
            <label className="font-semibold text-slate-700 block mb-1">
              Número Emisor Registrado
            </label>
            <input
              type="text"
              value={waForm.senderPhone}
              onChange={(e) => setWaForm({ ...waForm, senderPhone: e.target.value })}
              className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:outline-none focus:border-[#462371]"
            />
          </div>
        </div>

        <div className="pt-3 border-t border-slate-100 space-y-3">
          <h4 className="font-bold text-slate-800">Mensajes Automáticos Activos</h4>

          <div className="space-y-2">
            <label className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 border border-slate-200 cursor-pointer">
              <input
                type="checkbox"
                checked={waForm.sendTitheReceipt}
                onChange={(e) =>
                  setWaForm({ ...waForm, sendTitheReceipt: e.target.checked })
                }
                className="rounded text-[#462371] focus:ring-[#462371] w-4 h-4"
              />
              <div>
                <span className="font-bold text-slate-800 block">
                  Envío de Comprobante de Diezmo / Ofrenda
                </span>
                <span className="text-[11px] text-slate-500">
                  Cuando se confirme una entrada asignada a un miembro, se le envía un PDF con agradecimiento pastoral.
                </span>
              </div>
            </label>

            <label className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 border border-slate-200 cursor-pointer">
              <input
                type="checkbox"
                checked={waForm.sendScheduleReminder}
                onChange={(e) =>
                  setWaForm({ ...waForm, sendScheduleReminder: e.target.checked })
                }
                className="rounded text-[#462371] focus:ring-[#462371] w-4 h-4"
              />
              <div>
                <span className="font-bold text-slate-800 block">
                  Recordatorio de Turnos Ministeriales
                </span>
                <span className="text-[11px] text-slate-500">
                  Envío 24 horas antes del culto a voluntarios de alabanza, ujieres y multimedia.
                </span>
              </div>
            </label>
          </div>
        </div>

        <div className="pt-3 flex justify-end">
          <button
            type="submit"
            className="px-5 py-2.5 rounded-xl bg-[#462371] hover:bg-[#321856] active:bg-[#321856] text-white font-bold text-xs shadow-md shadow-purple-950/20"
          >
            Guardar Configuración WhatsApp
          </button>
        </div>
      </div>
    </form>
  );
};
