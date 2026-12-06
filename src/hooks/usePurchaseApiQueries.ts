import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  PurchaseApiService,
  PurchaseFilterParams,
  PurchasePaginatedResponse,
  RegisterSupplierInput,
  SaveCashPurchaseInput,
  SaveCreditPurchaseInput,
} from '../services/purchaseApiService';
import { useAuthStore } from '../store/useAuthStore';

export const PURCHASES_QUERY_KEY = ['purchases'];
export const SUPPLIERS_QUERY_KEY = ['suppliers'];

/**
 * Hook to fetch paginated purchases from Gloria Finance API
 * GET /api/v1/purchase
 */
export function usePurchasesQuery(filters: PurchaseFilterParams = {}) {
  const token = useAuthStore((s) => s.token);
  const churchId = useAuthStore((s) => s.churchSession?.churchId);

  return useQuery<PurchasePaginatedResponse>({
    queryKey: [...PURCHASES_QUERY_KEY, { ...filters, churchId }],
    queryFn: async () => {
      return PurchaseApiService.getPurchases({
        ...filters,
        churchId: filters.churchId || churchId,
      });
    },
    enabled: Boolean(token),
    staleTime: 1000 * 60 * 2, // 2 minutes
    refetchOnWindowFocus: false,
  });
}

/**
 * Hook to register a Cash Purchase
 * POST /api/v1/purchase
 */
export function useSavePurchaseMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (input: SaveCashPurchaseInput) => {
      return PurchaseApiService.savePurchase(input);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: PURCHASES_QUERY_KEY });
      queryClient.invalidateQueries({ queryKey: ['financialRecords'] });
      queryClient.invalidateQueries({ queryKey: ['dashboard'] });
    },
  });
}

/**
 * Hook to register a Credit Purchase (Accounts Payable)
 * POST /api/v1/purchase/credit
 */
export function useSaveCreditPurchaseMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (input: SaveCreditPurchaseInput) => {
      return PurchaseApiService.saveCreditPurchase(input);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: PURCHASES_QUERY_KEY });
      queryClient.invalidateQueries({ queryKey: ['accountsPayable'] });
      queryClient.invalidateQueries({ queryKey: ['dashboard'] });
    },
  });
}

/**
 * Hook to read and parse invoice PDF via backend OCR
 * POST /api/v1/purchase/pdf-read
 */
export function useReadPurchasePdfMutation() {
  return useMutation({
    mutationFn: async (file: File) => {
      return PurchaseApiService.readPurchasePdf(file);
    },
  });
}

/**
 * Hook to fetch suppliers from Gloria Finance API
 * GET /api/v1/account-payable/supplier
 */
export function useSuppliersQuery() {
  const token = useAuthStore((s) => s.token);

  return useQuery({
    queryKey: SUPPLIERS_QUERY_KEY,
    queryFn: async () => {
      return PurchaseApiService.listSuppliers();
    },
    enabled: Boolean(token),
    staleTime: 1000 * 60 * 5, // 5 minutes
    refetchOnWindowFocus: false,
  });
}

/**
 * Hook to register a new supplier in Gloria Finance API
 * POST /api/v1/account-payable/supplier
 */
export function useRegisterSupplierMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (input: RegisterSupplierInput) => {
      return PurchaseApiService.registerSupplier(input);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: SUPPLIERS_QUERY_KEY });
      queryClient.invalidateQueries({ queryKey: PURCHASES_QUERY_KEY });
    },
  });
}
