import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import {
  ChurchTenant,
  BankAccount,
  FinancialRecord,
  Member,
  AccountPayable,
  AccountReceivable,
  PatrimonyItem,
  PurchaseOrder,
  Supplier,
  FinancialConcept,
  CostCenter,
  FinancialMonth,
  RbacRole,
  RbacPermission,
  WhatsAppConfig,
} from '../types/gloria';
import {
  INITIAL_CHURCH,
  INITIAL_ACCOUNTS,
  INITIAL_MEMBERS,
  INITIAL_RECORDS,
  INITIAL_PAYABLES,
  INITIAL_RECEIVABLES,
  INITIAL_PATRIMONY,
  INITIAL_PURCHASES,
  INITIAL_SUPPLIERS,
  INITIAL_CONCEPTS,
  INITIAL_COST_CENTERS,
  INITIAL_FINANCIAL_MONTHS,
  INITIAL_ROLES,
  INITIAL_WHATSAPP_CONFIG,
  DEFAULT_PERMISSIONS,
} from '../services/gloriaStore';

export interface GloriaStoreState {
  // Domain Data
  church: ChurchTenant;
  accounts: BankAccount[];
  records: FinancialRecord[];
  members: Member[];
  payables: AccountPayable[];
  receivables: AccountReceivable[];
  patrimony: PatrimonyItem[];
  purchases: PurchaseOrder[];
  suppliers: Supplier[];

  // Settings & Configuration
  concepts: FinancialConcept[];
  costCenters: CostCenter[];
  financialMonths: FinancialMonth[];
  roles: RbacRole[];
  whatsappConfig: WhatsAppConfig;

  // Auth & Session (Maintained for backward-compat delegation)
  currentUser: {
    name: string;
    email: string;
    role: string;
    roleTitle: string;
    avatarInitials: string;
    userId?: string;
    memberId?: string;
  };
  isAuthenticated: boolean;
  loginUser: (user: {
    name: string;
    email: string;
    role: string;
    roleTitle: string;
    avatarInitials: string;
    userId?: string;
    memberId?: string;
  }) => void;
  logoutUser: () => void;

  // Theme & Appearance
  isDarkMode: boolean;
  toggleDarkMode: () => void;
  setDarkMode: (enabled: boolean) => void;

  // Global UI & Modal States
  isSidebarCollapsed: boolean;
  toggleSidebar: () => void;
  setSidebarCollapsed: (collapsed: boolean) => void;
  isAddRecordOpen: boolean;
  isAssistantOpen: boolean;
  assistantInitialQuery: string | null;
  selectedMemberForRecord: Member | null;

  // Domain Actions
  saveRecord: (newRec: Omit<FinancialRecord, 'id' | 'status'>) => void;
  cancelRecord: (id: string) => void;
  payBill: (
    payableIdOrParams:
      | string
      | {
          payableId: string;
          amount?: number;
          accountId?: string;
          costCenterId?: string;
          paymentMethod?: 'transfer' | 'cash' | 'pix' | 'card' | 'check';
          paymentDate?: string;
          installmentIds?: string[];
          voucherName?: string;
        }
  ) => void;
  receivePayment: (id: string) => void;
  addPayable: (item: Omit<AccountPayable, 'id' | 'status'>) => void;
  addPurchaseOrder: (
    order: Omit<PurchaseOrder, 'id' | 'orderNumber' | 'status' | 'requestDate'>
  ) => void;
  approvePurchaseOrder: (id: string) => void;
  rejectPurchaseOrder: (id: string) => void;
  addSupplier: (supplier: Omit<Supplier, 'id' | 'createdAt'>) => void;
  addMember: (member: Omit<Member, 'id' | 'totalContributed'>) => void;
  updateMember: (id: string, updated: Partial<Member>) => void;
  addPatrimonyItem: (item: Omit<PatrimonyItem, 'id' | 'code'> & { code?: string }) => void;
  updatePatrimonyItem: (id: string, updated: Partial<PatrimonyItem>) => void;
  updateChurch: (churchData: Partial<ChurchTenant>) => void;
  updateWhatsAppConfig: (config: Partial<WhatsAppConfig>) => void;
  updateMonthStatus: (monthId: string, status: 'OPEN' | 'CLOSED') => void;
  addConcept: (concept: Omit<FinancialConcept, 'id'>) => void;
  addCostCenter: (costCenter: Omit<CostCenter, 'id'>) => void;
  addAccount: (account: Omit<BankAccount, 'id'>) => void;
  updateRolePermissions: (roleId: string, permId: string, granted: boolean) => void;
  toggleAllPermissionsInModule: (roleId: string, module: string, granted: boolean) => void;
  createRole: (role: { name: string; description: string; baseRoleId?: string }) => void;
  updateRole: (id: string, updated: Partial<RbacRole>) => void;
  deleteRole: (id: string) => boolean;
  duplicateRole: (id: string, newName: string) => void;

  // UI Modal Actions
  openAddRecord: (member?: Member) => void;
  closeAddRecord: () => void;
  openAssistant: (initialQuery?: string) => void;
  closeAssistant: () => void;
  resetToDefaults: () => void;
}

export const useGloriaStore = create<GloriaStoreState>()(
  persist(
    (set, get) => ({
      // Initial States
      church: INITIAL_CHURCH,
      accounts: INITIAL_ACCOUNTS,
      records: INITIAL_RECORDS,
      members: INITIAL_MEMBERS,
      payables: INITIAL_PAYABLES,
      receivables: INITIAL_RECEIVABLES,
      patrimony: INITIAL_PATRIMONY,
      purchases: INITIAL_PURCHASES,
      suppliers: INITIAL_SUPPLIERS,
      concepts: INITIAL_CONCEPTS,
      costCenters: INITIAL_COST_CENTERS,
      financialMonths: INITIAL_FINANCIAL_MONTHS,
      roles: INITIAL_ROLES,
      whatsappConfig: INITIAL_WHATSAPP_CONFIG,

      // Auth & Session (Delegates to useAuthStore)
      currentUser: {
        name: 'Pr. Ángel Bejarano',
        email: 'contacto@graciaypaz.cl',
        role: 'admin',
        roleTitle: 'Pastor Presidente / Super Admin',
        avatarInitials: 'AB',
      },
      isAuthenticated: true,

      // Theme & Appearance
      isDarkMode: false,
      toggleDarkMode: () => {
        set((state) => {
          const next = !state.isDarkMode;
          if (typeof document !== 'undefined') {
            document.documentElement.classList.toggle('dark', next);
          }
          return { isDarkMode: next };
        });
      },
      setDarkMode: (enabled) => {
        if (typeof document !== 'undefined') {
          document.documentElement.classList.toggle('dark', enabled);
        }
        set({ isDarkMode: enabled });
      },

      loginUser: (user) => {
        set({
          currentUser: user,
          isAuthenticated: true,
        });
      },
      logoutUser: () => {
        set({
          isAuthenticated: false,
        });
      },

      // UI States
      isSidebarCollapsed: true,
      toggleSidebar: () =>
        set((state) => ({ isSidebarCollapsed: !state.isSidebarCollapsed })),
      setSidebarCollapsed: (collapsed: boolean) =>
        set({ isSidebarCollapsed: collapsed }),
      isAddRecordOpen: false,
      isAssistantOpen: false,
      assistantInitialQuery: null,
      selectedMemberForRecord: null,

      // UI Actions
      openAddRecord: (member?: Member) => {
        set({
          selectedMemberForRecord: member || null,
          isAddRecordOpen: true,
        });
      },
      closeAddRecord: () => {
        set({
          isAddRecordOpen: false,
          selectedMemberForRecord: null,
        });
      },
      openAssistant: (initialQuery?: string) => {
        set({
          isAssistantOpen: true,
          assistantInitialQuery: initialQuery || null,
        });
      },
      closeAssistant: () => {
        set({
          isAssistantOpen: false,
          assistantInitialQuery: null,
        });
      },

      // Domain Actions: Save Record
      saveRecord: (newRec: Omit<FinancialRecord, 'id' | 'status'>) => {
        const recordId = `rec-${Date.now()}`;
        const fullRecord: FinancialRecord = {
          ...newRec,
          id: recordId,
          status: 'confirmed',
        };

        set((state) => {
          // Update bank account balance
          const updatedAccounts = state.accounts.map((acc) => {
            if (acc.id === newRec.accountId) {
              const delta = newRec.type === 'income' ? newRec.amount : -newRec.amount;
              return { ...acc, balance: acc.balance + delta };
            }
            return acc;
          });

          // Update member contributions if linked
          let updatedMembers = state.members;
          if (newRec.memberName && newRec.type === 'income') {
            updatedMembers = state.members.map((m) => {
              if (m.name.toLowerCase() === newRec.memberName?.toLowerCase()) {
                return { ...m, totalContributed: m.totalContributed + newRec.amount };
              }
              return m;
            });
          }

          return {
            records: [fullRecord, ...state.records],
            accounts: updatedAccounts,
            members: updatedMembers,
          };
        });
      },

      // Cancel Record
      cancelRecord: (id: string) => {
        const state = get();
        const record = state.records.find((r) => r.id === id);
        if (!record || record.status === 'canceled') return;

        set((curr) => {
          // Revert account balance
          const updatedAccounts = curr.accounts.map((acc) => {
            if (acc.id === record.accountId) {
              const delta = record.type === 'income' ? -record.amount : record.amount;
              return { ...acc, balance: acc.balance + delta };
            }
            return acc;
          });

          // Mark record canceled
          const updatedRecords = curr.records.map((r) =>
            r.id === id ? { ...r, status: 'canceled' as const } : r
          );

          return {
            records: updatedRecords,
            accounts: updatedAccounts,
          };
        });
      },

      // Pay Bill / Account Payable
      payBill: (payableIdOrParams) => {
        const isParamObj = typeof payableIdOrParams === 'object';
        const payableId = isParamObj ? payableIdOrParams.payableId : payableIdOrParams;
        const state = get();
        const payable = state.payables.find((p) => p.id === payableId);
        if (!payable || payable.status === 'paid') return;

        const chosenAccount =
          isParamObj && payableIdOrParams.accountId
            ? state.accounts.find((a) => a.id === payableIdOrParams.accountId) ||
              state.accounts[1] ||
              state.accounts[0]
            : state.accounts[1] || state.accounts[0];

        const currentPending =
          payable.amountPending !== undefined ? payable.amountPending : payable.amount;
        const payAmount =
          isParamObj && payableIdOrParams.amount ? payableIdOrParams.amount : currentPending;
        const currentPaid = payable.amountPaid || 0;
        const newAmountPaid = currentPaid + payAmount;
        const newAmountPending = Math.max(0, payable.amount - newAmountPaid);
        const newStatus =
          newAmountPending <= 0 ? ('paid' as const) : ('partial' as const);

        const paymentDate =
          (isParamObj && payableIdOrParams.paymentDate) ||
          new Date().toISOString().slice(0, 10);

        // Update installments if present
        let updatedInstallments = payable.installments;
        if (payable.installments && payable.installments.length > 0) {
          const selectedIds =
            isParamObj && payableIdOrParams.installmentIds
              ? payableIdOrParams.installmentIds
              : [];
          let remainingToApply = payAmount;

          updatedInstallments = payable.installments.map((inst) => {
            if (selectedIds.length > 0) {
              if (selectedIds.includes(inst.id)) {
                return {
                  ...inst,
                  status: 'paid' as const,
                  amountPaid: inst.amount,
                  amountPending: 0,
                  paymentDate,
                };
              }
              return inst;
            } else {
              // Sequentially pay pending installments
              if (inst.status !== 'paid' && remainingToApply > 0) {
                const instPending =
                  inst.amountPending !== undefined ? inst.amountPending : inst.amount;
                if (remainingToApply >= instPending) {
                  remainingToApply -= instPending;
                  return {
                    ...inst,
                    status: 'paid' as const,
                    amountPaid: inst.amount,
                    amountPending: 0,
                    paymentDate,
                  };
                } else {
                  const instPaid = (inst.amountPaid || 0) + remainingToApply;
                  const instPend = inst.amount - instPaid;
                  remainingToApply = 0;
                  return {
                    ...inst,
                    status: 'partial' as const,
                    amountPaid: instPaid,
                    amountPending: instPend,
                    paymentDate,
                  };
                }
              }
              return inst;
            }
          });
        }

        set((curr) => {
          const updatedPayables = curr.payables.map((p) =>
            p.id === payableId
              ? {
                  ...p,
                  amountPaid: newAmountPaid,
                  amountPending: newAmountPending,
                  status: newStatus,
                  installments: updatedInstallments,
                  updatedAt: new Date().toISOString().slice(0, 10),
                }
              : p
          );

          return { payables: updatedPayables };
        });

        // Record expense transaction in church ledger & deduct balance
        get().saveRecord({
          type: 'expense',
          concept: `Pago de factura: ${payable.description} (${payable.supplier})`,
          category: 'operational',
          amount: payAmount,
          date: paymentDate,
          accountId: chosenAccount.id,
          costCenterId: (isParamObj && payableIdOrParams.costCenterId) || payable.costCenterId,
          ministryId: payable.ministryId,
          paymentMethod: (isParamObj && payableIdOrParams.paymentMethod) || 'transfer',
          notes: `Liquidación de cuenta por pagar ID: ${payable.id}${
            isParamObj && payableIdOrParams.installmentIds?.length
              ? ` (Cuotas liquidadas: ${payableIdOrParams.installmentIds.length})`
              : ''
          }`,
          hasAttachment: !!(isParamObj && payableIdOrParams.voucherName),
          voucherName: isParamObj ? payableIdOrParams.voucherName : undefined,
        });
      },

      // Receive Payment (Account Receivable)
      receivePayment: (id: string) => {
        const state = get();
        const receivable = state.receivables.find((r) => r.id === id);
        if (!receivable || receivable.status === 'received') return;

        set((curr) => ({
          receivables: curr.receivables.map((r) =>
            r.id === id ? { ...r, status: 'received' as const } : r
          ),
        }));

        get().saveRecord({
          type: 'income',
          concept: `Aporte comprometido: ${receivable.description}`,
          category: 'donations',
          amount: receivable.amount,
          date: new Date().toISOString().slice(0, 10),
          accountId: 'acc-2', // Banco Santander default
          memberName: receivable.source,
          paymentMethod: 'transfer',
          notes: `Liquidación de compromiso por cobrar ID: ${receivable.id}`,
        });
      },

      // Add Account Payable
      addPayable: (item) => {
        const totalAmount = item.amount;
        const installments =
          item.installments && item.installments.length > 0
            ? item.installments
            : [
                {
                  id: `inst-${Date.now()}-1`,
                  sequence: 1,
                  dueDate: item.dueDate,
                  amount: totalAmount,
                  amountPaid: 0,
                  amountPending: totalAmount,
                  status: 'pending' as const,
                },
              ];

        const newPay: AccountPayable = {
          ...item,
          id: `pay-${Date.now()}`,
          amountPaid: 0,
          amountPending: totalAmount,
          status: 'pending',
          installments,
          createdAt: new Date().toISOString().slice(0, 10),
        };

        set((state) => ({
          payables: [newPay, ...state.payables],
        }));
      },

      // Purchase Orders
      addPurchaseOrder: (orderData) => {
        const newOrder: PurchaseOrder = {
          ...orderData,
          id: `po-${Date.now()}`,
          orderNumber: `OC-${new Date().getFullYear()}-${Math.floor(
            100 + Math.random() * 900
          )}`,
          status: 'requested',
          requestDate: new Date().toISOString().slice(0, 10),
        };

        set((state) => ({
          purchases: [newOrder, ...state.purchases],
        }));
      },

      approvePurchaseOrder: (id: string) => {
        set((state) => ({
          purchases: state.purchases.map((p) =>
            p.id === id
              ? {
                  ...p,
                  status: 'approved' as const,
                  approvedBy: state.church.pastorName,
                  approvalDate: new Date().toISOString().slice(0, 10),
                }
              : p
          ),
        }));
      },

      rejectPurchaseOrder: (id: string) => {
        set((state) => ({
          purchases: state.purchases.map((p) =>
            p.id === id ? { ...p, status: 'rejected' as const } : p
          ),
        }));
      },

      // Suppliers
      addSupplier: (supplierData) => {
        const newSupplier: Supplier = {
          ...supplierData,
          id: `sup-${Date.now()}`,
          createdAt: new Date().toISOString().slice(0, 10),
        };
        set((state) => ({
          suppliers: [newSupplier, ...state.suppliers],
        }));
      },

      // Members
      addMember: (memberData) => {
        const newMember: Member = {
          ...memberData,
          id: `mem-${Date.now()}`,
          totalContributed: 0,
        };
        set((state) => ({
          members: [newMember, ...state.members],
        }));
      },

      updateMember: (id: string, updated: Partial<Member>) => {
        set((state) => ({
          members: state.members.map((m) =>
            m.id === id ? { ...m, ...updated } : m
          ),
        }));
      },

      // Patrimony
      addPatrimonyItem: (item) => {
        const newItem: PatrimonyItem = {
          ...item,
          id: `pat-${Date.now()}`,
          code:
            item.code ||
            `PAT-${new Date().getFullYear()}-${Math.floor(
              100 + Math.random() * 900
            )}`,
        };
        set((state) => ({
          patrimony: [newItem, ...state.patrimony],
        }));
      },

      updatePatrimonyItem: (id: string, updated: Partial<PatrimonyItem>) => {
        set((state) => ({
          patrimony: state.patrimony.map((p) =>
            p.id === id ? { ...p, ...updated } : p
          ),
        }));
      },

      // Church info
      updateChurch: (churchData) => {
        set((state) => ({
          church: { ...state.church, ...churchData },
        }));
      },

      // WhatsApp configuration
      updateWhatsAppConfig: (config) => {
        set((state) => ({
          whatsappConfig: { ...state.whatsappConfig, ...config },
        }));
      },

      // Month status
      updateMonthStatus: (monthId: string, status: 'OPEN' | 'CLOSED') => {
        set((state) => ({
          financialMonths: state.financialMonths.map((m) =>
            m.id === monthId
              ? {
                  ...m,
                  status,
                  closedAt: status === 'CLOSED' ? new Date().toISOString() : undefined,
                  closedBy: status === 'CLOSED' ? state.church.pastorName : undefined,
                }
              : m
          ),
        }));
      },

      // Concept, Cost Center, Account
      addConcept: (concept) => {
        const newConcept: FinancialConcept = {
          ...concept,
          id: `fc-${Date.now()}`,
        };
        set((state) => ({
          concepts: [...state.concepts, newConcept],
        }));
      },

      addCostCenter: (costCenter) => {
        const newCc: CostCenter = {
          ...costCenter,
          id: `cc-${Date.now()}`,
        };
        set((state) => ({
          costCenters: [...state.costCenters, newCc],
        }));
      },

      addAccount: (account) => {
        const newAcc: BankAccount = {
          ...account,
          id: `acc-${Date.now()}`,
        };
        set((state) => ({
          accounts: [...state.accounts, newAcc],
        }));
      },

      updateRolePermissions: (roleId, permId, granted) => {
        set((state) => ({
          roles: state.roles.map((r) => {
            if (r.id !== roleId) return r;
            return {
              ...r,
              permissions: r.permissions.map((p) =>
                p.id === permId ? { ...p, granted } : p
              ),
            };
          }),
        }));
      },

      toggleAllPermissionsInModule: (roleId, module, granted) => {
        set((state) => ({
          roles: state.roles.map((r) => {
            if (r.id !== roleId) return r;
            return {
              ...r,
              permissions: r.permissions.map((p) =>
                p.module === module ? { ...p, granted } : p
              ),
            };
          }),
        }));
      },

      createRole: ({ name, description, baseRoleId }) => {
        const state = get();
        const baseRole = baseRoleId
          ? state.roles.find((r) => r.id === baseRoleId)
          : null;

        const newPermissions: RbacPermission[] = DEFAULT_PERMISSIONS.map((sysPerm) => {
          const basePerm = baseRole?.permissions.find((p) => p.id === sysPerm.id);
          return {
            ...sysPerm,
            granted: basePerm ? basePerm.granted : false,
          };
        });

        const newRole: RbacRole = {
          id: `role-${Date.now()}`,
          name: name.trim(),
          description: description.trim(),
          isSystem: false,
          permissions: newPermissions,
        };

        set((s) => ({
          roles: [...s.roles, newRole],
        }));
      },

      updateRole: (id, updated) => {
        set((state) => ({
          roles: state.roles.map((r) => (r.id === id ? { ...r, ...updated } : r)),
        }));
      },

      deleteRole: (id) => {
        const role = get().roles.find((r) => r.id === id);
        if (!role || role.isSystem) return false;

        set((s) => ({
          roles: s.roles.filter((r) => r.id !== id),
        }));
        return true;
      },

      duplicateRole: (id, newName) => {
        const roleToClone = get().roles.find((r) => r.id === id);
        if (!roleToClone) return;

        const clonedRole: RbacRole = {
          id: `role-${Date.now()}`,
          name: newName.trim(),
          description: roleToClone.description,
          isSystem: false,
          permissions: roleToClone.permissions.map((p) => ({ ...p })),
        };

        set((s) => ({
          roles: [...s.roles, clonedRole],
        }));
      },

      resetToDefaults: () => {
        set({
          church: INITIAL_CHURCH,
          accounts: INITIAL_ACCOUNTS,
          records: INITIAL_RECORDS,
          members: INITIAL_MEMBERS,
          payables: INITIAL_PAYABLES,
          receivables: INITIAL_RECEIVABLES,
          patrimony: INITIAL_PATRIMONY,
              purchases: INITIAL_PURCHASES,
          suppliers: INITIAL_SUPPLIERS,
          concepts: INITIAL_CONCEPTS,
          costCenters: INITIAL_COST_CENTERS,
          financialMonths: INITIAL_FINANCIAL_MONTHS,
          roles: INITIAL_ROLES,
          whatsappConfig: INITIAL_WHATSAPP_CONFIG,
        });
      },
    }),
    {
      name: 'gloria-finance-erp-store',
      // Ignore the sidebar value saved by older versions so each session starts collapsed.
      merge: (persisted, current) => ({ ...current, ...(persisted as Partial<GloriaStoreState>), isSidebarCollapsed: true }),
      // Only persist data slices, avoiding stale modal states
      partialize: (state) => ({
        church: state.church,
        accounts: state.accounts,
        records: state.records,
        members: state.members,
        payables: state.payables,
        receivables: state.receivables,
        patrimony: state.patrimony,
        purchases: state.purchases,
        suppliers: state.suppliers,
        concepts: state.concepts,
        costCenters: state.costCenters,
        financialMonths: state.financialMonths,
        roles: state.roles,
        whatsappConfig: state.whatsappConfig,
      }),
    }
  )
);
