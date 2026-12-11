import {
  BookOpen,
  CheckCircle2,
  Church,
  Landmark,
  Lock,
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

const capabilities = [
  {
    icon: Landmark,
    iconTone:
      'bg-purple-100 text-[#462371] dark:bg-purple-900/40 dark:text-purple-300',
    accent: 'bg-purple-500',
  },
  {
    icon: QrCode,
    iconTone:
      'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300',
    accent: 'bg-emerald-500',
  },
  {
    icon: UserCheck,
    iconTone:
      'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300',
    accent: 'bg-blue-500',
  },
  {
    icon: CheckCircle2,
    iconTone:
      'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300',
    accent: 'bg-amber-500',
  },
  {
    icon: Webhook,
    iconTone: 'bg-sky-100 text-sky-700 dark:bg-sky-900/40 dark:text-sky-300',
    accent: 'bg-sky-500',
  },
] as const;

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
      icon: <Landmark className="h-8 w-8" />,
      tone: 'bg-gradient-to-br from-purple-100 via-white to-purple-50 text-[#462371] ring-purple-200/80 dark:from-purple-950/60 dark:via-slate-900 dark:to-slate-900 dark:text-purple-300 dark:ring-purple-900/60',
    },
    {
      number: 2,
      title: copy.step2Title,
      description: copy.step2Description,
      icon: (
        <div className="flex items-center justify-center gap-1.5">
          <UserCheck className="h-5 w-5" />
          <QrCode className="h-7 w-7" />
          <Church className="h-5 w-5" />
        </div>
      ),
      tone: 'bg-gradient-to-br from-emerald-100 via-emerald-50 to-white text-emerald-700 ring-emerald-200/80 dark:from-emerald-950/60 dark:via-slate-900 dark:to-slate-900 dark:text-emerald-300 dark:ring-emerald-900/60',
    },
    {
      number: 3,
      title: copy.step3Title,
      description: copy.step3Description,
      icon: <CheckCircle2 className="h-9 w-9" />,
      tone: 'bg-gradient-to-br from-purple-100 via-white to-emerald-50 text-[#462371] ring-purple-200/80 dark:from-purple-950/60 dark:via-slate-900 dark:to-slate-900 dark:text-purple-300 dark:ring-purple-900/60',
    },
  ];

  const capabilityItems = [
    { title: copy.what1Title, description: copy.what1Description },
    { title: copy.what2Title, description: copy.what2Description },
    { title: copy.what3Title, description: copy.what3Description },
    { title: copy.what4Title, description: copy.what4Description },
    { title: copy.what5Title, description: copy.what5Description },
  ];

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="4xl">
      <Modal.Header
        title={copy.howTitle}
        subtitle={copy.howSubtitle}
        icon={<BookOpen className="h-5 w-5" />}
        onClose={onClose}
      />

      <Modal.Body className="space-y-6 bg-slate-50/40 dark:bg-slate-950/20">
        <div className="relative overflow-hidden rounded-3xl border border-purple-100 bg-gradient-to-br from-purple-50 via-white to-emerald-50 p-6 dark:border-purple-900/40 dark:from-purple-950/30 dark:via-slate-900 dark:to-emerald-950/20 sm:p-8">
          <div className="pointer-events-none absolute -left-12 -top-12 h-40 w-40 rounded-full bg-purple-200/40 blur-3xl dark:bg-purple-800/20" />
          <div className="pointer-events-none absolute -bottom-16 -right-8 h-44 w-44 rounded-full bg-emerald-200/40 blur-3xl dark:bg-emerald-800/20" />

          <div className="relative grid gap-8 md:grid-cols-3 md:gap-6">
            <div className="absolute left-[16%] right-[16%] top-4 hidden h-0.5 bg-gradient-to-r from-purple-200 via-purple-300 to-purple-200 dark:from-purple-900 dark:via-purple-700 dark:to-purple-900 md:block" />

            {steps.map((step) => (
              <div
                key={step.number}
                className="relative flex flex-col items-center text-center"
              >
                <div className="relative z-10 flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-[#462371] to-purple-600 text-xs font-black text-white shadow-lg shadow-purple-300/40 ring-4 ring-white/70 dark:ring-slate-900">
                  {step.number}
                </div>

                <div
                  className={`mt-5 flex h-20 w-20 items-center justify-center rounded-full shadow-sm ring-1 ${step.tone}`}
                >
                  {step.icon}
                </div>

                <div className="mt-4 max-w-xs space-y-1.5">
                  <h3 className="text-sm font-black text-slate-900 dark:text-white">
                    {step.title}
                  </h3>
                  <p className="text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <section className="space-y-3">
          <div className="flex items-center gap-2">
            <div className="h-4 w-1 rounded-full bg-gradient-to-b from-[#462371] to-purple-400" />
            <h3 className="text-sm font-black text-[#462371] dark:text-purple-300">
              {copy.whatTitle}
            </h3>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {capabilityItems.map((item, index) => {
              const capability = capabilities[index];
              const Icon = capability.icon;
              return (
                <div
                  key={item.title}
                  className="group relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-4 pt-5 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
                >
                  <div
                    className={`absolute inset-x-0 top-0 h-1 ${capability.accent}`}
                  />
                  <div
                    className={`mb-3 flex h-9 w-9 items-center justify-center rounded-xl shadow-xs ${capability.iconTone}`}
                  >
                    <Icon className="h-4 w-4" />
                  </div>
                  <p className="text-[11px] font-black leading-snug text-slate-800 dark:text-slate-100">
                    {item.title}
                  </p>
                  <p className="mt-1 text-[10px] leading-relaxed text-slate-500 dark:text-slate-400">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        <div className="relative overflow-hidden rounded-3xl border border-purple-200/70 bg-gradient-to-r from-purple-50 via-white to-purple-50 p-5 shadow-xs dark:border-purple-900/50 dark:from-purple-950/40 dark:via-slate-900 dark:to-purple-950/20 sm:p-6">
          <Lock className="pointer-events-none absolute -bottom-6 -right-4 h-32 w-32 text-purple-300/35 dark:text-purple-700/30" />
          <div className="relative flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#462371] to-purple-600 text-white shadow-md shadow-purple-300/40 dark:shadow-purple-950/40">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm font-black text-[#462371] dark:text-purple-200">
                {copy.secureTitle}
              </p>
              <p className="mt-1 max-w-2xl text-[11px] leading-relaxed text-purple-900/70 dark:text-purple-200/70">
                {copy.secureDescription}
              </p>
            </div>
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
