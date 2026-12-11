import {
  CheckCircle2,
  Link2,
  ShieldCheck,
  Sparkles,
  Star,
} from 'lucide-react';
import React from 'react';
import { asaasIntegrationCopy } from '../../i18n/asaasIntegration';
import { useTranslation } from '../../i18n/useTranslation';
import { Badge, Button } from '../ui';

interface AsaasHeroProps {
  connected: boolean;
  onConnect: () => void;
  onHowItWorks: () => void;
}

/**
 * "Bancos e contas" hero for the Asaas integration. It is the entry point of
 * the connection flow and mirrors the legacy Flutter CTA.
 */
export const AsaasHero: React.FC<AsaasHeroProps> = ({
  connected,
  onConnect,
  onHowItWorks,
}) => {
  const { currentLang } = useTranslation();
  const copy = asaasIntegrationCopy[currentLang];

  const benefits = [
    { title: copy.benefitPixTitle, description: copy.benefitPixDescription },
    {
      title: copy.benefitBalanceTitle,
      description: copy.benefitBalanceDescription,
    },
    {
      title: copy.benefitMovementsTitle,
      description: copy.benefitMovementsDescription,
    },
    {
      title: copy.benefitWebhooksTitle,
      description: copy.benefitWebhooksDescription,
    },
  ];

  return (
    <section className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-xs dark:border-slate-800 dark:bg-slate-900">
      <div className="grid items-center gap-6 p-6 sm:p-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(280px,0.95fr)]">
        <div className="space-y-5">
          <div className="flex flex-wrap items-center gap-2">
            <Badge
              variant="warning"
              size="xs"
              icon={<Star className="h-3 w-3" />}
            >
              {copy.recommended}
            </Badge>
            {connected && (
              <Badge
                variant="success"
                size="xs"
                icon={<CheckCircle2 className="h-3 w-3" />}
              >
                Asaas
              </Badge>
            )}
          </div>

          <div className="space-y-2">
            <h2 className="text-2xl font-black tracking-tight text-slate-900 dark:text-white sm:text-3xl">
              {copy.heroTitle}
            </h2>
            <p className="max-w-xl text-sm leading-relaxed text-slate-500 dark:text-slate-400">
              {copy.heroDescription}
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {benefits.map((benefit) => (
              <div key={benefit.title} className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                <div className="min-w-0">
                  <p className="text-xs font-bold text-slate-800 dark:text-slate-100">
                    {benefit.title}
                  </p>
                  <p className="text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
                    {benefit.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Button
              variant="primary"
              size="md"
              icon={<Link2 className="h-4 w-4" />}
              onClick={onConnect}
            >
              {connected ? copy.ctaConnected : copy.ctaConnect}
            </Button>
            <Button variant="outline" size="md" onClick={onHowItWorks}>
              {copy.ctaHow}
            </Button>
          </div>

          <div className="flex items-center gap-2 text-[11px] text-slate-500 dark:text-slate-400">
            <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-500" />
            {copy.securityNote}
          </div>
        </div>

        <div className="relative hidden min-h-[240px] items-center justify-center lg:flex">
          <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-purple-50 via-blue-50 to-emerald-50 dark:from-purple-950/30 dark:via-slate-900 dark:to-emerald-950/20" />
          <img
            src="/images/integrations/asaas_connection_hero.png"
            alt={copy.heroTitle}
            className="relative z-10 max-h-[280px] w-full object-contain"
          />
          <Sparkles className="absolute right-4 top-4 z-10 h-5 w-5 text-[#FF9E01]" />
        </div>
      </div>
    </section>
  );
};
