import React from 'react';

export type MemberRegistrationFeedbackTone = 'success' | 'danger' | 'warning';

interface MemberRegistrationFeedbackProps {
  tone: MemberRegistrationFeedbackTone;
  icon: React.ReactNode;
  title: string;
  message: string;
  hint?: string;
  action?: React.ReactNode;
}

const toneStyles: Record<
  MemberRegistrationFeedbackTone,
  { iconBox: string; title: string }
> = {
  success: {
    iconBox:
      'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-300',
    title: 'text-slate-900 dark:text-white',
  },
  danger: {
    iconBox:
      'bg-rose-50 text-rose-600 dark:bg-rose-950/40 dark:text-rose-300',
    title: 'text-slate-900 dark:text-white',
  },
  warning: {
    iconBox:
      'bg-amber-50 text-amber-600 dark:bg-amber-950/40 dark:text-amber-300',
    title: 'text-slate-900 dark:text-white',
  },
};

/** Centered state card for success, invalid link and load failures. */
export const MemberRegistrationFeedback: React.FC<
  MemberRegistrationFeedbackProps
> = ({ tone, icon, title, message, hint, action }) => {
  const styles = toneStyles[tone];

  return (
    <div
      className="flex flex-col items-center gap-4 py-4 text-center sm:py-6"
      role={tone === 'success' ? 'status' : 'alert'}
      aria-live="polite"
    >
      <div
        className={`flex h-16 w-16 items-center justify-center rounded-3xl ${styles.iconBox}`}
      >
        {icon}
      </div>

      <div className="space-y-2">
        <h1
          className={`text-xl font-black tracking-tight sm:text-2xl ${styles.title}`}
        >
          {title}
        </h1>
        <p className="mx-auto max-w-sm text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          {message}
        </p>
        {hint && (
          <p className="mx-auto max-w-sm text-[11px] leading-relaxed text-slate-400 dark:text-slate-500">
            {hint}
          </p>
        )}
      </div>

      {action && <div className="pt-1">{action}</div>}
    </div>
  );
};
