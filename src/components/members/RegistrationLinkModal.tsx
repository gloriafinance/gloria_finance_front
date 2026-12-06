import {
  AlertTriangle,
  CheckCircle2,
  Copy,
  Info,
  Link2,
  MessageCircle,
  RefreshCw,
} from 'lucide-react';
import React, { useState } from 'react';
import { useMemberRegistrationLinkQuery } from '../../hooks/useMemberApiQueries';
import { useTranslation } from '../../i18n/useTranslation';
import { copyTextToClipboard } from '../../lib/clipboard';
import { buildMemberRegistrationUrl } from '../../services/memberApiService';
import { Button, FormField, Input, Modal } from '../ui';

interface RegistrationLinkModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const RegistrationLinkModal: React.FC<RegistrationLinkModalProps> = ({
  isOpen,
  onClose,
}) => {
  const { t } = useTranslation();
  const { data, isLoading, isError, error, isFetching, refetch } =
    useMemberRegistrationLinkQuery(isOpen);
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'error'>(
    'idle'
  );

  const registrationUrl = data ? buildMemberRegistrationUrl(data) : '';
  const errorMessage =
    error instanceof Error
      ? error.message
      : t.members.registrationLinkErrorDescription;

  const handleCopy = async () => {
    if (!registrationUrl) return;

    try {
      await copyTextToClipboard(registrationUrl);
      setCopyState('copied');
    } catch {
      setCopyState('error');
    }
  };

  const handleShareWhatsApp = () => {
    if (!registrationUrl) return;

    const churchName = data?.churchName?.trim();
    const intro = churchName
      ? `${t.members.registrationLinkWhatsAppMessage} ${churchName}:`
      : `${t.members.registrationLinkWhatsAppMessage}:`;
    const message = `${intro}\n\n${registrationUrl}`;
    const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(message)}`;

    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  const handleRetry = () => {
    setCopyState('idle');
    void refetch();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="lg">
      <Modal.Header
        title={t.members.registrationLinkTitle}
        subtitle={data?.churchName || t.members.registrationLinkSubtitle}
        icon={<Link2 className="w-5 h-5" />}
        onClose={onClose}
      />

      <Modal.Body>
        {isLoading ? (
          <div
            className="space-y-4"
            aria-busy="true"
            aria-label={t.members.registrationLinkLoading}
          >
            <div className="h-3 w-3/4 rounded bg-slate-200 dark:bg-slate-800 animate-pulse" />
            <div className="h-3 w-1/2 rounded bg-slate-200 dark:bg-slate-800 animate-pulse" />
            <div className="h-10 w-full rounded-xl bg-slate-100 dark:bg-slate-800/70 animate-pulse" />
            <div className="h-16 w-full rounded-xl bg-slate-100 dark:bg-slate-800/70 animate-pulse" />
          </div>
        ) : isError ? (
          <div className="rounded-xl border border-rose-200 dark:border-rose-900/60 bg-rose-50 dark:bg-rose-950/30 px-4 py-5 text-center space-y-3">
            <div className="w-11 h-11 rounded-2xl bg-rose-100 dark:bg-rose-950/60 text-rose-600 dark:text-rose-300 mx-auto flex items-center justify-center">
              <AlertTriangle className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                {t.members.registrationLinkErrorTitle}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {errorMessage}
              </p>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              {t.members.registrationLinkDescription}
            </p>

            <FormField label={t.members.registrationLinkLabel}>
              <Input
                readOnly
                value={registrationUrl}
                leftIcon={<Link2 className="w-4 h-4" />}
                onFocus={(event) => event.currentTarget.select()}
                className="font-mono text-[11px]"
              />
            </FormField>

            {copyState === 'copied' && (
              <div
                role="status"
                aria-live="polite"
                className="flex items-center gap-2 text-[11px] font-semibold text-emerald-700 dark:text-emerald-300"
              >
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                {t.members.registrationLinkCopied}
              </div>
            )}

            {copyState === 'error' && (
              <div className="flex items-start gap-2 text-[11px] text-rose-700 dark:text-rose-300">
                <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                {t.members.registrationLinkCopyError}
              </div>
            )}

            <div className="flex items-start gap-2 rounded-xl border border-purple-200/80 dark:border-purple-900/60 bg-purple-50/70 dark:bg-purple-950/30 px-3 py-2.5 text-[11px] text-[#462371] dark:text-purple-200">
              <Info className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{t.members.registrationLinkHint}</span>
            </div>
          </div>
        )}
      </Modal.Body>

      <Modal.Footer className="flex-wrap">
        <Button variant="outline" size="md" onClick={onClose}>
          {t.common.close}
        </Button>

        {isError ? (
          <Button
            variant="primary"
            size="md"
            icon={<RefreshCw className="w-4 h-4" />}
            onClick={handleRetry}
            isLoading={isFetching}
          >
            {t.members.registrationLinkRetry}
          </Button>
        ) : (
          <>
            <Button
              variant="outline"
              size="md"
              icon={<Copy className="w-4 h-4" />}
              onClick={handleCopy}
              disabled={!registrationUrl || isLoading}
            >
              {t.members.registrationLinkCopy}
            </Button>
            <Button
              variant="primary"
              size="md"
              icon={<MessageCircle className="w-4 h-4" />}
              onClick={handleShareWhatsApp}
              disabled={!registrationUrl || isLoading}
            >
              {t.members.registrationLinkWhatsApp}
            </Button>
          </>
        )}
      </Modal.Footer>
    </Modal>
  );
};
