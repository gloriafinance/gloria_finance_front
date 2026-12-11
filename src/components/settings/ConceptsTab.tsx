import React, { useState } from 'react';
import { CheckCircle2, Edit2, Info, Plus, QrCode, Tag, XCircle } from 'lucide-react';
import { ConceptType, StatementCategory } from '../../types/gloria';
import type {
  FinancialConcept,
  FinancialConceptPix,
  FilterFinancialConceptRequest,
} from '../../types/gloria';
import type { SaveFinancialConceptInput } from '../../hooks/useFinancialRecordsApiQueries';
import { useTranslation } from '../../i18n/useTranslation';
import { FinancialConceptFormModal } from './FinancialConceptFormModal';
import { FinancialConceptPixModal } from './FinancialConceptPixModal';
import {
  Badge,
  Button,
  ConfirmDialog,
  DataTable,
  EmptyState,
  FormField,
  Input,
  LoadingState,
  Modal,
  SearchInput,
  SearchableSelect,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../ui';

interface ConceptsTabProps {
  concepts: FinancialConcept[];
  onSaveConcept: (input: SaveFinancialConceptInput) => Promise<unknown>;
  onCreateStaticPix: (
    concept: Pick<FinancialConcept, 'id' | 'type'>
  ) => Promise<FinancialConceptPix>;
  creatingPixConceptId: string | null;
  isSaving: boolean;
  isLoading: boolean;
  error: unknown;
  onRetry: () => void;
  filters: FilterFinancialConceptRequest;
  onFiltersChange: (filters: FilterFinancialConceptRequest) => void;
}

export const ConceptsTab: React.FC<ConceptsTabProps> = ({
  concepts,
  onSaveConcept,
  onCreateStaticPix,
  creatingPixConceptId,
  isSaving,
  isLoading,
  error,
  onRetry,
  filters,
  onFiltersChange,
}) => {
  const { t } = useTranslation();
  const text = t.financialConfiguration;
  const [isGuideOpen, setIsGuideOpen] = useState(false);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingConcept, setEditingConcept] = useState<FinancialConcept | null>(null);
  const [viewingPixConcept, setViewingPixConcept] = useState<FinancialConcept | null>(null);
  const [conceptToConfirmStaticPix, setConceptToConfirmStaticPix] = useState<FinancialConcept | null>(null);
  const [pixActionError, setPixActionError] = useState<{ conceptId: string; message: string } | null>(null);
  const [nameSearch, setNameSearch] = useState('');

  const openNewConceptForm = () => {
    setEditingConcept(null);
    setIsFormOpen(true);
  };

  const openEditConceptForm = (concept: FinancialConcept) => {
    setEditingConcept(concept);
    setIsFormOpen(true);
  };

  const closeConceptForm = () => {
    if (isSaving) return;
    setIsFormOpen(false);
    setEditingConcept(null);
  };

  const handleCreateStaticPix = async (concept: FinancialConcept) => {
    if (concept.type !== 'INCOME' || creatingPixConceptId) return;

    setPixActionError(null);
    try {
      const pix = await onCreateStaticPix({ id: concept.id, type: concept.type });
      setViewingPixConcept({ ...concept, pix });
      setConceptToConfirmStaticPix(null);
    } catch {
      setPixActionError({
        conceptId: concept.id,
        message: text.createStaticPixError,
      });
      setConceptToConfirmStaticPix(null);
    }
  };

  const typeLabel = (type: FinancialConcept['type']) => {
    if (type === 'INCOME') return text.income;
    if (type === 'PURCHASE') return text.purchase;
    if (type === 'TRANSFER') return text.transfer;
    if (type === 'REVERSAL') return text.reversal;
    return text.outgo;
  };

  const typeVariant = (type: FinancialConcept['type']) =>
    type === 'INCOME' ? 'success' : type === 'PURCHASE' ? 'purple' : type === 'TRANSFER' ? 'info' : 'danger';

  const normalizedNameSearch = nameSearch.trim().toLocaleLowerCase();
  const matchingConcepts = concepts.filter((concept) =>
    concept.name.toLocaleLowerCase().includes(normalizedNameSearch)
  );
  const hasActiveFilter = Boolean(
    filters.type || filters.statementCategory || normalizedNameSearch
  );

  const filterToolbar = (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 w-full">
      <FormField label={text.searchByName}>
        <SearchInput
          value={nameSearch}
          onChange={setNameSearch}
          placeholder={text.nameSearchPlaceholder}
          clearLabel={text.clearNameSearch}
          aria-label={text.searchByName}
        />
      </FormField>
      <FormField label={text.filterByType} htmlFor="concepts-filter-type">
        <SearchableSelect
          id="concepts-filter-type"
          ariaLabel={text.filterByType}
          value={filters.type || ''}
          onChange={(value) =>
            onFiltersChange({
              ...filters,
              type: value ? (value as ConceptType) : undefined,
            })
          }
          searchable={false}
          clearable={false}
          options={[
            { value: '', label: text.allConceptTypes },
            { value: ConceptType.INCOME, label: text.income },
            { value: ConceptType.OUTGO, label: text.outgo },
            { value: ConceptType.PURCHASE, label: text.purchase },
            { value: ConceptType.REVERSAL, label: text.reversal },
          ]}
        />
      </FormField>
      <FormField
        label={text.filterByCategory}
        htmlFor="concepts-filter-category"
      >
        <SearchableSelect
          id="concepts-filter-category"
          ariaLabel={text.filterByCategory}
          value={filters.statementCategory || ''}
          onChange={(value) =>
            onFiltersChange({
              ...filters,
              statementCategory: value
                ? (value as StatementCategory)
                : undefined,
            })
          }
          searchable={false}
          clearable={false}
          options={[
            { value: '', label: text.allCategories },
            ...Object.values(StatementCategory).map((category) => ({
              value: category,
              label: category,
            })),
          ]}
        />
      </FormField>
    </div>
  );

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-2xs">
        <div>
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">
            {text.conceptCatalog}
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {text.conceptSubtitle}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            icon={<Info className="w-4 h-4" />}
            onClick={() => setIsGuideOpen(true)}
          >
            {text.guideButton}
          </Button>
          <Button
            size="sm"
            icon={<Plus className="w-4 h-4" />}
            onClick={openNewConceptForm}
          >
            {text.newConcept}
          </Button>
        </div>
      </div>

      {isLoading ? (
        <DataTable toolbar={filterToolbar}>
          <LoadingState compact title={text.loadingConcepts} />
        </DataTable>
      ) : error ? (
        <DataTable toolbar={filterToolbar}>
          <EmptyState
            icon={<Tag className="w-5 h-5" />}
            title={text.conceptsError}
            description={error instanceof Error ? error.message : text.conceptsRetryDescription}
            action={<Button variant="outline" size="sm" onClick={onRetry}>{text.retry}</Button>}
          />
        </DataTable>
      ) : matchingConcepts.length === 0 ? (
        <DataTable toolbar={filterToolbar}>
          <EmptyState
            icon={<Tag className="w-5 h-5" />}
            title={hasActiveFilter ? text.conceptsNoFilterResults : text.conceptsEmpty}
            description={hasActiveFilter
              ? text.conceptsNoFilterDescription
              : text.conceptsEmptyDescription}
          />
        </DataTable>
      ) : (
        <DataTable toolbar={filterToolbar}>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>{text.conceptName}</TableHead>
                <TableHead>{text.conceptType}</TableHead>
                <TableHead>{text.statementCategory}</TableHead>
                <TableHead align="center">{text.cashFlow}</TableHead>
                <TableHead align="center">{text.result}</TableHead>
                <TableHead align="center">{text.balance}</TableHead>
                <TableHead align="center">{text.operational}</TableHead>
                <TableHead align="center">{t.common.status}</TableHead>
                <TableHead align="center">{text.pix}</TableHead>
                <TableHead align="center">{t.common.actions}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {matchingConcepts.map((concept) => (
                <TableRow key={concept.id}>
                  <TableCell className="min-w-56">
                    <span className="font-bold text-slate-900 dark:text-white">{concept.name}</span>
                    {concept.description && (
                      <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                        {concept.description}
                      </p>
                    )}
                  </TableCell>
                  <TableCell><Badge variant={typeVariant(concept.type)}>{typeLabel(concept.type)}</Badge></TableCell>
                  <TableCell className="font-mono text-[11px] text-slate-600 dark:text-slate-300">
                    {concept.statementCategory || '—'}
                  </TableCell>
                  <TableCell align="center">
                    {concept.affectsCashFlow ? <CheckCircle2 className="w-4 h-4 text-emerald-600 mx-auto" /> : <XCircle className="w-4 h-4 text-slate-300 mx-auto" />}
                  </TableCell>
                  <TableCell align="center">
                    {concept.affectsResult ? <CheckCircle2 className="w-4 h-4 text-emerald-600 mx-auto" /> : <XCircle className="w-4 h-4 text-slate-300 mx-auto" />}
                  </TableCell>
                  <TableCell align="center">
                    {concept.affectsBalance ? <CheckCircle2 className="w-4 h-4 text-emerald-600 mx-auto" /> : <XCircle className="w-4 h-4 text-slate-300 mx-auto" />}
                  </TableCell>
                  <TableCell align="center">
                    {concept.isOperational ? <CheckCircle2 className="w-4 h-4 text-emerald-600 mx-auto" /> : <XCircle className="w-4 h-4 text-slate-300 mx-auto" />}
                  </TableCell>
                  <TableCell align="center">
                    <Badge variant={concept.active ? 'success' : 'neutral'}>
                      {concept.active ? text.active : text.inactive}
                    </Badge>
                  </TableCell>
                  <TableCell align="center">
                    {concept.pix?.pixQrCodeId || concept.pix?.copyPaste || concept.pix?.encodedImage ? (
                      <Button
                        variant="outline"
                        size="xs"
                        icon={<QrCode className="w-3.5 h-3.5" />}
                        onClick={() => setViewingPixConcept(concept)}
                      >
                        {text.viewPix}
                      </Button>
                    ) : concept.type === 'INCOME' ? (
                      <div className="flex flex-col items-center gap-1">
                        <Button
                          variant="outline"
                          size="xs"
                          icon={<QrCode className="w-3.5 h-3.5" />}
                          isLoading={creatingPixConceptId === concept.id}
                          disabled={Boolean(creatingPixConceptId)}
                          onClick={() => {
                            setPixActionError(null);
                            setConceptToConfirmStaticPix(concept);
                          }}
                        >
                          {creatingPixConceptId === concept.id
                            ? text.creatingStaticPix
                            : text.createStaticPix}
                        </Button>
                        {pixActionError?.conceptId === concept.id && (
                          <p role="alert" className="max-w-40 text-[10px] text-rose-600 dark:text-rose-400">
                            {pixActionError.message}
                          </p>
                        )}
                      </div>
                    ) : (
                      '—'
                    )}
                  </TableCell>
                  <TableCell align="center">
                    <Button
                      variant="primary"
                      size="xs"
                      icon={<Edit2 className="w-3.5 h-3.5" />}
                      onClick={() => openEditConceptForm(concept)}
                    >
                      {text.editConcept}
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </DataTable>
      )}

      {viewingPixConcept?.pix && (
        <FinancialConceptPixModal
          key={viewingPixConcept.id}
          conceptName={viewingPixConcept.name}
          pix={viewingPixConcept.pix}
          isOpen
          onClose={() => setViewingPixConcept(null)}
        />
      )}

      {conceptToConfirmStaticPix && (
        <ConfirmDialog
          isOpen
          onClose={() => setConceptToConfirmStaticPix(null)}
          onConfirm={() => handleCreateStaticPix(conceptToConfirmStaticPix)}
          title={text.createStaticPixConfirmTitle}
          description={text.createStaticPixConfirmDescription}
          confirmText={text.createStaticPix}
          cancelText={t.common.cancel}
          variant="primary"
          isLoading={creatingPixConceptId === conceptToConfirmStaticPix.id}
          closeOnEsc={creatingPixConceptId !== conceptToConfirmStaticPix.id}
        >
          <div className="rounded-xl border border-slate-200/80 bg-slate-50/80 px-4 py-3 dark:border-slate-700 dark:bg-slate-800/60">
            <p className="text-sm font-bold text-slate-900 dark:text-white">
              {conceptToConfirmStaticPix.name}
            </p>
          </div>
        </ConfirmDialog>
      )}

      <Modal
        isOpen={isGuideOpen}
        onClose={() => setIsGuideOpen(false)}
        title={text.guideTitle}
        subtitle={text.guideIntro}
        size="4xl"
        footer={
          <Button variant="outline" size="md" onClick={() => setIsGuideOpen(false)}>
            {t.common.close}
          </Button>
        }
      >
        <div className="space-y-6">
          <section className="space-y-3">
            <h3 className="text-sm font-bold text-[#462371] dark:text-purple-300">
              {text.categoryGuideTitle}
            </h3>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
              {Object.entries(text.categoryGuide).map(([key, category]) => (
                <article key={key} className="rounded-xl border border-slate-200/80 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/50 p-4 space-y-2">
                  <h4 className="text-sm font-semibold text-[#462371] dark:text-purple-300">
                    {category.title}
                  </h4>
                  <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                    {category.description}
                  </p>
                  <p className="text-xs leading-relaxed font-medium text-slate-800 dark:text-slate-200">
                    {category.simple}
                  </p>
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {category.example}
                  </p>
                </article>
              ))}
            </div>
          </section>
          <section className="space-y-3">
            <h3 className="text-sm font-bold text-[#462371] dark:text-purple-300">
              {text.indicatorGuideTitle}
            </h3>
            <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              {text.indicatorGuideIntro}
            </p>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
              {Object.entries(text.indicatorGuide).map(([key, indicator]) => (
                <article key={key} className="rounded-xl border border-slate-200/80 dark:border-slate-700 p-4 space-y-1.5">
                  <h4 className="text-sm font-semibold text-[#462371] dark:text-purple-300">
                    {indicator.title}
                  </h4>
                  <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                    {indicator.description}
                  </p>
                </article>
              ))}
            </div>
          </section>
        </div>
      </Modal>

      {isFormOpen && (
        <FinancialConceptFormModal
          key={editingConcept?.id || 'new-financial-concept'}
          concept={editingConcept}
          isOpen
          isSaving={isSaving}
          onClose={closeConceptForm}
          onSave={onSaveConcept}
        />
      )}
    </div>
  );
};
