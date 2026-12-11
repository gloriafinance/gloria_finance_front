import {
  BookOpen,
  CheckCircle2,
  Landmark,
  QrCode,
  ShieldCheck,
  UserCheck,
  Webhook,
} from 'lucide-react';
import React from 'react';
import { asaasIntegrationCopy } from '../../i18n/asaasIntegration';
import { useTranslation } from '../../i18n/useTranslation';
import { Button, Modal } from '../ui';

interface AsaasHowItWorksModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConnect: () => void;
  connected: boolean;
}

const NumberBadge: React.FC<{ value: number }> = ({ value }) => (
  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#462371] text-xs font-black text-white">
    {value}
  </div>
);

/** Legacy "Como funciona a integração" modal, rebuilt with DS primitives. */
export const AsaasHowItWorksModal: React.FC<
  AsaasHowItWorksModalProps
> = ({ isOpen, onClose, onConnect, connected }) => {
  const { currentLang } = useTranslation();
  const copy = asaasIntegrationCopy[currentLang];

  const steps = [
    {
      number: 1,
      title: copy.step1Title,
      description: copy.step1Description,
      icon: <Landmark className="h-7 w-7" />,
    },
    {
      number: 2,
      title: copy.step2Title,
      description: copy.step2Description,
      icon: <QrCode className="h-7 w-7" />,
    },
    {
      number: 3,
      title: copy.step3Title,
      description: copy.step3Description,
      icon: <CheckCircle2 className="h-7 w-7" />,
    },
  ];

  const capabilities = [
    {
      title: copy.what1Title,
      description: copy.what1Description,
      icon: <Landmark className="h-4 w-4" />,
    },
    {
      title: copy.what2Title,
      description: copy.what2Description,
      icon: <QrCode className="h-4 w-4" />,
    },
    {
      title: copy.what3Title,
      description: copy.what3Description,
      icon: <UserCheck className="h-4 w-4" />,
    },
    {
      title: copy.what4Title,
      description: copy.what4Description,
      icon: <CheckCircle2 className="h-4 w-4" />,
    },
    {
      title: copy.what5Title,
      description: copy.what5Description,
      icon: <Webhook className="h-4 w-4" />,
    },
  ];

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="4xl">
      <Modal.Header
        title={copy.howTitle}
        subtitle={copy.howSubtitle}
        icon={<BookOpen className="h-5 w-5" />}
        onClose={onClose}
      />

      <Modal.Body className="space-y-6">
        <div className="grid gap-4 rounded-2xl border border-slate-200/80 bg-slate-50/60 p-5 dark:border-slate-800 dark:bg-slate-800/30 md:grid-cols-3">
          {steps.map((step, index) => (
            <div key={step.number} className="relative space-y-3 text-center">
              <div className="flex items-center justify-center">
                <NumberBadge value={step.number} />
              </div>
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-white text-[#462371] shadow-xs dark:bg-slate-900 dark:text-purple-300 mx-auto">
                {step.icon}
              </div>
              <div className="space-y-1">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  {step.title}
                </h3>
                <p className="mx-auto max-w-xs text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
                  {step.description}
                </p>
              </div>
              {index < steps.length - 1 && (
                <div className="absolute right-0 top-4 hidden h-px w-1/3 bg-purple-200 dark:bg-purple-900 md:block" />
              )}
            </div>
          ))}
        </div>

        <section className="space-y-3">
          <h3 className="text-sm font-bold text-[#462371] dark:text-purple-300">
            {copy.whatTitle}
          </h3>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {capabilities.map((capability) => (
              <div
                key={capability.title}
                className="rounded-2xl border border-slate-200/80 bg-white p-3 dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="mb-2 flex h-8 w-8 items-center justify-center rounded-xl bg-purple-50 text-[#462371] dark:bg-purple-950/50 dark:text-purple-300">
                  {capability.icon}
                </div>
                <p className="text-[11px] font-bold text-slate-800 dark:text-slate-100">
                  {capability.title}
                </p>
                <p className="mt-0.5 text-[10px] leading-relaxed text-slate-500 dark:text-slate-400">
                  {capability.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        <div className="flex items-start gap-3 rounded-2xl border border-purple-200/80 bg-purple-50/60 p-4 dark:border-purple-900/60 dark:bg-purple-950/30">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#462371] text-white">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs font-bold text-[#462371] dark:text-purple-200">
              {copy.secureTitle}
            </p>
            <p className="mt-0.5 text-[11px] leading-relaxed text-purple-900/80 dark:text-purple-200/80">
              {copy.secureDescription}
            </p>
          </div>
        </div>
      </Modal.Body>

      <Modal.Footer className="flex-wrap">
        <Button variant="outline" size="md" onClick={onClose}>
          {copy.close}
        </Button>
        <Button variant="primary" size="md" onClick={onConnect}>
          {connected ? copy.ctaConnected : copy.connectMyAccount}
        </Button>
      </Modal.Footer>
    </Modal>
  );
};
