import React from 'react';
import { Lock, Unlock } from 'lucide-react';
import type { FinancialMonth } from '../../types/gloria';
import {
  Button,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../ui';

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
          <Table>
            <TableHeader>
              <tr>
                <TableHead>Mes Financiero</TableHead>
                <TableHead align="right">Total Entradas</TableHead>
                <TableHead align="right">Total Salidas</TableHead>
                <TableHead align="right">Superávit / Déficit</TableHead>
                <TableHead align="center">Estado del Mes</TableHead>
                <TableHead align="center">Cierre / Auditoría</TableHead>
                <TableHead align="center">Acción</TableHead>
              </tr>
            </TableHeader>
            <TableBody>
              {financialMonths.map((fm) => {
                const balance = fm.totalIncome - fm.totalExpense;
                const isClosed = fm.status === 'CLOSED';

                return (
                  <TableRow key={fm.id}>
                    <TableCell className="font-bold text-slate-900 dark:text-white">{fm.monthName}</TableCell>
                    <TableCell align="right" className="font-mono text-emerald-700 dark:text-emerald-400 font-semibold">
                      +{churchCurrency} {fm.totalIncome.toLocaleString('es-CL')}
                    </TableCell>
                    <TableCell align="right" className="font-mono text-red-700 dark:text-rose-400 font-semibold">
                      -{churchCurrency} {fm.totalExpense.toLocaleString('es-CL')}
                    </TableCell>
                    <TableCell align="right" className="font-mono font-bold text-slate-900 dark:text-white">
                      {churchCurrency} {balance.toLocaleString('es-CL')}
                    </TableCell>
                    <TableCell align="center">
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
                    </TableCell>
                    <TableCell align="center" className="text-[11px] text-slate-500">
                      {fm.closedBy || '—'}
                    </TableCell>
                    <TableCell align="center">
                      <Button
                        type="button"
                        variant={isClosed ? 'outline' : 'primary'}
                        size="xs"
                        onClick={() => onToggleMonthStatus(fm.id)}
                        className="px-3"
                      >
                        {isClosed ? 'Reabrir Mes' : 'Cerrar Mes'}
                      </Button>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  );
};
