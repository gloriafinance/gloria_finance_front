import React, { useState, useMemo } from 'react';
import {
  Building2,
  UserPlus,
  Phone,
  Mail,
  MapPin,
  Eye,
  Plus,
  RefreshCw,
  AlertCircle,
  X,
} from 'lucide-react';
import { useTranslation } from '../../i18n/useTranslation';
import { Supplier, SupplierType } from '../../types/gloria';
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
  Badge,
  BadgeVariant,
  Button,
  FilterCard,
  SearchInput,
  Select,
} from '../ui';

interface SuppliersTableProps {
  suppliers: Supplier[];
  isLoading?: boolean;
  isError?: boolean;
  onRefresh?: () => void;
  onOpenAddSupplier: () => void;
  onViewSupplier: (supplier: Supplier) => void;
  onNewPurchaseWithSupplier: (supplierId: string) => void;
}

export const SuppliersTable: React.FC<SuppliersTableProps> = ({
  suppliers,
  isLoading = false,
  isError = false,
  onRefresh,
  onOpenAddSupplier,
  onViewSupplier,
  onNewPurchaseWithSupplier,
}) => {
  const { t } = useTranslation();

  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState<string>('all');

  const filteredSuppliers = useMemo(() => {
    return suppliers.filter((sup) => {
      const q = search.toLowerCase().trim();
      const matchSearch =
        !q ||
        sup.name.toLowerCase().includes(q) ||
        sup.dni.toLowerCase().includes(q) ||
        (sup.email && sup.email.toLowerCase().includes(q)) ||
        (sup.phone && sup.phone.includes(q));

      const matchType = typeFilter === 'all' || sup.type === typeFilter;
      return matchSearch && matchType;
    });
  }, [suppliers, search, typeFilter]);

  const getSupplierBadge = (type: SupplierType) => {
    let variant: BadgeVariant = 'purple';
    let label = t.purchases.suppliers.types.supplier;

    switch (type) {
      case 'TECHNOLOGY_PROVIDER':
        variant = 'info';
        label = t.purchases.suppliers.types.technology;
        break;
      case 'FINANCIAL_PROVIDER':
        variant = 'success';
        label = t.purchases.suppliers.types.financial;
        break;
      case 'LOGISTICS_PROVIDER':
        variant = 'warning';
        label = t.purchases.suppliers.types.logistics;
        break;
      case 'CONSULTING_PROVIDER':
        variant = 'info';
        label = t.purchases.suppliers.types.consulting;
        break;
      case 'MAINTENANCE_PROVIDER':
        variant = 'danger';
        label = t.purchases.suppliers.types.maintenance;
        break;
      case 'INDIVIDUAL':
        variant = 'neutral';
        label = t.purchases.suppliers.types.individual;
        break;
      case 'SUPPLIER':
      default:
        variant = 'purple';
        label = t.purchases.suppliers.types.supplier;
        break;
    }

    return (
      <Badge variant={variant} size="xs">
        {label}
      </Badge>
    );
  };

  return (
    <div className="space-y-4 font-sans">
      {/* Error state alert */}
      {isError && (
        <div className="p-4 bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 rounded-2xl flex items-center justify-between gap-3 text-rose-800 dark:text-rose-200 text-xs">
          <div className="flex items-center gap-2.5">
            <AlertCircle className="w-4 h-4 shrink-0 text-rose-600 dark:text-rose-400" />
            <span className="font-semibold">{t.purchases.suppliers.errorLoadingSuppliers}</span>
          </div>
          {onRefresh && (
            <Button
              variant="outline"
              size="xs"
              onClick={onRefresh}
              icon={<RefreshCw className="w-3 h-3" />}
            >
              {t.purchases.suppliers.retry}
            </Button>
          )}
        </div>
      )}

      {/* Filters Bar */}
      <FilterCard className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 text-xs">
        <div className="flex-1">
          <SearchInput
            value={search}
            onChange={setSearch}
            placeholder={t.purchases.suppliers.searchPlaceholder}
          />
        </div>

        <div className="flex items-center gap-2 flex-wrap sm:flex-nowrap">
          <div className="px-2.5 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-[11px] font-bold text-slate-600 dark:text-slate-300 border border-slate-200/80 dark:border-slate-700 whitespace-nowrap shrink-0">
            <span className="font-mono text-[#462371] dark:text-purple-400 mr-1.5">
              {filteredSuppliers.length}
            </span>
            <span>{t.purchases.suppliers.countRegistered}</span>
          </div>

          <Select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="w-full sm:w-56"
          >
            <option value="all">{t.purchases.suppliers.allTypes}</option>
            <option value="SUPPLIER">{t.purchases.suppliers.types.supplier}</option>
            <option value="TECHNOLOGY_PROVIDER">{t.purchases.suppliers.types.technology}</option>
            <option value="FINANCIAL_PROVIDER">{t.purchases.suppliers.types.financial}</option>
            <option value="LOGISTICS_PROVIDER">{t.purchases.suppliers.types.logistics}</option>
            <option value="CONSULTING_PROVIDER">{t.purchases.suppliers.types.consulting}</option>
            <option value="MAINTENANCE_PROVIDER">{t.purchases.suppliers.types.maintenance}</option>
            <option value="INDIVIDUAL">{t.purchases.suppliers.types.individual}</option>
          </Select>

          {(search || typeFilter !== 'all') && (
            <Button
              variant="outline"
              size="sm"
              icon={<X className="w-3.5 h-3.5 text-rose-500" />}
              onClick={() => {
                setSearch('');
                setTypeFilter('all');
              }}
              className="text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 border-rose-200 dark:border-rose-900/60 shrink-0"
            >
              {t.purchases.clearFilters}
            </Button>
          )}
        </div>
      </FilterCard>

      {/* Table */}
      <DataTable>
        <Table>
          <TableHeader>
            <tr>
              <TableHead>{t.purchases.suppliers.name}</TableHead>
              <TableHead>{t.purchases.suppliers.type}</TableHead>
              <TableHead className="font-mono">{t.purchases.suppliers.dni}</TableHead>
              <TableHead>{t.purchases.suppliers.phone}</TableHead>
              <TableHead>{t.purchases.suppliers.email}</TableHead>
              <TableHead>{t.purchases.suppliers.location}</TableHead>
              <TableHead align="right">{t.purchases.suppliers.actions}</TableHead>
            </tr>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              <TableSkeleton rows={5} cols={7} />
            ) : filteredSuppliers.length === 0 ? (
              <TableEmpty
                icon={<Building2 className="w-8 h-8 text-slate-300 dark:text-slate-600" />}
                title={t.purchases.suppliers.noSuppliers}
                colSpan={7}
                action={
                  search || typeFilter !== 'all' ? (
                    <Button
                      variant="outline"
                      size="xs"
                      onClick={() => {
                        setSearch('');
                        setTypeFilter('all');
                      }}
                    >
                      {t.purchases.clearFilters}
                    </Button>
                  ) : (
                    <Button
                      variant="primary"
                      size="xs"
                      icon={<UserPlus className="w-3.5 h-3.5" />}
                      onClick={onOpenAddSupplier}
                    >
                      {t.purchases.suppliers.newSupplier}
                    </Button>
                  )
                }
              />
            ) : (
              filteredSuppliers.map((sup) => (
                <TableRow key={sup.id}>
                  <TableCell>
                    <div className="font-bold text-slate-900 dark:text-white text-xs">
                      {sup.name}
                    </div>
                    {sup.createdAt && (
                      <span className="text-[10px] text-slate-400">
                        {t.purchases.suppliers.registeredOn} {sup.createdAt}
                      </span>
                    )}
                  </TableCell>
                  <TableCell nowrap>{getSupplierBadge(sup.type)}</TableCell>
                  <TableCell nowrap className="font-mono text-slate-700 dark:text-slate-200 font-semibold">
                    {sup.dni}
                  </TableCell>
                  <TableCell nowrap className="text-slate-600 dark:text-slate-300">
                    {sup.phone ? (
                      <div className="flex items-center gap-1.5">
                        <Phone className="w-3.5 h-3.5 text-slate-400" />
                        <span>{sup.phone}</span>
                      </div>
                    ) : (
                      <span className="text-slate-400">—</span>
                    )}
                  </TableCell>
                  <TableCell className="text-slate-600 dark:text-slate-300">
                    {sup.email ? (
                      <div className="flex items-center gap-1.5">
                        <Mail className="w-3.5 h-3.5 text-slate-400" />
                        <span className="truncate max-w-[140px] block">{sup.email}</span>
                      </div>
                    ) : (
                      <span className="text-slate-400">—</span>
                    )}
                  </TableCell>
                  <TableCell className="text-slate-600 dark:text-slate-300">
                    {sup.address?.city ? (
                      <div className="flex items-center gap-1 text-[11px]">
                        <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        <span className="truncate max-w-[150px] block">
                          {sup.address.city}
                          {sup.address.state ? `, ${sup.address.state}` : ''}
                        </span>
                      </div>
                    ) : (
                      <span className="text-slate-400">—</span>
                    )}
                  </TableCell>
                  <TableCell align="right" nowrap>
                    <div className="inline-flex items-center gap-1.5 justify-end">
                      <Button
                        variant="outline"
                        size="xs"
                        icon={<Eye className="w-3 h-3" />}
                        onClick={() => onViewSupplier(sup)}
                      >
                        {t.purchases.suppliers.view}
                      </Button>

                      <Button
                        variant="success"
                        size="xs"
                        icon={<Plus className="w-3 h-3" />}
                        onClick={() => onNewPurchaseWithSupplier(sup.id)}
                      >
                        {t.purchases.suppliers.newPurchase}
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </DataTable>
    </div>
  );
};
