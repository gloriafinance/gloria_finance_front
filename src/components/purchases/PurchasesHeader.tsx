import React from 'react';
import { ShoppingBag, Plus, RotateCw } from 'lucide-react';
import { useTranslation } from '../../i18n/useTranslation';
import { Button } from '../ui';

interface PurchasesHeaderProps {
  totalCount: number;
  isLoading: boolean;
  onRefresh: () => void;
  onOpenNewPurchase: () => void;
}

export const PurchasesHeader: React.FC<PurchasesHeaderProps> = ({
  totalCount,
  isLoading,
  onRefresh,
  onOpenNewPurchase,
}) => {
  const { t } = useTranslation();

  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2">
      <div className="flex items-center gap-3">
        <div className="w-11 h-11 rounded-2xl bg-[#462371]/10 dark:bg-[#462371]/25 flex items-center justify-center text-[#462371] dark:text-purple-300">
          <ShoppingBag className="w-6 h-6" />
        </div>
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight">
              {t.purchases.title}
            </h1>
            <span className="px-2 py-0.5 text-[11px] font-mono font-bold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-lg">
              {totalCount}
            </span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            {t.purchases.subtitle}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <Button
          type="button"
          variant="outline"
          size="md"
          onClick={onRefresh}
          disabled={isLoading}
          aria-label={t.common.refresh}
          title={t.common.refresh}
          icon={<RotateCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />}
        />

        <Button
          type="button"
          variant="primary"
          size="md"
          onClick={onOpenNewPurchase}
          icon={<Plus className="w-4 h-4" />}
        >
          {t.purchases.newPurchase}
        </Button>
      </div>
    </div>
  );
};
