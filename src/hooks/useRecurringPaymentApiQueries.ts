import { useMemo } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  ApiRecurringPayment,
  ApiRecurringPaymentCompetence,
  DecodePixQrResult,
  PayRecurringPaymentPayload,
  PayRecurringPaymentPixQrPayload,
  RecurringPaymentApiService,
  RecurringPaymentBillSimulation,
  RecurringPaymentBillSimulationInput,
  RecurringPaymentConfigurationPayload,
  RecurringPaymentPayResult,
  RegisterRecurringPaymentPayload,
  RegisterRecurringPaymentResult,
} from '../services/recurringPaymentApiService';
import {
  ApiBankAccount,
  DashboardApiService,
} from '../services/dashboardApiService';
import { useDashboardAvailabilityAccountsQuery } from './useDashboardApiQueries';
import { useAuthStore } from '../store/useAuthStore';
import { useGloriaStore } from '../store/useGloriaStore';

export const RECURRING_PAYMENTS_QUERY_KEY = ['recurringPayments'] as const;

export interface AsaasAvailabilityAccount {
  availabilityAccountId: string;
  accountName: string;
  bankName?: string;
  balance?: number;
  symbol?: string;
}

export interface ManualAvailabilityAccount {
  availabilityAccountId: string;
  accountName: string;
  accountType: string;
  bankName?: string;
  requiresVoucher: boolean;
}

/**
 * Lists the church's recurring payments.
 * GET /api/v1/recurring-payments (the API returns a plain array, no pages).
 */
export function useRecurringPaymentsQuery() {
  const token = useAuthStore((s) => s.token);
  const sessionChurchId = useAuthStore((s) => s.churchSession?.churchId);
  const localChurchId = useGloriaStore((s) => s.church?.id);
  const churchId = sessionChurchId || localChurchId || '';

  return useQuery<ApiRecurringPayment[]>({
    queryKey: [...RECURRING_PAYMENTS_QUERY_KEY, churchId, token],
    queryFn: () => RecurringPaymentApiService.list(),
    enabled: Boolean(token && churchId),
    staleTime: 1000 * 60 * 2,
    refetchOnWindowFocus: false,
  });
}

/**
 * Month view: the same configuration plus the competence state.
 * GET /api/v1/recurring-payments?competence=YYYY-MM
 */
export function useRecurringPaymentCompetenceQuery(
  competence: string,
  refetchInterval: number | false = false
) {
  const token = useAuthStore((s) => s.token);
  const sessionChurchId = useAuthStore((s) => s.churchSession?.churchId);
  const localChurchId = useGloriaStore((s) => s.church?.id);
  const churchId = sessionChurchId || localChurchId || '';

  return useQuery<ApiRecurringPaymentCompetence[]>({
    queryKey: [
      ...RECURRING_PAYMENTS_QUERY_KEY,
      'competence',
      churchId,
      competence,
      token,
    ],
    queryFn: () => RecurringPaymentApiService.listByCompetence(competence),
    enabled: Boolean(token && churchId && competence),
    staleTime: 1000 * 60,
    refetchOnWindowFocus: false,
    refetchInterval,
  });
}

export function useBankAccountsQuery() {
  const token = useAuthStore((s) => s.token);
  const sessionChurchId = useAuthStore((s) => s.churchSession?.churchId);
  const localChurchId = useGloriaStore((s) => s.church?.id);
  const churchId = sessionChurchId || localChurchId || '';

  return useQuery<ApiBankAccount[]>({
    queryKey: ['dashboard', 'bank-accounts', churchId, token],
    queryFn: () => DashboardApiService.getBankAccounts(churchId),
    enabled: Boolean(token && churchId),
    staleTime: 1000 * 60 * 2,
    refetchOnWindowFocus: false,
  });
}

/**
 * Asaas source of funds: an active availability account whose active bank is
 * connected to the ASAAS provider. Mirrors the backend precondition.
 */
export function useAsaasAccountsQuery() {
  const asaasConnect = useAuthStore((s) => s.asaasConnect);
  const availability = useDashboardAvailabilityAccountsQuery();
  const banks = useBankAccountsQuery();

  const accounts = useMemo<AsaasAvailabilityAccount[]>(() => {
    if (!asaasConnect) return [];

    const asaasBankIds = new Set(
      (banks.data ?? [])
        .filter(
          (bank) =>
            bank.active &&
            typeof bank.provider === 'string' &&
            bank.provider.toUpperCase() === 'ASAAS'
        )
        .map((bank) => bank.bankId)
        .filter((bankId): bankId is string => Boolean(bankId))
    );

    return (availability.data ?? [])
      .filter(
        (account) =>
          account.active &&
          account.accountType === 'BANK' &&
          Boolean(account.source?.bankId) &&
          asaasBankIds.has(account.source!.bankId!)
      )
      .map((account) => ({
        availabilityAccountId: account.availabilityAccountId,
        accountName: account.accountName,
        bankName: account.source?.name || account.accountType,
        balance: account.balance,
        symbol: account.symbol,
      }));
  }, [asaasConnect, availability.data, banks.data]);

  return {
    accounts,
    asaasConnect,
    hasAsaas: asaasConnect && accounts.length > 0,
    isLoading: availability.isLoading || banks.isLoading,
    isError: availability.isError || banks.isError,
    refetch: () => {
      void availability.refetch();
      void banks.refetch();
    },
  };
}

/**
 * Manual source of funds: active CASH/WALLET/BANK accounts that are not the
 * Asaas bank. The backend rejects a manual registration against the connected
 * provider bank, so those accounts are excluded here.
 */
export function useManualAccountsQuery() {
  const availability = useDashboardAvailabilityAccountsQuery();
  const banks = useBankAccountsQuery();

  const accounts = useMemo<ManualAvailabilityAccount[]>(() => {
    const asaasBankIds = new Set(
      (banks.data ?? [])
        .filter(
          (bank) =>
            typeof bank.provider === 'string' &&
            bank.provider.toUpperCase() === 'ASAAS'
        )
        .map((bank) => bank.bankId)
        .filter((bankId): bankId is string => Boolean(bankId))
    );

    return (availability.data ?? [])
      .filter(
        (account) =>
          account.active &&
          account.accountType !== 'INVESTMENT' &&
          !(
            account.accountType === 'BANK' &&
            account.source?.bankId &&
            asaasBankIds.has(account.source.bankId)
          )
      )
      .map((account) => ({
        availabilityAccountId: account.availabilityAccountId,
        accountName: account.accountName,
        accountType: account.accountType,
        bankName: account.source?.name || undefined,
        requiresVoucher:
          account.accountType === 'BANK' || account.accountType === 'WALLET',
      }));
  }, [availability.data, banks.data]);

  return {
    accounts,
    isLoading: availability.isLoading || banks.isLoading,
    isError: availability.isError || banks.isError,
    refetch: () => {
      void availability.refetch();
      void banks.refetch();
    },
  };
}

function useInvalidateRecurringPayments() {
  const queryClient = useQueryClient();

  return () => {
    void queryClient.invalidateQueries({ queryKey: RECURRING_PAYMENTS_QUERY_KEY });
    void queryClient.invalidateQueries({ queryKey: ['financialRecords'] });
    void queryClient.invalidateQueries({ queryKey: ['dashboard'] });
  };
}

export function useCreateRecurringPaymentMutation() {
  const invalidate = useInvalidateRecurringPayments();

  return useMutation({
    mutationFn: (payload: RecurringPaymentConfigurationPayload) =>
      RecurringPaymentApiService.create(payload),
    onSuccess: invalidate,
  });
}

export function useUpdateRecurringPaymentMutation() {
  const invalidate = useInvalidateRecurringPayments();

  return useMutation({
    mutationFn: ({
      recurringPaymentId,
      payload,
    }: {
      recurringPaymentId: string;
      payload: RecurringPaymentConfigurationPayload;
    }) => RecurringPaymentApiService.update(recurringPaymentId, payload),
    onSuccess: invalidate,
  });
}

export function usePayRecurringPaymentMutation() {
  const invalidate = useInvalidateRecurringPayments();

  return useMutation({
    mutationFn: ({
      recurringPaymentId,
      payload,
    }: {
      recurringPaymentId: string;
      payload: PayRecurringPaymentPayload;
    }) => RecurringPaymentApiService.pay(recurringPaymentId, payload),
    onSuccess: invalidate,
  });
}

export function usePayPixQrMutation() {
  const invalidate = useInvalidateRecurringPayments();

  return useMutation({
    mutationFn: ({
      recurringPaymentId,
      payload,
    }: {
      recurringPaymentId: string;
      payload: PayRecurringPaymentPixQrPayload;
    }) => RecurringPaymentApiService.payPixQr(recurringPaymentId, payload),
    onSuccess: invalidate,
  });
}

export function useDecodePixQrMutation() {
  return useMutation({
    mutationFn: ({
      recurringPaymentId,
      availabilityAccountId,
      payload,
    }: {
      recurringPaymentId: string;
      availabilityAccountId: string;
      payload: string;
    }): Promise<DecodePixQrResult> =>
      RecurringPaymentApiService.decodePixQr(recurringPaymentId, {
        availabilityAccountId,
        payload,
      }),
  });
}

export function useSimulateBillMutation() {
  return useMutation({
    mutationFn: ({
      recurringPaymentId,
      input,
    }: {
      recurringPaymentId: string;
      input: RecurringPaymentBillSimulationInput;
    }): Promise<RecurringPaymentBillSimulation> =>
      RecurringPaymentApiService.simulateBill(recurringPaymentId, input),
  });
}

export function useReconcilePixQrMutation() {
  const invalidate = useInvalidateRecurringPayments();

  return useMutation({
    mutationFn: ({
      recurringPaymentId,
      competence,
    }: {
      recurringPaymentId: string;
      competence: string;
    }): Promise<RecurringPaymentPayResult> =>
      RecurringPaymentApiService.reconcilePixQr(recurringPaymentId, competence),
    onSuccess: invalidate,
  });
}

export function useReconcileBillMutation() {
  const invalidate = useInvalidateRecurringPayments();

  return useMutation({
    mutationFn: ({
      recurringPaymentId,
      competence,
    }: {
      recurringPaymentId: string;
      competence: string;
    }): Promise<RecurringPaymentPayResult> =>
      RecurringPaymentApiService.reconcileBill(recurringPaymentId, competence),
    onSuccess: invalidate,
  });
}

export function useRegisterRecurringPaymentManuallyMutation() {
  const invalidate = useInvalidateRecurringPayments();

  return useMutation({
    mutationFn: ({
      recurringPaymentId,
      payload,
      file,
    }: {
      recurringPaymentId: string;
      payload: RegisterRecurringPaymentPayload;
      file?: File | null;
    }): Promise<RegisterRecurringPaymentResult> =>
      RecurringPaymentApiService.registerPayment(
        recurringPaymentId,
        payload,
        file
      ),
    onSuccess: invalidate,
  });
}
