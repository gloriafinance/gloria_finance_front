import React from 'react';
import { Eye, FileText, ShoppingBag } from 'lucide-react';
import { PurchaseModel } from '../../services/purchaseApiService';
import { useTranslation } from '../../i18n/useTranslation';
import { CurrencyFormatter, formatDateDDMMYYYY } from '../../lib/formatters';
import {
  DataTable,
  Table,
  TableHeader,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  TableEmpty,
  TableSkeleton,
  Button,
} from '../ui';

interface PurchasesTableProps {
  purchases: PurchaseModel[];
  isLoading: boolean;
  currencySymbol?: string;
  onViewPurchase: (purchase: PurchaseModel) => void;
  pagination?: React.ReactNode;
}

export const PurchasesTable: React.FC<PurchasesTableProps> = ({
  purchases,
  isLoading,
  currencySymbol = 'R$',
  onViewPurchase,
  pagination,
}) => {
  const { t } = useTranslation();

  return (
    <DataTable pagination={pagination}>
      <Table>
        <TableHeader>
          <tr>
            <TableHead>{t.purchases.table.date}</TableHead>
            <TableHead>{t.purchases.table.description}</TableHead>
            <TableHead align="right">{t.purchases.table.tax}</TableHead>
            <TableHead align="right">{t.purchases.table.total}</TableHead>
            <TableHead align="center">{t.purchases.table.actions}</TableHead>
          </tr>
        </TableHeader>
        <TableBody>
          {isLoading ? (
            <TableSkeleton rows={5} cols={5} />
          ) : purchases.length === 0 ? (
            <TableEmpty
              icon={<ShoppingBag className="w-6 h-6" />}
              title={t.purchases.table.noPurchases}
              colSpan={5}
            />
          ) : (
            purchases.map((purchase) => {
              const itemsCount = purchase.items?.length || 0;
              return (
                <TableRow
                  key={purchase.purchaseId}
                  onClick={() => onViewPurchase(purchase)}
                  className="cursor-pointer group"
                >
                  {/* Date */}
                  <TableCell nowrap className="font-mono text-slate-600 dark:text-slate-300">
                    {formatDateDDMMYYYY(purchase.purchaseDate)}
                  </TableCell>

                  {/* Description & items badge */}
                  <TableCell className="min-w-[220px] max-w-sm">
                    <div className="font-semibold text-slate-900 dark:text-white line-clamp-1">
                      {purchase.description}
                    </div>
                    <div className="flex items-center gap-2 mt-0.5 text-[11px] text-slate-400">
                      <span>
                        {itemsCount} {itemsCount === 1 ? 'item' : 'itens'}
                      </span>
                      {purchase.invoice && (
                        <>
                          <span>·</span>
                          <span className="text-[#462371] dark:text-purple-400 flex items-center gap-0.5">
                            <FileText className="w-3 h-3" />
                            <span>Fatura</span>
                          </span>
                        </>
                      )}
                    </div>
                  </TableCell>

                  {/* Tax */}
                  <TableCell align="right" nowrap className="font-mono text-slate-600 dark:text-slate-300">
                    {CurrencyFormatter.formatCurrency(purchase.tax, currencySymbol)}
                  </TableCell>

                  {/* Total */}
                  <TableCell align="right" nowrap className="font-mono font-bold text-slate-900 dark:text-white">
                    {CurrencyFormatter.formatCurrency(purchase.total, currencySymbol)}
                  </TableCell>

                  {/* Actions */}
                  <TableCell align="center" nowrap>
                    <Button
                      variant="outline"
                      size="xs"
                      icon={<Eye className="w-3.5 h-3.5" />}
                      onClick={(e) => {
                        e.stopPropagation();
                        onViewPurchase(purchase);
                      }}
                      className="mx-auto"
                    >
                      {t.purchases.table.viewDetail}
                    </Button>
                  </TableCell>
                </TableRow>
              );
            })
          )}
        </TableBody>
      </Table>
    </DataTable>
  );
};
