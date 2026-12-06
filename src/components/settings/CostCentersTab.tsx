import React, { useState } from 'react';
import { Building2, CalendarDays, Mail, Pencil, Phone, Tag, UserRound } from 'lucide-react';
import type { ApiCostCenter } from '../../types/gloria';
import { useTranslation } from '../../i18n/useTranslation';
import { parseCostCenterCategory } from '../../i18n/costCenterCategories';
import { Badge, Button, EmptyState, LoadingState } from '../ui';
import { CostCenterEditModal } from './CostCenterEditModal';
import type { UpdateCostCenterInput } from '../../hooks/useFinancialRecordsApiQueries';

interface CostCentersTabProps {
  costCenters: ApiCostCenter[];
  isLoading: boolean;
  error: unknown;
  onRetry: () => void;
  onUpdateCostCenter: (input: UpdateCostCenterInput) => Promise<unknown>;
  isUpdatingCostCenter: boolean;
}

export const CostCentersTab: React.FC<CostCentersTabProps> = ({
  costCenters,
  isLoading,
  error,
  onRetry,
  onUpdateCostCenter,
  isUpdatingCostCenter,
}) => {
  const { t, currentLang } = useTranslation();
  const text = t.financialConfiguration;
  const [editingCenter, setEditingCenter] = useState<ApiCostCenter | null>(null);

  const formatCreatedAt = (value?: string) => {
    if (!value) return null;
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return null;

    return new Intl.DateTimeFormat(currentLang, { dateStyle: 'medium' }).format(date);
  };

  return (
    <section className="space-y-4">
      <header className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <h2 className="text-sm font-bold text-slate-900 dark:text-slate-100">
          {text.costCenterListTitle}
        </h2>
        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
          {text.costCenterListSubtitle}
        </p>
      </header>

      {isLoading ? (
        <LoadingState compact title={text.costCenterLoading} />
      ) : error ? (
        <EmptyState
          icon={<Building2 className="h-5 w-5" />}
          title={text.costCenterErrorTitle}
          description={text.costCenterErrorDescription}
          action={(
            <Button variant="outline" size="sm" onClick={onRetry}>
              {text.costCenterRetry}
            </Button>
          )}
        />
      ) : costCenters.length === 0 ? (
        <EmptyState
          icon={<Building2 className="h-5 w-5" />}
          title={text.costCenterEmptyTitle}
          description={text.costCenterEmptyDescription}
        />
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {costCenters.map((center) => {
            const createdAt = formatCreatedAt(center.createdAt);
            const responsibleName = center.responsible?.name?.trim();

            return (
              <article
                key={center.costCenterId}
                className="space-y-4 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Badge variant="purple" size="xs" icon={<Tag className="h-3 w-3" />}>
                    {text.costCenterCode}: {center.costCenterId}
                  </Badge>
                  <Badge variant={center.active ? 'success' : 'neutral'} size="xs">
                    {center.active ? text.costCenterActive : text.costCenterInactive}
                  </Badge>
                </div>

                <div className="space-y-2">
                  <div className="flex items-start gap-2">
                    <Building2 className="mt-0.5 h-4 w-4 shrink-0 text-[#462371] dark:text-purple-300" />
                    <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                      {center.name}
                    </h3>
                  </div>
                  {center.category && (
                    <Badge variant="neutral" size="xs">
                      {parseCostCenterCategory(center.category, text)}
                    </Badge>
                  )}
                  <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {center.description?.trim() || text.costCenterNoDescription}
                  </p>
                </div>

                <div className="space-y-2 border-t border-slate-100 pt-3 dark:border-slate-800">
                  <div className="flex items-start gap-2 text-xs">
                    <UserRound className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400" />
                    <div className="min-w-0">
                      <p className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">
                        {text.costCenterResponsible}
                      </p>
                      <p className="break-words font-medium text-slate-700 dark:text-slate-200">
                        {responsibleName || text.costCenterNoResponsible}
                      </p>
                    </div>
                  </div>
                  {center.responsible?.email && (
                    <div className="flex items-start gap-2 text-xs text-slate-600 dark:text-slate-300">
                      <Mail className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400" />
                      <span className="break-all">{center.responsible.email}</span>
                    </div>
                  )}
                  {center.responsible?.phone && (
                    <div className="flex items-start gap-2 text-xs text-slate-600 dark:text-slate-300">
                      <Phone className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400" />
                      <span>{center.responsible.phone}</span>
                    </div>
                  )}
                </div>

                {createdAt && (
                  <div className="flex items-center gap-2 border-t border-slate-100 pt-3 text-[11px] text-slate-500 dark:border-slate-800 dark:text-slate-400">
                    <CalendarDays className="h-3.5 w-3.5 shrink-0" />
                    <span>{text.costCenterCreatedAt}: {createdAt}</span>
                  </div>
                )}

                <div className="flex justify-end border-t border-slate-100 pt-3 dark:border-slate-800">
                  <Button
                    variant="primary"
                    size="xs"
                    icon={<Pencil className="h-3.5 w-3.5" />}
                    onClick={() => setEditingCenter(center)}
                    disabled={isUpdatingCostCenter}
                  >
                    {text.costCenterEdit}
                  </Button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {editingCenter && (
        <CostCenterEditModal
          key={editingCenter.costCenterId}
          center={editingCenter}
          isSaving={isUpdatingCostCenter}
          onClose={() => setEditingCenter(null)}
          onSave={onUpdateCostCenter}
        />
      )}
    </section>
  );
};
