import { CheckCircle2 } from 'lucide-react';
import React from 'react';
import type { AsaasIntegrationCopy } from '../../../i18n/asaasIntegration';
import type { AsaasConnectedAccount } from '../../../services/asaasApiService';

interface AsaasConnectSuccessProps {
  copy: AsaasIntegrationCopy;
  connectionName: string;
  account?: AsaasConnectedAccount['accountNumber'];
}

const DetailsItem: React.FC<{ label: string; value: string }> = ({
  label,
  value,
}) => (
  <div className="rounded-xl border border-slate-200/80 bg-slate-50/60 p-3 dark:border-slate-800 dark:bg-slate-800/40">
    <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
      {label}
    </p>
    <p className="mt-0.5 font-mono text-sm font-bold text-slate-900 dark:text-white">
      {value}
    </p>
  </div>
);

/** Final step: connected account summary. */
export const AsaasConnectSuccess: React.FC<
  AsaasConnectSuccessProps
> = ({ copy, connectionName, account }) => (
  <div className="space-y-4 rounded-2xl border border-emerald-200/70 bg-white p-5 text-center dark:border-emerald-900/60 dark:bg-slate-900">
    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-300">
      <CheckCircle2 className="h-7 w-7" />
    </div>
    <div className="space-y-1.5">
      <h3 className="text-lg font-black text-slate-900 dark:text-white">
        {copy.successTitle}
      </h3>
      <p className="mx-auto max-w-lg text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
        {copy.successDescription}
      </p>
    </div>

    <div className="mx-auto grid max-w-xl gap-2.5 text-left sm:grid-cols-2">
      <DetailsItem label={copy.successConnection} value={connectionName} />
      <DetailsItem label={copy.successBank} value={account?.codeBank ?? '—'} />
      <DetailsItem label={copy.successAgency} value={account?.agency ?? '—'} />
      <DetailsItem
        label={copy.successAccount}
        value={
          account ? `${account.account}-${account.accountDigit}` : '—'
        }
      />
    </div>
  </div>
);
