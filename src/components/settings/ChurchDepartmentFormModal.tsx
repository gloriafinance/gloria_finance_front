import React, { useMemo, useState } from 'react';
import { AlertTriangle, Plus, Trash2, UserRound } from 'lucide-react';
import { useTranslation } from '../../i18n/useTranslation';
import { useChurchMembersQuery } from '../../hooks/useMemberApiQueries';
import {
  useCreateChurchDepartmentMutation,
  useUpdateChurchDepartmentMutation,
} from '../../hooks/useChurchDepartmentApiQueries';
import type { ChurchDepartment } from '../../services/churchDepartmentApiService';
import {
  Button,
  FormField,
  Input,
  Modal,
  SearchableSelect,
  Switch,
  Textarea,
} from '../ui';

interface ChurchDepartmentFormModalProps {
  department: ChurchDepartment | null;
  isOpen: boolean;
  onClose: () => void;
  onSaved: (message: string) => void;
}

interface LeaderRow {
  memberId: string;
  name: string;
  role: string;
}

const buildLeaderRows = (department: ChurchDepartment | null): LeaderRow[] =>
  department?.leaders.map((leader) => ({
    memberId: leader.memberId,
    name: leader.name,
    role: leader.role,
  })) ?? [];

export const ChurchDepartmentFormModal: React.FC<
  ChurchDepartmentFormModalProps
> = ({ department, isOpen, onClose, onSaved }) => {
  const { t } = useTranslation();
  const isEditing = Boolean(department);

  const createMutation = useCreateChurchDepartmentMutation();
  const updateMutation = useUpdateChurchDepartmentMutation();
  const { data: members = [], isLoading: isMembersLoading } =
    useChurchMembersQuery(isOpen);

  const [name, setName] = useState(department?.name ?? '');
  const [description, setDescription] = useState(department?.description ?? '');
  const [isActive, setIsActive] = useState(department?.isActive ?? true);
  const [leaders, setLeaders] = useState<LeaderRow[]>(() =>
    buildLeaderRows(department)
  );
  const [errors, setErrors] = useState<Record<string, string>>({});

  const isPending = createMutation.isPending || updateMutation.isPending;
  const handleClose = () => {
    if (!isPending) onClose();
  };
  const mutationError =
    createMutation.error instanceof Error
      ? createMutation.error.message
      : updateMutation.error instanceof Error
      ? updateMutation.error.message
      : createMutation.isError
      ? t.departments.createError
      : updateMutation.isError
      ? t.departments.updateError
      : null;

  const memberOptions = useMemo(() => {
    const options = members.map((member) => ({
      value: member.memberId,
      label: member.name,
      sublabel: member.dni || member.email || undefined,
      keywords: [member.name, member.dni, member.email].filter(Boolean).join(' '),
    }));

    const existingLeaderOptions = leaders
      .filter(
        (leader) =>
          leader.memberId &&
          !options.some((option) => option.value === leader.memberId)
      )
      .map((leader) => ({
        value: leader.memberId,
        label: leader.name,
        sublabel: t.departments.currentLeader,
      }));

    return [...existingLeaderOptions, ...options];
  }, [leaders, members, t.departments.currentLeader]);

  const clearError = (key: string) => {
    setErrors((previous) => {
      if (!previous[key]) return previous;
      const next = { ...previous };
      delete next[key];
      return next;
    });
  };

  const handleLeaderMemberChange = (
    index: number,
    memberId: string,
    option?: { label: string } | null
  ) => {
    setLeaders((previous) =>
      previous.map((leader, leaderIndex) =>
        leaderIndex === index
          ? {
              ...leader,
              memberId,
              name: option?.label ?? leader.name,
            }
          : leader
      )
    );
    clearError(`leader-${index}-member`);
  };

  const handleLeaderRoleChange = (index: number, role: string) => {
    setLeaders((previous) =>
      previous.map((leader, leaderIndex) =>
        leaderIndex === index ? { ...leader, role } : leader
      )
    );
    clearError(`leader-${index}-role`);
  };

  const handleAddLeader = () => {
    setLeaders((previous) => [
      ...previous,
      { memberId: '', name: '', role: '' },
    ]);
  };

  const handleRemoveLeader = (index: number) => {
    setLeaders((previous) =>
      previous.filter((_, leaderIndex) => leaderIndex !== index)
    );
    setErrors((previous) => {
      const next: Record<string, string> = {};
      Object.entries(previous).forEach(([key, value]) => {
        if (!key.startsWith(`leader-${index}-`)) next[key] = value;
      });
      return next;
    });
  };

  const validate = (): boolean => {
    const next: Record<string, string> = {};

    if (!name.trim()) next.name = t.departments.errNameRequired;

    const seenMembers = new Set<string>();
    leaders.forEach((leader, index) => {
      if (!leader.memberId) {
        next[`leader-${index}-member`] = t.departments.errLeaderMemberRequired;
      } else if (seenMembers.has(leader.memberId)) {
        next[`leader-${index}-member`] = t.departments.errDuplicateLeader;
      } else {
        seenMembers.add(leader.memberId);
      }

      if (!leader.role.trim()) {
        next[`leader-${index}-role`] = t.departments.errLeaderRoleRequired;
      }
    });

    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!validate()) return;

    const input = {
      name: name.trim(),
      description: description.trim() || undefined,
      isActive,
      leaders: leaders.map((leader) => ({
        memberId: leader.memberId,
        role: leader.role.trim(),
      })),
    };

    if (department) {
      updateMutation.mutate(
        { departmentId: department.departmentId, input },
        {
          onSuccess: () => onSaved(t.departments.updateSuccess),
        }
      );
      return;
    }

    createMutation.mutate(input, {
      onSuccess: () => onSaved(t.departments.createSuccess),
    });
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      size="lg"
      closeOnEsc={!isPending}
    >
      <Modal.Header
        title={
          isEditing
            ? t.departments.editDepartment
            : t.departments.newDepartment
        }
        subtitle={isEditing ? department?.name : t.departments.subtitle}
        icon={<UserRound className="w-5 h-5" />}
        onClose={handleClose}
      />

      <Modal.Body>
        <form
          id="church-department-form"
          onSubmit={handleSubmit}
          noValidate
          className="space-y-5"
        >
          {mutationError && (
            <div className="flex items-start gap-2 rounded-xl border border-rose-200 dark:border-rose-900/60 bg-rose-50 dark:bg-rose-950/30 px-3 py-2.5 text-[11px] text-rose-700 dark:text-rose-300">
              <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{mutationError}</span>
            </div>
          )}

          <FormField label={t.departments.name} required error={errors.name}>
            <Input
              value={name}
              onChange={(event) => {
                setName(event.target.value);
                clearError('name');
              }}
              placeholder={t.departments.namePlaceholder}
              hasError={Boolean(errors.name)}
              disabled={isPending}
            />
          </FormField>

          <FormField label={t.departments.description}>
            <Textarea
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              placeholder={t.departments.descriptionPlaceholder}
              disabled={isPending}
              rows={3}
            />
          </FormField>

          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/40 px-4 py-3">
            <Switch
              id="church-department-active"
              checked={isActive}
              onChange={setIsActive}
              label={t.departments.activeLabel}
              description={t.departments.activeDescription}
              disabled={isPending}
            />
          </div>

          <div className="space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  {t.departments.leadersSection}
                </h3>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  {t.departments.leadersSectionDescription}
                </p>
              </div>
              <Button
                type="button"
                variant="outline"
                size="sm"
                icon={<Plus className="w-3.5 h-3.5" />}
                onClick={handleAddLeader}
                disabled={isPending}
              >
                {t.departments.addLeader}
              </Button>
            </div>

            {leaders.length === 0 ? (
              <div className="rounded-xl border border-dashed border-slate-200 dark:border-slate-700 px-4 py-5 text-center text-xs text-slate-400 dark:text-slate-500">
                {t.departments.noLeaders}
              </div>
            ) : (
              <div className="space-y-3">
                {leaders.map((leader, index) => {
                  const availableOptions = memberOptions.filter(
                    (option) =>
                      option.value === leader.memberId ||
                      !leaders.some(
                        (other, otherIndex) =>
                          otherIndex !== index &&
                          other.memberId === option.value
                      )
                  );

                  return (
                    <div
                      key={`${leader.memberId || 'new'}-${index}`}
                      className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3 space-y-3"
                    >
                      <div className="grid grid-cols-1 sm:grid-cols-[minmax(0,1fr)_180px_auto] gap-3 items-start">
                        <FormField
                          label={t.departments.member}
                          required
                          error={errors[`leader-${index}-member`]}
                          className="min-w-0"
                        >
                          <SearchableSelect
                            options={availableOptions}
                            value={leader.memberId}
                            onChange={(value, option) =>
                              handleLeaderMemberChange(index, value, option)
                            }
                            placeholder={t.departments.memberPlaceholder}
                            searchPlaceholder={t.common.search}
                            emptyText={t.departments.noMembers}
                            loadingText={t.departments.loadingMembers}
                            isLoading={isMembersLoading}
                            hasError={Boolean(errors[`leader-${index}-member`])}
                            disabled={isPending}
                            leftIcon={<UserRound className="w-4 h-4" />}
                          />
                        </FormField>

                        <FormField
                          label={t.departments.role}
                          required
                          error={errors[`leader-${index}-role`]}
                        >
                          <Input
                            value={leader.role}
                            onChange={(event) =>
                              handleLeaderRoleChange(index, event.target.value)
                            }
                            placeholder={t.departments.rolePlaceholder}
                            hasError={Boolean(errors[`leader-${index}-role`])}
                            disabled={isPending}
                          />
                        </FormField>

                        <div className="pt-5 shrink-0">
                          <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            icon={<Trash2 className="w-3.5 h-3.5" />}
                            onClick={() => handleRemoveLeader(index)}
                            disabled={isPending}
                            className="text-rose-600 hover:text-rose-700 dark:text-rose-400"
                          >
                            {t.departments.removeLeader}
                          </Button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </form>
      </Modal.Body>

      <Modal.Footer>
        <Button
          variant="outline"
          size="md"
          onClick={handleClose}
          disabled={isPending}
        >
          {t.common.cancel}
        </Button>
        <Button
          variant="primary"
          size="md"
          type="submit"
          form="church-department-form"
          isLoading={isPending}
        >
          {t.common.save}
        </Button>
      </Modal.Footer>
    </Modal>
  );
};
