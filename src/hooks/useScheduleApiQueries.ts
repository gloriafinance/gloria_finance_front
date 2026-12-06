import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query';
import {
  CreateScheduleEventInput,
  ScheduleApiService,
  ScheduleEvent,
  ScheduleEventListParams,
  ScheduleEventListResponse,
  ScheduleEventStatus,
  UpdateScheduleEventInput,
} from '../services/scheduleApiService';
import { useAuthStore } from '../store/useAuthStore';

export const SCHEDULE_EVENTS_QUERY_KEY = ['scheduleEvents'] as const;

export function useScheduleEventsQuery(
  params: ScheduleEventListParams = {},
  enabled: boolean = true
) {
  const token = useAuthStore((s) => s.token);
  const churchId = useAuthStore((s) => s.churchSession?.churchId);

  return useQuery<ScheduleEventListResponse>({
    queryKey: [...SCHEDULE_EVENTS_QUERY_KEY, churchId, params],
    queryFn: () => ScheduleApiService.list(params),
    enabled: Boolean(token && churchId) && enabled,
    staleTime: 1000 * 30,
    refetchOnWindowFocus: false,
    placeholderData: keepPreviousData,
  });
}

export function useScheduleEventQuery(
  scheduleId: string | undefined,
  enabled: boolean = true
) {
  const token = useAuthStore((s) => s.token);
  const churchId = useAuthStore((s) => s.churchSession?.churchId);

  return useQuery<ScheduleEvent>({
    queryKey: [
      ...SCHEDULE_EVENTS_QUERY_KEY,
      'detail',
      churchId,
      scheduleId,
    ],
    queryFn: () => ScheduleApiService.getById(scheduleId as string),
    enabled: Boolean(token && churchId && scheduleId) && enabled,
    staleTime: 1000 * 30,
    refetchOnWindowFocus: false,
  });
}

function invalidateScheduleEvents(
  queryClient: ReturnType<typeof useQueryClient>
) {
  void queryClient.invalidateQueries({
    queryKey: SCHEDULE_EVENTS_QUERY_KEY,
  });
}

export function useCreateScheduleEventMutation() {
  const queryClient = useQueryClient();

  return useMutation<ScheduleEvent, Error, CreateScheduleEventInput>({
    mutationFn: (input) => ScheduleApiService.create(input),
    onSuccess: () => invalidateScheduleEvents(queryClient),
  });
}

export interface UpdateScheduleEventVariables {
  scheduleId: string;
  input: UpdateScheduleEventInput;
}

export function useUpdateScheduleEventMutation() {
  const queryClient = useQueryClient();

  return useMutation<ScheduleEvent, Error, UpdateScheduleEventVariables>({
    mutationFn: ({ scheduleId, input }) =>
      ScheduleApiService.update(scheduleId, input),
    onSuccess: () => invalidateScheduleEvents(queryClient),
  });
}

export interface ChangeScheduleEventStatusVariables {
  scheduleId: string;
  status: ScheduleEventStatus;
}

export function useChangeScheduleEventStatusMutation() {
  const queryClient = useQueryClient();

  return useMutation<ScheduleEvent, Error, ChangeScheduleEventStatusVariables>({
    mutationFn: ({ scheduleId, status }) =>
      ScheduleApiService.changeStatus(scheduleId, status),
    onSuccess: () => invalidateScheduleEvents(queryClient),
  });
}
