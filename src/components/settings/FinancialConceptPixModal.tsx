import React, { useState } from 'react';
import { Check, Copy, QrCode } from 'lucide-react';
import type { FinancialConceptPix } from '../../types/gloria';
import { copyTextToClipboard } from '../../lib/clipboard';
import { useTranslation } from '../../i18n/useTranslation';
import { Button, Modal } from '../ui';

interface FinancialConceptPixModalProps {
  conceptName: string;
  pix: FinancialConceptPix;
  isOpen: boolean;
  onClose: () => void;
}

export const FinancialConceptPixModal: React.FC<FinancialConceptPixModalProps> = ({
  conceptName,
  pix,
  isOpen,
  onClose,
}) => {
  const { t } = useTranslation();
  const text = t.financialConfiguration;
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'error'>('idle');
  const qrCodeImage = pix.encodedImage
    ? pix.encodedImage.toLowerCase().startsWith('data:')
      ? pix.encodedImage
      : `data:image/png;base64,${pix.encodedImage}`
    : undefined;

  const handleCopy = async () => {
    if (!pix.copyPaste) return;

    try {
      await copyTextToClipboard(pix.copyPaste);
      setCopyState('copied');
    } catch {
      setCopyState('error');
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="md">
      <Modal.Header
        title={text.pixDetailsTitle}
        subtitle={conceptName}
        icon={<QrCode className="w-5 h-5 text-[#462371] dark:text-purple-300" />}
        onClose={onClose}
      />
      <Modal.Body>
        <div className="space-y-5">
          <section className="space-y-2 text-center">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
              {text.pixQrCodeLabel}
            </h3>
            {qrCodeImage ? (
              <img
                src={qrCodeImage}
                alt={`${text.pixQrCodeLabel} — ${conceptName}`}
                className="mx-auto max-h-64 max-w-full rounded-xl border border-slate-200/80 bg-white p-2 dark:border-slate-700"
              />
            ) : (
              <p className="rounded-xl border border-dashed border-slate-200/80 px-4 py-6 text-sm text-slate-500 dark:border-slate-700 dark:text-slate-400">
                {text.pixQrCodeUnavailable}
              </p>
            )}
          </section>

          {pix.pixQrCodeId && (
            <section className="space-y-1">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                {text.pixIdentifierLabel}
              </h3>
              <p className="break-all rounded-lg bg-slate-50 px-3 py-2 font-mono text-xs text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                {pix.pixQrCodeId}
              </p>
            </section>
          )}

          {pix.copyPaste && (
            <section className="space-y-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                {text.pixCopyPasteLabel}
              </h3>
              <p className="max-h-32 overflow-y-auto break-all rounded-lg bg-slate-50 px-3 py-2 font-mono text-xs leading-relaxed text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                {pix.copyPaste}
              </p>
              <Button
                variant="outline"
                size="sm"
                icon={copyState === 'copied' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                onClick={handleCopy}
              >
                {copyState === 'copied' ? text.pixCodeCopied : text.copyPixCode}
              </Button>
              {copyState === 'error' && (
                <p role="alert" className="text-xs font-medium text-rose-600 dark:text-rose-400">
                  {text.pixCopyError}
                </p>
              )}
            </section>
          )}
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
