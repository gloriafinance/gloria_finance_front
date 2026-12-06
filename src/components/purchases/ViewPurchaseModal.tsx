import React from 'react';
import {
  ShoppingBag,
  FileText,
  Download,
} from 'lucide-react';
import { PurchaseModel } from '../../services/purchaseApiService';
import { useTranslation } from '../../i18n/useTranslation';
import { CurrencyFormatter, formatDateDDMMYYYY } from '../../lib/formatters';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';

interface ViewPurchaseModalProps {
  purchase: PurchaseModel | null;
  currencySymbol?: string;
  onClose: () => void;
}

export const ViewPurchaseModal: React.FC<ViewPurchaseModalProps> = ({
  purchase,
  currencySymbol = 'R$',
  onClose,
}) => {
  const { t } = useTranslation();

  if (!purchase) return null;

  const isPdf =
    purchase.invoice &&
    (purchase.invoice.toLowerCase().includes('.pdf') ||
      purchase.invoice.toLowerCase().startsWith('data:application/pdf') ||
      purchase.invoice.toLowerCase().includes('application/pdf'));

  return (
    <Modal isOpen={Boolean(purchase)} onClose={onClose} size="2xl">
      <Modal.Header
        title={`${t.purchases.table.purchaseNumber} #${purchase.purchaseId.slice(0, 8)}`}
        subtitle={t.purchases.detail.title}
        icon={<ShoppingBag className="w-5 h-5 text-[#462371] dark:text-purple-300" />}
        onClose={onClose}
      />

      <Modal.Body className="space-y-6">
        {/* Main Info Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/80">
            <span className="text-[10px] uppercase font-bold text-slate-400 block mb-1">
              {t.purchases.detail.date}
            </span>
            <span className="font-mono font-bold text-slate-900 dark:text-white text-xs">
              {formatDateDDMMYYYY(purchase.purchaseDate)}
            </span>
          </div>

          <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/80">
            <span className="text-[10px] uppercase font-bold text-slate-400 block mb-1">
              {t.purchases.detail.tax}
            </span>
            <span className="font-mono font-bold text-slate-900 dark:text-white text-xs">
              {CurrencyFormatter.formatCurrency(purchase.tax, currencySymbol)}
            </span>
          </div>

          <div className="p-3.5 rounded-2xl bg-purple-50 dark:bg-purple-950/40 border border-purple-200/80 dark:border-purple-800/80 col-span-2">
            <span className="text-[10px] uppercase font-bold text-[#462371] dark:text-purple-300 block mb-1">
              {t.purchases.detail.total}
            </span>
            <span className="font-mono font-black text-[#462371] dark:text-purple-300 text-sm">
              {CurrencyFormatter.formatCurrency(purchase.total, currencySymbol)}
            </span>
          </div>
        </div>

        {/* Description */}
        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/80 space-y-1">
          <span className="text-[10px] uppercase font-bold text-slate-400">
            {t.purchases.detail.description}
          </span>
          <p className="text-xs font-semibold text-slate-900 dark:text-white leading-relaxed">
            {purchase.description || '—'}
          </p>
        </div>

        {/* Table of items */}
        <div className="space-y-2">
          <h3 className="font-bold text-slate-900 dark:text-white text-xs flex items-center gap-2">
            <ShoppingBag className="w-3.5 h-3.5 text-[#462371] dark:text-purple-400" />
            <span>{t.purchases.detail.itemsTitle}</span>
            <span className="text-slate-400 font-normal">({purchase.items.length})</span>
          </h3>

          {purchase.items.length === 0 ? (
            <p className="text-slate-400 text-xs italic py-2">
              {t.purchases.modal.errItemsRequired}
            </p>
          ) : (
            <div className="overflow-hidden border border-slate-200 dark:border-slate-800 rounded-xl bg-white dark:bg-slate-900">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="bg-slate-50 dark:bg-slate-800/60 text-slate-400 dark:text-slate-500 font-bold border-b border-slate-200 dark:border-slate-800 text-[10px] uppercase tracking-wider">
                      <th className="py-2.5 px-3">{t.purchases.detail.product}</th>
                      <th className="py-2.5 px-3">{t.purchases.detail.quantity}</th>
                      <th className="py-2.5 px-3">{t.purchases.detail.unitPrice}</th>
                      <th className="py-2.5 px-3 text-right">{t.purchases.detail.totalPrice}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-slate-700 dark:text-slate-300">
                    {purchase.items.map((item, idx) => (
                      <tr key={idx} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30">
                        <td className="py-2 px-3 font-medium">{item.name}</td>
                        <td className="py-2 px-3 font-mono">{item.quantity}</td>
                        <td className="py-2 px-3 font-mono">
                          {CurrencyFormatter.formatCurrency(item.price, currencySymbol)}
                        </td>
                        <td className="py-2 px-3 font-mono font-bold text-right text-slate-900 dark:text-white">
                          {CurrencyFormatter.formatCurrency(item.total, currencySymbol)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>

        {/* Invoice View */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-slate-900 dark:text-white text-xs flex items-center gap-2">
              <FileText className="w-3.5 h-3.5 text-[#462371] dark:text-purple-400" />
              <span>{t.purchases.detail.invoiceTitle}</span>
            </h3>

            {purchase.invoice && (
              <a
                href={purchase.invoice}
                download="fatura_anexo"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#462371] dark:text-purple-300 hover:underline"
              >
                <Download className="w-3.5 h-3.5" />
                <span>{t.purchases.detail.downloadInvoice}</span>
              </a>
            )}
          </div>

          {!purchase.invoice ? (
            <div className="p-6 text-center text-xs text-slate-400 dark:text-slate-500 border border-dashed border-slate-200 dark:border-slate-800 rounded-2xl">
              {t.purchases.detail.noInvoice}
            </div>
          ) : isPdf ? (
            <div className="w-full h-80 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950">
              <iframe
                src={purchase.invoice}
                title="Fatura PDF"
                className="w-full h-full border-0"
              />
            </div>
          ) : (
            <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 flex items-center justify-center">
              <img
                src={purchase.invoice}
                alt="Fatura"
                className="max-h-80 object-contain rounded-xl shadow-md"
              />
            </div>
          )}
        </div>
      </Modal.Body>

      <Modal.Footer>
        <Button variant="outline" size="md" onClick={onClose}>
          {t.purchases.detail.close}
        </Button>
      </Modal.Footer>
    </Modal>
  );
};