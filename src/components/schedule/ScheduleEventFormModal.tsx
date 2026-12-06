import {
  AlertTriangle,
  CalendarDays,
  CalendarPlus,
  Clock,
  Eye,
  MapPin,
  Pencil,
  Users,
} from 'lucide-react';
import React, { useMemo, useState } from 'react';
import {
  useChurchDepartmentsQuery,
  useCreateChurchDepartmentMutation,
} from '../../hooks/useChurchDepartmentApiQueries';
import { useChurchProfileQuery } from '../../hooks/useChurchProfileQuery';
import { useChurchMembersQuery } from '../../hooks/useMemberApiQueries';
import {
  useChangeScheduleEventStatusMutation,
  useCreateScheduleEventMutation,
  useUpdateScheduleEventMutation,
} from '../../hooks/useScheduleApiQueries';
import { useTranslation } from '../../i18n/useTranslation';
import {
  fromZonedDateTimeInput,
  toZonedDateTimeInput,
} from '../../lib/scheduleFormatters';
import {
  DEFAULT_SCHEDULE_TIMEZONE,
  getScheduleStatusMeta,
  getScheduleTypeLabel,
  getScheduleVisibilityLabel,
  SCHEDULE_TYPES,
  SCHEDULE_VISIBILITIES,
} from '../../lib/scheduleMeta';
import { useAuthStore } from '../../store/useAuthStore';
import type {
  ScheduleEvent,
  ScheduleEventInput,
  ScheduleParticipant,
} from '../../services/scheduleApiService';
import {
  Badge,
  Button,
  FormField,
  Input,
  Modal,
  Select,
  Textarea,
  Tooltip,
} from '../ui';
import { AssignmentsEditor } from './AssignmentsEditor';
import { PersonCombobox } from './PersonCombobox';
import {
  SCHEDULE_INITIAL_STATUS,
  createAssignmentId,
  type ScheduleAssignmentValue,
  type ScheduleEventFormState,
} from './scheduleFormTypes';

interface ScheduleEventFormModalProps {
  event?: ScheduleEvent | null;
  isOpen: boolean;
  onClose: () => void;
  onSaved: (message: string) => void;
}

const TIME_OPTIONS = Array.from({ length: 48 }, (_, index) => {
  const hour = String(Math.floor(index / 2)).padStart(2, '0');
  const minute = index % 2 === 0 ? '00' : '30';
  const value = `${hour}:${minute}`;
  return { value, label: value };
});

const buildInitialState = (
  event: ScheduleEvent | null | undefined,
  timezone: string
): ScheduleEventFormState => {
  const todayLocal = toZonedDateTimeInput(new Date().toISOString(), timezone);
  const today = todayLocal ? todayLocal.slice(0, 10) : '';

  if (!event) {
    return {
      type: 'SUNDAY_SERVICE',
      title: '',
      description: '',
      date: today,
      startTime: '11:00',
      endTime: '13:00',
      locationName: '',
      director: { memberId: '', name: '' },
      preacher: { memberId: '', name: '' },
      visibility: 'PUBLIC',
      assignments: [],
    };
  }

  const startLocal = toZonedDateTimeInput(event.startsAt, timezone);
  const endLocal = toZonedDateTimeInput(event.endsAt, timezone);

  return {
    type: event.type,
    title: event.title,
    description: event.description ?? '',
    date: startLocal ? startLocal.slice(0, 10) : today,
    startTime: startLocal ? startLocal.slice(11, 16) : '11:00',
    endTime: endLocal ? endLocal.slice(11, 16) : '13:00',
    locationName: event.location?.name ?? '',
    director: {
      memberId: event.director?.memberId ?? '',
      name: event.director?.name ?? '',
    },
    preacher: {
      memberId: event.preacher?.memberId ?? '',
      name: event.preacher?.name ?? '',
    },
    visibility: event.visibility,
    assignments: (event.teams ?? []).flatMap((team) =>
      team.participants.map((participant) => ({
        id: createAssignmentId(),
        memberId: participant.memberId ?? '',
        name: participant.name,
        responsibility: team.departmentName,
      }))
    ),
  };
};

const SectionHeader: React.FC<{ icon: React.ReactNode; title: string }> = ({
  icon,
  title,
}) => (
  <div className="flex items-center gap-2 pb-2 border-b border-slate-100 dark:border-slate-800">
    <span className="text-[#462371] dark:text-purple-300">{icon}</span>
    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
      {title}
    </h3>
  </div>
);

export const ScheduleEventFormModal: React.FC<
  ScheduleEventFormModalProps
> = ({ event, isOpen, onClose, onSaved }) => {
  const { t } = useTranslation();
  const churchProfileQuery = useChurchProfileQuery();
  const churchSession = useAuthStore((s) => s.churchSession);

  const churchTimezone =
    churchProfileQuery.data?.timezone?.trim() ||
    churchSession?.timezone?.trim() ||
    DEFAULT_SCHEDULE_TIMEZONE;

  const [form, setForm] = useState<ScheduleEventFormState>(() =>
    buildInitialState(event, churchTimezone)
  );
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isResolving, setIsResolving] = useState(false);
  const [submitIntent, setSubmitIntent] = useState<'save' | 'publish' | null>(
    null
  );

  const createMutation = useCreateScheduleEventMutation();
  const updateMutation = useUpdateScheduleEventMutation();
  const createDepartmentMutation = useCreateChurchDepartmentMutation();
  const statusMutation = useChangeScheduleEventStatusMutation();

  const membersQuery = useChurchMembersQuery(isOpen);
  const departmentsQuery = useChurchDepartmentsQuery(
    { page: 1, perPage: 100 },
    isOpen
  );

  const members = membersQuery.data ?? [];
  const departments = departmentsQuery.data?.results ?? [];

  const isPending =
    createMutation.isPending ||
    updateMutation.isPending ||
    createDepartmentMutation.isPending ||
    statusMutation.isPending ||
    isResolving;

  const canSaveAndPublish =
    !event || event.status === 'DRAFT' || event.status === 'SUSPENDED';

  const typeOptions = SCHEDULE_TYPES.map((value) => ({
    value,
    label: getScheduleTypeLabel(t.schedule, value),
  }));

  const visibilityOptions = SCHEDULE_VISIBILITIES.map((value) => ({
    value,
    label: getScheduleVisibilityLabel(t.schedule, value),
  }));

  const timeOptions = useMemo(() => {
    const options = [...TIME_OPTIONS];
    const values = new Set(options.map((option) => option.value));

    for (const value of [form.startTime, form.endTime]) {
      if (value && !values.has(value)) {
        options.push({ value, label: value });
        values.add(value);
      }
    }

    return options.sort((a, b) => a.value.localeCompare(b.value));
  }, [form.startTime, form.endTime]);

  const statusMeta = getScheduleStatusMeta(
    t.schedule,
    event ? event.status : SCHEDULE_INITIAL_STATUS
  );

  const clearError = (key: string) => {
    setErrors((previous) => {
      if (!previous[key]) return previous;
      const next = { ...previous };
      delete next[key];
      return next;
    });
  };

  const updateField = <K extends keyof ScheduleEventFormState>(
    key: K,
    value: ScheduleEventFormState[K]
  ) => {
    setForm((previous) => ({ ...previous, [key]: value }));
    clearError(String(key));
  };

  const handleAssignmentsChange = (
    assignments: ScheduleAssignmentValue[]
  ) => {
    setForm((previous) => ({ ...previous, assignments }));
    setErrors((previous) => {
      const next = { ...previous };
      for (const key of Object.keys(next)) {
        if (key.startsWith('assignment-')) delete next[key];
      }
      return next;
    });
  };

  const validate = (): boolean => {
    const next: Record<string, string> = {};

    if (!form.title.trim()) next.title = t.schedule.errTitleRequired;
    if (!form.date) next.date = t.schedule.errDateRequired;
    if (!form.startTime) next.startTime = t.schedule.errStartsAtRequired;
    if (!form.endTime) next.endTime = t.schedule.errEndsAtRequired;
    if (
      form.startTime &&
      form.endTime &&
      form.endTime <= form.startTime
    ) {
      next.endTime = t.schedule.errEndsAtBeforeStart;
    }
    if (!form.locationName.trim()) {
      next.locationName = t.schedule.errLocationRequired;
    }
    if (!form.director.name.trim()) {
      next.director = t.schedule.errDirectorRequired;
    }

    form.assignments.forEach((assignment) => {
      if (!assignment.name.trim()) {
        next[`assignment-${assignment.id}-name`] =
          t.schedule.errPersonRequired;
      }
      if (!assignment.responsibility.trim()) {
        next[`assignment-${assignment.id}-responsibility`] =
          t.schedule.errResponsibilityRequired;
      }
    });

    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (submitEvent: React.FormEvent) => {
    submitEvent.preventDefault();
    if (isPending) return;

    const intent =
      (submitEvent.nativeEvent as SubmitEvent).submitter?.getAttribute(
        'value'
      ) === 'publish'
        ? 'publish'
        : 'save';

    setSubmitIntent(intent);
    setSubmitError(null);
    if (!validate()) return;

    const startsAt = fromZonedDateTimeInput(
      `${form.date}T${form.startTime}`,
      churchTimezone
    );
    const endsAt = fromZonedDateTimeInput(
      `${form.date}T${form.endTime}`,
      churchTimezone
    );

    if (!startsAt || !endsAt) {
      setErrors((previous) => ({
        ...previous,
        date: t.schedule.errDateRequired,
      }));
      return;
    }

    setIsResolving(true);

    try {
      const responsibilities = new Map<string, string>();
      for (const assignment of form.assignments) {
        const display = assignment.responsibility.trim();
        const key = display.toLowerCase();
        if (!responsibilities.has(key)) responsibilities.set(key, display);
      }

      const resolvedDepartments = new Map<
        string,
        { departmentId: string; departmentName: string }
      >();

      for (const [key, display] of responsibilities) {
        const existing = departments.find(
          (department) =>
            department.name.trim().toLowerCase() === key
        );

        if (existing) {
          resolvedDepartments.set(key, {
            departmentId: existing.departmentId,
            departmentName: existing.name,
          });
        } else {
          const created = await createDepartmentMutation.mutateAsync({
            name: display,
            isActive: true,
          });
          resolvedDepartments.set(key, {
            departmentId: created.departmentId,
            departmentName: created.name,
          });
        }
      }

      const teamMap = new Map<
        string,
        {
          departmentId: string;
          departmentName: string;
          participants: ScheduleParticipant[];
        }
      >();

      for (const assignment of form.assignments) {
        const key = assignment.responsibility.trim().toLowerCase();
        const department = resolvedDepartments.get(key);
        if (!department) continue;

        const team = teamMap.get(key) ?? {
          ...department,
          participants: [],
        };

        team.participants.push({
          memberId: assignment.memberId || undefined,
          name: assignment.name.trim(),
        });

        teamMap.set(key, team);
      }

      const input: ScheduleEventInput = {
        type: form.type,
        title: form.title.trim(),
        description: form.description.trim() || undefined,
        startsAt,
        endsAt,
        timezone: churchTimezone,
        location: {
          name: form.locationName.trim(),
        },
        director: {
          memberId: form.director.memberId || undefined,
          name: form.director.name.trim(),
        },
        preacher: form.preacher.name.trim()
          ? {
              memberId: form.preacher.memberId || undefined,
              name: form.preacher.name.trim(),
            }
          : undefined,
        teams: [...teamMap.values()],
        visibility: form.visibility,
      };

      const savedEvent = event
        ? await updateMutation.mutateAsync({
            scheduleId: event.scheduleId,
            input,
          })
        : await createMutation.mutateAsync(input);

      if (intent === 'publish') {
        await statusMutation.mutateAsync({
          scheduleId: savedEvent.scheduleId,
          status: 'PUBLISHED',
        });
      }

      onSaved(
        intent === 'publish'
          ? event
            ? t.schedule.updateAndPublishSuccess
            : t.schedule.createAndPublishSuccess
          : event
          ? t.schedule.updateSuccess
          : t.schedule.createSuccess
      );
    } catch (error) {
      setSubmitError(
        error instanceof Error ? error.message : t.schedule.saveError
      );
    } finally {
      setIsResolving(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="3xl"
      closeOnEsc={!isPending}
    >
      <Modal.Header
        title={event ? t.schedule.editTitle : t.schedule.createTitle}
        subtitle={event ? event.title : t.schedule.createSubtitle}
        icon={
          event ? (
            <Pencil className="w-5 h-5" />
          ) : (
            <CalendarPlus className="w-5 h-5" />
          )
        }
        onClose={onClose}
      >
        {event ? (
          <Tooltip label={t.schedule.statusReadOnlyHint}>
            <Badge variant={statusMeta.variant} size="sm">
              {statusMeta.label}
            </Badge>
          </Tooltip>
        ) : (
          <Badge variant={statusMeta.variant} size="sm">
            {statusMeta.label}
          </Badge>
        )}
      </Modal.Header>

      <Modal.Body>
        <form
          id="schedule-event-form"
          onSubmit={handleSubmit}
          noValidate
          className="space-y-6"
        >
          {submitError && (
            <div className="flex items-start gap-2 rounded-xl border border-rose-200 dark:border-rose-900/60 bg-rose-50 dark:bg-rose-950/30 px-3 py-2.5 text-[11px] text-rose-700 dark:text-rose-300">
              <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{submitError}</span>
            </div>
          )}

          <section className="space-y-3">
            <SectionHeader
              icon={<CalendarDays className="w-4 h-4" />}
              title={t.schedule.sectionEvent}
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <FormField
                label={t.schedule.fieldType}
                required
                className="sm:col-span-2"
              >
                <Select
                  value={form.type}
                  onChange={(selectEvent) =>
                    updateField(
                      'type',
                      selectEvent.target
                        .value as ScheduleEventFormState['type']
                    )
                  }
                  options={typeOptions}
                  disabled={isPending}
                  leftIcon={<CalendarDays className="w-4 h-4" />}
                />
              </FormField>

              <FormField
                label={t.schedule.fieldTitle}
                required
                error={errors.title}
                className="sm:col-span-2"
              >
                <Input
                  value={form.title}
                  onChange={(inputEvent) =>
                    updateField('title', inputEvent.target.value)
                  }
                  placeholder={t.schedule.titlePlaceholder}
                  hasError={Boolean(errors.title)}
                  disabled={isPending}
                />
              </FormField>

              <FormField
                label={t.schedule.fieldDescription}
                className="sm:col-span-2"
              >
                <Textarea
                  rows={3}
                  value={form.description}
                  onChange={(inputEvent) =>
                    updateField('description', inputEvent.target.value)
                  }
                  placeholder={t.schedule.descriptionPlaceholder}
                  disabled={isPending}
                />
              </FormField>

            </div>
          </section>

          <section className="space-y-3">
            <SectionHeader
              icon={<Clock className="w-4 h-4" />}
              title={t.schedule.sectionSchedule}
            />

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <FormField
                label={t.schedule.dateLabel}
                required
                error={errors.date}
              >
                <Input
                  type="date"
                  value={form.date}
                  onChange={(inputEvent) =>
                    updateField('date', inputEvent.target.value)
                  }
                  hasError={Boolean(errors.date)}
                  disabled={isPending}
                  leftIcon={<CalendarDays className="w-4 h-4" />}
                />
              </FormField>

              <FormField
                label={t.schedule.fieldStartsAt}
                required
                error={errors.startTime}
              >
                <Select
                  value={form.startTime}
                  onChange={(selectEvent) =>
                    updateField('startTime', selectEvent.target.value)
                  }
                  options={timeOptions}
                  hasError={Boolean(errors.startTime)}
                  disabled={isPending}
                  leftIcon={<Clock className="w-4 h-4" />}
                />
              </FormField>

              <FormField
                label={t.schedule.fieldEndsAt}
                required
                error={errors.endTime}
              >
                <Select
                  value={form.endTime}
                  onChange={(selectEvent) =>
                    updateField('endTime', selectEvent.target.value)
                  }
                  options={timeOptions}
                  hasError={Boolean(errors.endTime)}
                  disabled={isPending}
                  leftIcon={<Clock className="w-4 h-4" />}
                />
              </FormField>

              <FormField
                label={t.schedule.fieldLocationName}
                required
                error={errors.locationName}
                className="sm:col-span-2"
              >
                <Input
                  value={form.locationName}
                  onChange={(inputEvent) =>
                    updateField('locationName', inputEvent.target.value)
                  }
                  placeholder={t.schedule.locationPlaceholder}
                  hasError={Boolean(errors.locationName)}
                  disabled={isPending}
                  leftIcon={<MapPin className="w-4 h-4" />}
                />
              </FormField>

              <FormField label={t.schedule.visibility} required>
                <Select
                  value={form.visibility}
                  onChange={(selectEvent) =>
                    updateField(
                      'visibility',
                      selectEvent.target
                        .value as ScheduleEventFormState['visibility']
                    )
                  }
                  options={visibilityOptions}
                  disabled={isPending}
                  leftIcon={<Eye className="w-4 h-4" />}
                />
              </FormField>
            </div>
          </section>

          <section className="space-y-3">
            <SectionHeader
              icon={<Users className="w-4 h-4" />}
              title={t.schedule.sectionPeople}
            />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <FormField
                label={t.schedule.director}
                required
                error={errors.director}
              >
                <PersonCombobox
                  value={form.director}
                  onChange={(value) => updateField('director', value)}
                  members={members}
                  membersLoading={membersQuery.isLoading}
                  disabled={isPending}
                  hasError={Boolean(errors.director)}
                  allowGuest={false}
                />
              </FormField>

              <FormField label={t.schedule.preacher}>
                <PersonCombobox
                  value={form.preacher}
                  onChange={(value) => updateField('preacher', value)}
                  members={members}
                  membersLoading={membersQuery.isLoading}
                  disabled={isPending}
                />
              </FormField>
            </div>
          </section>

          <section className="space-y-3">
            <SectionHeader
              icon={<Users className="w-4 h-4" />}
              title={t.schedule.sectionRoster}
            />

            <AssignmentsEditor
              assignments={form.assignments}
              members={members}
              membersLoading={membersQuery.isLoading}
              disabled={isPending}
              errors={errors}
              onChange={handleAssignmentsChange}
            />
          </section>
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
          variant="secondary"
          size="md"
          type="submit"
          form="schedule-event-form"
          name="intent"
          value="save"
          isLoading={submitIntent === 'save' && isPending}
          disabled={isPending}
        >
          {t.schedule.saveEvent}
        </Button>
        {canSaveAndPublish && (
          <Button
            variant="primary"
            size="md"
            type="submit"
            form="schedule-event-form"
            name="intent"
            value="publish"
            isLoading={submitIntent === 'publish' && isPending}
            disabled={isPending}
          >
            {t.schedule.saveAndPublish}
          </Button>
        )}
      </Modal.Footer>
    </Modal>
  );
};
