import {
  CheckCircle2,
  ExternalLink,
  HelpCircle,
  ShieldCheck,
} from 'lucide-react';
import React from 'react';
import type { AsaasIntegrationCopy } from '../../../i18n/asaasIntegration';
import { Button } from '../../ui';

interface AsaasConnectSidebarProps {
  copy: AsaasIntegrationCopy;
}

/** Pre-connection checklist and Asaas help links. */
export const AsaasConnectSidebar: React.FC<
  AsaasConnectSidebarProps
> = ({ copy }) => (
  <aside className="space-y-3">
    <div className="rounded-2xl border border-slate-200/80 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
      <div className="flex items-center gap-2">
        <ShieldCheck className="h-4 w-4 text-[#462371] dark:text-purple-300" />
        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-800 dark:text-slate-100">
          {copy.beforeTitle}
        </h4>
      </div>
      <div className="mt-3 space-y-2.5">
        {[copy.before1, copy.before2, copy.before3, copy.before4].map(
          (item) => (
            <div key={item} className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
              <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                {item}
              </p>
            </div>
          )
        )}
      </div>
    </div>

    <div className="rounded-2xl border border-slate-200/80 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-800/30">
      <div className="flex items-center gap-2">
        <HelpCircle className="h-4 w-4 text-[#462371] dark:text-purple-300" />
        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-800 dark:text-slate-100">
          {copy.helpTitle}
        </h4>
      </div>
      <p className="mt-2 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
        {copy.helpDescription}
      </p>
      <Button
        variant="outline"
        size="md"
        fullWidth
        className="mt-3"
        icon={<ExternalLink className="h-4 w-4" />}
        onClick={() =>
          window.open(
            'https://www.asaas.com',
            '_blank',
            'noopener,noreferrer'
          )
        }
      >
        {copy.openAsaas}
      </Button>
    </div>
  </aside>
);
