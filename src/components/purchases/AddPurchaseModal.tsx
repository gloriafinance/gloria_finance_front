import React, { useState } from 'react';
import { ShoppingBag, CreditCard, Banknote } from 'lucide-react';
import { useTranslation } from '../../i18n/useTranslation';
import { FormPurchaseCash } from './FormPurchaseCash';
import { FormPurchaseCredit } from './FormPurchaseCredit';
import {
  CostCenter,
  BankAccount,
  FinancialConcept,
  Supplier,
} from '../../types/gloria';
import { SaveCashPurchaseInput, SaveCreditPurchaseInput } from '../../services/purchaseApiService';
import { Modal, Button } from '../ui';

interface AddPurchaseModalProps {
  isOpen: boolean;
  initialTab?: 'cash' | 'credit';
  initialSupplierId?: string;
  onClose: () => void;
  costCenters: CostCenter[];
  accounts: BankAccount[];
  concepts: FinancialConcept[];
  suppliers: Supplier[];
  currencySymbol?: string;
  isSubmittingCash: boolean;
  isSubmittingCredit: boolean;
  onSubmitCash: (payload: SaveCashPurchaseInput) => Promise<void>;
  onSubmitCredit: (payload: SaveCreditPurchaseInput) => Promise<void>;
}

export const AddPurchaseModal: React.FC<AddPurchaseModalProps> = ({
  isOpen,
  initialTab = 'cash',
  initialSupplierId,
  onClose,
  costCenters,
  accounts,
  concepts,
  suppliers,
  currencySymbol = 'R$',
  isSubmittingCash,
  isSubmittingCredit,
  onSubmitCash,
  onSubmitCredit,
}) => {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState<'cash' | 'credit'>(initialTab);

  const isSubmitting = activeTab === 'cash' ? isSubmittingCash : isSubmittingCredit;
  const currentFormId = activeTab === 'cash' ? 'form-purchase-cash' : 'form-purchase-credit';

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="2xl">
      <Modal.Header
        title={t.purchases.modal.title}
        subtitle={t.purchases.subtitle}
        icon={<ShoppingBag className="w-5 h-5 text-[#462371] dark:text-purple-300" />}
        onClose={onClose}
      />

      {/* Tab Selector: Cash vs Credit (Design System Segmented Control) */}
      <div className="px-6 pt-4 pb-1 shrink-0 bg-white dark:bg-slate-900 border-b border-slate-200/80 dark:border-slate-800">
        <div className="flex p-1 bg-slate-100 dark:bg-slate-800/80 rounded-2xl mb-2">
          <Button
            type="button"
            variant={activeTab === 'cash' ? 'outline' : 'ghost'}
            size="sm"
            fullWidth
            onClick={() => setActiveTab('cash')}
            aria-pressed={activeTab === 'cash'}
            icon={<Banknote className="w-4 h-4" />}
          >
            {t.purchases.tabCash}
          </Button>

          <Button
            type="button"
            variant={activeTab === 'credit' ? 'outline' : 'ghost'}
            size="sm"
            fullWidth
            onClick={() => setActiveTab('credit')}
            aria-pressed={activeTab === 'credit'}
            icon={<CreditCard className="w-4 h-4" />}
          >
            {t.purchases.tabCredit}
          </Button>
        </div>
      </div>

      <Modal.Body className="p-6">
        {activeTab === 'cash' ? (
          <FormPurchaseCash
            id="form-purchase-cash"
            costCenters={costCenters}
            accounts={accounts}
            concepts={concepts}
            currencySymbol={currencySymbol}
            isSubmitting={isSubmittingCash}
            onSubmit={onSubmitCash}
            onCancel={onClose}
          />
        ) : (
          <FormPurchaseCredit
            id="form-purchase-credit"
            initialSupplierId={initialSupplierId}
            suppliers={suppliers}
            costCenters={costCenters}
            currencySymbol={currencySymbol}
            isSubmitting={isSubmittingCredit}
            onSubmit={onSubmitCredit}
            onCancel={onClose}
          />
        )}
      </Modal.Body>

      <Modal.Footer>
        <Button
          type="button"
          variant="outline"
          size="md"
          onClick={onClose}
          disabled={isSubmitting}
        >
          {t.purchases.modal.cancel}
        </Button>

        <Button
          type="submit"
          form={currentFormId}
          variant="primary"
          size="md"
          disabled={isSubmitting}
          isLoading={isSubmitting}
        >
          {t.purchases.modal.save}
        </Button>
      </Modal.Footer>
    </Modal>
  );
};