import React, { useEffect } from 'react';
import {
  AlertTriangle,
  AlertCircle,
  CheckCircle2,
  Info,
  Sparkles,
  X,
} from 'lucide-react';
import { Button } from './Button';

export type DialogVariant = 'danger' | 'warning' | 'primary' | 'success' | 'info';

export interface ConfirmDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void | Promise<any>;
  title: string;
  description: React.ReactNode;
  confirmText?: string;
  cancelText?: string;
  variant?: DialogVariant;
  icon?: React.ReactNode;
  isLoading?: boolean;
  children?: React.ReactNode;
  closeOnEsc?: boolean;
  closeOnBackdropClick?: boolean;
}

const variantStyles: Record<
  DialogVariant,
  {
    badgeBg: string;
    icon: React.ReactNode;
    confirmVariant: 'danger' | 'primary' | 'secondary' | 'success';
    confirmCustomClass?: string;
  }
> = {
  danger: {
    badgeBg:
      'bg-rose-50 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400 border border-rose-200 dark:border-rose-800/80',
    icon: <AlertTriangle className="w-6 h-6" />,
    confirmVariant: 'danger',
  },
  warning: {
    badgeBg:
      'bg-[#FF9E01]/10 dark:bg-[#FF9E01]/20 text-[#FF9E01] dark:text-[#ffb333] border border-[#FF9E01]/30 dark:border-[#FF9E01]/40',
    icon: <AlertCircle className="w-6 h-6" />,
    confirmVariant: 'primary',
    confirmCustomClass:
      'bg-[#FF9E01] hover:bg-[#e68e00] text-[#321856] font-bold shadow-md shadow-[#FF9E01]/25',
  },
  success: {
    badgeBg:
      'bg-[#3bd501]/15 dark:bg-[#3bd501]/25 text-[#1e6b00] dark:text-[#52e817] border border-[#3bd501]/30 dark:border-[#3bd501]/40',
    icon: <CheckCircle2 className="w-6 h-6" />,
    confirmVariant: 'success',
  },
  primary: {
    badgeBg:
      'bg-purple-50 dark:bg-purple-950/60 text-[#462371] dark:text-purple-300 border border-purple-200 dark:border-purple-800',
    icon: <Sparkles className="w-6 h-6" />,
    confirmVariant: 'primary',
  },
  info: {
    badgeBg:
      'bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-800',
    icon: <Info className="w-6 h-6" />,
    confirmVariant: 'secondary',
  },
};

export const ConfirmDialog: React.FC<ConfirmDialogProps> = ({
  isOpen,
  onClose,
  onConfirm,
  title,
  description,
  confirmText = 'Confirmar',
  cancelText = 'Cancelar',
  variant = 'danger',
  icon,
  isLoading = false,
  children,
  closeOnEsc = true,
  closeOnBackdropClick = false,
}) => {
  useEffect(() => {
    if (!isOpen || !closeOnEsc) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !isLoading) {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, closeOnEsc, isLoading, onClose]);

  if (!isOpen) return null;

  const config = variantStyles[variant];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs animate-fade-in font-sans"
      onClick={closeOnBackdropClick && !isLoading ? onClose : undefined}
      role="alertdialog"
      aria-modal="true"
    >
      <div
        className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-2xl w-full max-w-md p-6 space-y-5 animate-scale-up transition-colors"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header with Icon & Close */}
        <div className="flex items-start justify-between gap-4">
          <div
            className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 shadow-2xs ${config.badgeBg}`}
          >
            {icon || config.icon}
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={isLoading}
            className="p-1.5 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors disabled:opacity-50 cursor-pointer"
            title="Fechar"
            aria-label="Fechar"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Title & Description */}
        <div className="space-y-1.5">
          <h3 className="text-base font-black text-slate-900 dark:text-white tracking-tight">
            {title}
          </h3>
          <div className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
            {description}
          </div>
        </div>

        {/* Optional Custom Content (e.g. Record summary card) */}
        {children && <div className="pt-1">{children}</div>}

        {/* Actions Footer */}
        <div className="pt-2 flex items-center justify-end gap-2.5">
          <Button
            type="button"
            variant="outline"
            size="md"
            disabled={isLoading}
            onClick={onClose}
          >
            {cancelText}
          </Button>

          <Button
            type="button"
            variant={config.confirmVariant}
            size="md"
            isLoading={isLoading}
            className={config.confirmCustomClass}
            onClick={async () => {
              await onConfirm();
            }}
          >
            {confirmText}
          </Button>
        </div>
      </div>
    </div>
  );
};
