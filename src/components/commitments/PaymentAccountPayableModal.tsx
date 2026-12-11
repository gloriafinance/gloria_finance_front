import React, { useState, useMemo } from 'react';
import {
  CheckCircle,
  Wallet,
} from 'lucide-react';
import { AccountPayable, BankAccount, CostCenter, ChurchTenant } from '../../types/gloria';
import { formatCurrency } from '../../lib/formatters';
import { VoucherUpload } from '../common/VoucherUpload';
import { Modal } from '../ui/Modal';
import { FormField } from '../ui/FormField';
import { Input } from '../ui/Input';
import { Select } from '../ui/Select';
import { Checkbox } from '../ui/Checkbox';
import { Button } from '../ui/Button';

interface PaymentAccountPayableModalProps {
  isOpen: boolean;
  onClose: () => void;
  payable: AccountPayable;
  accounts: BankAccount[];
  costCenters: CostCenter[];
  church: ChurchTenant;
  initialInstallmentIds?: string[];
  onSubmitPayment: (params: {
    payableId: string;
    amount: number;
    accountId: string;
    costCenterId: string;
    paymentMethod: 'transfer' | 'cash';
    paymentDate: string;
    installmentIds: string[];
    voucherName?: string;
  }) => void;
}

export const PaymentAccountPayableModal: React.FC<PaymentAccountPayableModalProps> = ({
  isOpen,
  onClose,
  payable,
  accounts,
  costCenters,
  church,
  initialInstallmentIds,
  onSubmitPayment,
}) => {
  // Selected installments to pay
  const [selectedInstallmentIds, setSelectedInstallmentIds] = useState<string[]>(
    initialInstallmentIds ||
      (payable.installments || [])
        .filter((i) => i.status !== 'paid')
        .map((i) => i.id)
  );

  // Initial amount calculation
  const pendingTotal = useMemo(() => {
    if (payable.installments && payable.installments.length > 0) {
      return (payable.installments || [])
        .filter((i) => selectedInstallmentIds.includes(i.id))
        .reduce((s, i) => s + (i.amountPending ?? i.amount), 0);
    }
    return payable.amountPending !== undefined ? payable.amountPending : payable.amount;
  }, [payable, selectedInstallmentIds]);

  const [payAmountInput, setPayAmountInput] = useState<string>(pendingTotal.toString());
  const [payAccountId, setPayAccountId] = useState<string>(accounts[0]?.id || 'acc-2');
  const [payCostCenterId, setPayCostCenterId] = useState<string>(
    payable.costCenterId || costCenters[0]?.id || 'cc-04'
  );
  const [payDate, setPayDate] = useState<string>(new Date().toISOString().slice(0, 10));
  const [payReceiptFile, setPayReceiptFile] = useState<File | null>(null);

  const selectedAccount = accounts.find((a) => a.id === payAccountId);
  const isMovementBank = selectedAccount
    ? selectedAccount.type === 'checking' ||
      selectedAccount.type === 'savings' ||
      !selectedAccount.name.toLowerCase().includes('caja')
    : true;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const amount = parseFloat(payAmountInput);
    if (isNaN(amount) || amount <= 0) return;

    onSubmitPayment({
      payableId: payable.id,
      amount,
      accountId: payAccountId,
      costCenterId: payCostCenterId,
      paymentMethod: isMovementBank ? 'transfer' : 'cash',
      paymentDate: payDate,
      installmentIds: selectedInstallmentIds,
      voucherName: isMovementBank && payReceiptFile ? payReceiptFile.name : undefined,
    });
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="lg">
      <Modal.Header
        title="Registrar Pagamento"
        subtitle="Liquidação Financeira · Gloria Finance ERP"
        icon={<CheckCircle className="w-5 h-5 text-[#3bd501]" />}
        onClose={onClose}
      />

      <form onSubmit={handleSubmit} className="flex flex-col flex-1 overflow-hidden">
        <Modal.Body className="space-y-4">
          {/* Summary */}
          <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/80 space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-500 dark:text-slate-400 font-medium">Fornecedor:</span>
              <span className="font-bold text-slate-900 dark:text-white">{payable.supplier}</span>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-500 dark:text-slate-400 font-medium">Descrição:</span>
              <span className="font-semibold text-slate-800 dark:text-slate-200 truncate max-w-[240px]">
                {payable.description}
              </span>
            </div>
            <div className="flex items-center justify-between pt-1.5 border-t border-slate-200 dark:border-slate-700 text-xs">
              <span className="font-semibold text-slate-700 dark:text-slate-300">Saldo Pendente:</span>
              <span className="font-mono font-black text-[#FF9E01]">
                {formatCurrency(
                  payable.amountPending !== undefined ? payable.amountPending : payable.amount,
                  church.currency
                )}
              </span>
            </div>
          </div>

          {/* Installment selection if multiple installments exist */}
          {payable.installments && payable.installments.length > 1 && (
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <p className="font-bold text-slate-800 dark:text-slate-200 text-[11px]">
                  Parcelas a Liquidar:
                </p>
                <span className="text-[10px] text-slate-400">
                  Selecciona cuotas a amortizar
                </span>
              </div>
              <div className="space-y-1.5 max-h-36 overflow-y-auto pr-1">
                {payable.installments.map((inst) => {
                  const isSelected = selectedInstallmentIds.includes(inst.id);
                  const isPaid = inst.status === 'paid';

                  return (
                    <div
                      key={inst.id}
                      onClick={() => {
                        if (isPaid) return;
                        if (isSelected) {
                          const remaining = selectedInstallmentIds.filter((id) => id !== inst.id);
                          setSelectedInstallmentIds(remaining);
                          const newTotal = (payable.installments || [])
                            .filter((i) => remaining.includes(i.id))
                            .reduce((s, i) => s + (i.amountPending ?? i.amount), 0);
                          setPayAmountInput(newTotal.toString());
                        } else {
                          const updated = [...selectedInstallmentIds, inst.id];
                          setSelectedInstallmentIds(updated);
                          const newTotal = (payable.installments || [])
                            .filter((i) => updated.includes(i.id))
                            .reduce((s, i) => s + (i.amountPending ?? i.amount), 0);
                          setPayAmountInput(newTotal.toString());
                        }
                      }}
                      className={`p-2.5 rounded-xl border flex items-center justify-between cursor-pointer transition-all ${
                        isPaid
                          ? 'bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700 opacity-60 cursor-not-allowed'
                          : isSelected
                          ? 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-300 dark:border-emerald-700 text-emerald-950 dark:text-emerald-200 shadow-2xs'
                          : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/50'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <Checkbox
                          id={`payable-installment-${inst.id}`}
                          disabled={isPaid}
                          checked={isSelected || isPaid}
                          readOnly
                          className="pointer-events-none"
                        />
                        <div>
                          <span className="font-bold text-xs text-slate-900 dark:text-white">
                            Parcela {inst.sequence}
                          </span>
                          <span className="text-[10px] text-slate-500 dark:text-slate-400 block">
                            Vence: {inst.dueDate}
                          </span>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className="font-mono font-bold block text-xs text-slate-900 dark:text-white">
                          {formatCurrency(inst.amount, church.currency)}
                        </span>
                        <span
                          className={`text-[10px] uppercase font-bold ${
                            inst.status === 'paid' ? 'text-emerald-700 dark:text-emerald-400' : 'text-[#FF9E01]'
                          }`}
                        >
                          {inst.status === 'paid' ? 'Pago' : 'Pendente'}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Valor a Pagar Input */}
          <FormField
            label={`Valor a Pagar (${church.currency})`}
            htmlFor="payable-payment-amount"
            required
          >
            <Input
              id="payable-payment-amount"
              type="number"
              required
              value={payAmountInput}
              onChange={(e) => setPayAmountInput(e.target.value)}
              placeholder="Monto a debitar"
              className="font-mono font-black text-sm"
            />
          </FormField>

          {/* Conta de Disponibilidade */}
          <FormField
            label="Conta de Disponibilidade / Tesouraria"
            htmlFor="payable-payment-account"
            required
            hint={
              isMovementBank ? 'Movimento Bancário' : 'Caixa Físico / Espécie'
            }
          >
            <Select
              id="payable-payment-account"
              value={payAccountId}
              onChange={(e) => setPayAccountId(e.target.value)}
              options={accounts.map((acc) => {
                const isCash =
                  acc.type === 'cash' ||
                  acc.name.toLowerCase().includes('caja') ||
                  acc.name.toLowerCase().includes('efectivo');
                return {
                  value: acc.id,
                  label: `${acc.name} — ${acc.bank} ${
                    acc.accountNumber ? `(${acc.accountNumber})` : ''
                  } · Saldo: ${formatCurrency(acc.balance, church.currency)} ${
                    isCash ? '· [CAIXA]' : '· [BANCO]'
                  }`,
                };
              })}
            />
          </FormField>

          {/* Centro de Custo & Data */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <FormField
              label="Centro de Custo"
              htmlFor="payable-payment-cost-center"
              required
            >
              <Select
                id="payable-payment-cost-center"
                value={payCostCenterId}
                onChange={(e) => setPayCostCenterId(e.target.value)}
                options={costCenters.map((cc) => ({
                  value: cc.id,
                  label: cc.name,
                }))}
              />
            </FormField>

            <FormField
              label="Data do Pagamento"
              htmlFor="payable-payment-date"
              required
            >
              <Input
                id="payable-payment-date"
                type="date"
                required
                value={payDate}
                onChange={(e) => setPayDate(e.target.value)}
              />
            </FormField>
          </div>

          {/* Comprovante de Transferência Bancária */}
          {isMovementBank ? (
            <VoucherUpload file={payReceiptFile} onSelect={setPayReceiptFile} onRemove={() => setPayReceiptFile(null)} />
          ) : (
            <div className="p-3 rounded-xl border border-[#FF9E01]/30 bg-[#FF9E01]/5 flex items-center gap-2.5 text-[#9e6200] dark:text-[#ffb333] text-xs">
              <Wallet className="w-4 h-4 text-[#FF9E01] shrink-0" />
              <div>
                <span className="font-bold block">Pagamento em Espécie / Caixa Físico</span>
                <span className="text-[11px] opacity-80">
                  Movimentação direta em dinheiro vivo da tesouraria. Não requer comprovante de transferência bancária.
                </span>
              </div>
            </div>
          )}
        </Modal.Body>

        <Modal.Footer>
          <Button variant="outline" size="md" type="button" onClick={onClose}>
            Cancelar
          </Button>
          <Button
            variant="primary"
            size="md"
            type="submit"
            icon={<CheckCircle className="w-4 h-4 text-[#3bd501]" />}
          >
            Confirmar Pagamento
          </Button>
        </Modal.Footer>
      </form>
    </Modal>
  );
};