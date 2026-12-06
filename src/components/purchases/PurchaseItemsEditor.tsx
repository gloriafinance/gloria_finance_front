import React, { useState } from 'react';
import { ShoppingBag, Plus, Trash2 } from 'lucide-react';
import { useTranslation } from '../../i18n/useTranslation';
import { CurrencyFormatter } from '../../lib/formatters';
import { Button } from '../ui';

export interface EditablePurchaseItem {
  name: string;
  price: number;
  quantity: number;
  total: number;
}

interface PurchaseItemsEditorProps {
  items: EditablePurchaseItem[];
  onChange: (items: EditablePurchaseItem[]) => void;
  currencySymbol?: string;
  readOnly?: boolean;
}

export const PurchaseItemsEditor: React.FC<PurchaseItemsEditorProps> = ({
  items,
  onChange,
  currencySymbol = 'R$',
  readOnly = false,
}) => {
  const { t, currentLang } = useTranslation();
  CurrencyFormatter.updateLocale(currentLang);

  const [newName, setNewName] = useState('');
  const [newQuantity, setNewQuantity] = useState<number>(1);
  const [newPriceInput, setNewPriceInput] = useState('');
  const [newPrice, setNewPrice] = useState<number>(0);
  const [addItemError, setAddItemError] = useState<string | null>(null);

  // Exact pattern matching AddRecordModal: cents accumulator mask on digits
  const handlePriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawVal = e.target.value;
    const digitsOnly = rawVal.replace(/\D/g, '');
    if (!digitsOnly) {
      setNewPriceInput('');
      setNewPrice(0);
      return;
    }
    const masked = CurrencyFormatter.formatInput(digitsOnly, currencySymbol);
    const numeric = CurrencyFormatter.cleanCurrency(masked, currencySymbol);
    setNewPriceInput(masked);
    setNewPrice(numeric);
    setAddItemError(null);
  };

  const handleAddItem = (e?: React.FormEvent) => {
    if (e) e.preventDefault();

    if (!newName.trim()) {
      setAddItemError(t.purchases.modal.productName);
      return;
    }
    if (newQuantity <= 0) {
      return;
    }
    if (newPrice <= 0) {
      setAddItemError(t.purchases.modal.errTotal);
      return;
    }

    const itemTotal = Number((newPrice * newQuantity).toFixed(2));
    const newItem: EditablePurchaseItem = {
      name: newName.trim(),
      quantity: newQuantity,
      price: newPrice,
      total: itemTotal,
    };

    onChange([...items, newItem]);
    setNewName('');
    setNewQuantity(1);
    setNewPriceInput('');
    setNewPrice(0);
    setAddItemError(null);
  };

  const handleRemoveItem = (index: number) => {
    const updated = items.filter((_, idx) => idx !== index);
    onChange(updated);
  };

  const grandTotal = Number(
    items.reduce((sum, item) => sum + (Number(item.total) || 0), 0).toFixed(2)
  );

  return (
    <div className="space-y-3 font-sans">
      <div className="flex items-center justify-between">
        <label className="text-[11px] font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
          <ShoppingBag className="w-3.5 h-3.5 text-[#462371] dark:text-purple-400" />
          <span>{t.purchases.modal.itemsTitle}</span>
          <span className="text-slate-400 font-normal">({items.length})</span>
        </label>
        {items.length > 0 && (
          <span className="text-xs font-mono font-bold text-slate-900 dark:text-white">
            {CurrencyFormatter.formatCurrency(grandTotal, currencySymbol)}
          </span>
        )}
      </div>

      {/* Add Item Row (Form) matching AddRecordModal styling pattern */}
      {!readOnly && (
        <div className="p-3.5 bg-slate-50/70 dark:bg-slate-800/50 rounded-2xl border border-slate-200/80 dark:border-slate-700/80 space-y-2.5">
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-center">
            {/* Product / Service Name */}
            <div className="sm:col-span-6">
              <input
                type="text"
                placeholder={t.purchases.modal.productName}
                value={newName}
                onChange={(e) => {
                  setNewName(e.target.value);
                  setAddItemError(null);
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleAddItem();
                  }
                }}
                className="w-full px-3 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-medium text-slate-900 dark:text-white focus:outline-none focus:border-[#462371] shadow-2xs"
              />
            </div>

            {/* Quantity */}
            <div className="sm:col-span-2">
              <input
                type="number"
                min="1"
                placeholder={t.purchases.detail.quantity}
                value={newQuantity}
                onChange={(e) =>
                  setNewQuantity(Math.max(1, parseInt(e.target.value, 10) || 1))
                }
                className="w-full px-3 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-bold font-mono text-slate-900 dark:text-white focus:outline-none focus:border-[#462371] text-center shadow-2xs"
              />
            </div>

            {/* Price with absolute prefix matching AddRecordModal pattern */}
            <div className="sm:col-span-3">
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400 dark:text-slate-500 font-bold font-mono text-xs">
                  {currencySymbol}
                </div>
                <input
                  type="text"
                  inputMode="numeric"
                  placeholder={CurrencyFormatter.getPlaceholder(currencySymbol)}
                  value={newPriceInput}
                  onChange={handlePriceChange}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleAddItem();
                    }
                  }}
                  className="w-full pl-11 pr-3 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-bold font-mono text-slate-900 dark:text-white focus:outline-none focus:border-[#462371] text-right shadow-2xs"
                />
              </div>
            </div>

            {/* Add Button */}
            <div className="sm:col-span-1 flex items-center justify-end">
              <Button
                variant="primary"
                size="sm"
                icon={<Plus className="w-4 h-4" />}
                onClick={() => handleAddItem()}
                title={t.purchases.modal.addItem}
                className="w-full h-9"
              />
            </div>
          </div>

          {addItemError && (
            <p className="text-[11px] text-rose-500 font-medium pl-1">
              {addItemError}
            </p>
          )}
        </div>
      )}

      {/* Items List Table */}
      {items.length === 0 ? (
        <div className="p-4 text-center text-xs text-slate-400 dark:text-slate-500 border border-dashed border-slate-200 dark:border-slate-800 rounded-xl">
          {t.purchases.modal.errItemsRequired}
        </div>
      ) : (
        <div className="overflow-hidden border border-slate-200 dark:border-slate-800 rounded-xl bg-white dark:bg-slate-900">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-100 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/40 text-slate-500 font-semibold text-[11px]">
                <th className="py-2.5 px-3.5">{t.purchases.detail.product}</th>
                <th className="py-2.5 px-3 text-center">{t.purchases.detail.quantity}</th>
                <th className="py-2.5 px-3.5 text-right">{t.purchases.detail.unitPrice}</th>
                <th className="py-2.5 px-3.5 text-right">{t.purchases.detail.totalPrice}</th>
                {!readOnly && <th className="py-2.5 px-3 text-center w-10"></th>}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {items.map((item, idx) => (
                <tr
                  key={idx}
                  className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30"
                >
                  <td className="py-2.5 px-3.5 font-medium text-slate-900 dark:text-white">
                    {item.name}
                  </td>
                  <td className="py-2.5 px-3 text-center font-mono text-slate-600 dark:text-slate-300">
                    {item.quantity}
                  </td>
                  <td className="py-2.5 px-3.5 text-right font-mono text-slate-600 dark:text-slate-300">
                    {CurrencyFormatter.formatCurrency(item.price, currencySymbol)}
                  </td>
                  <td className="py-2.5 px-3.5 text-right font-mono font-bold text-slate-900 dark:text-white">
                    {CurrencyFormatter.formatCurrency(item.total, currencySymbol)}
                  </td>
                  {!readOnly && (
                    <td className="py-2.5 px-3 text-center">
                      <button
                        type="button"
                        onClick={() => handleRemoveItem(idx)}
                        className="p-1 text-slate-400 hover:text-rose-600 rounded-lg hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors"
                        title={t.common.cancel}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
