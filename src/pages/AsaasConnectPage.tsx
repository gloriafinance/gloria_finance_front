import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronRight,
  Eye,
  EyeOff,
  ExternalLink,
  HelpCircle,
  Info,
  Landmark,
  Link2,
  ShieldCheck,
} from 'lucide-react';
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useConnectAsaasAccountMutation } from '../hooks/useAsaasConnection';
import { useAuthStore } from '../store/useAuthStore';
import { useGloriaStore } from '../store/useGloriaStore';
import { asaasIntegrationCopy } from '../i18n/asaasIntegration';
import { useTranslation } from '../i18n/useTranslation';
import { isBrazilCountry } from '../lib/countries';
import { Button, EmptyState, FormField, Input } from '../components/ui';

type ConnectStep = 'form' | 'success';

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

export const AsaasConnectPage: React.FC = () => {
  const navigate = useNavigate();
  const { currentLang } = useTranslation();
  const copy = asaasIntegrationCopy[currentLang];
  const connectMutation = useConnectAsaasAccountMutation();
  const churchCountry = useGloriaStore((state) => state.church?.country);
  const authCountry = useAuthStore((state) => state.country);
  const knownCountries = [authCountry, churchCountry].filter(Boolean);
  const isBrazil =
    knownCountries.length > 0 && knownCountries.every(isBrazilCountry);

  const [step, setStep] = useState<ConnectStep>('form');
  const [connectionName, setConnectionName] = useState('');
  const [apiKey, setApiKey] = useState('');
  const [showApiKey, setShowApiKey] = useState(false);
  const [errors, setErrors] = useState<{
    connectionName?: string;
    apiKey?: string;
  }>({});
  const [serverError, setServerError] = useState('');

  const resolveServerError = (error: unknown): string => {
    const status = (error as { status?: number } | null)?.status;
    const code = (error as { body?: { code?: string } } | null)?.body?.code ?? '';

    if (status === 401 || status === 403) return copy.errorInvalidKey;
    if (status === 422) return copy.errorValidation;
    if (
      status === 502 ||
      status === 503 ||
      code.startsWith('CHURCH_BANKING')
    ) {
      return copy.errorProvider;
    }
    return copy.errorGeneric;
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const name = connectionName.trim();
    const key = apiKey.trim();
    const nextErrors: { connectionName?: string; apiKey?: string } = {};

    if (!name) nextErrors.connectionName = copy.connectionNameRequired;
    else if (name.length < 4) nextErrors.connectionName = copy.connectionNameMin;

    if (!key) nextErrors.apiKey = copy.apiKeyRequired;
    else if (key.length < 6) nextErrors.apiKey = copy.apiKeyMin;

    setErrors(nextErrors);
    setServerError('');

    if (Object.keys(nextErrors).length > 0) return;

    connectMutation.mutate(
      { connectionName: name, apiKey: key },
      {
        onSuccess: () => {
          setStep('success');
          setApiKey('');
        },
        onError: (error) => {
          setServerError(resolveServerError(error));
        },
      }
    );
  };

  const account = connectMutation.data?.accountNumber;
  const connectedName =
    connectMutation.variables?.connectionName || connectionName;

  const steps = [
    copy.stepperInstructions,
    copy.stepperApiKey,
    copy.stepperConfirmation,
  ];

  if (!isBrazil) {
    return (
      <div className="space-y-4">
        <Button
          variant="outline"
          size="md"
          icon={<ArrowLeft className="h-4 w-4" />}
          onClick={() => navigate('/financial-configuration?tab=accounts')}
        >
          {copy.back}
        </Button>
        <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <EmptyState
            icon={<Landmark className="h-5 w-5" />}
            title={copy.brazilOnlyTitle}
            description={copy.brazilOnlyDescription}
            action={
              <Button
                variant="primary"
                size="md"
                onClick={() => navigate('/financial-configuration?tab=accounts')}
              >
                {copy.back}
              </Button>
            }
          />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <nav className="flex flex-wrap items-center gap-1 text-[11px] text-slate-500 dark:text-slate-400">
        <Button
          variant="ghost"
          size="xs"
          onClick={() => navigate('/financial-configuration?tab=accounts')}
        >
          {copy.breadcrumbSettings}
        </Button>
        <ChevronRight className="h-3 w-3" />
        <Button
          variant="ghost"
          size="xs"
          onClick={() => navigate('/financial-configuration?tab=accounts')}
        >
          {copy.breadcrumbIntegrations}
        </Button>
        <ChevronRight className="h-3 w-3" />
        <p className="px-1 font-semibold text-slate-700 dark:text-slate-200">
          Asaas
        </p>
      </nav>

      <header className="flex items-start gap-3">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-purple-50 text-[#462371] dark:bg-purple-950/60 dark:text-purple-300">
          <Link2 className="h-5 w-5" />
        </div>
        <div>
          <h1 className="text-2xl font-black tracking-tight text-slate-900 dark:text-white">
            {copy.pageTitle}
          </h1>
          <p className="mt-1 max-w-2xl text-xs leading-relaxed text-slate-500 dark:text-slate-400">
            {copy.pageSubtitle}
          </p>
        </div>
      </header>

      <div className="flex items-center gap-2 overflow-x-auto rounded-2xl border border-slate-200/80 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
        {steps.map((label, index) => {
          const isDone = step === 'success' || index === 0;
          const isCurrent = step === 'form' && index === 1;
          return (
            <React.Fragment key={label}>
              <div className="flex shrink-0 items-center gap-2">
                <div
                  className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-black ${
                    isDone
                      ? 'bg-[#462371] text-white'
                      : isCurrent
                        ? 'bg-[#462371] text-white'
                        : 'border border-slate-300 text-slate-400 dark:border-slate-700 dark:text-slate-500'
                  }`}
                >
                  {isDone && index < (step === 'success' ? 3 : 1) ? (
                    <Check className="h-4 w-4" />
                  ) : (
                    index + 1
                  )}
                </div>
                <p
                  className={`text-xs font-bold ${
                    isDone || isCurrent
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
                    isDone
                      ? 'bg-[#462371]'
                      : 'bg-slate-200 dark:bg-slate-800'
                  }`}
                />
              )}
            </React.Fragment>
          );
        })}
      </div>

      {step === 'success' ? (
        <section className="space-y-5 rounded-3xl border border-slate-200/80 bg-white p-6 text-center shadow-xs dark:border-slate-800 dark:bg-slate-900 sm:p-8">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl bg-emerald-50 text-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-300">
            <CheckCircle2 className="h-8 w-8" />
          </div>
          <div className="space-y-2">
            <h2 className="text-xl font-black text-slate-900 dark:text-white">
              {copy.successTitle}
            </h2>
            <p className="mx-auto max-w-lg text-xs leading-relaxed text-slate-500 dark:text-slate-400">
              {copy.successDescription}
            </p>
          </div>

          <div className="mx-auto grid max-w-xl gap-3 text-left sm:grid-cols-2">
            <DetailsItem label={copy.successConnection} value={connectedName} />
            <DetailsItem
              label={copy.successBank}
              value={account?.codeBank ?? '—'}
            />
            <DetailsItem
              label={copy.successAgency}
              value={account?.agency ?? '—'}
            />
            <DetailsItem
              label={copy.successAccount}
              value={
                account ? `${account.account}-${account.accountDigit}` : '—'
              }
            />
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Button
              variant="outline"
              size="md"
              onClick={() => navigate('/financial-configuration?tab=accounts')}
            >
              {copy.back}
            </Button>
            <Button
              variant="primary"
              size="md"
              icon={<ArrowRight className="h-4 w-4" />}
              onClick={() => navigate('/financial-configuration?tab=accounts')}
            >
              {copy.goToBanks}
            </Button>
          </div>
        </section>
      ) : (
        <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_320px]">
          <section className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900 sm:p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-lg font-black text-slate-900 dark:text-white">
                  {copy.formTitle}
                </h2>
                <p className="mt-1 max-w-xl text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                  {copy.formDescription}
                </p>
              </div>
              <img
                src="/images/integrations/asaas_wordmark.png"
                alt="Asaas"
                className="hidden h-8 w-auto object-contain sm:block"
              />
            </div>

            <div className="mt-4 flex items-start gap-2 rounded-xl border border-purple-200/70 bg-purple-50/60 px-3 py-2.5 text-[11px] text-[#462371] dark:border-purple-900/60 dark:bg-purple-950/30 dark:text-purple-200">
              <Info className="mt-0.5 h-4 w-4 shrink-0" />
              <p>{copy.infoLine}</p>
            </div>

            {serverError && (
              <div
                role="alert"
                className="mt-4 flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2.5 text-[11px] text-rose-700 dark:border-rose-900/60 dark:bg-rose-950/30 dark:text-rose-300"
              >
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
                <p>{serverError}</p>
              </div>
            )}

            <form
              id="asaas-connect-form"
              onSubmit={handleSubmit}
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
                  onChange={(event) => {
                    setConnectionName(event.target.value);
                    if (errors.connectionName) {
                      setErrors((previous) => ({
                        ...previous,
                        connectionName: undefined,
                      }));
                    }
                    if (serverError) setServerError('');
                  }}
                  placeholder={copy.connectionNamePlaceholder}
                  hasError={Boolean(errors.connectionName)}
                  disabled={connectMutation.isPending}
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
                    onChange={(event) => {
                      setApiKey(event.target.value);
                      if (errors.apiKey) {
                        setErrors((previous) => ({
                          ...previous,
                          apiKey: undefined,
                        }));
                      }
                      if (serverError) setServerError('');
                    }}
                    placeholder={copy.apiKeyPlaceholder}
                    className="pr-12"
                    autoComplete="off"
                    hasError={Boolean(errors.apiKey)}
                    disabled={connectMutation.isPending}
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
                    onClick={() => setShowApiKey((visible) => !visible)}
                    disabled={connectMutation.isPending}
                  />
                </div>
              </FormField>

              <div className="flex items-start gap-2 rounded-xl border border-emerald-200/70 bg-emerald-50/60 px-3 py-2.5 text-[11px] text-emerald-800 dark:border-emerald-900/60 dark:bg-emerald-950/30 dark:text-emerald-200">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" />
                <p>{copy.apiKeyHint}</p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <Button
                  type="button"
                  variant="outline"
                  size="md"
                  icon={<ArrowLeft className="h-4 w-4" />}
                  onClick={() => navigate('/financial-configuration?tab=accounts')}
                  disabled={connectMutation.isPending}
                >
                  {copy.back}
                </Button>
                <Button
                  type="submit"
                  variant="primary"
                  size="md"
                  isLoading={connectMutation.isPending}
                  icon={<ArrowRight className="h-4 w-4" />}
                >
                  {copy.connect}
                </Button>
              </div>
            </form>
          </section>

          <aside className="space-y-4">
            <div className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-[#462371] dark:text-purple-300" />
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800 dark:text-slate-100">
                  {copy.beforeTitle}
                </h3>
              </div>
              <div className="mt-3 space-y-2.5">
                {[copy.before1, copy.before2, copy.before3, copy.before4].map(
                  (item) => (
                    <div key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                      <p className="text-[11px] leading-relaxed text-slate-600 dark:text-slate-300">
                        {item}
                      </p>
                    </div>
                  )
                )}
              </div>
            </div>

            <div className="rounded-3xl border border-slate-200/80 bg-slate-50/60 p-5 dark:border-slate-800 dark:bg-slate-800/30">
              <div className="flex items-center gap-2">
                <HelpCircle className="h-4 w-4 text-[#462371] dark:text-purple-300" />
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800 dark:text-slate-100">
                  {copy.helpTitle}
                </h3>
              </div>
              <p className="mt-2 text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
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
        </div>
      )}
    </div>
  );
};
