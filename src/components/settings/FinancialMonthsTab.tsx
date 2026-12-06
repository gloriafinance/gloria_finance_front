import React from 'react';
import { Lock, Unlock } from 'lucide-react';
import type { FinancialMonth } from '../../types/gloria';

interface FinancialMonthsTabProps {
  financialMonths: FinancialMonth[];
  churchCurrency: string;
  onToggleMonthStatus: (monthId: string) => void;
}

export const FinancialMonthsTab: React.FC<FinancialMonthsTabProps> = ({
  financialMonths,
  churchCurrency,
  onToggleMonthStatus,
}) => {
  return (
    <div className="space-y-4">
      <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-sm font-bold text-slate-900">
            Meses Financieros & Cierre Contable (Período 2026)
          </h3>
          <p className="text-xs text-slate-500">
            Bloquea o desbloquea meses para proteger los libros contables tras la auditoría pastoral
          </p>
        </div>
        <div className="text-xs text-slate-500">
          Año Fiscal: <strong className="text-slate-800">2026</strong>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold uppercase text-[10px]">
              <tr>
                <th className="py-3 px-4">Mes Financiero</th>
                <th className="py-3 px-4 text-right">Total Entradas</th>
                <th className="py-3 px-4 text-right">Total Salidas</th>
                <th className="py-3 px-4 text-right">Superávit / Déficit</th>
                <th className="py-3 px-4 text-center">Estado del Mes</th>
                <th className="py-3 px-4 text-center">Cierre / Auditoría</th>
                <th className="py-3 px-4 text-center">Acción</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {financialMonths.map((fm) => {
                const balance = fm.totalIncome - fm.totalExpense;
                const isClosed = fm.status === 'CLOSED';

                return (
                  <tr key={fm.id} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/90 transition-colors">
                    <td className="py-3.5 px-4 font-bold text-slate-900 dark:text-white">{fm.monthName}</td>
                    <td className="py-3.5 px-4 text-right font-mono text-emerald-700 dark:text-emerald-400 font-semibold">
                      +{churchCurrency} {fm.totalIncome.toLocaleString('es-CL')}
                    </td>
                    <td className="py-3.5 px-4 text-right font-mono text-red-700 dark:text-rose-400 font-semibold">
                      -{churchCurrency} {fm.totalExpense.toLocaleString('es-CL')}
                    </td>
                    <td className="py-3.5 px-4 text-right font-mono font-bold text-slate-900 dark:text-white">
                      {churchCurrency} {balance.toLocaleString('es-CL')}
                    </td>
                    <td className="py-3.5 px-4 text-center">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase flex items-center justify-center gap-1 w-24 mx-auto ${
                          isClosed
                            ? 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-300 dark:border-slate-700'
                            : 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800'
                        }`}
                      >
                        {isClosed ? (
                          <>
                            <Lock className="w-3 h-3 text-slate-600" /> Cerrado
                          </>
                        ) : (
                          <>
                            <Unlock className="w-3 h-3 text-emerald-600" /> Abierto
                          </>
                        )}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-center text-[11px] text-slate-500">
                      {fm.closedBy || '—'}
                    </td>
                    <td className="py-3.5 px-4 text-center">
                      <button
                        onClick={() => onToggleMonthStatus(fm.id)}
                        className={`px-3 py-1 rounded-xl text-[11px] font-bold transition-colors ${
                          isClosed
                            ? 'bg-slate-200 hover:bg-slate-300 text-slate-700'
                            : 'bg-purple-100 hover:bg-purple-200 text-[#462371]'
                        }`}
                      >
                        {isClosed ? 'Reabrir Mes' : 'Cerrar Mes'}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
