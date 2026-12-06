import React from 'react';
import { AlertCircle, CheckCircle2 } from 'lucide-react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Button, EmptyState, LoadingState } from '../components/ui';
import { CHURCH_PROFILE_QUERY_KEY } from '../hooks/useChurchProfileQuery';
import { useMountEffect } from '../hooks/use-mount-effect';
import { getWhatsappRedirectUri } from '../lib/whatsappOAuth';
import { IntegrationsApiService } from '../services/integrationsApiService';

export const WhatsappCallbackPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const code = searchParams.get('code');
  const redirectUri = getWhatsappRedirectUri();

  const mutation = useMutation({
    mutationFn: (authCode: string) =>
      IntegrationsApiService.setWhatsappCredentials({
        code: authCode,
        redirectUri,
      }),
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: CHURCH_PROFILE_QUERY_KEY,
      });
      navigate('/settings', { replace: true });
    },
  });

  useMountEffect(() => {
    if (code) {
      mutation.mutate(code);
    }
  });

  const goBackToProfile = () => {
    navigate('/settings', { replace: true });
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex items-center justify-center p-4 font-sans">
      <div className="w-full max-w-md bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm p-6">
        {!code ? (
          <EmptyState
            icon={<AlertCircle className="w-6 h-6" />}
            title="No se recibió la autorización de Meta"
            description="No encontramos el código de autorización. Inicia la conexión nuevamente desde el perfil de la iglesia."
            action={
              <Button variant="primary" size="md" onClick={goBackToProfile}>
                Volver al perfil
              </Button>
            }
          />
        ) : mutation.isError ? (
          <EmptyState
            icon={<AlertCircle className="w-6 h-6" />}
            title="No se pudo conectar WhatsApp"
            description={
              mutation.error?.message ||
              'Ocurrió un error al validar la autorización con Meta.'
            }
            action={
              <Button variant="primary" size="md" onClick={goBackToProfile}>
                Volver al perfil
              </Button>
            }
          />
        ) : mutation.isSuccess ? (
          <div className="py-8 text-center space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 mx-auto flex items-center justify-center">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <div className="space-y-1">
              <h1 className="text-sm font-bold text-slate-800 dark:text-slate-100">
                WhatsApp conectado
              </h1>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Volviendo al perfil de la iglesia...
              </p>
            </div>
          </div>
        ) : (
          <LoadingState
            title="Conectando tu WhatsApp Business..."
            description="Estamos validando la autorización con Meta."
          />
        )}
      </div>
    </div>
  );
};
