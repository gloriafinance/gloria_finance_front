import { Plus, Trash2 } from 'lucide-react';
import React from 'react';
import { useTranslation } from '../../i18n/useTranslation';
import { ChurchMember } from '../../services/memberApiService';
import { Button, FormField } from '../ui';
import { CreatableCombobox } from './CreatableCombobox';
import { PersonCombobox } from './PersonCombobox';
import {
  createAssignmentId,
  type ScheduleAssignmentValue,
} from './scheduleFormTypes';

interface AssignmentsEditorProps {
  assignments: ScheduleAssignmentValue[];
  members: ChurchMember[];
  membersLoading?: boolean;
  disabled?: boolean;
  errors: Record<string, string>;
  onChange: (assignments: ScheduleAssignmentValue[]) => void;
}

export const AssignmentsEditor: React.FC<AssignmentsEditorProps> = ({
  assignments,
  members,
  membersLoading = false,
  disabled = false,
  errors,
  onChange,
}) => {
  const { t } = useTranslation();

  const updateAssignment = (
    index: number,
    patch: Partial<ScheduleAssignmentValue>
  ) => {
    onChange(
      assignments.map((assignment, assignmentIndex) =>
        assignmentIndex === index
          ? { ...assignment, ...patch }
          : assignment
      )
    );
  };

  const addAssignment = () => {
    onChange([
      ...assignments,
      {
        id: createAssignmentId(),
        memberId: '',
        name: '',
        responsibility: '',
      },
    ]);
  };

  const removeAssignment = (index: number) => {
    onChange(
      assignments.filter(
        (_, assignmentIndex) => assignmentIndex !== index
      )
    );
  };

  return (
    <div className="space-y-3">
      {assignments.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 p-4">
          <p className="text-[11px] text-slate-400 dark:text-slate-500">
            {t.schedule.noAssignments}
          </p>
        </div>
      ) : (
        <div className="space-y-2">
          {assignments.map((assignment, index) => {
            const personError = errors[`assignment-${assignment.id}-name`];
            const responsibilityError =
              errors[`assignment-${assignment.id}-responsibility`];

            return (
              <div
                key={assignment.id}
                className="rounded-xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/30 p-3"
              >
                <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1.2fr)_auto] gap-2 items-start">
                  <FormField
                    label={t.schedule.person}
                    required
                    error={personError}
                  >
                    <PersonCombobox
                      value={{
                        memberId: assignment.memberId,
                        name: assignment.name,
                      }}
                      onChange={(person) =>
                        updateAssignment(index, {
                          memberId: person.memberId,
                          name: person.name,
                        })
                      }
                      members={members}
                      membersLoading={membersLoading}
                      disabled={disabled}
                      hasError={Boolean(personError)}
                      allowGuest={false}
                    />
                  </FormField>

                  <FormField
                    label={t.schedule.responsibility}
                    required
                    error={responsibilityError}
                  >
                    <CreatableCombobox
                      value={assignment.responsibility}
                      onChange={(next) =>
                        updateAssignment(index, { responsibility: next })
                      }
                      options={t.schedule.responsibilityOptions}
                      placeholder={t.schedule.responsibilityPlaceholder}
                      customLabel={t.schedule.useResponsibility}
                      emptyText={t.schedule.responsibilityHint}
                      disabled={disabled}
                      hasError={Boolean(responsibilityError)}
                    />
                  </FormField>

                  <div className="pt-[22px]">
                    <Button
                      variant="ghost"
                      size="xs"
                      icon={<Trash2 className="w-3.5 h-3.5" />}
                      onClick={() => removeAssignment(index)}
                      disabled={disabled}
                      aria-label={t.schedule.removeParticipant}
                      title={t.schedule.removeParticipant}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <Button
          variant="outline"
          size="sm"
          icon={<Plus className="w-3.5 h-3.5" />}
          onClick={addAssignment}
          disabled={disabled}
        >
          {t.schedule.addResponsible}
        </Button>
        <p className="text-[11px] text-slate-400 dark:text-slate-500">
          {t.schedule.responsibilityHint}
        </p>
      </div>
    </div>
  );
};
