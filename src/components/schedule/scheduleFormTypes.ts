import type {
  ScheduleEventStatus,
  ScheduleEventType,
  ScheduleEventVisibility,
} from '../../services/scheduleApiService';

export interface SchedulePersonValue {
  memberId: string;
  name: string;
}

export interface ScheduleAssignmentValue {
  id: string;
  memberId: string;
  name: string;
  responsibility: string;
}

export interface ScheduleEventFormState {
  type: ScheduleEventType;
  title: string;
  description: string;
  date: string;
  startTime: string;
  endTime: string;
  locationName: string;
  director: SchedulePersonValue;
  preacher: SchedulePersonValue;
  visibility: ScheduleEventVisibility;
  assignments: ScheduleAssignmentValue[];
}

export const SCHEDULE_INITIAL_STATUS: ScheduleEventStatus = 'DRAFT';

export function createAssignmentId(): string {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
    return crypto.randomUUID();
  }

  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}
