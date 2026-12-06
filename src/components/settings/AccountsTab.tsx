import React from 'react';
import type { BankAccount, ChurchTenant } from '../../types/gloria';

interface AccountsTabProps {
  accounts: BankAccount[];
  church: ChurchTenant;
  onUpdateChurch: (updated: ChurchTenant) => void;
}

export const AccountsTab: React.FC<AccountsTabProps> = ({
  accounts,
  church,
  onUpdateChurch,
}) => {
  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm">
        <div>
          <h3 className="text-sm font-bold text-slate-900">
            Cuentas de Disponibilidad (Caja & Bancos)
          </h3>
          <p className="text-xs text-slate-500">
            Administración de cuentas corrientes, cajas físicas e integración Asaas/PIX
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {accounts.map((acc) => (
          <div
            key={acc.id}
            className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm space-y-3 relative overflow-hidden"
          >
            <div
              className="absolute top-0 left-0 right-0 h-1.5"
              style={{ backgroundColor: acc.color }}
            />
            <div className="flex justify-between items-start pt-1">
              <div>
                <span className="text-[10px] uppercase font-bold text-slate-400">
                  {acc.bank}
                </span>
                <h4 className="text-sm font-bold text-slate-900">{acc.name}</h4>
              </div>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 font-semibold">
                Activa
              </span>
            </div>

            <div className="text-xs text-slate-600 space-y-0.5">
              <p>
                Número:{' '}
                <strong className="font-mono text-slate-900">{acc.accountNumber}</strong>
              </p>
              <p>Sucursal: {acc.agency || 'Principal'}</p>
            </div>

            <div className="pt-2 border-t border-slate-100">
              <span className="text-[10px] uppercase font-bold text-slate-400 block">
                Saldo Conciliado
              </span>
              <div className="text-xl font-black text-slate-900">
                {church.currency} {acc.balance.toLocaleString('es-CL')}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Asaas / Gateway Connection Banner */}
      <div className="p-5 rounded-2xl bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs">
        <div className="flex items-start gap-3">
          <div className="p-2.5 rounded-xl bg-blue-600 text-white font-bold">ASAAS</div>
          <div>
            <div className="flex items-center gap-2">
              <h4 className="font-bold text-blue-950 text-sm">
                Pasarela Bancaria Asaas / PIX Automatizada
              </h4>
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${church.asaasConnect ? 'bg-emerald-100 text-emerald-800 border border-emerald-300' : 'bg-amber-100 text-amber-800 border border-amber-300'}`}>
                {church.asaasConnect ? 'Conectado a Asaas' : 'Desconectado'}
              </span>
            </div>
            <p className="text-blue-800/80 mt-0.5">
              Endpoint: <code>/api/v1/bank/asaas/connect</code>. Sincronización de cobranzas bancarias, PIX y conciliación de cuentas por cobrar.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => {
            const nextState = !church.asaasConnect;
            onUpdateChurch({ ...church, asaasConnect: nextState });
          }}
          className={`px-4 py-2 rounded-xl font-bold shrink-0 shadow-sm transition-colors ${church.asaasConnect ? 'bg-[#3bd501] hover:bg-[#32b901] text-slate-900' : 'bg-blue-600 hover:bg-blue-500 text-white'}`}
        >
          {church.asaasConnect ? 'Cuenta Conectada (Activa)' : 'Conectar Asaas'}
        </button>
      </div>
    </div>
  );
};
