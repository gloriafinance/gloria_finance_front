import {
  AlertTriangle,
  Eye,
  EyeOff,
  Info,
  ShieldCheck,
} from 'lucide-react';
import React from 'react';
import type { AsaasIntegrationCopy } from '../../../i18n/asaasIntegration';
import { Button, FormField, Input } from '../../ui';

export const ASAAS_CONNECT_FORM_ID = 'asaas-connect-form';

interface AsaasConnectFormProps {
  copy: AsaasIntegrationCopy;
  connectionName: string;
  apiKey: string;
  showApiKey: boolean;
  errors: { connectionName?: string; apiKey?: string };
  serverError: string;
  isPending: boolean;
  onConnectionNameChange: (value: string) => void;
  onApiKeyChange: (value: string) => void;
  onToggleApiKey: () => void;
  onSubmit: (event: React.FormEvent<HTMLFormElement>) => void;
}

/** API key form; actions live in the parent Modal.Footer. */
export const AsaasConnectForm: React.FC<AsaasConnectFormProps> = ({
  copy,
  connectionName,
  apiKey,
  showApiKey,
  errors,
  serverError,
  isPending,
  onConnectionNameChange,
  onApiKeyChange,
  onToggleApiKey,
  onSubmit,
}) => (
  <div className="rounded-2xl border border-slate-200/80 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
    <div className="flex items-start justify-between gap-4">
      <div>
        <h3 className="text-base font-black text-slate-900 dark:text-white">
          {copy.formTitle}
        </h3>
        <p className="mt-1 max-w-xl text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
          {copy.formDescription}
        </p>
      </div>
      <img
        src="/images/integrations/asaas_wordmark.png"
        alt="Asaas"
        className="hidden h-7 w-auto object-contain sm:block"
      />
    </div>

    <div className="mt-4 flex items-start gap-2 rounded-xl border border-purple-200/70 bg-purple-50/60 px-3 py-2.5 text-[11px] text-[#462371] dark:border-purple-900/60 dark:bg-purple-950/30 dark:text-purple-200">
      <Info className="mt-0.5 h-4 w-4 shrink-0" />
      <p>{copy.infoLine}</p>
    </div>

    {serverError && (
      <div
        role="alert"
        className="mt-3 flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2.5 text-[11px] text-rose-700 dark:border-rose-900/60 dark:bg-rose-950/30 dark:text-rose-300"
      >
        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
        <p>{serverError}</p>
      </div>
    )}

    <form
      id={ASAAS_CONNECT_FORM_ID}
      onSubmit={onSubmit}
      noValidate
      className="mt-4 space-y-4"
    >
      <FormField
        label={copy.connectionName}
        htmlFor="asaas-connection-name"
        required
        error={errors.connectionName}
      >
        <Input
          id="asaas-connection-name"
          value={connectionName}
          onChange={(event) => onConnectionNameChange(event.target.value)}
          placeholder={copy.connectionNamePlaceholder}
          hasError={Boolean(errors.connectionName)}
          disabled={isPending}
        />
      </FormField>

      <FormField
        label={copy.apiKey}
        htmlFor="asaas-api-key"
        required
        error={errors.apiKey}
      >
        <div className="relative">
          <Input
            id="asaas-api-key"
            type={showApiKey ? 'text' : 'password'}
            value={apiKey}
            onChange={(event) => onApiKeyChange(event.target.value)}
            placeholder={copy.apiKeyPlaceholder}
            className="pr-12"
            autoComplete="off"
            hasError={Boolean(errors.apiKey)}
            disabled={isPending}
          />
          <Button
            type="button"
            variant="ghost"
            size="xs"
            className="absolute right-1 top-1/2 -translate-y-1/2"
            icon={
              showApiKey ? (
                <EyeOff className="h-4 w-4" />
              ) : (
                <Eye className="h-4 w-4" />
              )
            }
            aria-label={showApiKey ? copy.hideKey : copy.showKey}
            onClick={onToggleApiKey}
            disabled={isPending}
          />
        </div>
      </FormField>

      <div className="flex items-start gap-2 rounded-xl border border-emerald-200/70 bg-emerald-50/60 px-3 py-2.5 text-[11px] text-emerald-800 dark:border-emerald-900/60 dark:bg-emerald-950/30 dark:text-emerald-200">
        <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" />
        <p>{copy.apiKeyHint}</p>
      </div>
    </form>
  </div>
);
