import {
  AlertTriangle,
  CheckCircle2,
  Link2Off,
  RefreshCw,
} from 'lucide-react';
import React, { useRef, useState } from 'react';
import { useParams } from 'react-router-dom';
import { MemberRegistrationCard } from '../components/memberRegistration/MemberRegistrationCard';
import { MemberRegistrationFeedback } from '../components/memberRegistration/MemberRegistrationFeedback';
import { MemberRegistrationForm } from '../components/memberRegistration/MemberRegistrationForm';
import { MemberRegistrationShell } from '../components/memberRegistration/MemberRegistrationShell';
import { Button, LoadingState } from '../components/ui';
import {
  usePublicChurchInfoQuery,
  useSubmitMemberRegistrationMutation,
} from '../hooks/useMemberRegistrationQueries';
import { useMountEffect } from '../hooks/use-mount-effect';
import {
  normalizeLang,
  translations,
  type SupportedLang,
} from '../i18n/translations';
import {
  buildMemberRegistrationInput,
  createEmptyMemberRegistrationForm,
  validateMemberRegistrationForm,
  type MemberRegistrationAddressValues,
  type MemberRegistrationErrors,
  type MemberRegistrationField,
  type MemberRegistrationFormValues,
} from '../lib/memberRegistrationForm';
import { prepareProfilePhoto, ProfilePhotoError } from '../lib/profilePhoto';
import {
  resolveMemberRegistrationError,
  type MemberRegistrationErrorKind,
} from '../services/memberRegistrationApiService';

const SUBMIT_ERROR_COPY_KEYS: Record<
  MemberRegistrationErrorKind,
  | 'submitErrorToken'
  | 'submitErrorDuplicate'
  | 'submitErrorPhoto'
  | 'submitErrorNetwork'
  | 'submitErrorGeneric'
> = {
  token: 'submitErrorToken',
  duplicate: 'submitErrorDuplicate',
  photo: 'submitErrorPhoto',
  network: 'submitErrorNetwork',
  generic: 'submitErrorGeneric',
};

/**
 * Public page opened from the invitation link: no session, no ERP shell.
 * The church `lang` from the API sets the initial language and the visitor can
 * override it with the selector.
 */
export const MemberRegistrationPage: React.FC = () => {
  const { token } = useParams<{ token: string }>();
  const churchQuery = usePublicChurchInfoQuery(token);
  const submitMutation = useSubmitMemberRegistrationMutation();

  const [languageOverride, setLanguageOverride] =
    useState<SupportedLang | null>(null);
  const language = languageOverride ?? normalizeLang(churchQuery.data?.lang);
  const copy = translations[language].memberRegistration;

  const [values, setValues] = useState<MemberRegistrationFormValues>(
    createEmptyMemberRegistrationForm
  );
  const [errors, setErrors] = useState<MemberRegistrationErrors>({});
  const [isAddressOpen, setIsAddressOpen] = useState(false);
  const [photo, setPhoto] = useState<File | null>(null);
  const [photoPreviewUrl, setPhotoPreviewUrl] = useState<string | null>(null);
  const [photoError, setPhotoError] = useState('');
  const [isPreparingPhoto, setIsPreparingPhoto] = useState(false);
  const previewUrlRef = useRef<string | null>(null);

  useMountEffect(() => () => {
    if (previewUrlRef.current) URL.revokeObjectURL(previewUrlRef.current);
  });

  const handleFieldChange = <K extends keyof MemberRegistrationFormValues>(
    field: K,
    value: MemberRegistrationFormValues[K]
  ) => {
    if (submitMutation.isError) submitMutation.reset();
    setValues((previous) => ({ ...previous, [field]: value }));

    setErrors((previous) => {
      if (!Object.prototype.hasOwnProperty.call(previous, field)) {
        return previous;
      }

      const next = { ...previous };
      delete next[field as MemberRegistrationField];
      return next;
    });
  };

  const handleAddressChange = (
    field: keyof MemberRegistrationAddressValues,
    value: string
  ) => {
    if (submitMutation.isError) submitMutation.reset();
    setValues((previous) => ({
      ...previous,
      address: { ...previous.address, [field]: value },
    }));
  };

  const handlePhotoSelect = async (file: File) => {
    if (submitMutation.isError) submitMutation.reset();
    setPhotoError('');
    setIsPreparingPhoto(true);

    try {
      const prepared = await prepareProfilePhoto(file);

      if (previewUrlRef.current) {
        URL.revokeObjectURL(previewUrlRef.current);
      }

      const previewUrl = URL.createObjectURL(prepared);
      previewUrlRef.current = previewUrl;
      setPhotoPreviewUrl(previewUrl);
      setPhoto(prepared);

      setErrors((previous) => {
        if (!previous.photo) return previous;
        const next = { ...previous };
        delete next.photo;
        return next;
      });
    } catch (error) {
      const reason =
        error instanceof ProfilePhotoError ? error.reason : 'processing';

      setPhotoError(
        reason === 'too-large'
          ? copy.photoTooLarge
          : reason === 'invalid-type'
            ? copy.photoInvalidType
            : copy.photoProcessError
      );
    } finally {
      setIsPreparingPhoto(false);
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!token) return;

    if (photo) setPhotoError('');

    const nextErrors = validateMemberRegistrationForm(
      values,
      Boolean(photo),
      copy
    );
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0 || !photo) {
      return;
    }

    submitMutation.mutate(
      { token, input: buildMemberRegistrationInput(values), photo },
      {
        onSuccess: () => window.scrollTo({ top: 0, behavior: 'smooth' }),
      }
    );
  };

  const submitErrorKind = submitMutation.isError
    ? resolveMemberRegistrationError(submitMutation.error)
    : null;
  const submitErrorMessage = submitErrorKind
    ? copy[SUBMIT_ERROR_COPY_KEYS[submitErrorKind]]
    : undefined;

  const renderShell = (children: React.ReactNode) => (
    <MemberRegistrationShell
      copy={copy}
      language={language}
      onLanguageChange={setLanguageOverride}
    >
      {children}
    </MemberRegistrationShell>
  );

  if (!token) {
    return renderShell(
      <MemberRegistrationCard>
        <MemberRegistrationFeedback
          tone="danger"
          icon={<Link2Off className="h-7 w-7" />}
          title={copy.invalidTitle}
          message={copy.invalidMessage}
        />
      </MemberRegistrationCard>
    );
  }

  if (churchQuery.isLoading) {
    return renderShell(
      <MemberRegistrationCard>
        <LoadingState title={copy.loading} compact />
      </MemberRegistrationCard>
    );
  }

  if (churchQuery.isError) {
    const errorKind = resolveMemberRegistrationError(churchQuery.error);

    if (errorKind === 'token') {
      return renderShell(
        <MemberRegistrationCard>
          <MemberRegistrationFeedback
            tone="danger"
            icon={<Link2Off className="h-7 w-7" />}
            title={copy.invalidTitle}
            message={copy.invalidMessage}
          />
        </MemberRegistrationCard>
      );
    }

    return renderShell(
      <MemberRegistrationCard>
        <MemberRegistrationFeedback
          tone="warning"
          icon={<AlertTriangle className="h-7 w-7" />}
          title={copy.loadErrorTitle}
          message={copy.loadErrorMessage}
          action={
            <Button
              variant="primary"
              size="md"
              icon={<RefreshCw className="h-4 w-4" />}
              isLoading={churchQuery.isFetching}
              onClick={() => void churchQuery.refetch()}
            >
              {copy.retry}
            </Button>
          }
        />
      </MemberRegistrationCard>
    );
  }

  if (submitMutation.isSuccess) {
    return renderShell(
      <MemberRegistrationCard>
        <MemberRegistrationFeedback
          tone="success"
          icon={<CheckCircle2 className="h-8 w-8" />}
          title={copy.successTitle}
          message={copy.successMessage}
          hint={copy.successHint}
        />
      </MemberRegistrationCard>
    );
  }

  if (submitErrorKind === 'token') {
    return renderShell(
      <MemberRegistrationCard>
        <MemberRegistrationFeedback
          tone="danger"
          icon={<Link2Off className="h-7 w-7" />}
          title={copy.invalidTitle}
          message={copy.invalidMessage}
        />
      </MemberRegistrationCard>
    );
  }

  const church = churchQuery.data;

  return renderShell(
    <MemberRegistrationCard>
      <header className="mb-6 space-y-1.5">
        <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#462371] dark:text-purple-300">
          {copy.eyebrow}
        </p>
        <h1 className="text-2xl font-black tracking-tight text-slate-900 dark:text-white">
          {church?.churchName || copy.churchFallback}
        </h1>
        <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
          {copy.subtitle}
        </p>
      </header>

      <MemberRegistrationForm
        copy={copy}
        country={church?.country}
        values={values}
        errors={errors}
        photoPreviewUrl={photoPreviewUrl}
        isPreparingPhoto={isPreparingPhoto}
        photoError={photoError}
        isAddressOpen={isAddressOpen}
        isSubmitting={submitMutation.isPending}
        submitError={submitErrorMessage}
        onChange={handleFieldChange}
        onAddressChange={handleAddressChange}
        onToggleAddress={() => setIsAddressOpen((open) => !open)}
        onPhotoSelect={(file) => void handlePhotoSelect(file)}
        onSubmit={handleSubmit}
      />
    </MemberRegistrationCard>
  );
};
