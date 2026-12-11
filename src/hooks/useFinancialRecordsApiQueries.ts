import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { formatToApiDate } from "../lib/formatters";
import {
  DashboardApiService,
  resolveVoucherUrl,
  type ApiAvailabilityAccount,
  type CreateApiAvailabilityAccountRequest,
  type UpdateApiAvailabilityAccountRequest,
} from "../services/dashboardApiService";
import {
  ApiFinancialRecordFilter,
  CreateFinancialRecordDto,
  FinancialRecordsApiService,
} from "../services/financialRecordsApiService";
import type { CreateBankInput } from "../services/bankApiService";
import { useAuthStore } from "../store/useAuthStore";
import { useGloriaStore } from "../store/useGloriaStore";
import {
  ApiCostCenterOption,
  CostCenter,
  CreateApiCostCenterRequest,
  FinancialConcept,
  FinancialRecord,
  FilterFinancialConceptRequest,
  SaveFinancialConceptRequest,
  UpdateApiCostCenterRequest,
} from "../types/gloria";

export interface FinancialRecordsQueryResult {
  records: FinancialRecord[];
  total: number;
  hasMore: boolean;
  page: number;
  perPage: number;
}

/**
 * Hook to query financial records from Gloria Finance API (GET /api/v1/finance/financial-record)
 * Automatically passes mandatory pagination parameters `page`, `perPage`, and `limit`.
 */
export function useFinancialRecordsQuery(
  filters: ApiFinancialRecordFilter = {},
) {
  const church = useGloriaStore((s) => s.church);
  const token = useAuthStore((s) => s.token);
  const sessionChurchId = useAuthStore((s) => s.churchSession?.churchId);
  const churchId = sessionChurchId || church?.id || "";

  const page = filters.page && filters.page > 0 ? filters.page : 1;
  const perPage = filters.perPage && filters.perPage > 0 ? filters.perPage : 20;

  const normalizedStartDate = formatToApiDate(filters.startDate);
  const normalizedEndDate = formatToApiDate(filters.endDate);

  return useQuery<FinancialRecordsQueryResult>({
    queryKey: [
      "financialRecords",
      churchId,
      token,
      {
        ...filters,
        startDate: normalizedStartDate,
        endDate: normalizedEndDate,
        page,
        perPage,
      },
    ],
    queryFn: async () => {
      if (token && churchId) {
        try {
          const apiResponse = await FinancialRecordsApiService.getRecords({
            churchId,
            page,
            perPage,
            financialConceptId:
              filters.financialConceptId && filters.financialConceptId !== "ALL"
                ? filters.financialConceptId
                : undefined,
            availabilityAccountId:
              filters.availabilityAccountId &&
              filters.availabilityAccountId !== "ALL"
                ? filters.availabilityAccountId
                : undefined,
            conceptType:
              filters.conceptType && (filters.conceptType as string) !== "ALL"
                ? filters.conceptType
                : undefined,
            startDate: normalizedStartDate,
            endDate: normalizedEndDate,
          });

          const rawList = Array.isArray(apiResponse)
            ? apiResponse
            : Array.isArray(apiResponse?.data)
              ? apiResponse.data
              : Array.isArray(apiResponse?.records)
                ? apiResponse.records
                : Array.isArray(apiResponse?.results)
                  ? apiResponse.results
                  : [];

          const total =
            typeof apiResponse?.total === "number"
              ? apiResponse.total
              : typeof apiResponse?.count === "number"
                ? apiResponse.count
                : rawList.length;

          const mappedRecords: FinancialRecord[] = rawList.map(
            (r: any, idx: number) => {
              const rawType = (r.financialRecordType || r.type || "INCOME").toUpperCase();
              const recType: FinancialRecord["type"] =
                rawType === "OUTGO" ||
                rawType === "PURCHASE" ||
                rawType === "EXPENSE"
                  ? "expense"
                  : rawType === "TRANSFER"
                    ? "transfer"
                    : rawType === "REVERSAL"
                      ? "reversal"
                      : "income";

              const rawStatus = (r.status || "CLEARED").toUpperCase();
              const recStatus: "confirmed" | "pending" | "canceled" =
                rawStatus === "CLEARED" ||
                rawStatus === "RECONCILED" ||
                rawStatus === "CONFIRMED" ||
                rawStatus === "PAID"
                  ? "confirmed"
                  : rawStatus === "VOID" || rawStatus === "CANCELED"
                    ? "canceled"
                    : "pending";

              const accountId =
                r.availabilityAccount?.availabilityAccountId ||
                r.availabilityAccountId ||
                r.accountId ||
                r.availabilityAccount?.id ||
                r.bankingOperation?.availabilityAccountId ||
                "acc-main";

              const accountName =
                r.availabilityAccount?.accountName ||
                r.availabilityAccount?.name ||
                r.accountName ||
                r.bankingOperation?.availabilityAccount?.name;

              const accountSymbol = r.availabilityAccount?.symbol || r.symbol;

              const accountType = r.availabilityAccount?.accountType;

              // Extract actual concept name from financialConcept object (or fallback fields)
              const conceptName =
                r.financialConcept?.name ||
                r.concept ||
                r.conceptName ||
                r.description ||
                "Asiento contable";

              const tag = r.financialConcept?.tag;
              const rawCat = (tag || r.financialConcept?.statementCategory || conceptName).toLowerCase();
              const category: FinancialRecord["category"] =
                rawCat.includes("tithe") || rawCat.includes("dizimo")
                  ? "tithes"
                  : rawCat.includes("offer") || rawCat.includes("oferta")
                    ? "offerings"
                    : rawCat.includes("donat") || rawCat.includes("doac")
                      ? "donations"
                      : recType === "income"
                        ? "offerings"
                        : "operational";

              const costCenterName = r.costCenter?.name;
              const statementCategory = r.financialConcept?.statementCategory;
              const rawRecordDesc = r.description || r.financialConcept?.description || "";

              // Extract member/debtor name if present in top-level fields OR embedded after .: in description
              // e.g. "Dízimos regulares doados pelos membros...:Josnel Alexander Jimenez Sequea"
              let extractedMember = r.memberName || r.debtorName;
              let cleanDescription = rawRecordDesc;

              if (!extractedMember && rawRecordDesc) {
                const memberSuffixMatch = rawRecordDesc.match(/(?:\.:|:)\s*([A-Za-zÀ-ÿ\s\.\-]{3,})$/);
                if (memberSuffixMatch) {
                  extractedMember = memberSuffixMatch[1].trim();
                  cleanDescription = rawRecordDesc.slice(0, memberSuffixMatch.index).trim();
                }
              }

              // Normalizing exact date string (YYYY-MM-DD) without timezone alteration
              const rawDateStr = r.date ? String(r.date).trim() : "";
              const dateMatch = rawDateStr.match(/^(\d{4}-\d{2}-\d{2})/);
              const normalizedDate = dateMatch ? dateMatch[1] : new Date().toISOString().slice(0, 10);

              return {
                id: r.financialRecordId || r.id || `rec-${idx}`,
                type: recType,
                concept: conceptName,
                description: cleanDescription,
                category,
                tag,
                statementCategory,
                amount: typeof r.amount === "number" ? r.amount : 0,
                date: normalizedDate,
                accountId,
                accountName,
                accountSymbol,
                accountType,
                costCenterId: r.costCenter?.costCenterId || r.costCenterId,
                costCenterName,
                financialConceptId:
                  r.financialConcept?.financialConceptId ||
                  r.financialConceptId,
                financialConceptName: r.financialConcept?.name,
                paymentMethod: "transfer",
                status: recStatus,
                hasAttachment: Boolean(r.voucher),
                voucher: resolveVoucherUrl(r.voucher) || r.voucher,
                notes:
                  r.notes ||
                  r.observation ||
                  (cleanDescription && cleanDescription !== conceptName ? cleanDescription : undefined),
                memberName: extractedMember,
                referenceType: r.reference?.type,
                referenceId: r.reference?.entityId,
              };
            },
          );

          return {
            records: mappedRecords,
            total,
            hasMore: rawList.length >= perPage,
            page,
            perPage,
          };
        } catch (err) {
          console.warn(
            "[FinancialRecords API] Error al obtener registros remotos:",
            err,
          );
        }
      }

      return {
        records: [],
        total: 0,
        hasMore: false,
        page,
        perPage,
      };
    },
    enabled: Boolean(token && churchId),
    staleTime: 1000 * 60 * 1, // 1 min
  });
}

/**
 * Hook to query available financial concepts (GET /api/v1/finance/configuration/financial-concepts/{churchId})
 */
export function useFinancialConceptsQuery(
  filters: FilterFinancialConceptRequest = {}
) {
  const church = useGloriaStore((s) => s.church);
  const token = useAuthStore((s) => s.token);
  const sessionChurchId = useAuthStore((s) => s.churchSession?.churchId);
  const churchId = sessionChurchId || church?.id || "";

  return useQuery<FinancialConcept[]>({
    queryKey: ["financialConcepts", churchId, token, filters],
    queryFn: async () => {
      if (token && churchId) {
        const list = await DashboardApiService.getFinancialConcepts(churchId, filters);
        if (!Array.isArray(list)) {
          throw new Error("La respuesta de conceptos financieros no es válida.");
        }
        return list.map((c: any) => ({
          id: c.financialConceptId || c.id || c.aggregateId,
          name: c.name || c.description || "Concepto",
          description: c.description || "",
          code: c.code || "",
          pix: c.pix && typeof c.pix === "object"
            ? {
                pixQrCodeId: c.pix.pixQrCodeId,
                copyPaste: c.pix.copyPaste,
                encodedImage: c.pix.encodedImage,
              }
            : null,
          type: (c.type === "OUTGO" || c.type === "expense"
            ? "OUTGO"
            : c.type === "PURCHASE"
              ? "PURCHASE"
              : c.type === "REVERSAL"
                ? "REVERSAL"
              : c.type === "TRANSFER"
                ? "TRANSFER"
                : "INCOME") as "INCOME" | "OUTGO" | "PURCHASE" | "REVERSAL" | "TRANSFER",
          statementCategory: c.statementCategory || "OTHER",
          costCenterId: c.costCenterId,
          active: c.active !== false,
          affectsCashFlow: c.affectsCashFlow ?? false,
          affectsResult: c.affectsResult ?? false,
          affectsBalance: c.affectsBalance ?? false,
          isOperational: c.isOperational ?? false,
        }));
      }
      return [];
    },
    enabled: Boolean(token && churchId),
    staleTime: 1000 * 60 * 5,
  });
}

export type SaveFinancialConceptInput = Omit<SaveFinancialConceptRequest, 'churchId'>;

export function useSaveFinancialConceptMutation() {
  const queryClient = useQueryClient();
  const localChurch = useGloriaStore((state) => state.church);
  const sessionChurchId = useAuthStore((state) => state.churchSession?.churchId);

  return useMutation({
    mutationFn: async (input: SaveFinancialConceptInput) => {
      const churchId = sessionChurchId || localChurch?.id || '';
      if (!churchId) throw new Error('CHURCH_ID_MISSING');
      return DashboardApiService.saveFinancialConcept({ ...input, churchId });
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ['financialConcepts'] });
    },
  });
}

export function useCreateStaticFinancialConceptPixMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (concept: Pick<FinancialConcept, 'id' | 'type'>) => {
      if (concept.type !== 'INCOME') {
        throw new Error('STATIC_PIX_REQUIRES_INCOME_CONCEPT');
      }
      return DashboardApiService.createStaticFinancialConceptPix(concept.id);
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ['financialConcepts'] });
    },
  });
}

export type UpdateCostCenterInput = Omit<UpdateApiCostCenterRequest, 'churchId'>;

export function useUpdateCostCenterMutation() {
  const queryClient = useQueryClient();
  const localChurch = useGloriaStore((state) => state.church);
  const sessionChurchId = useAuthStore((state) => state.churchSession?.churchId);

  return useMutation({
    mutationFn: async (input: UpdateCostCenterInput) => {
      const churchId = sessionChurchId || localChurch?.id || '';
      if (!churchId) throw new Error('CHURCH_ID_MISSING');
      return DashboardApiService.updateCostCenter({ ...input, churchId });
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ['costCenters'] });
    },
  });
}

export type CreateCostCenterInput = Omit<
  CreateApiCostCenterRequest,
  'churchId'
>;

/**
 * Registra un nuevo centro de costo en la API.
 * POST /api/v1/finance/configuration/cost-center
 */
export function useCreateCostCenterMutation() {
  const queryClient = useQueryClient();
  const localChurch = useGloriaStore((state) => state.church);
  const sessionChurchId = useAuthStore((state) => state.churchSession?.churchId);

  return useMutation({
    mutationFn: async (input: CreateCostCenterInput) => {
      const churchId = sessionChurchId || localChurch?.id || '';
      if (!churchId) throw new Error('CHURCH_ID_MISSING');
      return DashboardApiService.createCostCenter({ ...input, churchId });
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ['costCenters'] });
    },
  });
}

/**
 * Hook to register new financial entry in API (POST /api/v1/finance/financial-record)
 */
export interface CreateRecordPayload extends Omit<FinancialRecord, "id"> {
  rawFile?: File | null;
}

export function useCreateFinancialRecordMutation() {
  const queryClient = useQueryClient();
  const saveLocalRecord = useGloriaStore((s) => s.saveRecord);
  const church = useGloriaStore((s) => s.church);
  const currentUser = useAuthStore((s) => s.currentUser);
  const token = useAuthStore((s) => s.token);
  const sessionChurchId = useAuthStore((s) => s.churchSession?.churchId);

  return useMutation({
    mutationFn: async (recordPayload: CreateRecordPayload) => {
      saveLocalRecord(recordPayload);

      if (token) {
        try {
          const apiMovementType =
            recordPayload.type === "expense"
              ? "OUTGO"
              : recordPayload.type === "transfer"
                ? "TRANSFER"
                : "INCOME";

          const churchId = sessionChurchId || church?.id || "";
          const availabilityAccountId = recordPayload.accountId;
          const financialConceptId = recordPayload.financialConceptId || "";
          // Ensure YYYY-MM-DD date format matching convertDateFormat in Flutter
          const dateStr = recordPayload.date
            ? recordPayload.date.slice(0, 10)
            : new Date().toISOString().slice(0, 10);

          // If a file is uploaded, use FormData matching Flutter FinanceRecordService.sendSaveFinanceRecord
          if (recordPayload.rawFile) {
            const formData = new FormData();
            formData.append("amount", String(recordPayload.amount));
            formData.append("date", dateStr);
            formData.append("financialConceptId", financialConceptId);
            formData.append("availabilityAccountId", availabilityAccountId);
            formData.append("description", recordPayload.concept);
            if (recordPayload.costCenterId) {
              formData.append("costCenterId", recordPayload.costCenterId);
            }
            if (churchId) {
              formData.append("churchId", churchId);
            }
            formData.append("file", recordPayload.rawFile);
            return await FinancialRecordsApiService.createRecord(formData);
          }

          // Standard JSON payload
          const dto: CreateFinancialRecordDto = {
            churchId,
            amount: recordPayload.amount,
            date: dateStr,
            description: recordPayload.concept,
            financialConceptId,
            availabilityAccountId,
            costCenterId: recordPayload.costCenterId || undefined,
            source: "MANUAL",
            status: "CLEARED",
            createdBy: currentUser?.email || "admin@gloriafinance.com.br",
            voucher: recordPayload.voucher,
            bankingOperation: {
              churchId,
              amount: recordPayload.amount,
              description: recordPayload.concept,
              date: dateStr,
              financialRecordType: apiMovementType,
              source: "MANUAL",
              status: "CLEARED",
              financialConcept: {
                id: financialConceptId,
                name: recordPayload.concept,
              },
              availabilityAccount: {
                id: availabilityAccountId,
              },
              createdBy: currentUser?.email || "admin@gloriafinance.com.br",
              voucher: recordPayload.voucher,
            },
          };

          return await FinancialRecordsApiService.createRecord(dto);
        } catch (err: any) {
          console.warn(
            "[FinancialRecords API] Error al registrar asiento en API remota:",
            err,
          );
          throw err;
        }
      }
      return { message: "Guardado" };
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["financialRecords"] });
      queryClient.invalidateQueries({ queryKey: ["dashboard"] });
      queryClient.invalidateQueries({ queryKey: ["availabilityAccounts"] });
    },
  });
}

/**
 * Hook to cancel financial record (PATCH /api/v1/finance/financial-record/cancel/{financialRecordId})
 */
export function useCancelFinancialRecordMutation() {
  const queryClient = useQueryClient();
  const cancelLocalRecord = useGloriaStore((s) => s.cancelRecord);
  const token = useAuthStore((s) => s.token);

  return useMutation({
    mutationFn: async (financialRecordId: string) => {
      if (financialRecordId.startsWith("rec-") || financialRecordId.startsWith("local-")) {
        cancelLocalRecord(financialRecordId);
        return;
      }
      if (!token) throw new Error("AUTH_REQUIRED");
      await FinancialRecordsApiService.cancelRecord(financialRecordId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["financialRecords"] });
      queryClient.invalidateQueries({ queryKey: ["dashboard"] });
      queryClient.invalidateQueries({ queryKey: ["reports", "monthlyTithes"] });
      queryClient.invalidateQueries({ queryKey: ["reports", "incomeStatement"] });
      queryClient.invalidateQueries({ queryKey: ["reports", "dre"] });
      queryClient.invalidateQueries({ queryKey: ["cashFlow"] });
      queryClient.invalidateQueries({ queryKey: ["cashFlowDetails"] });
    },
  });
}

/**
 * Hook to query financial record detail by ID (GET /api/v1/finance/financial-record/{id})
 * Resolves full object including Google Cloud Storage signed URL in `voucher`
 */
export function useFinancialRecordDetailQuery(recordId: string | null) {
  const token = useAuthStore((s) => s.token);

  return useQuery({
    queryKey: ["financialRecordDetail", recordId],
    queryFn: async () => {
      if (!recordId || !token) return null;
      try {
        const resp = await FinancialRecordsApiService.getRecordById(recordId);
        // Unwrap potential wrapping
        const record = resp?.data || resp?.record || resp || null;
        return record;
      } catch (err) {
        console.warn(
          "[FinancialRecords API] Error al obtener detalle de asiento:",
          err,
        );
        return null;
      }
    },
    enabled: Boolean(recordId && token),
    staleTime: 1000 * 60 * 5, // 5 min
  });
}

/**
 * Hook to query treasury availability accounts (Contas do Tesouro).
 * GET /api/v1/finance/configuration/availability-account/{churchId}
 *
 * Unlike the dashboard hook, this one surfaces request failures so the
 * configuration screen can render an error state with retry.
 */
export function useAvailabilityAccountsQuery() {
  const church = useGloriaStore((s) => s.church);
  const token = useAuthStore((s) => s.token);
  const sessionChurchId = useAuthStore((s) => s.churchSession?.churchId);
  const churchId = sessionChurchId || church?.id || "";

  return useQuery<ApiAvailabilityAccount[]>({
    queryKey: ["availabilityAccounts", churchId, token],
    queryFn: async () => {
      if (!token || !churchId) return [];

      const list = await DashboardApiService.getAvailabilityAccounts(churchId);
      if (!Array.isArray(list)) {
        throw new Error("La respuesta de cuentas de disponibilidad no es válida.");
      }
      return list;
    },
    enabled: Boolean(token && churchId),
    staleTime: 1000 * 60 * 5,
  });
}

export type CreateAvailabilityAccountInput = Omit<
  CreateApiAvailabilityAccountRequest,
  "churchId"
>;

/**
 * A treasury account creation can also carry the bank registration that must
 * run first. The bank id becomes the availability account `source`.
 */
export interface CreateTreasuryAccountInput {
  account: CreateAvailabilityAccountInput;
  bank?: CreateBankInput;
}

/**
 * Registers a new treasury availability account.
 * POST /api/v1/finance/configuration/availability-account
 *
 * The payload intentionally omits `availabilityAccountId`: the backend
 * assigns the identifier when creating.
 */
export function useCreateAvailabilityAccountMutation() {
  const queryClient = useQueryClient();
  const localChurch = useGloriaStore((state) => state.church);
  const sessionChurchId = useAuthStore((state) => state.churchSession?.churchId);

  return useMutation({
    mutationFn: async (input: CreateAvailabilityAccountInput) => {
      const churchId = sessionChurchId || localChurch?.id || "";
      if (!churchId) throw new Error("CHURCH_ID_MISSING");
      return DashboardApiService.createAvailabilityAccount({ ...input, churchId });
    },
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ["availabilityAccounts"] }),
        queryClient.invalidateQueries({
          queryKey: ["dashboard", "availability-accounts"],
        }),
      ]);
    },
  });
}

export type UpdateAvailabilityAccountInput = Omit<
  UpdateApiAvailabilityAccountRequest,
  "churchId"
>;

/**
 * Updates the name and status of a treasury availability account.
 * PUT /api/v1/finance/configuration/availability-account/{availabilityAccountId}
 */
export function useUpdateAvailabilityAccountMutation() {
  const queryClient = useQueryClient();
  const localChurch = useGloriaStore((state) => state.church);
  const sessionChurchId = useAuthStore((state) => state.churchSession?.churchId);

  return useMutation({
    mutationFn: async (input: UpdateAvailabilityAccountInput) => {
      const churchId = sessionChurchId || localChurch?.id || "";
      if (!churchId) throw new Error("CHURCH_ID_MISSING");
      return DashboardApiService.updateAvailabilityAccount({ ...input, churchId });
    },
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ["availabilityAccounts"] }),
        queryClient.invalidateQueries({
          queryKey: ["dashboard", "availability-accounts"],
        }),
      ]);
    },
  });
}

/**
 * Deletes a treasury availability account.
 * DELETE /api/v1/finance/configuration/availability-account/{availabilityAccountId}
 */
export function useDeleteAvailabilityAccountMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (availabilityAccountId: string) =>
      DashboardApiService.deleteAvailabilityAccount(availabilityAccountId),
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ["availabilityAccounts"] }),
        queryClient.invalidateQueries({
          queryKey: ["dashboard", "availability-accounts"],
        }),
      ]);
    },
  });
}

/**
 * Hook to query available cost centers (GET /api/v1/finance/configuration/cost-center/{churchId})
 */
export function useCostCentersQuery() {
  const church = useGloriaStore((s) => s.church);
  const token = useAuthStore((s) => s.token);
  const sessionChurchId = useAuthStore((s) => s.churchSession?.churchId);
  const churchId = sessionChurchId || church?.id || "";

  return useQuery<ApiCostCenterOption[]>({
    queryKey: ["costCenters", churchId, token],
    queryFn: async () => {
      if (!token || !churchId) return [];

      const list = await DashboardApiService.getCostCenters(churchId);
      if (!Array.isArray(list)) {
        throw new Error("La respuesta de centros de costo no es válida.");
      }
      return list.map((center) => ({
        ...center,
        id: center.costCenterId,
      }));
    },
    enabled: Boolean(token && churchId),
    staleTime: 1000 * 60 * 5,
  });
}
