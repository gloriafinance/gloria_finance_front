import React from 'react';
import {
  Banknote,
  Landmark,
  Wallet,
  WalletCards,
} from 'lucide-react';
import { useTranslation } from '../../i18n/useTranslation';
import { ApiRecurringPaymentCompetence } from '../../services/recurringPaymentApiService';
import { Badge, Button, Modal } from '../ui';
import { competenceHeadingLabel } from './recurringPaymentMonth';
import { RecurringPaymentContextSummary } from './RecurringPaymentContextSummary';

export interface PaymentAccountOption {
  kind: 'ASAAS' | 'MANUAL';
  availabilityAccountId: string;
  accountName: string;
  /** BANK | WALLET | CASH for manual accounts; ASAAS for the connected bank. */
  accountType: string;
  bankName?: string;
  requiresVoucher?: boolean;
}

interface RecurringPaymentPaymentOptionsModalProps {
  isOpen: boolean;
  onClose: () => void;
  item: ApiRecurringPaymentCompetence;
  options: PaymentAccountOption[];
  currencySymbol: string;
  locale: string;
  onSelect: (option: PaymentAccountOption) => void;
}

export const RecurringPaymentPaymentOptionsModal: React.FC<
  RecurringPaymentPaymentOptionsModalProps
> = ({
  isOpen,
  onClose,
  item,
  options,
  currencySymbol,
  locale,
  onSelect,
}) => {
  const { t, currentLang } = useTranslation();
  const manual = t.recurringPayments.manual;

  const accountTypeLabel = (option: PaymentAccountOption): string => {
    if (option.kind === 'ASAAS') return manual.asaasAccountType;
    if (option.accountType === 'BANK') return manual.accountTypeBank;
    if (option.accountType === 'WALLET') return manual.accountTypeWallet;
    if (option.accountType === 'CASH') return manual.accountTypeCash;
    return manual.accountTypeOther;
  };

  const AccountIcon: React.FC<{ option: PaymentAccountOption }> = ({
    option,
  }) => {
    const Icon =
      option.kind === 'ASAAS'
        ? Landmark
        : option.accountType === 'BANK'
          ? Landmark
          : option.accountType === 'WALLET'
            ? Wallet
            : option.accountType === 'CASH'
              ? Banknote
              : WalletCards;
    return <Icon className="w-5 h-5" />;
  };

  const renderOption = (option: PaymentAccountOption) => (
    <div
      key={`${option.kind}-${option.availabilityAccountId}`}
      role="button"
      tabIndex={0}
      onClick={() => onSelect(option)}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          onSelect(option);
        }
      }}
      className="p-4 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-left cursor-pointer transition-all hover:border-blue-500 dark:hover:border-blue-500 hover:shadow-xs focus:outline-none"
    >
      <div className="flex items-start gap-3">
        <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0">
          <AccountIcon option={option} />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5 flex-wrap">
            <p className="text-sm font-bold text-slate-900 dark:text-white truncate">
              {option.accountName}
            </p>
            {option.kind === 'ASAAS' && (
              <Badge variant="outline" size="xs">
                Asaas
              </Badge>
            )}
          </div>
          <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
            {accountTypeLabel(option)}
          </p>
        </div>
      </div>
    </div>
  );

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="3xl">
      <Modal.Header
        title={manual.accountStepTitle}
        subtitle={`${item.name} · ${competenceHeadingLabel(item.competence, currentLang)}`}
        onClose={onClose}
      />

      <Modal.Body>
        <div className="grid grid-cols-1 lg:grid-cols-[280px_minmax(0,1fr)] gap-5">
          <RecurringPaymentContextSummary
            item={item}
            currencySymbol={currencySymbol}
            locale={locale}
          />

          <div className="min-w-0 space-y-5">
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {manual.accountStepInstruction}
            </p>

            {options.length === 0 ? (
              <div className="p-8 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/80 dark:border-slate-700/80 text-center space-y-2">
                <div className="w-12 h-12 rounded-2xl bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 flex items-center justify-center mx-auto">
                  <WalletCards className="w-6 h-6" />
                </div>
                <p className="text-sm font-bold text-slate-900 dark:text-white">
                  {manual.noAccountsTitle}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md mx-auto leading-relaxed">
                  {manual.noAccountsDescription}
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {options.map(renderOption)}
              </div>
            )}
          </div>
        </div>
      </Modal.Body>

      <Modal.Footer>
        <Button variant="outline" size="md" onClick={onClose}>
          {t.common.close}
        </Button>
      </Modal.Footer>
    </Modal>
  );
};
