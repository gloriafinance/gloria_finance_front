import { RbacPermission, RbacRole } from '../types/gloria';

export interface GovernanceModuleMeta {
  key: 'finances' | 'accounts' | 'purchases' | 'patrimony' | 'members' | 'reports' | 'settings';
  name: string;
  shortLabel: string;
  description: string;
  iconName: string;
}

export const GOVERNANCE_MODULES: GovernanceModuleMeta[] = [
  {
    key: 'finances',
    name: 'Finanzas & Libro Mayor',
    shortLabel: 'Finanzas',
    description: 'Control de asientos contables, diario, anulación y balance general',
    iconName: 'Receipt',
  },
  {
    key: 'accounts',
    name: 'Cuentas de Tesorería',
    shortLabel: 'Cuentas',
    description: 'Gestión de cuentas corrientes, cajas chicas y transferencias interbancarias',
    iconName: 'CreditCard',
  },
  {
    key: 'purchases',
    name: 'Compras & Adquisiciones',
    shortLabel: 'Compras',
    description: 'Aprobación de órdenes de compra, pagos y cotizaciones departamentales',
    iconName: 'ShoppingBag',
  },
  {
    key: 'members',
    name: 'Membresía Pastoral',
    shortLabel: 'Membresía',
    description: 'Registro de miembros, asignación de cargos y padrón de aportantes',
    iconName: 'Users',
  },
  {
    key: 'patrimony',
    name: 'Inventario Patrimonial',
    shortLabel: 'Patrimonio',
    description: 'Control físico de bienes, templos, vehículos e inventario audiovisual',
    iconName: 'Package',
  },
  {
    key: 'reports',
    name: 'Reportes & DRE',
    shortLabel: 'Reportes',
    description: 'Demostración de Resultados (DRE), flujo de caja y balances anuales',
    iconName: 'FileSpreadsheet',
  },
  {
    key: 'settings',
    name: 'Configuración de la Iglesia',
    shortLabel: 'Configuraciones',
    description: 'Parámetros institucionales, credenciales y gobernanza de la congregación',
    iconName: 'Settings',
  },
];

/**
 * Filter permissions by search text and optional module key
 */
export function filterPermissions(
  permissions: RbacPermission[],
  searchTerm: string,
  moduleFilter?: string
): RbacPermission[] {
  const query = searchTerm.toLowerCase().trim();
  return permissions.filter((p) => {
    if (moduleFilter && moduleFilter !== 'all' && p.module !== moduleFilter) {
      return false;
    }
    if (!query) return true;
    return (
      p.label.toLowerCase().includes(query) ||
      p.action.toLowerCase().includes(query) ||
      p.module.toLowerCase().includes(query)
    );
  });
}

/**
 * Calculates stats for a given role based purely on RbacRole fields
 */
export function getRoleStats(role: RbacRole) {
  const total = role.permissions.length;
  const granted = role.permissions.filter((p) => p.granted).length;
  const criticalTotal = role.permissions.filter((p) => p.isCritical).length;
  const criticalGranted = role.permissions.filter((p) => p.isCritical && p.granted).length;
  const percentage = total > 0 ? Math.round((granted / total) * 100) : 0;

  return {
    total,
    granted,
    criticalTotal,
    criticalGranted,
    percentage,
  };
}

/**
 * Groups permissions by their module
 */
export function groupPermissionsByModule(permissions: RbacPermission[]) {
  const grouped: Record<string, RbacPermission[]> = {};
  for (const p of permissions) {
    if (!grouped[p.module]) {
      grouped[p.module] = [];
    }
    grouped[p.module].push(p);
  }
  return grouped;
}

/**
 * Format role data as a clean JSON string for export/audit purposes
 * using only the strict RbacRole & RbacPermission fields
 */
export function formatRoleExportJson(role: RbacRole): string {
  const exportPayload = {
    exportDate: new Date().toISOString(),
    system: 'Gloria Finance ERP',
    role: {
      id: role.id,
      name: role.name,
      description: role.description,
      isSystem: role.isSystem,
      permissions: role.permissions.map((p) => ({
        id: p.id,
        module: p.module,
        action: p.action,
        label: p.label,
        isCritical: !!p.isCritical,
        granted: p.granted,
      })),
    },
  };
  return JSON.stringify(exportPayload, null, 2);
}
