import React, { useState } from 'react';
import { CheckCircle2, MessageSquare } from 'lucide-react';
import type { WhatsAppConfig } from '../../types/gloria';
import { Button, Checkbox, FormField, Input } from '../ui';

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
          <FormField label="Meta App ID" htmlFor="whatsapp-meta-app-id">
            <Input
              id="whatsapp-meta-app-id"
              type="text"
              value={waForm.metaAppId}
              onChange={(e) => setWaForm({ ...waForm, metaAppId: e.target.value })}
              className="font-mono"
            />
          </FormField>

          <FormField
            label="Número Emisor Registrado"
            htmlFor="whatsapp-sender-phone"
          >
            <Input
              id="whatsapp-sender-phone"
              type="text"
              value={waForm.senderPhone}
              onChange={(e) => setWaForm({ ...waForm, senderPhone: e.target.value })}
            />
          </FormField>
        </div>

        <div className="pt-3 border-t border-slate-100 space-y-3">
          <h4 className="font-bold text-slate-800">Mensajes Automáticos Activos</h4>

          <div className="space-y-2">
            <Checkbox
              id="whatsapp-send-tithe-receipt"
              checked={waForm.sendTitheReceipt}
              onChange={(e) =>
                setWaForm({ ...waForm, sendTitheReceipt: e.target.checked })
              }
              className="w-full p-3 rounded-xl bg-slate-50 border border-slate-200"
              label="Envío de Comprobante de Diezmo / Ofrenda"
              description="Cuando se confirme una entrada asignada a un miembro, se le envía un PDF con agradecimiento pastoral."
            />

            <Checkbox
              id="whatsapp-send-schedule-reminder"
              checked={waForm.sendScheduleReminder}
              onChange={(e) =>
                setWaForm({ ...waForm, sendScheduleReminder: e.target.checked })
              }
              className="w-full p-3 rounded-xl bg-slate-50 border border-slate-200"
              label="Recordatorio de Turnos Ministeriales"
              description="Envío 24 horas antes del culto a voluntarios de alabanza, ujieres y multimedia."
            />
          </div>
        </div>

        <div className="pt-3 flex justify-end">
          <Button type="submit" variant="primary" size="md">
            Guardar Configuración WhatsApp
          </Button>
        </div>
      </div>
    </form>
  );
};
