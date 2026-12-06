import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query';
import {
  ChurchDepartment,
  ChurchDepartmentListParams,
  ChurchDepartmentListResponse,
  ChurchDepartmentApiService,
  CreateChurchDepartmentInput,
  UpdateChurchDepartmentInput,
} from '../services/churchDepartmentApiService';
import { useAuthStore } from '../store/useAuthStore';

export const CHURCH_DEPARTMENTS_QUERY_KEY = ['churchDepartments'] as const;

export function useChurchDepartmentsQuery(
  params: ChurchDepartmentListParams = {},
  enabled: boolean = true
) {
  const token = useAuthStore((s) => s.token);
  const churchId = useAuthStore((s) => s.churchSession?.churchId);

  return useQuery<ChurchDepartmentListResponse>({
    queryKey: [...CHURCH_DEPARTMENTS_QUERY_KEY, churchId, params],
    queryFn: () => ChurchDepartmentApiService.list(params),
    enabled: Boolean(token && churchId) && enabled,
    staleTime: 1000 * 60 * 2,
    refetchOnWindowFocus: false,
    placeholderData: keepPreviousData,
  });
}

function invalidateDepartments(queryClient: ReturnType<typeof useQueryClient>) {
  void queryClient.invalidateQueries({
    queryKey: CHURCH_DEPARTMENTS_QUERY_KEY,
  });
}

export function useCreateChurchDepartmentMutation() {
  const queryClient = useQueryClient();

  return useMutation<ChurchDepartment, Error, CreateChurchDepartmentInput>({
    mutationFn: (input) => ChurchDepartmentApiService.create(input),
    onSuccess: () => invalidateDepartments(queryClient),
  });
}

export interface UpdateChurchDepartmentVariables {
  departmentId: string;
  input: UpdateChurchDepartmentInput;
}

export function useUpdateChurchDepartmentMutation() {
  const queryClient = useQueryClient();

  return useMutation<ChurchDepartment, Error, UpdateChurchDepartmentVariables>({
    mutationFn: ({ departmentId, input }) =>
      ChurchDepartmentApiService.update(departmentId, input),
    onSuccess: () => invalidateDepartments(queryClient),
  });
}

export interface ChangeChurchDepartmentStatusVariables {
  departmentId: string;
  isActive: boolean;
}

export function useChangeChurchDepartmentStatusMutation() {
  const queryClient = useQueryClient();

  return useMutation<ChurchDepartment, Error, ChangeChurchDepartmentStatusVariables>({
    mutationFn: ({ departmentId, isActive }) =>
      ChurchDepartmentApiService.changeStatus(departmentId, isActive),
    onSuccess: () => invalidateDepartments(queryClient),
  });
}
