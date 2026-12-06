import {
  AlertTriangle,
  IdCard,
  Mail,
  Pencil,
  Phone,
  UserRound,
} from 'lucide-react';
import React, { useState } from 'react';
import { useUpdateChurchMemberMutation } from '../../hooks/useMemberApiQueries';
import { useTranslation } from '../../i18n/useTranslation';
import { formatToApiDate } from '../../lib/formatters';
import { ChurchMember } from '../../services/memberApiService';
import {
  Button,
  FormField,
  Input,
  Modal,
  Select,
  Switch,
} from '../ui';

interface EditMemberModalProps {
  member: ChurchMember;
  isOpen: boolean;
  onClose: () => void;
  onUpdated: () => void;
}

const toDateInput = (value?: string): string =>
  formatToApiDate(value) ?? '';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const EditMemberModal: React.FC<EditMemberModalProps> = ({
  member,
  isOpen,
  onClose,
  onUpdated,
}) => {
  const { t } = useTranslation();
  const updateMutation = useUpdateChurchMemberMutation();

  const [name, setName] = useState(member.name);
  const [email, setEmail] = useState(member.email);
  const [phone, setPhone] = useState(member.phone);
  const [dni, setDni] = useState(member.dni);
  const [status, setStatus] = useState(() =>
    member.status === 'APPROVED' ||
    member.status === 'PENDING_REVIEW' ||
    member.status === 'INACTIVE'
      ? member.status
      : 'APPROVED'
  );
  const [conversionDate, setConversionDate] = useState(
    toDateInput(member.conversionDate)
  );
  const [baptismDate, setBaptismDate] = useState(
    toDateInput(member.baptismDate)
  );
  const [birthdate, setBirthdate] = useState(toDateInput(member.birthdate));
  const [isTreasurer, setIsTreasurer] = useState(member.isTreasurer);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const isPending = updateMutation.isPending;
  const mutationError =
    updateMutation.error instanceof Error
      ? updateMutation.error.message
      : updateMutation.isError
      ? t.members.updateError
      : null;

  const clearError = (field: string) => {
    setErrors((previous) => {
      if (!previous[field]) return previous;
      const next = { ...previous };
      delete next[field];
      return next;
    });
  };

  const validate = (): boolean => {
    const next: Record<string, string> = {};

    if (!name.trim()) next.name = t.members.errNameRequired;
    if (!email.trim()) {
      next.email = t.members.errEmailRequired;
    } else if (!EMAIL_PATTERN.test(email.trim())) {
      next.email = t.members.errEmailInvalid;
    }
    if (!phone.trim()) next.phone = t.members.errPhoneRequired;
    if (!dni.trim()) next.dni = t.members.errDniRequired;
    if (!status) next.status = t.members.errStatusRequired;

    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!validate()) return;

    updateMutation.mutate(
      {
        memberId: member.memberId,
        input: {
          name,
          email,
          phone,
          dni,
          status,
          isTreasurer,
          conversionDate: conversionDate || undefined,
          baptismDate: baptismDate || undefined,
          birthdate: birthdate || undefined,
        },
      },
      {
        onSuccess: () => onUpdated(),
      }
    );
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="lg"
      closeOnEsc={!isPending}
    >
      <Modal.Header
        title={t.members.editTitle}
        subtitle={member.name}
        icon={<Pencil className="w-5 h-5" />}
        onClose={onClose}
      />

      <Modal.Body>
        <form
          id="edit-member-form"
          onSubmit={handleSubmit}
          noValidate
          className="space-y-4"
        >
          {mutationError && (
            <div className="flex items-start gap-2 rounded-xl border border-rose-200 dark:border-rose-900/60 bg-rose-50 dark:bg-rose-950/30 px-3 py-2.5 text-[11px] text-rose-700 dark:text-rose-300">
              <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{mutationError}</span>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormField
              label={t.members.fullName}
              required
              error={errors.name}
              className="sm:col-span-2"
            >
              <Input
                value={name}
                onChange={(event) => {
                  setName(event.target.value);
                  clearError('name');
                }}
                placeholder={t.members.fullNamePlaceholder}
                hasError={Boolean(errors.name)}
                leftIcon={<UserRound className="w-4 h-4" />}
                disabled={isPending}
              />
            </FormField>

            <FormField label={t.members.email} required error={errors.email}>
              <Input
                type="email"
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value);
                  clearError('email');
                }}
                placeholder={t.members.emailPlaceholder}
                hasError={Boolean(errors.email)}
                leftIcon={<Mail className="w-4 h-4" />}
                disabled={isPending}
              />
            </FormField>

            <FormField label={t.members.phone} required error={errors.phone}>
              <Input
                type="tel"
                value={phone}
                onChange={(event) => {
                  setPhone(event.target.value);
                  clearError('phone');
                }}
                placeholder={t.members.phonePlaceholder}
                hasError={Boolean(errors.phone)}
                leftIcon={<Phone className="w-4 h-4" />}
                disabled={isPending}
              />
            </FormField>

            <FormField label={t.members.dni} required error={errors.dni}>
              <Input
                value={dni}
                onChange={(event) => {
                  setDni(event.target.value);
                  clearError('dni');
                }}
                placeholder={t.members.documentPlaceholder}
                hasError={Boolean(errors.dni)}
                leftIcon={<IdCard className="w-4 h-4" />}
                disabled={isPending}
              />
            </FormField>

            <FormField
              label={t.members.statusLabel}
              required
              error={errors.status}
            >
              <Select
                value={status}
                onChange={(event) => {
                  setStatus(event.target.value);
                  clearError('status');
                }}
                hasError={Boolean(errors.status)}
                disabled={isPending}
                options={[
                  { value: 'APPROVED', label: t.members.statusApproved },
                  {
                    value: 'PENDING_REVIEW',
                    label: t.members.statusPending,
                  },
                  { value: 'INACTIVE', label: t.members.statusInactive },
                ]}
              />
            </FormField>

            <FormField label={t.members.conversionDate}>
              <Input
                type="date"
                value={conversionDate}
                onChange={(event) => setConversionDate(event.target.value)}
                disabled={isPending}
              />
            </FormField>

            <FormField label={t.members.baptismDate}>
              <Input
                type="date"
                value={baptismDate}
                onChange={(event) => setBaptismDate(event.target.value)}
                disabled={isPending}
              />
            </FormField>

            <FormField label={t.members.birthdate}>
              <Input
                type="date"
                value={birthdate}
                onChange={(event) => setBirthdate(event.target.value)}
                disabled={isPending}
              />
            </FormField>

            <div className="sm:col-span-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/40 px-4 py-3">
              <Switch
                id="edit-member-treasurer"
                checked={isTreasurer}
                onChange={setIsTreasurer}
                label={t.members.treasurer}
                description={t.members.treasurerDescription}
                disabled={isPending}
              />
            </div>
          </div>
        </form>
      </Modal.Body>

      <Modal.Footer>
        <Button
          variant="outline"
          size="md"
          onClick={onClose}
          disabled={isPending}
        >
          {t.common.cancel}
        </Button>
        <Button
          variant="primary"
          size="md"
          type="submit"
          form="edit-member-form"
          isLoading={isPending}
        >
          {t.members.saveChanges}
        </Button>
      </Modal.Footer>
    </Modal>
  );
};
