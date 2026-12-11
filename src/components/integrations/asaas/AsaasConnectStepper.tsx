import { Check } from 'lucide-react';
import React from 'react';
import type { AsaasIntegrationCopy } from '../../../i18n/asaasIntegration';

interface AsaasConnectStepperProps {
  copy: AsaasIntegrationCopy;
  isSuccess: boolean;
}

/** Compact instructions → API key → confirmation indicator for the modal. */
export const AsaasConnectStepper: React.FC<AsaasConnectStepperProps> = ({
  copy,
  isSuccess,
}) => {
  const steps = [
    copy.stepperInstructions,
    copy.stepperApiKey,
    copy.stepperConfirmation,
  ];

  return (
    <div className="flex items-center gap-2 overflow-x-auto rounded-2xl border border-slate-200/80 bg-white p-3 dark:border-slate-800 dark:bg-slate-900">
      {steps.map((label, index) => {
        const isComplete = isSuccess || index === 0;
        const isCurrent = !isSuccess && index === 1;

        return (
          <React.Fragment key={label}>
            <div className="flex shrink-0 items-center gap-2">
              <div
                className={`flex h-7 w-7 items-center justify-center rounded-full text-[11px] font-black ${
                  isComplete || isCurrent
                    ? 'bg-[#462371] text-white'
                    : 'border border-slate-300 text-slate-400 dark:border-slate-700 dark:text-slate-500'
                }`}
              >
                {isComplete ? (
                  <Check className="h-3.5 w-3.5" />
                ) : (
                  index + 1
                )}
              </div>
              <p
                className={`text-[11px] font-bold ${
                  isComplete || isCurrent
                    ? 'text-slate-800 dark:text-slate-100'
                    : 'text-slate-400 dark:text-slate-500'
                }`}
              >
                {label}
              </p>
            </div>
            {index < steps.length - 1 && (
              <div
                className={`h-px min-w-8 flex-1 ${
                  isComplete
                    ? 'bg-[#462371]'
                    : 'bg-slate-200 dark:bg-slate-800'
                }`}
              />
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
};
