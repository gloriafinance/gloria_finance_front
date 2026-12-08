export interface ChurchTenant {
  id: string;
  name: string;
  legalName?: string;
  taxId?: string; // RUT / CNPJ
  city: string;
  address?: string;
  phone?: string;
  email?: string;
  pastorName: string;
  denomination?: string;
  doctrinalBasis?: string;
  currency: string;
  symbolFormatMoney?: string;
  lang?: string;
  country?: string;
  asaasConnect?: boolean;
  logoUrl?: string;
}

export interface GloriaSessionChurch {
  churchId: string;
  name: string;
  lang: string;
  country: string;
  address?: string;
  phone?: string;
  email?: string;
  pastorName?: string;
  symbolFormatMoney: string;
  asaasConnect: boolean;
  timezone?: string;
}

export interface GloriaLoginResponse {
  name: string;
  email: string;
  createdAt: string;
  isActive: boolean;
  userId: string;
  memberId: string;
  lastLogin: string | null;
  policies: Record<string, any>;
  isSuperUser: boolean;
  church: GloriaSessionChurch;
  roles: string[];
  token: string;
  refreshToken: string;
  asaasConnect: boolean;
  isTelegramBotConnected?: boolean;
}

export interface GloriaSessionState {
  token: string | null;
  refreshToken: string | null;
  userId: string | null;
  memberId: string | null;
  isSuperUser: boolean;
  roles: string[];
  policies: Record<string, any>;
  asaasConnect: boolean;
  isTelegramBotConnected: boolean;
  rawResponse?: GloriaLoginResponse | null;
}


export interface BankAccount {
  symbol?: string;
  accountType?: 'BANK' | 'CASH' | 'WALLET' | 'INVESTMENT' | string;
  id: string;
  name: string;
  bank: string;
  accountNumber: string;
  balance: number;
  type: 'checking' | 'cash' | 'savings';
  color: string;
  agency?: string;
  active?: boolean;
}

export interface FinancialConcept {
  id: string;
  name: string;
  description: string;
  code: string;
  pix?: FinancialConceptPix | null;
  type: 'INCOME' | 'OUTGO' | 'PURCHASE' | 'REVERSAL' | 'TRANSFER';
  statementCategory: 'REVENUE' | 'OPEX' | 'CAPEX' | 'COGS' | 'MINISTRY_TRANSFERS' | 'OTHER';
  costCenterId?: string;
  affectsCashFlow: boolean;
  affectsResult: boolean;
  affectsBalance?: boolean;
  isOperational: boolean;
  active: boolean;
}

export interface FinancialConceptPix {
  pixQrCodeId?: string;
  copyPaste?: string;
  encodedImage?: string;
}

export enum ConceptType {
  INCOME = 'INCOME',
  OUTGO = 'OUTGO',
  PURCHASE = 'PURCHASE',
  REVERSAL = 'REVERSAL',
}

export enum StatementCategory {
  REVENUE = 'REVENUE',
  COGS = 'COGS',
  OPEX = 'OPEX',
  MINISTRY_TRANSFERS = 'MINISTRY_TRANSFERS',
  CAPEX = 'CAPEX',
  OTHER = 'OTHER',
}

export type FilterFinancialConceptRequest = {
  type?: ConceptType;
  statementCategory?: StatementCategory;
};

export interface SaveFinancialConceptRequest {
  name: string;
  description: string;
  type: ConceptType;
  statementCategory: StatementCategory;
  active: boolean;
  churchId: string;
  financialConceptId?: string;
  affectsCashFlow: boolean;
  affectsResult: boolean;
  affectsBalance: boolean;
  isOperational: boolean;
}

export interface CostCenter {
  id: string;
  name: string;
  code: string;
  leader: string;
  category?: 'MINISTRIES' | 'OPERATIONS' | 'ESPECIAL_PROJECT' | string;
  budget: number;
  spent: number;
  description: string;
  active: boolean;
}

export interface ApiCostCenterResponsible {
  memberId?: string;
  name?: string;
  email?: string;
  phone?: string;
}

/**
 * Categorías de centro de costo del producto, compartidas por el alta y la
 * edición. La documentación del endpoint POST/PUT declara un enum más corto
 * (OPERATIONS, MINISTRIES, ESPECIAL_PROJECT); se conserva el catálogo completo
 * hasta confirmar el contrato definitivo con el backend.
 */
export type ApiCostCenterCategory =
  | 'ADMINISTRATION'
  | 'OPERATIONS'
  | 'MINISTRIES'
  | 'INFRASTRUCTURE'
  | 'MISSIONS_EVANGELISM'
  | 'SOCIAL_ACTION'
  | 'EVENTS'
  | 'ESPECIAL_PROJECT'
  | 'COMMUNICATION_TECHNOLOGY';

export interface ApiCostCenter {
  costCenterId: string;
  active: boolean;
  name: string;
  description?: string;
  responsible?: ApiCostCenterResponsible | null;
  churchId: string;
  /** Puede contener valores legados fuera del enum vigente de la API. */
  category?: string;
  createdAt?: string;
}

export interface ApiCostCenterOption extends ApiCostCenter {
  id: string;
}

export interface UpdateApiCostCenterRequest extends ApiCostCenter {
  responsible: ApiCostCenterResponsible | null;
}

/**
 * Contrato POST /api/v1/finance/configuration/cost-center
 * Nota: el alta exige `responsibleMemberId` (ID de miembro), mientras que la
 * actualización (PUT) recibe el objeto `responsible` anidado.
 */
export interface CreateApiCostCenterRequest {
  costCenterId: string;
  active: boolean;
  name: string;
  churchId: string;
  responsibleMemberId: string;
  category: ApiCostCenterCategory;
  description?: string;
}

export interface FinancialMonth {
  id: string;
  year: number;
  month: number;
  monthName: string;
  status: 'OPEN' | 'CLOSED';
  totalIncome: number;
  totalExpense: number;
  closedAt?: string;
  closedBy?: string;
}

export interface RbacPermission {
  id: string;
  module: 'finances' | 'accounts' | 'purchases' | 'patrimony' | 'members' | 'reports' | 'settings';
  action: string;
  label: string;
  isCritical?: boolean;
  granted: boolean;
}

export interface RbacRole {
  id: string;
  name: string;
  description: string;
  isSystem: boolean;
  permissions: RbacPermission[];
}

export interface WhatsAppConfig {
  metaAppId: string;
  metaConfigId: string;
  senderPhone: string;
  enabled: boolean;
  sendTitheReceipt: boolean;
  sendScheduleReminder: boolean;
  sendEventInvite: boolean;
}

export interface FinancialRecord {
  id: string;
  type: 'income' | 'expense' | 'transfer' | 'reversal';
  concept: string;
  category:
    | 'tithes'
    | 'offerings'
    | 'donations'
    | 'operational'
    | 'ministries'
    | 'maintenance'
    | 'payroll'
    | 'services'
    | 'transfer';
  amount: number;
  date: string;
  accountId: string;
  accountName?: string;
  accountSymbol?: string;
  accountType?: string;
  costCenterId?: string;
  costCenterName?: string;
  financialConceptId?: string;
  financialConceptName?: string;
  tag?: string;
  description?: string;
  statementCategory?: 'REVENUE' | 'OPEX' | 'CAPEX' | 'COGS' | 'MINISTRY_TRANSFERS' | 'OTHER';
  referenceType?: string;
  referenceId?: string;
  ministryId?: string;
  memberName?: string;
  paymentMethod: 'cash' | 'pix' | 'transfer' | 'card' | 'check';
  status: 'confirmed' | 'pending' | 'canceled';
  notes?: string;
  hasAttachment?: boolean;
  voucher?: string;
  voucherName?: string;
  voucherType?: string;
  voucherSize?: string;
  voucherRef?: string;
}

export interface Member {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: 'pastor' | 'leader' | 'treasurer' | 'member' | string;
  ministry: string;
  memberSince: string;
  status: 'active' | 'inactive';
  totalContributed: number;
  avatarUrl?: string;
}

export interface Installment {
  id: string;
  sequence: number;
  dueDate: string;
  amount: number;
  amountPaid?: number;
  amountPending?: number;
  status: 'pending' | 'paid' | 'partial';
  paymentDate?: string;
  transactionId?: string;
}

export type AccountsPayablePaymentMode = 'single' | 'automatic' | 'manual';
export type AccountsPayableDocumentType = 'invoice' | 'receipt' | 'contract' | 'other';
export type AccountsPayableTaxStatus = 'exempt' | 'taxed' | 'substitution' | 'notApplicable';

export interface AccountsPayableDocument {
  type: AccountsPayableDocumentType;
  number: string;
  issueDate?: string;
}

export interface AccountPayable {
  id: string;
  description: string;
  supplier: string;
  supplierId?: string;
  amount: number;
  amountPaid?: number;
  amountPending?: number;
  dueDate: string;
  status: 'pending' | 'partial' | 'paid' | 'overdue';
  category: string;
  ministryId: string;
  costCenterId?: string;
  financialConceptId?: string;
  paymentMode?: AccountsPayablePaymentMode;
  document?: AccountsPayableDocument;
  taxStatus?: AccountsPayableTaxStatus;
  taxAmount?: number;
  installments?: Installment[];
  invoiceFileName?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface AccountReceivable {
  id: string;
  description: string;
  source: string;
  amount: number;
  dueDate: string;
  status: 'pending' | 'received' | 'overdue';
}

export interface PatrimonyItem {
  id: string;
  code: string;
  name: string;
  category: 'sound_multimedia' | 'instruments' | 'furniture' | 'real_estate' | 'computers';
  acquisitionDate: string;
  acquisitionValue: number;
  currentValue: number;
  location: string;
  condition: 'excellent' | 'good' | 'needs_repair' | 'damaged';
  responsiblePerson: string;
}

export type SupplierType =
  | 'SUPPLIER'
  | 'TECHNOLOGY_PROVIDER'
  | 'FINANCIAL_PROVIDER'
  | 'LOGISTICS_PROVIDER'
  | 'CONSULTING_PROVIDER'
  | 'MAINTENANCE_PROVIDER'
  | 'INDIVIDUAL';

export interface SupplierAddress {
  street: string;
  number: string;
  city: string;
  state: string;
  zipCode: string;
}

export interface Supplier {
  id: string;
  name: string;
  dni: string;
  type: SupplierType;
  phone: string;
  email?: string;
  address?: SupplierAddress;
  createdAt?: string;
}

export interface PurchaseItem {
  id: string;
  product: string;
  priceUnit: number;
  quantity: number;
  total: number;
}

export interface PurchaseOrder {
  id: string;
  orderNumber: string;
  supplier: string;
  supplierId?: string;
  requestedBy: string;
  description: string;
  amount: number;
  requestDate: string;
  status: 'requested' | 'approved' | 'rejected' | 'completed';
  ministryId: string;
  // Gloria Finance ERP Extended Fields:
  registerType?: 'cash' | 'credit';
  costCenterId?: string;
  financialConceptId?: string;
  availabilityAccountId?: string;
  tax?: number;
  documentType?: 'invoice' | 'receipt' | 'ticket';
  documentNumber?: string;
  dueDate?: string;
  installments?: number;
  items?: PurchaseItem[];
  invoiceUrl?: string;
  invoiceFileName?: string;
}
