import React, { useState, useMemo } from 'react';
import {
  ShoppingBag,
  Building2,
  Plus,
  RefreshCw,
  FileText,
  FileCheck2,
} from 'lucide-react';
import { useTranslation } from '../../i18n/useTranslation';
import { CurrencyFormatter } from '../../lib/formatters';
import { PurchasesFiltersBar, PurchasesFilterState } from './PurchasesFiltersBar';
import { PurchasesTable } from './PurchasesTable';
import { ViewPurchaseModal } from './ViewPurchaseModal';
import { AddPurchaseModal } from './AddPurchaseModal';
import { SuppliersTable } from './SuppliersTable';
import { AddSupplierModal } from './AddSupplierModal';
import { ViewSupplierModal } from './ViewSupplierModal';
import {
  PageHeader,
  StatGrid,
  StatCard,
  UnderlineTabs,
  TabItem,
  Button,
  DataTable,
} from '../ui';
import {
  PurchaseModel,
  SaveCashPurchaseInput,
  SaveCreditPurchaseInput,
} from '../../services/purchaseApiService';
import {
  CostCenter,
  BankAccount,
  FinancialConcept,
  Supplier,
} from '../../types/gloria';

export interface PurchasesViewProps {
  purchases: PurchaseModel[];
  totalCount: number;
  nextPag: number;
  currentPage: number;
  perPage: number;
  isLoading: boolean;
  isFetching?: boolean;
  currencySymbol?: string;
  filters: PurchasesFilterState;
  costCenters: CostCenter[];
  accounts: BankAccount[];
  concepts: FinancialConcept[];
  suppliers: Supplier[];
  isLoadingSuppliers?: boolean;
  isFetchingSuppliers?: boolean;
  isErrorSuppliers?: boolean;
  onRefreshSuppliers?: () => void;
  isSubmittingCash: boolean;
  isSubmittingCredit: boolean;
  onFilterChange: (filters: Partial<PurchasesFilterState>) => void;
  onClearFilters: () => void;
  onPageChange: (page: number) => void;
  onPerPageChange: (perPage: number) => void;
  onRefresh: () => void;
  onSubmitCash: (payload: SaveCashPurchaseInput) => Promise<void>;
  onSubmitCredit: (payload: SaveCreditPurchaseInput) => Promise<void>;
  onAddSupplier: (supplier: Omit<Supplier, 'id' | 'createdAt'>) => void;
}

export const PurchasesView: React.FC<PurchasesViewProps> = ({
  purchases,
  totalCount,
  nextPag,
  currentPage,
  perPage,
  isLoading,
  isFetching = false,
  currencySymbol = 'R$',
  filters,
  costCenters,
  accounts,
  concepts,
  suppliers,
  isLoadingSuppliers = false,
  isFetchingSuppliers = false,
  isErrorSuppliers = false,
  onRefreshSuppliers,
  isSubmittingCash,
  isSubmittingCredit,
  onFilterChange,
  onClearFilters,
  onPageChange,
  onPerPageChange,
  onRefresh,
  onSubmitCash,
  onSubmitCredit,
  onAddSupplier,
}) => {
  const { t, currentLang } = useTranslation();
  CurrencyFormatter.updateLocale(currentLang);

  // Top Underline Tabs: 'purchases' | 'suppliers'
  const [activeTab, setActiveTab] = useState<'purchases' | 'suppliers'>('purchases');

  // Modals state
  const [selectedPurchase, setSelectedPurchase] = useState<PurchaseModel | null>(null);
  const [isAddPurchaseModalOpen, setIsAddPurchaseModalOpen] = useState(false);
  const [purchaseModalInitialTab, setPurchaseModalInitialTab] = useState<'cash' | 'credit'>('cash');
  const [preselectedSupplierId, setPreselectedSupplierId] = useState<string | undefined>(undefined);

  // Supplier Modals state
  const [isAddSupplierModalOpen, setIsAddSupplierModalOpen] = useState(false);
  const [selectedSupplierForView, setSelectedSupplierForView] = useState<Supplier | null>(null);

  // KPI Metrics
  const totalPurchasesAmount = useMemo(() => {
    return purchases.reduce((sum, p) => sum + (Number(p.total) || 0), 0);
  }, [purchases]);

  const invoicesCount = useMemo(() => {
    return purchases.filter((p) => Boolean(p.invoice)).length;
  }, [purchases]);

  // Client-side text filter on search keyword
  const displayedPurchases = useMemo(() => {
    if (!filters.search.trim()) return purchases;
    const q = filters.search.toLowerCase().trim();
    return purchases.filter(
      (p) =>
        (p.description && p.description.toLowerCase().includes(q)) ||
        (p.purchaseId && p.purchaseId.toLowerCase().includes(q))
    );
  }, [purchases, filters.search]);

  const handleCashSubmit = async (payload: SaveCashPurchaseInput) => {
    await onSubmitCash(payload);
    setIsAddPurchaseModalOpen(false);
  };

  const handleCreditSubmit = async (payload: SaveCreditPurchaseInput) => {
    await onSubmitCredit(payload);
    setIsAddPurchaseModalOpen(false);
  };

  const handleStartPurchaseWithSupplier = (supplierId: string) => {
    setPreselectedSupplierId(supplierId);
    setPurchaseModalInitialTab('credit');
    setIsAddPurchaseModalOpen(true);
  };

  const tabs: TabItem<'purchases' | 'suppliers'>[] = [
    {
      id: 'purchases',
      label: t.purchases.tabPurchases,
      icon: <ShoppingBag className="w-4 h-4" />,
      count: totalCount,
    },
    {
      id: 'suppliers',
      label: t.purchases.tabSuppliers,
      icon: <Building2 className="w-4 h-4" />,
      count: suppliers.length,
    },
  ];

  const isRefreshingActiveTab =
    activeTab === 'purchases'
      ? isLoading || isFetching
      : isLoadingSuppliers || isFetchingSuppliers;

  const handleRefreshActiveTab = () => {
    if (activeTab === 'purchases') {
      onRefresh();
    } else {
      onRefreshSuppliers?.();
    }
  };

  return (
    <div className="space-y-6 font-sans">
      {/* 1. Module Header */}
      <PageHeader
        eyebrow="MÓDULO DE COMPRAS · TESOURARIA"
        title={activeTab === 'purchases' ? t.purchases.title : t.purchases.suppliers.title}
        subtitle={activeTab === 'purchases' ? t.purchases.subtitle : t.purchases.suppliers.subtitle}
        icon={<ShoppingBag className="w-5 h-5" />}
        actions={
          <>
            <Button
              variant="outline"
              size="md"
              icon={
                <RefreshCw
                  className={`w-4 h-4 ${
                    isRefreshingActiveTab
                      ? 'animate-spin text-[#462371] dark:text-purple-400'
                      : ''
                  }`}
                />
              }
              onClick={handleRefreshActiveTab}
              disabled={isRefreshingActiveTab}
              title={t.common.refresh}
            >
              <span className="hidden sm:inline">{t.common.update}</span>
            </Button>

            {activeTab === 'purchases' ? (
              <Button
                variant="primary"
                size="md"
                icon={<Plus className="w-4 h-4" />}
                onClick={() => {
                  setPreselectedSupplierId(undefined);
                  setPurchaseModalInitialTab('cash');
                  setIsAddPurchaseModalOpen(true);
                }}
              >
                {t.purchases.newPurchase}
              </Button>
            ) : (
              <Button
                variant="primary"
                size="md"
                icon={<Plus className="w-4 h-4" />}
                onClick={() => setIsAddSupplierModalOpen(true)}
              >
                {t.purchases.suppliers.newSupplier}
              </Button>
            )}
          </>
        }
      />

      {/* 2. Top Summary Metric Cards */}
      <StatGrid columns={4}>
        <StatCard
          label="TOTAL COMPRAS"
          value={CurrencyFormatter.formatCurrency(totalPurchasesAmount, currencySymbol)}
          subtitle={`${totalCount} ${totalCount === 1 ? 'registro' : 'registros'}`}
          icon={<ShoppingBag className="w-5 h-5" />}
          variant="purple"
        />
        <StatCard
          label="TOTAL REGISTRADAS"
          value={totalCount}
          subtitle="Adquisiciones verificadas"
          subtitleHighlight
          icon={<FileCheck2 className="w-5 h-5" />}
          variant="emerald"
        />
        <StatCard
          label="FATURAS AUDITADAS"
          value={invoicesCount}
          subtitle="Comprovantes anexados"
          icon={<FileText className="w-5 h-5" />}
          variant="blue"
        />
        <StatCard
          label="FORNECEDORES"
          value={suppliers.length}
          subtitle="Empresas parceiras"
          subtitleHighlight
          icon={<Building2 className="w-5 h-5" />}
          variant="purple"
        />
      </StatGrid>

      {/* 3. Underline Tab Bar */}
      <UnderlineTabs<'purchases' | 'suppliers'>
        tabs={tabs}
        activeTab={activeTab}
        onChange={setActiveTab}
      />

      {/* 4. Tab 1: Compras Table & Filters */}
      {activeTab === 'purchases' && (
        <div className="space-y-4 animate-in fade-in duration-200">
          <PurchasesFiltersBar
            filters={filters}
            costCenters={costCenters}
            onFilterChange={onFilterChange}
            onClearFilters={onClearFilters}
          />

          <PurchasesTable
            purchases={displayedPurchases}
            isLoading={isLoading && purchases.length === 0}
            currencySymbol={currencySymbol}
            onViewPurchase={(purchase) => setSelectedPurchase(purchase)}
            pagination={
              <DataTable.Pagination
                currentPage={currentPage}
                totalPages={Math.max(1, Math.ceil(totalCount / perPage))}
                totalItems={totalCount}
                itemsPerPage={perPage}
                onPageChange={onPageChange}
                onItemsPerPageChange={onPerPageChange}
                itemsLabel={t.purchases.title.toLowerCase()}
                pageLabel={t.records.pagination.page}
                perPageLabel={t.records.pagination.rowsPerPage}
              />
            }
          />
        </div>
      )}

      {/* 5. Tab 2: Fornecedores / Proveedores */}
      {activeTab === 'suppliers' && (
        <div className="animate-in fade-in duration-200">
          <SuppliersTable
            suppliers={suppliers}
            isLoading={isLoadingSuppliers && suppliers.length === 0}
            isError={isErrorSuppliers}
            onRefresh={onRefreshSuppliers}
            onOpenAddSupplier={() => setIsAddSupplierModalOpen(true)}
            onViewSupplier={(sup) => setSelectedSupplierForView(sup)}
            onNewPurchaseWithSupplier={handleStartPurchaseWithSupplier}
          />
        </div>
      )}

      {/* View Purchase Modal */}
      {selectedPurchase && (
        <ViewPurchaseModal
          purchase={selectedPurchase}
          currencySymbol={currencySymbol}
          onClose={() => setSelectedPurchase(null)}
        />
      )}

      {/* Add Purchase Modal */}
      <AddPurchaseModal
        isOpen={isAddPurchaseModalOpen}
        initialTab={purchaseModalInitialTab}
        initialSupplierId={preselectedSupplierId}
        onClose={() => setIsAddPurchaseModalOpen(false)}
        costCenters={costCenters}
        accounts={accounts}
        concepts={concepts}
        suppliers={suppliers}
        currencySymbol={currencySymbol}
        isSubmittingCash={isSubmittingCash}
        isSubmittingCredit={isSubmittingCredit}
        onSubmitCash={handleCashSubmit}
        onSubmitCredit={handleCreditSubmit}
      />

      {/* Add Supplier Modal */}
      <AddSupplierModal
        isOpen={isAddSupplierModalOpen}
        onClose={() => setIsAddSupplierModalOpen(false)}
        onAddSupplier={onAddSupplier}
      />

      {/* View Supplier Modal */}
      <ViewSupplierModal
        supplier={selectedSupplierForView}
        onClose={() => setSelectedSupplierForView(null)}
        onNewPurchaseWithSupplier={handleStartPurchaseWithSupplier}
      />
    </div>
  );
};
