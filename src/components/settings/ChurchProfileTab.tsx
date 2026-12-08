import React, { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Church,
  CreditCard,
  Loader2,
  MessageSquare,
  Moon,
  RefreshCw,
  Send,
  Sun,
} from 'lucide-react';
import { Badge, Button, EmptyState, LoadingState, Switch } from '../ui';
import type { BadgeVariant } from '../ui';
import type { ChurchProfile } from '../../services/churchApiService';
import { formatDateDDMMYYYY, resolveCurrencySymbol } from '../../lib/formatters';
import { useTranslation } from '../../i18n/useTranslation';
import { useGloriaStore } from '../../store/useGloriaStore';

interface ChurchProfileTabProps {
  profile?: ChurchProfile;
  isLoading: boolean;
  isFetching: boolean;
  error: Error | null;
  onRetry: () => void;
  onConnectWhatsapp: () => void;
  isTelegramBotConnected: boolean;
  isConnectingTelegram: boolean;
  telegramConnectError: Error | null;
  onConnectTelegram: () => void;
}

const STATUS_META: Record<string, { label: string; variant: BadgeVariant }> = {
  ACTIVE: { label: 'Activa', variant: 'success' },
  INACTIVE: { label: 'Inactiva', variant: 'neutral' },
  DISABLED: { label: 'Deshabilitada', variant: 'danger' },
  NO_MINISTER: { label: 'Sin ministro', variant: 'warning' },
};

function ReadOnlyField({
  label,
  value,
  mono = false,
}: {
  label: string;
  value?: string | null;
  mono?: boolean;
}) {
  if (value === undefined || value === null || value === '') return null;

  return (
    <div>
      <span className="font-semibold text-slate-700 block mb-1">{label}</span>
      <div
        className={`w-full px-3 py-2 border border-slate-300 rounded-xl bg-white text-slate-800 break-words ${
          mono ? 'font-mono text-[11px]' : ''
        }`}
      >
        {value}
      </div>
    </div>
  );
}

function ProfileLogo({ logoUrl, name }: { logoUrl?: string; name: string }) {
  const [failed, setFailed] = useState(false);

  if (!logoUrl || failed) {
    return <Church className="w-10 h-10 text-[#462371] dark:text-purple-300" />;
  }

  return (
    <img
      src={logoUrl}
      alt={`Logo de ${name}`}
      className="h-20 w-auto max-w-full object-contain"
      onError={() => setFailed(true)}
    />
  );
}

interface IntegrationHighlightCardProps {
  title: string;
  description: string;
  isConnected: boolean;
  connectedLabel: string;
  disconnectedLabel: string;
  icon: React.ReactNode;
  iconContainerClassName: string;
  action?: React.ReactNode;
  errorAlert?: React.ReactNode;
}

function IntegrationHighlightCard({
  title,
  description,
  isConnected,
  connectedLabel,
  disconnectedLabel,
  icon,
  iconContainerClassName,
  action,
  errorAlert,
}: IntegrationHighlightCardProps) {
  return (
    <section className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 p-6 shadow-sm flex flex-col justify-center gap-4">
      <div className="flex flex-col sm:flex-row sm:items-center lg:flex-col lg:items-stretch xl:flex-row xl:items-center gap-4">
        <div className="flex items-start sm:items-center gap-4 min-w-0 flex-1">
          <div
            className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${iconContainerClassName}`}
          >
            {icon}
          </div>

          <div className="min-w-0 flex-1 space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                {title}
              </h3>
              <Badge
                variant={isConnected ? 'success' : 'warning'}
                size="sm"
                icon={isConnected ? <CheckCircle2 className="w-3 h-3" /> : undefined}
              >
                {isConnected ? connectedLabel : disconnectedLabel}
              </Badge>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              {description}
            </p>
          </div>
        </div>

        {!isConnected && action && (
          <div className="w-full sm:w-auto lg:w-full xl:w-auto shrink-0">
            {action}
          </div>
        )}
      </div>

      {!isConnected && errorAlert}
    </section>
  );
}

export const ChurchProfileTab: React.FC<ChurchProfileTabProps> = ({
  profile,
  isLoading,
  isFetching,
  error,
  onRetry,
  onConnectWhatsapp,
  isTelegramBotConnected,
  isConnectingTelegram,
  telegramConnectError,
  onConnectTelegram,
}) => {
  const { t } = useTranslation();
  const isDarkMode = useGloriaStore((s) => s.isDarkMode);
  const toggleDarkMode = useGloriaStore((s) => s.toggleDarkMode);

  if (isLoading) {
    return (
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm">
        <LoadingState
          title="Cargando perfil de la iglesia..."
          description="Estamos consultando los datos de la iglesia en Gloria Finance."
        />
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm">
        <EmptyState
          icon={<AlertCircle className="w-6 h-6" />}
          title="No se pudo cargar el perfil de la iglesia"
          description={error.message || 'Ocurrió un error al consultar los datos de la iglesia.'}
          action={
            <Button
              variant="outline"
              size="md"
              icon={<RefreshCw className="w-4 h-4" />}
              isLoading={isFetching}
              onClick={onRetry}
            >
              Reintentar
            </Button>
          }
        />
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm">
        <EmptyState
          icon={<Church className="w-6 h-6" />}
          title="Perfil no disponible"
          description="No se encontró información de la iglesia para la sesión actual."
        />
      </div>
    );
  }

  const status = STATUS_META[profile.status || ''] || {
    label: profile.status || 'Sin estado',
    variant: 'neutral' as BadgeVariant,
  };
  const location = [profile.city, profile.country].filter(Boolean).join(', ');
  const doctrinalBases = Array.isArray(profile.doctrinalBases)
    ? profile.doctrinalBases.filter((base) => base?.title || base?.scripture)
    : [];
  const registrationStatus = profile.memberRegistration?.createdAt
    ? `Activo desde ${formatDateDDMMYYYY(profile.memberRegistration.createdAt)}`
    : profile.memberRegistration
      ? 'Activo'
      : undefined;
  const currency = profile.symbolFormatMoney
    ? resolveCurrencySymbol(profile.symbolFormatMoney)
    : undefined;

  return (
    <div className="space-y-6">
      {isFetching && (
        <div className="flex items-center justify-end gap-2 text-[11px] font-semibold text-slate-500 dark:text-slate-400">
          <Loader2 className="w-3.5 h-3.5 animate-spin text-[#462371] dark:text-purple-300" />
          <span>Actualizando información...</span>
        </div>
      )}

      {/* Integrations highlight grid (2 columns on desktop) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <IntegrationHighlightCard
          title="WhatsApp Business"
          description={
            profile.isWhatsappConnected
              ? 'La iglesia ya puede enviar comprobantes y recordatorios automáticos por WhatsApp.'
              : 'Conecta el WhatsApp Business de la iglesia para enviar comprobantes de diezmo y recordatorios automáticos.'
          }
          isConnected={Boolean(profile.isWhatsappConnected)}
          connectedLabel="Conectado"
          disconnectedLabel="No conectado"
          icon={<MessageSquare className="w-6 h-6" />}
          iconContainerClassName="bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400"
          action={
            <Button
              variant="success"
              size="md"
              fullWidth
              icon={<MessageSquare className="w-4 h-4" />}
              onClick={onConnectWhatsapp}
            >
              Conectar WhatsApp
            </Button>
          }
        />

        <IntegrationHighlightCard
          title={t.settingsPage.telegramTitle}
          description={
            isTelegramBotConnected
              ? t.settingsPage.telegramConnectedDescription
              : t.settingsPage.telegramDisconnectedDescription
          }
          isConnected={isTelegramBotConnected}
          connectedLabel={t.settingsPage.telegramConnected}
          disconnectedLabel={t.settingsPage.telegramDisconnected}
          icon={<Send className="w-6 h-6" />}
          iconContainerClassName="bg-sky-50 dark:bg-sky-950/40 text-sky-600 dark:text-sky-400"
          action={
            <Button
              variant="info"
              size="md"
              fullWidth
              icon={<Send className="w-4 h-4" />}
              isLoading={isConnectingTelegram}
              onClick={onConnectTelegram}
            >
              {t.settingsPage.telegramConnectButton}
            </Button>
          }
          errorAlert={
            telegramConnectError ? (
              <div
                role="alert"
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-rose-200 dark:border-rose-900/60 bg-rose-50 dark:bg-rose-950/30 px-4 py-3 text-xs text-rose-700 dark:text-rose-300"
              >
                <div className="flex items-start gap-2 min-w-0">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span className="break-words">
                    {telegramConnectError.message || t.settingsPage.telegramErrorFallback}
                  </span>
                </div>
                <Button
                  variant="outline"
                  size="xs"
                  icon={<RefreshCw className="w-3.5 h-3.5" />}
                  isLoading={isConnectingTelegram}
                  onClick={onConnectTelegram}
                  className="shrink-0 self-end sm:self-center"
                >
                  {t.settingsPage.telegramRetry}
                </Button>
              </div>
            ) : undefined
          }
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* General Info Card */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm space-y-4 text-xs">
          <h3 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-3 flex items-center gap-2">
            <Church className="w-4 h-4 text-[#462371]" />
            <span>Información General e Institucional</span>
            <Badge variant={status.variant} size="xs" className="ml-auto">
              {status.label}
            </Badge>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <ReadOnlyField label="Nombre Común / Sede" value={profile.name} />
            <ReadOnlyField
              label="Identificación Fiscal (RUT / CNPJ)"
              value={profile.registerNumber?.trim()}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <ReadOnlyField
              label="Fecha de Apertura"
              value={profile.openingDate ? formatDateDDMMYYYY(profile.openingDate) : undefined}
            />
            <ReadOnlyField
              label="Fecha de Registro"
              value={profile.createdAt ? formatDateDDMMYYYY(profile.createdAt) : undefined}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <ReadOnlyField
              label="Formato de Moneda (API symbolFormatMoney)"
              value={currency}
            />
            <ReadOnlyField label="Idioma del Sistema (lang)" value={profile.lang} />
            <ReadOnlyField label="Zona Horaria" value={profile.timezone} />
            <ReadOnlyField label="Hora de Notificación" value={profile.notificationTime} />
          </div>

          {/* Address */}
          <div className="pt-2 border-t border-slate-100">
            <h4 className="font-bold text-slate-800 mb-3">Dirección y Contacto</h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="sm:col-span-2">
                <ReadOnlyField label="Dirección de la Sede" value={profile.address} />
              </div>
              <ReadOnlyField label="Ciudad & País" value={location} />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-3">
              <ReadOnlyField label="Calle" value={profile.street} />
              <ReadOnlyField label="Número" value={profile.number} />
              <ReadOnlyField label="Código Postal" value={profile.postalCode} />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-3">
              <ReadOnlyField label="Correo Electrónico Oficial" value={profile.email} />
            </div>
          </div>

          {/* Other integrations */}
          <div className="pt-2 border-t border-slate-100">
            <h4 className="font-bold text-slate-800 mb-3">Otras integraciones y registro</h4>
            <div className="flex flex-wrap gap-2 mb-3">
              <Badge
                variant={profile.asaasConnect ? 'success' : 'neutral'}
                size="sm"
                icon={<CreditCard className="w-3 h-3" />}
              >
                Asaas {profile.asaasConnect ? 'conectado' : 'no conectado'}
              </Badge>
            </div>
            <ReadOnlyField label="Registro de Miembros" value={registrationStatus} />
          </div>
        </div>

        {/* Side Card: Logo, Theme & Doctrinal bases */}
        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm space-y-4 text-xs text-center">
            <h3 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-3">
              Logotipo Oficial
            </h3>
            <div className="flex flex-col items-center justify-center p-4 rounded-xl bg-purple-50/60 border border-dashed border-purple-200 min-h-28">
              <ProfileLogo
                key={profile.logoUrl || 'church-fallback'}
                logoUrl={profile.logoUrl}
                name={profile.name}
              />
              <span className="text-[11px] font-semibold text-purple-900 mt-2">
                Logo en encabezados y recibos de diezmo
              </span>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 p-6 shadow-sm space-y-4 text-xs transition-colors">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                {isDarkMode ? (
                  <Moon className="w-4 h-4 text-purple-400" />
                ) : (
                  <Sun className="w-4 h-4 text-amber-500" />
                )}
                <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                  Modo Oscuro (Dark Mode)
                </h3>
              </div>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-purple-50 dark:bg-purple-950/60 text-[#462371] dark:text-purple-300 border border-purple-200 dark:border-purple-800">
                {isDarkMode ? 'Activo' : 'Inactivo'}
              </span>
            </div>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-[11px]">
              Activa el modo oscuro para optimizar la visibilidad durante auditorías nocturnas o cultos litúrgicos.
            </p>
            <div className="flex items-center justify-between pt-1">
              <span className="font-semibold text-slate-800 dark:text-slate-200">
                Cambiar Apariencia
              </span>
              <Switch
                id="settings-dark-mode"
                checked={isDarkMode}
                onChange={toggleDarkMode}
              />
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm space-y-3 text-xs">
            <h3 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-2">
              Bases Doctrinales / Misión
            </h3>
            {doctrinalBases.length > 0 ? (
              <div className="max-h-72 overflow-y-auto space-y-3 pr-1">
                {doctrinalBases.map((base, index) => (
                  <div key={`${base.title || 'base'}-${index}`} className="space-y-1">
                    {base.title && (
                      <p className="font-semibold text-slate-800 leading-relaxed">
                        {index + 1}. {base.title}
                      </p>
                    )}
                    {base.scripture && (
                      <p className="text-[11px] text-slate-500 font-mono leading-relaxed">
                        {base.scripture}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-slate-500 text-[11px] py-3 text-center">
                No hay bases doctrinales registradas.
              </p>
            )}
          </div>

          <Button
            variant="primary"
            size="md"
            fullWidth
            className="py-3 text-xs"
            icon={<RefreshCw className="w-4 h-4" />}
            isLoading={isFetching}
            onClick={onRetry}
          >
            Actualizar Información
          </Button>
        </div>
      </div>
    </div>
  );
};
