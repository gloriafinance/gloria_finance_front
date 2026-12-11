import { ArrowRight, Link2 } from 'lucide-react';
import React, { useState } from 'react';
import { useConnectAsaasAccountMutation } from '../../hooks/useAsaasConnection';
import { asaasIntegrationCopy } from '../../i18n/asaasIntegration';
import { useTranslation } from '../../i18n/useTranslation';
import { Button, Modal } from '../ui';
import {
  ASAAS_CONNECT_FORM_ID,
  AsaasConnectForm,
} from './asaas/AsaasConnectForm';
import { AsaasConnectSidebar } from './asaas/AsaasConnectSidebar';
import { AsaasConnectStepper } from './asaas/AsaasConnectStepper';
import { AsaasConnectSuccess } from './asaas/AsaasConnectSuccess';

type ConnectStep = 'form' | 'success';

interface AsaasConnectModalProps {
  isOpen: boolean;
  onClose: () => void;
}

/**
 * Orchestrates the Asaas connection modal. Validation and mutation state live
 * here; the step indicator, form, sidebar and success view are presentational
 * components.
 */
export const AsaasConnectModal: React.FC<AsaasConnectModalProps> = ({
  isOpen,
  onClose,
}) => {
  const { currentLang } = useTranslation();
  const copy = asaasIntegrationCopy[currentLang];
  const connectMutation = useConnectAsaasAccountMutation();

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
    const code =
      (error as { body?: { code?: string } } | null)?.body?.code ?? '';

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

  const handleConnectionNameChange = (value: string) => {
    setConnectionName(value);
    if (errors.connectionName) {
      setErrors((previous) => ({
        ...previous,
        connectionName: undefined,
      }));
    }
    if (serverError) setServerError('');
  };

  const handleApiKeyChange = (value: string) => {
    setApiKey(value);
    if (errors.apiKey) {
      setErrors((previous) => ({
        ...previous,
        apiKey: undefined,
      }));
    }
    if (serverError) setServerError('');
  };

  const handleClose = () => {
    if (!connectMutation.isPending) onClose();
  };

  const account = connectMutation.data?.accountNumber;
  const connectedName =
    connectMutation.variables?.connectionName || connectionName;
  const isSuccess = step === 'success';

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      size="4xl"
      closeOnBackdropClick={false}
      closeOnEsc={!connectMutation.isPending}
    >
      <Modal.Header
        title={copy.pageTitle}
        subtitle={copy.pageSubtitle}
        icon={<Link2 className="h-5 w-5" />}
        onClose={handleClose}
      />

      <Modal.Body className="space-y-5 bg-slate-50/40 dark:bg-slate-950/20">
        <AsaasConnectStepper copy={copy} isSuccess={isSuccess} />

        {isSuccess ? (
          <AsaasConnectSuccess
            copy={copy}
            connectionName={connectedName}
            account={account}
          />
        ) : (
          <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_300px]">
            <AsaasConnectForm
              copy={copy}
              connectionName={connectionName}
              apiKey={apiKey}
              showApiKey={showApiKey}
              errors={errors}
              serverError={serverError}
              isPending={connectMutation.isPending}
              onConnectionNameChange={handleConnectionNameChange}
              onApiKeyChange={handleApiKeyChange}
              onToggleApiKey={() => setShowApiKey((visible) => !visible)}
              onSubmit={handleSubmit}
            />
            <AsaasConnectSidebar copy={copy} />
          </div>
        )}
      </Modal.Body>

      <Modal.Footer>
        {isSuccess ? (
          <>
            <Button variant="outline" size="md" onClick={onClose}>
              {copy.close}
            </Button>
            <Button variant="primary" size="md" onClick={onClose}>
              {copy.goToBanks}
            </Button>
          </>
        ) : (
          <>
            <Button
              variant="outline"
              size="md"
              onClick={handleClose}
              disabled={connectMutation.isPending}
            >
              {copy.back}
            </Button>
            <Button
              variant="primary"
              size="md"
              type="submit"
              form={ASAAS_CONNECT_FORM_ID}
              isLoading={connectMutation.isPending}
              icon={<ArrowRight className="h-4 w-4" />}
            >
              {copy.connect}
            </Button>
          </>
        )}
      </Modal.Footer>
    </Modal>
  );
};
