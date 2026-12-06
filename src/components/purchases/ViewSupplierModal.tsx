import React from 'react';
import { Building2, Plus, Calendar } from 'lucide-react';
import { useTranslation } from '../../i18n/useTranslation';
import { Supplier, SupplierType } from '../../types/gloria';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';

interface ViewSupplierModalProps {
  supplier: Supplier | null;
  onClose: () => void;
  onNewPurchaseWithSupplier: (supplierId: string) => void;
}

export const ViewSupplierModal: React.FC<ViewSupplierModalProps> = ({
  supplier,
  onClose,
  onNewPurchaseWithSupplier,
}) => {
  const { t } = useTranslation();

  if (!supplier) return null;

  const getTypeLabel = (type: SupplierType) => {
    switch (type) {
      case 'TECHNOLOGY_PROVIDER':
        return t.purchases.suppliers.types.technology;
      case 'FINANCIAL_PROVIDER':
        return t.purchases.suppliers.types.financial;
      case 'LOGISTICS_PROVIDER':
        return t.purchases.suppliers.types.logistics;
      case 'CONSULTING_PROVIDER':
        return t.purchases.suppliers.types.consulting;
      case 'MAINTENANCE_PROVIDER':
        return t.purchases.suppliers.types.maintenance;
      case 'INDIVIDUAL':
        return t.purchases.suppliers.types.individual;
      case 'SUPPLIER':
      default:
        return t.purchases.suppliers.types.supplier;
    }
  };

  return (
    <Modal isOpen={Boolean(supplier)} onClose={onClose} size="md">
      <Modal.Header
        title={supplier.name}
        subtitle={supplier.dni}
        icon={<Building2 className="w-5 h-5 text-[#462371] dark:text-purple-300" />}
        onClose={onClose}
      />

      <Modal.Body className="space-y-4">
        <div className="grid grid-cols-2 gap-3">
          <div className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-200/80 dark:border-slate-700/80">
            <span className="text-[10px] uppercase font-bold text-slate-400 block mb-1">
              {t.purchases.suppliers.type}
            </span>
            <span className="font-semibold text-slate-900 dark:text-white">
              {getTypeLabel(supplier.type)}
            </span>
          </div>

          <div className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-200/80 dark:border-slate-700/80">
            <span className="text-[10px] uppercase font-bold text-slate-400 block mb-1">
              {t.purchases.suppliers.dni}
            </span>
            <span className="font-mono font-bold text-slate-900 dark:text-white">
              {supplier.dni}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-200/80 dark:border-slate-700/80">
            <span className="text-[10px] uppercase font-bold text-slate-400 block mb-1">
              {t.purchases.suppliers.phone}
            </span>
            <span className="font-medium text-slate-800 dark:text-slate-200">
              {supplier.phone || '—'}
            </span>
          </div>

          <div className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-200/80 dark:border-slate-700/80">
            <span className="text-[10px] uppercase font-bold text-slate-400 block mb-1">
              {t.purchases.suppliers.email}
            </span>
            <span className="font-medium text-slate-800 dark:text-slate-200 truncate block">
              {supplier.email || '—'}
            </span>
          </div>
        </div>

        {supplier.address && (
          <div className="p-3.5 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-200/80 dark:border-slate-700/80 space-y-1">
            <span className="text-[10px] uppercase font-bold text-slate-400 block">
              {t.purchases.suppliers.location}
            </span>
            <p className="font-medium text-slate-800 dark:text-slate-200">
              {supplier.address.street} {supplier.address.number}
              {supplier.address.city ? `, ${supplier.address.city}` : ''}
              {supplier.address.state ? ` - ${supplier.address.state}` : ''}
              {supplier.address.zipCode ? ` (${supplier.address.zipCode})` : ''}
            </p>
          </div>
        )}

        {supplier.createdAt && (
          <div className="flex items-center gap-1.5 text-slate-400 text-[11px] pt-1">
            <Calendar className="w-3.5 h-3.5" />
            <span>
              {t.purchases.suppliers.registeredOn} {supplier.createdAt}
            </span>
          </div>
        )}
      </Modal.Body>

      <Modal.Footer className="justify-between">
        <Button variant="outline" size="md" onClick={onClose}>
          {t.common.close}
        </Button>

        <Button
          variant="primary"
          size="md"
          icon={<Plus className="w-3.5 h-3.5" />}
          onClick={() => {
            onNewPurchaseWithSupplier(supplier.id);
            onClose();
          }}
        >
          {t.purchases.suppliers.newPurchase}
        </Button>
      </Modal.Footer>
    </Modal>
  );
};
