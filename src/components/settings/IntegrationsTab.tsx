import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { asaasIntegrationCopy } from '../../i18n/asaasIntegration';
import { useTranslation } from '../../i18n/useTranslation';
import { AsaasHero } from '../integrations/AsaasHero';
import { AsaasHowItWorksModal } from '../integrations/AsaasHowItWorksModal';

interface IntegrationsTabProps {
  asaasConnected: boolean;
}

/** Settings > Integrações: "Bancos e contas" + Asaas connection entry point. */
export const IntegrationsTab: React.FC<IntegrationsTabProps> = ({
  asaasConnected,
}) => {
  const navigate = useNavigate();
  const { currentLang } = useTranslation();
  const copy = asaasIntegrationCopy[currentLang];
  const [isHowItWorksOpen, setIsHowItWorksOpen] = useState(false);

  const goToConnect = () => {
    setIsHowItWorksOpen(false);
    navigate('/settings/integrations/asaas');
  };

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-black tracking-tight text-slate-900 dark:text-white">
        {copy.banksTitle}
      </h2>

      <AsaasHero
        connected={asaasConnected}
        onConnect={goToConnect}
        onHowItWorks={() => setIsHowItWorksOpen(true)}
      />

      <AsaasHowItWorksModal
        isOpen={isHowItWorksOpen}
        onClose={() => setIsHowItWorksOpen(false)}
        onConnect={goToConnect}
        connected={asaasConnected}
      />
    </div>
  );
};
