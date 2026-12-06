import React from 'react';
import {
  X,
  Download,
  Printer,
  FileCheck,
  User,
  ExternalLink,
  Loader2,
  FileSpreadsheet,
} from 'lucide-react';
import { FinancialRecord, BankAccount, ChurchTenant } from '../types/gloria';
import { formatAccountWithOwnSymbol } from './dashboard/DashboardAvailabilityAccounts';
import { useFinancialRecordDetailQuery } from '../hooks/useFinancialRecordsApiQueries';
import { Modal, Button } from './ui';

interface VoucherModalProps {
  isOpen: boolean;
  onClose: () => void;
  record: FinancialRecord | null;
  account?: BankAccount;
  church: ChurchTenant;
}

export const VoucherModal: React.FC<VoucherModalProps> = ({
  isOpen,
  onClose,
  record,
  account,
  church,
}) => {
  // Query full record details by ID (GET /api/v1/finance/financial-record/{id}) to retrieve the signed URL
  const { data: detailData, isLoading: isDetailLoading } = useFinancialRecordDetailQuery(
    isOpen && record ? record.id : null
  );

  if (!isOpen || !record) return null;

  const isIncome = record.type === 'income';

  // Get authentic signed Google Cloud Storage URL from GET response, fallback to record.voucher
  const rawVoucherUrl = detailData?.voucher || record.voucher || '';
  const voucherUrl = typeof rawVoucherUrl === 'string' ? rawVoucherUrl.trim() : '';

  // Extract clean file name without query parameters
  const fileName =
    record.voucherName ||
    (voucherUrl ? voucherUrl.split('?')[0].split('/').pop() : 'comprobante_bancario');

  // Strict check if it is a PDF
  const isPdf =
    voucherUrl.toLowerCase().includes('.pdf') ||
    voucherUrl.startsWith('data:application/pdf') ||
    record.voucherType?.includes('pdf');

  const handleDownload = () => {
    if (!voucherUrl) return;
    const link = document.createElement('a');
    link.href = voucherUrl;
    link.download = fileName || 'comprobante_bancario';
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handlePrint = () => {
    window.print();
  };

  const handleOpenExternal = () => {
    if (!voucherUrl) return;
    window.open(voucherUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="xl"
    >
      {/* Header */}
      <Modal.Header
        title="Comprobante de Operación Contable"
        subtitle={`Auditoría y respaldo de conciliación contable · ${church.name}`}
        icon={<FileCheck className="w-5 h-5 text-[#FF9E01]" />}
        onClose={onClose}
      >
        {voucherUrl && (
          <div className="flex items-center gap-1.5 mr-1">
            <button
              type="button"
              onClick={handleOpenExternal}
              className="p-1.5 rounded-lg text-slate-500 hover:text-slate-800 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              title="Abrir en pestaña nueva"
            >
              <ExternalLink className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleDownload}
              className="p-1.5 rounded-lg text-slate-500 hover:text-slate-800 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              title="Descargar archivo"
            >
              <Download className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handlePrint}
              className="p-1.5 rounded-lg text-slate-500 hover:text-slate-800 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors hidden sm:inline-flex cursor-pointer"
              title="Imprimir"
            >
              <Printer className="w-4 h-4" />
            </button>
          </div>
        )}
      </Modal.Header>

      {/* Body */}
      <Modal.Body className="space-y-4">
          {/* Metadata Card */}
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700 space-y-3">
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0">
                <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block">
                  Concepto del Asiento
                </span>
                <p className="font-bold text-slate-900 dark:text-white text-sm mt-0.5">
                  {record.concept}
                </p>
                {record.memberName && (
                  <p className="text-xs text-purple-900 dark:text-purple-300 font-semibold mt-0.5 flex items-center gap-1">
                    <User className="w-3.5 h-3.5" />
                    <span>Aportante: {record.memberName}</span>
                  </p>
                )}
              </div>
              <div className="text-right shrink-0">
                <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block">
                  Importe Conciliado
                </span>
                <p
                  className={`font-mono font-black text-base tabular-nums mt-0.5 ${
                    isIncome ? 'text-emerald-700 dark:text-emerald-400' : 'text-rose-700 dark:text-rose-400'
                  }`}
                >
                  {isIncome ? '+' : '-'}
                  {formatAccountWithOwnSymbol(record.amount, detailData?.availabilityAccount?.symbol || record.accountSymbol || account?.symbol, church.lang || 'pt-BR')}
                </p>
                <span
                  className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-bold mt-1 ${
                    isIncome
                      ? 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300'
                      : 'bg-rose-100 dark:bg-rose-950/60 text-rose-800 dark:text-rose-300'
                  }`}
                >
                  {isIncome ? 'Entrada Bancaria' : 'Salida Bancaria'}
                </span>
              </div>
            </div>

            {/* Grid of Details */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-3 border-t border-slate-200 dark:border-slate-700 text-xs">
              <div>
                <span className="text-[10px] text-slate-400 dark:text-slate-500 block font-medium">Fecha</span>
                <span className="font-mono font-bold text-slate-800 dark:text-slate-200">
                  {record.date}
                </span>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 dark:text-slate-500 block font-medium">Cuenta</span>
                <span className="font-bold text-slate-800 dark:text-slate-200 truncate block">
                  {detailData?.availabilityAccount?.accountName || record.accountName || account?.name || 'Conta Corrente'}
                </span>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 dark:text-slate-500 block font-medium">Estado</span>
                <span className="capitalize font-mono font-bold text-emerald-600 dark:text-emerald-400 truncate block">
                  {record.status}
                </span>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 dark:text-slate-500 block font-medium">ID Registro</span>
                <span className="font-mono text-slate-800 dark:text-slate-200 truncate block" title={record.id}>
                  {record.id.slice(0, 16)}...
                </span>
              </div>
            </div>
          </div>

          {/* Voucher Preview Container: Directly renders the PDF or Image */}
          <div className="border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden bg-slate-100/70 dark:bg-slate-800/40 p-3 sm:p-4 text-center">
            {isDetailLoading ? (
              <div className="py-20 text-center space-y-3">
                <Loader2 className="w-9 h-9 mx-auto text-[#462371] dark:text-purple-400 animate-spin" />
                <p className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                  Cargando comprobante oficial desde la API...
                </p>
              </div>
            ) : voucherUrl ? (
              isPdf ? (
                // Directly render PDF using iframe
                <div className="space-y-3">
                  <div className="w-full h-[55vh] rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700 bg-white shadow-inner">
                    <iframe
                      src={`${voucherUrl}#toolbar=1`}
                      title="Comprobante PDF"
                      className="w-full h-full"
                    />
                  </div>
                  <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 px-1">
                    <span className="truncate">{fileName}</span>
                    <button
                      onClick={handleOpenExternal}
                      className="text-[#462371] dark:text-purple-400 font-bold hover:underline inline-flex items-center gap-1"
                    >
                      <span>Abrir en pantalla completa</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ) : (
                // Directly render Image
                <div className="space-y-3">
                  <div className="max-h-[58vh] flex items-center justify-center overflow-auto rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-2 shadow-inner">
                    <img
                      src={voucherUrl}
                      alt={fileName || 'Comprobante bancario'}
                      className="max-h-[54vh] max-w-full object-contain rounded-lg"
                    />
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400 px-1">
                    <span className="truncate font-mono">{fileName}</span>
                    <button
                      onClick={handleOpenExternal}
                      className="text-[#462371] dark:text-purple-400 font-bold hover:underline inline-flex items-center gap-1"
                    >
                      <span>Ver imagen original</span>
                      <ExternalLink className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              )
            ) : (
              <div className="py-16 px-4 text-center text-slate-400 space-y-2">
                <FileSpreadsheet className="w-10 h-10 mx-auto text-slate-300 dark:text-slate-700" />
                <p className="font-medium text-xs">
                  Registro sin archivo de comprobante digital adjunto.
                </p>
              </div>
            )}
          </div>
        </Modal.Body>

        {/* Footer */}
        <Modal.Footer className="justify-between">
          <span className="text-[11px] text-slate-400">
            Auditado por Tesorería General
          </span>
          <Button
            type="button"
            variant="outline"
            size="md"
            onClick={onClose}
          >
            Cerrar Comprobante
          </Button>
        </Modal.Footer>
      </Modal>
  );
};
