import React, { useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  Building2,
  CheckCircle2,
  Pencil,
  Plus,
  Power,
  RefreshCw,
  UserRound,
} from 'lucide-react';
import { useTranslation } from '../../i18n/useTranslation';
import {
  useChangeChurchDepartmentStatusMutation,
  useChurchDepartmentsQuery,
} from '../../hooks/useChurchDepartmentApiQueries';
import type { ChurchDepartment } from '../../services/churchDepartmentApiService';
import {
  Badge,
  Button,
  ConfirmDialog,
  EmptyState,
  Pagination,
  SearchInput,
  SearchableSelect,
} from '../ui';
import { ChurchDepartmentFormModal } from './ChurchDepartmentFormModal';

type StatusFilter = 'all' | 'active' | 'inactive';

export const ChurchDepartmentsTab: React.FC = () => {
  const { t } = useTranslation();

  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(10);

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingDepartment, setEditingDepartment] =
    useState<ChurchDepartment | null>(null);
  const [statusDepartment, setStatusDepartment] =
    useState<ChurchDepartment | null>(null);
  const [statusError, setStatusError] = useState<string | null>(null);

  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimeout = useRef<number | null>(null);

  const showToast = (message: string) => {
    if (toastTimeout.current) window.clearTimeout(toastTimeout.current);
    setToastMessage(message);
    toastTimeout.current = window.setTimeout(
      () => setToastMessage(null),
      3500
    );
  };

  const isFiltering = searchTerm.trim().length > 0 || statusFilter !== 'all';
  const isActive =
    statusFilter === 'all' ? undefined : statusFilter === 'active';

  const query = useChurchDepartmentsQuery({
    page,
    perPage,
    search: searchTerm.trim() || undefined,
    isActive,
  });

  const departments = query.data?.results ?? [];
  const totalItems = query.data?.count ?? 0;
  const totalPages = Math.max(1, Math.ceil(totalItems / perPage));
  const safePage = Math.min(page, totalPages);

  const rangeStart =
    totalItems === 0 ? 0 : (safePage - 1) * perPage + 1;
  const rangeEnd = Math.min(safePage * perPage, totalItems);

  const statusMutation = useChangeChurchDepartmentStatusMutation();

  const statusConfirmTitle = statusDepartment?.isActive
    ? t.departments.confirmDeactivateTitle
    : t.departments.confirmActivateTitle;
  const statusConfirmDescription = statusDepartment?.isActive
    ? t.departments.confirmDeactivateDescription
    : t.departments.confirmActivateDescription;
  const statusConfirmText = statusDepartment?.isActive
    ? t.departments.confirmDeactivate
    : t.departments.confirmActivate;

  const handleSearchChange = (value: string) => {
    setSearchTerm(value);
    setPage(1);
  };

  const handleStatusFilterChange = (value: string) => {
    setStatusFilter(value as StatusFilter);
    setPage(1);
  };

  const handleClearFilters = () => {
    setSearchTerm('');
    setStatusFilter('all');
    setPage(1);
  };

  const handlePageChange = (nextPage: number) => {
    setPage(Math.min(Math.max(1, nextPage), totalPages));
  };

  const handleItemsPerPageChange = (limit: number) => {
    setPerPage(limit);
    setPage(1);
  };

  const handleOpenCreate = () => {
    setEditingDepartment(null);
    setIsFormOpen(true);
  };

  const handleOpenEdit = (department: ChurchDepartment) => {
    setEditingDepartment(department);
    setIsFormOpen(true);
  };

  const handleCloseForm = () => {
    setIsFormOpen(false);
    setEditingDepartment(null);
  };

  const handleSaved = (message: string) => {
    handleCloseForm();
    setPage(1);
    showToast(message);
  };

  const handleOpenStatus = (department: ChurchDepartment) => {
    setStatusError(null);
    setStatusDepartment(department);
  };

  const handleCloseStatus = () => {
    if (statusMutation.isPending) return;
    setStatusDepartment(null);
    setStatusError(null);
  };

  const handleConfirmStatus = () => {
    if (!statusDepartment || statusMutation.isPending) return;

    setStatusError(null);
    statusMutation.mutate(
      {
        departmentId: statusDepartment.departmentId,
        isActive: !statusDepartment.isActive,
      },
      {
        onSuccess: () => {
          setStatusDepartment(null);
          setPage(1);
          showToast(t.departments.statusSuccess);
        },
        onError: (error) => {
          setStatusError(
            error instanceof Error
              ? error.message
              : t.departments.statusError
          );
        },
      }
    );
  };

  const filterOptions = useMemo(
    () => [
      { value: 'all', label: t.departments.allStatuses },
      { value: 'active', label: t.departments.statusActive },
      { value: 'inactive', label: t.departments.statusInactive },
    ],
    [t.departments.allStatuses, t.departments.statusActive, t.departments.statusInactive]
  );

  return (
    <div className="space-y-4">
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-4 py-3 rounded-2xl shadow-xl flex items-center gap-2.5 text-xs animate-fade-in border border-slate-700">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm">
        <div>
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">
            {t.departments.title}
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {t.departments.subtitle}
          </p>
        </div>
        <div className="flex items-center gap-2.5 flex-wrap">
          <Button
            variant="outline"
            size="md"
            icon={
              <RefreshCw
                className={`w-4 h-4 ${query.isFetching ? 'animate-spin' : ''}`}
              />
            }
            onClick={() => void query.refetch()}
            disabled={query.isFetching}
          >
            {t.departments.refresh}
          </Button>
          <Button
            variant="primary"
            size="md"
            icon={<Plus className="w-4 h-4" />}
            onClick={handleOpenCreate}
          >
            {t.departments.newDepartment}
          </Button>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs flex flex-col lg:flex-row lg:items-center gap-3">
        <div className="flex-1 min-w-0">
          <SearchInput
            value={searchTerm}
            onChange={handleSearchChange}
            placeholder={t.departments.searchPlaceholder}
            aria-label={t.departments.searchPlaceholder}
          />
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 sm:gap-3">
          <div className="w-full sm:w-56">
            <SearchableSelect
              value={statusFilter}
              onChange={(value) => handleStatusFilterChange(value)}
              ariaLabel={t.departments.filterStatus}
              options={filterOptions}
              searchable={false}
              clearable={false}
            />
          </div>

          {isFiltering && (
            <Button variant="outline" size="sm" onClick={handleClearFilters}>
              {t.departments.clearFilters}
            </Button>
          )}
        </div>
      </div>

      {query.isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4" aria-busy="true">
          {Array.from({ length: 6 }).map((_, index) => (
            <div
              key={index}
              className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-5 space-y-4 animate-pulse"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-slate-200 dark:bg-slate-800" />
                <div className="flex-1 space-y-2">
                  <div className="h-3 w-2/3 rounded bg-slate-200 dark:bg-slate-800" />
                  <div className="h-2.5 w-1/2 rounded bg-slate-100 dark:bg-slate-800/70" />
                </div>
              </div>
              <div className="space-y-2">
                <div className="h-2.5 w-full rounded bg-slate-100 dark:bg-slate-800/70" />
                <div className="h-2.5 w-5/6 rounded bg-slate-100 dark:bg-slate-800/70" />
              </div>
              <div className="h-8 rounded-xl bg-slate-100 dark:bg-slate-800/70" />
            </div>
          ))}
        </div>
      ) : query.isError ? (
        <div className="bg-white dark:bg-slate-900 border border-rose-200 dark:border-rose-900/60 rounded-2xl p-8 text-center space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-rose-50 dark:bg-rose-950/50 text-rose-600 dark:text-rose-300 mx-auto flex items-center justify-center">
            <AlertTriangle className="w-6 h-6" />
          </div>
          <div className="space-y-1">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              {t.departments.errorTitle}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md mx-auto">
              {query.error instanceof Error
                ? query.error.message
                : t.departments.errorDescription}
            </p>
          </div>
          <Button
            variant="primary"
            size="sm"
            icon={<RefreshCw className="w-3.5 h-3.5" />}
            onClick={() => void query.refetch()}
          >
            {t.departments.retry}
          </Button>
        </div>
      ) : departments.length === 0 ? (
        <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl">
          <EmptyState
            icon={<Building2 className="w-6 h-6" />}
            title={
              isFiltering
                ? t.departments.noResultsTitle
                : t.departments.emptyTitle
            }
            description={
              isFiltering
                ? t.departments.noResultsDescription
                : t.departments.emptyDescription
            }
            action={
              isFiltering ? (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleClearFilters}
                >
                  {t.departments.clearFilters}
                </Button>
              ) : (
                <Button
                  variant="primary"
                  size="sm"
                  icon={<Plus className="w-3.5 h-3.5" />}
                  onClick={handleOpenCreate}
                >
                  {t.departments.newDepartment}
                </Button>
              )
            }
          />
        </div>
      ) : (
        <div className="space-y-4">
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {t.departments.showing}{' '}
            <strong className="font-mono font-bold text-slate-700 dark:text-slate-200">
              {rangeStart}
            </strong>
            {' – '}
            <strong className="font-mono font-bold text-slate-700 dark:text-slate-200">
              {rangeEnd}
            </strong>{' '}
            {t.departments.of}{' '}
            <strong className="font-mono font-bold text-slate-700 dark:text-slate-200">
              {totalItems}
            </strong>{' '}
            {t.departments.paginationItems}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {departments.map((department) => (
              <article
                key={department.departmentId}
                className="bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-2xl p-5 shadow-xs hover:shadow-md transition-shadow flex flex-col gap-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-2xl bg-purple-100 dark:bg-purple-950/60 text-[#462371] dark:text-purple-300 flex items-center justify-center border border-purple-200 dark:border-purple-900/60 shrink-0">
                      <Building2 className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <h4 className="text-sm font-bold text-slate-900 dark:text-white truncate">
                        {department.name}
                      </h4>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-2">
                        {department.description || t.departments.noDescription}
                      </p>
                    </div>
                  </div>
                  <Badge
                    variant={department.isActive ? 'success' : 'neutral'}
                    size="xs"
                  >
                    {department.isActive
                      ? t.departments.statusActive
                      : t.departments.statusInactive}
                  </Badge>
                </div>

                <div className="space-y-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                    {t.departments.leaders}
                  </span>
                  {department.leaders.length === 0 ? (
                    <p className="text-xs text-slate-400 dark:text-slate-500">
                      {t.departments.noLeaders}
                    </p>
                  ) : (
                    <ul className="space-y-1.5">
                      {department.leaders.map((leader) => (
                        <li
                          key={leader.memberId}
                          className="flex items-center justify-between gap-2 text-xs"
                        >
                          <span className="flex items-center gap-2 min-w-0 text-slate-600 dark:text-slate-300">
                            <UserRound className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                            <span className="truncate">{leader.name}</span>
                          </span>
                          <Badge variant="purple" size="xs">
                            {leader.role}
                          </Badge>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="mt-auto pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-end gap-2">
                  <Button
                    variant="outline"
                    size="xs"
                    icon={<Pencil className="w-3 h-3" />}
                    onClick={() => handleOpenEdit(department)}
                  >
                    {t.departments.edit}
                  </Button>
                  <Button
                    variant={department.isActive ? 'danger' : 'success'}
                    size="xs"
                    icon={<Power className="w-3 h-3" />}
                    onClick={() => handleOpenStatus(department)}
                  >
                    {department.isActive
                      ? t.departments.deactivate
                      : t.departments.activate}
                  </Button>
                </div>
              </article>
            ))}
          </div>

          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs">
            <Pagination
              currentPage={safePage}
              totalPages={totalPages}
              totalItems={totalItems}
              itemsPerPage={perPage}
              onPageChange={handlePageChange}
              onItemsPerPageChange={handleItemsPerPageChange}
              itemsLabel={t.departments.paginationItems}
              pageLabel={t.departments.paginationPage}
              perPageLabel={t.departments.paginationPerPage}
            />
          </div>
        </div>
      )}

      {isFormOpen && (
        <ChurchDepartmentFormModal
          key={editingDepartment?.departmentId ?? 'new-department'}
          department={editingDepartment}
          isOpen
          onClose={handleCloseForm}
          onSaved={handleSaved}
        />
      )}

      {statusDepartment && (
        <ConfirmDialog
          isOpen
          onClose={handleCloseStatus}
          onConfirm={handleConfirmStatus}
          title={statusConfirmTitle}
          description={statusConfirmDescription}
          confirmText={statusConfirmText}
          cancelText={t.common.cancel}
          variant={statusDepartment.isActive ? 'danger' : 'success'}
          isLoading={statusMutation.isPending}
          closeOnEsc={!statusMutation.isPending}
        >
          <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/80 text-xs space-y-1">
            <p className="font-bold text-slate-900 dark:text-white truncate">
              {statusDepartment.name}
            </p>
            <p className="text-slate-500 dark:text-slate-400">
              {statusDepartment.leaders.length === 0
                ? t.departments.noLeaders
                : statusDepartment.leaders
                    .map((leader) => `${leader.name} (${leader.role})`)
                    .join(' · ')}
            </p>
          </div>
          {statusError && (
            <p
              role="alert"
              className="mt-3 text-xs font-semibold text-rose-600 dark:text-rose-400"
            >
              {statusError}
            </p>
          )}
        </ConfirmDialog>
      )}
    </div>
  );
};
