import {
  AlertTriangle,
  CalendarCheck,
  CalendarDays,
  IdCard,
  Mail,
  Phone,
  Send,
  UserRound,
  Users,
} from 'lucide-react';
import React from 'react';
import type { MemberRegistrationCopy } from '../../i18n/translations';
import {
  formatCpfInput,
  isBrazilCountry,
  todayIsoDate,
  type MemberRegistrationAddressValues,
  type MemberRegistrationErrors,
  type MemberRegistrationFormValues,
} from '../../lib/memberRegistrationForm';
import type { MemberRegistrationGender } from '../../services/memberRegistrationApiService';
import { Button, Checkbox, FormField, Input, SearchableSelect } from '../ui';
import { AddressFields } from './AddressFields';
import { ProfilePhotoPicker } from './ProfilePhotoPicker';

interface MemberRegistrationFormProps {
  copy: MemberRegistrationCopy;
  country?: string;
  values: MemberRegistrationFormValues;
  errors: MemberRegistrationErrors;
  photoPreviewUrl: string | null;
  isPreparingPhoto: boolean;
  photoError?: string;
  isAddressOpen: boolean;
  isSubmitting: boolean;
  submitError?: string;
  onChange: <K extends keyof MemberRegistrationFormValues>(
    field: K,
    value: MemberRegistrationFormValues[K]
  ) => void;
  onAddressChange: (
    field: keyof MemberRegistrationAddressValues,
    value: string
  ) => void;
  onToggleAddress: () => void;
  onPhotoSelect: (file: File) => void;
  onSubmit: (event: React.FormEvent<HTMLFormElement>) => void;
}

export const MemberRegistrationForm: React.FC<
  MemberRegistrationFormProps
> = ({
  copy,
  country,
  values,
  errors,
  photoPreviewUrl,
  isPreparingPhoto,
  photoError,
  isAddressOpen,
  isSubmitting,
  submitError,
  onChange,
  onAddressChange,
  onToggleAddress,
  onPhotoSelect,
  onSubmit,
}) => {
  const isBrazil = isBrazilCountry(country);
  const documentLabel = isBrazil ? copy.cpf : copy.document;
  const documentPlaceholder = isBrazil
    ? copy.cpfPlaceholder
    : copy.documentPlaceholder;

  const genderOptions = [
    { value: 'MALE', label: copy.genderMale },
    { value: 'FEMALE', label: copy.genderFemale },
    { value: 'NOT_INFORMED', label: copy.genderNotInformed },
  ];

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-6">
      <section className="space-y-4">
        <h3 className="text-[11px] font-bold uppercase tracking-[0.16em] text-slate-400 dark:text-slate-500">
          {copy.photoSectionTitle}
        </h3>
        <ProfilePhotoPicker
          copy={copy}
          previewUrl={photoPreviewUrl}
          isPreparing={isPreparingPhoto}
          error={photoError || errors.photo}
          disabled={isSubmitting}
          onSelect={onPhotoSelect}
        />
      </section>

      <section className="space-y-4 border-t border-slate-100 pt-5 dark:border-slate-800">
        <h3 className="text-[11px] font-bold uppercase tracking-[0.16em] text-slate-400 dark:text-slate-500">
          {copy.personalSectionTitle}
        </h3>

        <FormField
          label={copy.fullName}
          htmlFor="member-registration-full-name"
          required
          error={errors.fullName}
        >
          <Input
            id="member-registration-full-name"
            sizeVariant="lg"
            value={values.fullName}
            placeholder={copy.fullNamePlaceholder}
            autoComplete="name"
            leftIcon={<UserRound className="h-4 w-4" />}
            hasError={Boolean(errors.fullName)}
            onChange={(event) => onChange('fullName', event.target.value)}
          />
        </FormField>

        <div className="grid gap-4 sm:grid-cols-2">
          <FormField
            label={copy.phone}
            htmlFor="member-registration-phone"
            required
            error={errors.phone}
          >
            <Input
              id="member-registration-phone"
              type="tel"
              inputMode="tel"
              sizeVariant="lg"
              value={values.phone}
              placeholder={copy.phonePlaceholder}
              autoComplete="tel"
              leftIcon={<Phone className="h-4 w-4" />}
              hasError={Boolean(errors.phone)}
              onChange={(event) => onChange('phone', event.target.value)}
            />
          </FormField>

          <FormField
            label={copy.email}
            htmlFor="member-registration-email"
            error={errors.email}
          >
            <Input
              id="member-registration-email"
              type="email"
              inputMode="email"
              sizeVariant="lg"
              value={values.email}
              placeholder={copy.emailPlaceholder}
              autoComplete="email"
              leftIcon={<Mail className="h-4 w-4" />}
              hasError={Boolean(errors.email)}
              onChange={(event) => onChange('email', event.target.value)}
            />
          </FormField>

          <FormField
            label={documentLabel}
            htmlFor="member-registration-document"
          >
            <Input
              id="member-registration-document"
              sizeVariant="lg"
              value={values.dni}
              placeholder={documentPlaceholder}
              inputMode={isBrazil ? 'numeric' : 'text'}
              maxLength={isBrazil ? 14 : 40}
              leftIcon={<IdCard className="h-4 w-4" />}
              onChange={(event) =>
                onChange(
                  'dni',
                  isBrazil
                    ? formatCpfInput(event.target.value)
                    : event.target.value
                )
              }
            />
          </FormField>

          <FormField
            label={copy.birthdate}
            htmlFor="member-registration-birthdate"
            error={errors.birthdate}
          >
            <Input
              id="member-registration-birthdate"
              type="date"
              sizeVariant="lg"
              value={values.birthdate}
              max={todayIsoDate()}
              className="[color-scheme:light] dark:[color-scheme:dark]"
              leftIcon={<CalendarDays className="h-4 w-4" />}
              hasError={Boolean(errors.birthdate)}
              onChange={(event) => onChange('birthdate', event.target.value)}
            />
          </FormField>

          <FormField
            label={copy.conversionDate}
            htmlFor="member-registration-conversion-date"
            required
            error={errors.conversionDate}
          >
            <Input
              id="member-registration-conversion-date"
              type="date"
              sizeVariant="lg"
              value={values.conversionDate}
              max={todayIsoDate()}
              className="[color-scheme:light] dark:[color-scheme:dark]"
              leftIcon={<CalendarCheck className="h-4 w-4" />}
              hasError={Boolean(errors.conversionDate)}
              onChange={(event) =>
                onChange('conversionDate', event.target.value)
              }
            />
          </FormField>

          <FormField
            label={copy.gender}
            htmlFor="member-registration-gender"
          >
            <SearchableSelect
              id="member-registration-gender"
              ariaLabel={copy.gender}
              sizeVariant="lg"
              searchable={false}
              clearable={false}
              value={values.gender}
              options={genderOptions}
              placeholder={copy.genderPlaceholder}
              leftIcon={<Users className="h-4 w-4" />}
              onChange={(value) =>
                onChange('gender', value as '' | MemberRegistrationGender)
              }
            />
          </FormField>
        </div>
      </section>

      <AddressFields
        copy={copy}
        values={values.address}
        isOpen={isAddressOpen}
        onToggle={onToggleAddress}
        onChange={onAddressChange}
      />

      <FormField error={errors.lgpdConsentAccepted}>
        <Checkbox
          id="member-registration-lgpd"
          checked={values.lgpdConsentAccepted}
          hasError={Boolean(errors.lgpdConsentAccepted)}
          label={copy.lgpdLabel}
          onChange={(event) =>
            onChange('lgpdConsentAccepted', event.target.checked)
          }
        />
      </FormField>

      {submitError && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 dark:border-rose-900/60 dark:bg-rose-950/30"
        >
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600 dark:text-rose-300" />
          <div className="space-y-0.5">
            <p className="text-xs font-bold text-rose-800 dark:text-rose-200">
              {copy.submitErrorTitle}
            </p>
            <p className="text-[11px] leading-snug text-rose-700 dark:text-rose-300">
              {submitError}
            </p>
          </div>
        </div>
      )}

      <div className="space-y-2">
        <Button
          type="submit"
          variant="primary"
          size="lg"
          fullWidth
          icon={<Send className="h-4 w-4" />}
          isLoading={isSubmitting}
          disabled={isPreparingPhoto}
        >
          {isSubmitting ? copy.submitting : copy.submit}
        </Button>
        <p className="text-center text-[11px] text-slate-400 dark:text-slate-500">
          {copy.requiredNote}
        </p>
      </div>
    </form>
  );
};
