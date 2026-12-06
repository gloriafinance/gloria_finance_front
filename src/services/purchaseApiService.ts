import { useAuthStore } from '../store/useAuthStore';
import { gloriaApiFetch } from './dashboardApiService';
import { formatToApiDate } from '../lib/formatters';
import { SupplierType } from '../types/gloria';

export interface RegisterSupplierInput {
  churchId: string;
  type: SupplierType;
  dni: string;
  name: string;
  address: {
    street: string;
    number: string;
    city: string;
    state: string;
    zipCode: string;
  };
  phone: string;
  email?: string;
}

export interface RegisterSupplierResponse {
  message: string;
  supplier?: any;
  id?: string;
}

export interface PurchaseItemModel {
  name: string;
  price: number;
  quantity: number;
  total: number;
}

export interface PurchaseModel {
  purchaseId: string;
  description: string;
  purchaseDate: string;
  total: number;
  tax: number;
  invoice: string;
  costCenterId?: string;
  availabilityAccountId?: string;
  financialConceptId?: string;
  createdBy?: string;
  items: PurchaseItemModel[];
}

export interface PurchaseFilterParams {
  page?: number;
  perPage?: number;
  startDate?: string;
  endDate?: string;
  costCenter?: string;
  churchId?: string;
}

export interface PurchasePaginatedResponse {
  count: number;
  nextPag: number;
  results: PurchaseModel[];
}

export interface SaveCashPurchaseInput {
  financialConceptId: string;
  costCenterId: string;
  availabilityAccountId: string;
  purchaseDate: string; // YYYY-MM-DD
  description: string;
  total: number;
  tax: number;
  file?: File | null;
  items: Array<{
    name: string;
    price: number;
    quantity: number;
    total?: number;
  }>;
}

export interface SaveCreditPurchaseInput {
  supplierId: string;
  costCenterId?: string;
  purchaseDate: string; // YYYY-MM-DD
  description: string;
  total: number;
  tax: number;
  file?: File | null;
  taxDocument: {
    type: 'INVOICE' | 'RECEIPT' | 'CONTRACT' | 'OTHER' | string;
    number: string;
    date: string;
  };
  installments: Array<{
    amount: number;
    dueDate: string;
  }>;
  taxes?: Array<{
    taxType: string;
    percentage: number;
    amount?: number;
    status?: 'TAXED' | 'EXEMPT' | 'SUBSTITUTION' | 'NOT_APPLICABLE' | string;
  }>;
  items: Array<{
    name: string;
    price: number;
    quantity: number;
    total?: number;
  }>;
}

export interface OcrPurchaseResult {
  purchaseDate?: string;
  total?: number;
  tax?: number;
  description?: string;
  items?: Array<{
    name: string;
    price: number;
    quantity: number;
    total: number;
  }>;
}

export const PurchaseApiService = {
  /**
   * List purchases with remote pagination and filters
   * GET /api/v1/purchase
   */
  async getPurchases(
    filters: PurchaseFilterParams = {}
  ): Promise<PurchasePaginatedResponse> {
    const page = filters.page && filters.page > 0 ? filters.page : 1;
    const perPage = filters.perPage && filters.perPage > 0 ? filters.perPage : 20;

    const queryParts: string[] = [`page=${page}`, `perPage=${perPage}`];

    const startDate = formatToApiDate(filters.startDate);
    const endDate = formatToApiDate(filters.endDate);

    if (startDate) {
      queryParts.push(`startDate=${encodeURIComponent(startDate)}`);
    }
    if (endDate) {
      queryParts.push(`endDate=${encodeURIComponent(endDate)}`);
    }
    if (filters.costCenter && filters.costCenter !== 'ALL') {
      queryParts.push(`costCenter=${encodeURIComponent(filters.costCenter)}`);
    }
    if (filters.churchId) {
      queryParts.push(`churchId=${encodeURIComponent(filters.churchId)}`);
    }

    const qs = queryParts.join('&');
    const endpoint = `/api/v1/purchase?${qs}`;

    try {
      const response = await gloriaApiFetch<any>(endpoint, {
        method: 'GET',
      });

      // Handle Gloria Finance response formats:
      // { count: number, nextPag: number, results: [...] } or direct array
      if (response && Array.isArray(response.results)) {
        return {
          count: typeof response.count === 'number' ? response.count : response.results.length,
          nextPag: typeof response.nextPag === 'number' ? response.nextPag : 0,
          results: response.results.map((r: any) => ({
            purchaseId: r.purchaseId || r.id || r._id || '',
            description: r.description || '',
            purchaseDate: r.purchaseDate || '',
            total: typeof r.total === 'number' ? r.total : parseFloat(r.total) || 0,
            tax: typeof r.tax === 'number' ? r.tax : parseFloat(r.tax) || 0,
            invoice: r.invoice || '',
            costCenterId: r.costCenterId,
            availabilityAccountId: r.availabilityAccountId,
            financialConceptId: r.financialConceptId,
            createdBy: r.createdBy,
            items: Array.isArray(r.items)
              ? r.items.map((it: any) => ({
                  name: it.name || it.productName || '',
                  price: typeof it.price === 'number' ? it.price : parseFloat(it.price) || 0,
                  quantity: typeof it.quantity === 'number' ? it.quantity : parseInt(it.quantity, 10) || 1,
                  total: typeof it.total === 'number' ? it.total : parseFloat(it.total) || 0,
                }))
              : [],
          })),
        };
      }

      if (Array.isArray(response)) {
        return {
          count: response.length,
          nextPag: 0,
          results: response,
        };
      }

      return { count: 0, nextPag: 0, results: [] };
    } catch (err) {
      console.error('[PurchaseApiService] Error fetching purchases:', err);
      throw err;
    }
  },

  /**
   * Register a Cash Purchase
   * POST /api/v1/purchase (Multipart FormData)
   */
  async savePurchase(input: SaveCashPurchaseInput): Promise<{ message: string }> {
    const formData = new FormData();

    formData.append('financialConceptId', input.financialConceptId);
    formData.append('costCenterId', input.costCenterId);
    formData.append('availabilityAccountId', input.availabilityAccountId);
    formData.append('purchaseDate', input.purchaseDate.slice(0, 10));
    formData.append('description', input.description.trim());
    formData.append('total', input.total.toString());
    formData.append('tax', input.tax.toString());

    if (input.file) {
      formData.append('file', input.file);
    }

    // Append items formatted as items[0][name], items[0][price], items[0][quantity], items[0][total]
    // matching Purchase.validator.ts and Dart FormData
    input.items.forEach((item, index) => {
      formData.append(`items[${index}][name]`, item.name);
      formData.append(`items[${index}][price]`, item.price.toString());
      formData.append(`items[${index}][quantity]`, item.quantity.toString());
      formData.append(`items[${index}][total]`, (item.total ?? item.price * item.quantity).toString());
    });

    return gloriaApiFetch<{ message: string }>('/api/v1/purchase', {
      method: 'POST',
      body: formData,
    });
  },

  /**
   * Register a Credit Purchase
   * POST /api/v1/purchase/credit (Multipart FormData)
   */
  async saveCreditPurchase(input: SaveCreditPurchaseInput): Promise<{ message: string }> {
    const formData = new FormData();

    formData.append('supplierId', input.supplierId);
    if (input.costCenterId) {
      formData.append('costCenterId', input.costCenterId);
    }
    formData.append('purchaseDate', input.purchaseDate.slice(0, 10));
    formData.append('description', input.description.trim());
    formData.append('total', input.total.toString());
    formData.append('amountTotal', input.total.toString());
    formData.append('tax', input.tax.toString());

    if (input.file) {
      formData.append('file', input.file);
    }

    // taxDocument
    formData.append('taxDocument[type]', input.taxDocument.type);
    formData.append('taxDocument[number]', input.taxDocument.number || '');
    formData.append('taxDocument[date]', input.taxDocument.date);

    // installments
    input.installments.forEach((inst, index) => {
      formData.append(`installments[${index}][amount]`, inst.amount.toString());
      formData.append(`installments[${index}][dueDate]`, inst.dueDate);
    });

    // taxes
    if (input.taxes && input.taxes.length > 0) {
      input.taxes.forEach((tax, index) => {
        formData.append(`taxes[${index}][taxType]`, tax.taxType);
        formData.append(`taxes[${index}][percentage]`, tax.percentage.toString());
        if (tax.amount !== undefined) {
          formData.append(`taxes[${index}][amount]`, tax.amount.toString());
        }
        if (tax.status) {
          formData.append(`taxes[${index}][status]`, tax.status);
        }
      });
    }

    // items
    input.items.forEach((item, index) => {
      formData.append(`items[${index}][name]`, item.name);
      formData.append(`items[${index}][price]`, item.price.toString());
      formData.append(`items[${index}][quantity]`, item.quantity.toString());
      formData.append(`items[${index}][total]`, (item.total ?? item.price * item.quantity).toString());
    });

    return gloriaApiFetch<{ message: string }>('/api/v1/purchase/credit', {
      method: 'POST',
      body: formData,
    });
  },

  /**
   * PDF OCR Auto-reader
   * POST /api/v1/purchase/pdf-read (Multipart FormData)
   */
  async readPurchasePdf(file: File): Promise<OcrPurchaseResult> {
    const formData = new FormData();
    formData.append('file', file);

    return gloriaApiFetch<OcrPurchaseResult>('/api/v1/purchase/pdf-read', {
      method: 'POST',
      body: formData,
    });
  },

  /**
   * Register a new supplier in the Gloria Finance API
   * POST /api/v1/account-payable/supplier
   */
  async registerSupplier(input: RegisterSupplierInput): Promise<RegisterSupplierResponse> {
    const payload = {
      churchId: input.churchId,
      type: input.type,
      dni: input.dni.trim(),
      name: input.name.trim(),
      address: {
        street: input.address.street.trim(),
        number: input.address.number.trim(),
        city: input.address.city.trim(),
        state: input.address.state.trim(),
        zipCode: input.address.zipCode.trim(),
      },
      phone: input.phone.trim(),
      ...(input.email?.trim() ? { email: input.email.trim() } : {}),
    };

    return gloriaApiFetch<RegisterSupplierResponse>('/api/v1/account-payable/supplier', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },

  /**
   * List church suppliers
   * GET /api/v1/account-payable/supplier
   */
  async listSuppliers(): Promise<any[]> {
    const raw = await gloriaApiFetch<any>('/api/v1/account-payable/supplier', {
      method: 'GET',
    });

    if (Array.isArray(raw)) {
      return raw;
    }
    if (raw && Array.isArray(raw.results)) {
      return raw.results;
    }
    if (raw && Array.isArray(raw.data)) {
      return raw.data;
    }
    if (raw && Array.isArray(raw.suppliers)) {
      return raw.suppliers;
    }
    return [];
  },
};
