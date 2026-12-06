/**
 * Financial Record API Service (Libro Mayor & Asientos Contables)
 * Docs: https://api.gloriafinance.com.br/docs
 * - GET /api/v1/finance/financial-record
 * - POST /api/v1/finance/financial-record
 * - PATCH /api/v1/finance/financial-record/cancel/{financialRecordId}
 */
import { buildApiUrl } from "../lib/apiConfig";
import { formatToApiDate } from "../lib/formatters";
import { gloriaApiFetch } from "./dashboardApiService";

import { useAuthStore } from "../store/useAuthStore";

export interface ApiFinancialRecordFilter {
  churchId?: string;
  financialConceptId?: string;
  availabilityAccountId?: string;
  conceptType?:
    | "INCOME"
    | "OUTGO"
    | "PURCHASE"
    | "REVERSAL"
    | "TRANSFER"
    | string;
  referenceType?: string;
  referenceEntityId?: string;
  startDate?: string;
  endDate?: string;
  page?: number;
  perPage?: number;
}

export interface ApiFinancialRecordItem {
  financialRecordId?: string;
  id?: string;
  churchId?: string;
  amount: number;
  description?: string;
  concept?: string;
  date: string;
  financialRecordType?:
    | "INCOME"
    | "OUTGO"
    | "PURCHASE"
    | "TRANSFER"
    | "REVERSAL";
  type?: "income" | "expense" | "transfer";
  source?: "MANUAL" | "AUTO" | "IMPORTED";
  status:
    | "PENDING"
    | "CLEARED"
    | "RECONCILED"
    | "VOID"
    | "confirmed"
    | "pending"
    | "canceled";
  availabilityAccountId?: string;
  accountId?: string;
  financialConceptId?: string;
  costCenterId?: string;
  createdBy?: string;
  voucher?: string;
  bankingOperation?: any;
}

export interface CreateFinancialRecordDto {
  churchId: string;
  amount: number;
  date: string; // ISO date-time
  description: string;
  financialConceptId: string;
  availabilityAccountId: string;
  costCenterId?: string;
  source: "MANUAL" | "AUTO" | "IMPORTED";
  status: "PENDING" | "CLEARED" | "RECONCILED" | "VOID";
  createdBy: string;
  voucher?: string;
  bankingOperation?: {
    churchId: string;
    amount: number;
    description: string;
    date: string;
    financialRecordType:
      | "INCOME"
      | "OUTGO"
      | "PURCHASE"
      | "TRANSFER"
      | "REVERSAL";
    source: "MANUAL" | "AUTO" | "IMPORTED";
    status: "PENDING" | "CLEARED" | "RECONCILED" | "VOID";
    financialConcept: any;
    costCenter?: any;
    availabilityAccount?: any;
    createdBy: string;
    voucher?: string;
    reference?: {
      type: string;
      entityId: string;
    };
  };
}

export interface CreateFinancialRecordResponse {
  message?: string;
  financialRecordId?: string;
  record?: any;
}

export const FinancialRecordsApiService = {
  /**
   * Listar asientos del Libro Mayor (GET /api/v1/finance/financial-record)
   * Importante: el backend exige enviar page, perPage y limit como enteros positivos.
   */
  async getRecords(filters: ApiFinancialRecordFilter = {}): Promise<any> {
    const params = new URLSearchParams();
    if (filters.churchId) params.append("churchId", filters.churchId);
    if (filters.financialConceptId)
      params.append("financialConceptId", filters.financialConceptId);
    if (filters.availabilityAccountId)
      params.append("availabilityAccountId", filters.availabilityAccountId);
    if (filters.conceptType) params.append("conceptType", filters.conceptType);

    // Backend requires strict YYYY-MM-DD format without time/timezone
    const startDate = formatToApiDate(filters.startDate);
    const endDate = formatToApiDate(filters.endDate);
    if (startDate) params.append("startDate", startDate);
    if (endDate) params.append("endDate", endDate);

    const page = filters.page && filters.page > 0 ? filters.page : 1;
    const perPage =
      filters.perPage && filters.perPage > 0 ? filters.perPage : 50;

    params.append("page", String(page));
    params.append("perPage", String(perPage));

    const qs = params.toString();
    const endpoint = `/api/v1/finance/financial-record${qs ? `?${qs}` : ""}`;
    return gloriaApiFetch<any>(endpoint);
  },

  /**
   * Obtener detalle completo de un asiento financiero con su URL firmada de voucher
   * GET /api/v1/finance/financial-record/{financialRecordId}
   */
  async getRecordById(financialRecordId: string): Promise<any> {
    const encodedId = encodeURIComponent(financialRecordId);
    return gloriaApiFetch<any>(`/api/v1/finance/financial-record/${encodedId}`);
  },

  /**
   * Registrar nuevo asiento contable (POST /api/v1/finance/financial-record)
   * Soporta tanto JSON directo como FormData cuando se adjunta un archivo/comprobante (file)
   */
  async createRecord(
    payload: CreateFinancialRecordDto | FormData,
  ): Promise<CreateFinancialRecordResponse> {
    if (payload instanceof FormData) {
      return gloriaApiFetch<CreateFinancialRecordResponse>(
        "/api/v1/finance/financial-record",
        {
          method: "POST",
          body: payload,
        },
      );
    }

    return gloriaApiFetch<CreateFinancialRecordResponse>(
      "/api/v1/finance/financial-record",
      {
        method: "POST",
        body: JSON.stringify(payload),
      },
    );
  },

  /**
   * Cancelar/anular asiento contable (PATCH /api/v1/finance/financial-record/cancel/{financialRecordId})
   */
  async cancelRecord(financialRecordId: string): Promise<{ message?: string }> {
    return gloriaApiFetch<{ message?: string }>(
      `/api/v1/finance/financial-record/cancel/${financialRecordId}`,
      {
        method: "PATCH",
      },
    );
  },

  /**
   * Exportar asientos contables en CSV o PDF llamando al backend oficial
   * GET https://api.gloriafinance.com.br/api/v1/finance/financial-record/export?format=csv|pdf&...filters
   */
  async exportRecords(
    filters: ApiFinancialRecordFilter = {},
    format: "csv" | "pdf" = "csv",
  ): Promise<{ blob: Blob; fileName: string }> {
    const now = new Date();
    const defaultStart = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-01`;
    const defaultEnd = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;

    const startDate = formatToApiDate(filters.startDate) || defaultStart;
    const endDate = formatToApiDate(filters.endDate) || defaultEnd;
    const page = filters.page && filters.page > 0 ? filters.page : 1;
    const perPage =
      filters.perPage && filters.perPage > 0 ? filters.perPage : 20;
    const churchId = filters.churchId || "";

    // Build the query string respecting exact parameter structure expected by Gloria Finance backend
    const queryParts: string[] = [
      `perPage=${perPage}`,
      `page=${page}`,
      `startDate=${startDate}`,
      `endDate=${endDate}`,
      `churchId=${churchId}`,
    ];

    if (filters.financialConceptId && filters.financialConceptId !== "ALL") {
      queryParts.push(
        `financialConceptId=${encodeURIComponent(filters.financialConceptId)}`,
      );
    } else {
      queryParts.push("financialConceptId");
    }

    if (
      filters.availabilityAccountId &&
      filters.availabilityAccountId !== "ALL"
    ) {
      queryParts.push(
        `availabilityAccountId=${encodeURIComponent(filters.availabilityAccountId)}`,
      );
    } else {
      queryParts.push("availabilityAccountId");
    }

    if (filters.conceptType && (filters.conceptType as string) !== "ALL") {
      queryParts.push(`conceptType=${encodeURIComponent(filters.conceptType)}`);
    } else {
      queryParts.push("conceptType");
    }

    if (filters.referenceType) {
      queryParts.push(
        `referenceType=${encodeURIComponent(filters.referenceType)}`,
      );
    } else {
      queryParts.push("referenceType");
    }

    if (filters.referenceEntityId) {
      queryParts.push(
        `referenceEntityId=${encodeURIComponent(filters.referenceEntityId)}`,
      );
    } else {
      queryParts.push("referenceEntityId");
    }

    queryParts.push(`format=${format}`);
    const qs = queryParts.join("&");

    const token =
      useAuthStore.getState().token ||
      (typeof window !== "undefined"
        ? localStorage.getItem("gloria_auth_token") || ""
        : "");
    const headers: Record<string, string> = {
      Accept: format === "pdf" ? "application/pdf, */*" : "text/csv, */*",
    };
    if (token) {
      headers["Authorization"] = `Bearer ${token}`;
    }

    console.info(
      `[Gloria Export] Calling backend API for format=${format}:`,
      qs,
    );

    // Call backend API (resolves GLORIA_API_BASE_URL or fallback)
    const exportEndpoint = `/api/v1/finance/financial-record/export?${qs}`;
    let response: Response;
    try {
      response = await fetch(buildApiUrl(exportEndpoint), {
        method: "GET",
        headers,
      });
      if (!response.ok) {
        throw new Error(`Endpoint returned ${response.status}`);
      }
    } catch {
      response = await fetch(exportEndpoint, {
        method: "GET",
        headers,
      });
    }

    if (!response.ok) {
      throw new Error(
        `Error ${response.status} al exportar registros desde el backend de Gloria Finance`,
      );
    }

    // Extract filename from Content-Disposition header if available
    let fileName = `registros-financeiros-${Date.now()}.${format}`;
    const disposition = response.headers.get("content-disposition");
    if (disposition) {
      const match = disposition.match(/filename=["']?([^"';]+)["']?/i);
      if (match && match[1]) {
        fileName = match[1].trim();
      }
    }

    const blob = await response.blob();
    return { blob, fileName };
  },
};

/**
 * Triggers browser download of a Blob file
 */
export function downloadBlob(blob: Blob, fileName: string) {
  const url = window.URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = fileName;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  window.URL.revokeObjectURL(url);
}
