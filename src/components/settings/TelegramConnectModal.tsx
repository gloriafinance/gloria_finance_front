import React, { useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Copy,
  ExternalLink,
  Info,
  Link2,
  Send,
} from 'lucide-react';
import { useTranslation } from '../../i18n/useTranslation';
import { copyTextToClipboard } from '../../lib/clipboard';
import { Button, FormField, Input, Modal } from '../ui';

interface TelegramConnectModalProps {
  isOpen: boolean;
  telegramUrl: string;
  onClose: () => void;
}

/**
 * Displays the single-use Telegram bot deep link returned by Gloria Finance API
 * so the user can open @GlóriaAssistance in a new browser tab.
 */
export const TelegramConnectModal: React.FC<TelegramConnectModalProps> = ({
  isOpen,
  telegramUrl,
  onClose,
}) => {
  const { t } = useTranslation();
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'error'>('idle');

  const handleCopy = async () => {
    if (!telegramUrl) return;

    try {
      await copyTextToClipboard(telegramUrl);
      setCopyState('copied');
    } catch {
      setCopyState('error');
    }
  };

  const handleOpenTelegram = () => {
    if (!telegramUrl) return;
    window.open(telegramUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="md">
      <Modal.Header
        title={t.settingsPage.telegramModalTitle}
        subtitle={t.settingsPage.telegramModalSubtitle}
        icon={<Send className="w-5 h-5" />}
        onClose={onClose}
      />

      <Modal.Body>
        <div className="space-y-4">
          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
            {t.settingsPage.telegramModalDescription}
          </p>

          <FormField label={t.settingsPage.telegramModalLinkLabel}>
            <Input
              readOnly
              value={telegramUrl}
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
              <span>{t.settingsPage.telegramModalCopied}</span>
            </div>
          )}

          {copyState === 'error' && (
            <div className="flex items-start gap-2 text-[11px] text-rose-700 dark:text-rose-300">
              <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{t.settingsPage.telegramModalCopyError}</span>
            </div>
          )}

          <div className="flex items-start gap-2 rounded-xl border border-sky-200/80 dark:border-sky-900/60 bg-sky-50/70 dark:bg-sky-950/30 px-3 py-2.5 text-[11px] text-sky-900 dark:text-sky-200">
            <Info className="w-4 h-4 shrink-0 mt-0.5 text-sky-600 dark:text-sky-400" />
            <span>{t.settingsPage.telegramModalHint}</span>
          </div>
        </div>
      </Modal.Body>

      <Modal.Footer className="flex-wrap">
        <Button variant="outline" size="md" onClick={onClose}>
          {t.common.close}
        </Button>

        <Button
          variant="outline"
          size="md"
          icon={<Copy className="w-4 h-4" />}
          onClick={handleCopy}
          disabled={!telegramUrl}
        >
          {t.settingsPage.telegramModalCopyButton}
        </Button>

        <Button
          variant="primary"
          size="md"
          icon={<ExternalLink className="w-4 h-4" />}
          onClick={handleOpenTelegram}
          disabled={!telegramUrl}
        >
          {t.settingsPage.telegramModalOpenButton}
        </Button>
      </Modal.Footer>
    </Modal>
  );
};
