import React, { useState, useMemo } from 'react';
import {
  Shield,
  ShieldCheck,
  AlertTriangle,
  CheckCheck,
  XCircle,
  Receipt,
  Wallet,
  CreditCard,
  ShoppingBag,
  Users,
  Package,
  CalendarDays,
  Settings,
  Lock,
} from 'lucide-react';
import { RbacRole } from '../../types/gloria';
import {
  GOVERNANCE_MODULES,
  filterPermissions,
  groupPermissionsByModule,
} from '../../lib/governanceHelpers';
import { Button, SearchInput, Switch } from '../ui';

interface RolePermissionsMatrixProps {
  activeRole: RbacRole;
  onTogglePermission: (roleId: string, permId: string) => void;
  onToggleAllInModule: (roleId: string, module: string, granted: boolean) => void;
}

export const RolePermissionsMatrix: React.FC<RolePermissionsMatrixProps> = ({
  activeRole,
  onTogglePermission,
  onToggleAllInModule,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedModuleKey, setSelectedModuleKey] = useState<string>('all');

  // Compute filtered permissions
  const filteredPermissions = useMemo(() => {
    return filterPermissions(
      activeRole.permissions,
      searchTerm,
      selectedModuleKey
    );
  }, [activeRole.permissions, searchTerm, selectedModuleKey]);

  // Group by module
  const groupedByModule = useMemo(() => {
    return groupPermissionsByModule(filteredPermissions);
  }, [filteredPermissions]);

  const getModuleIcon = (iconName: string) => {
    switch (iconName) {
      case 'Receipt':
        return Receipt;
      case 'Wallet':
        return Wallet;
      case 'CreditCard':
        return CreditCard;
      case 'ShoppingBag':
        return ShoppingBag;
      case 'Users':
        return Users;
      case 'Package':
        return Package;
      case 'CalendarDays':
        return CalendarDays;
      case 'ShieldCheck':
        return ShieldCheck;
      case 'Settings':
      default:
        return Settings;
    }
  };

  return (
    <div className="space-y-5">
      {/* Active Role Header Details */}
      <div className="bg-white p-6 rounded-3xl border border-slate-200/90 shadow-sm space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-black uppercase tracking-wider text-slate-400">
                Editando Privilegios de
              </span>
              {activeRole.isSystem ? (
                <span className="text-[10px] font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded-full border border-amber-200 flex items-center gap-1">
                  <Lock className="w-3 h-3" />
                  Rol Protegido del Sistema
                </span>
              ) : (
                <span className="text-[10px] font-bold text-purple-700 bg-purple-50 px-2 py-0.5 rounded-full border border-purple-200">
                  Rol Personalizado
                </span>
              )}
            </div>
            <h2 className="text-xl font-black text-slate-900 tracking-tight">
              {activeRole.name}
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-xl text-xs font-bold uppercase bg-purple-50 text-[#462371] border border-purple-200">
              {activeRole.permissions.filter((p) => p.granted).length} de{' '}
              {activeRole.permissions.length} Permisos Otorgados
            </span>
          </div>
        </div>

        <p className="text-xs text-slate-600 leading-relaxed">
          {activeRole.description}
        </p>
      </div>

      {/* Filter and Search Controls */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs space-y-3">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          {/* Search Box */}
          <div className="relative flex-1">
            <SearchInput
              value={searchTerm}
              onChange={setSearchTerm}
              placeholder="Buscar permiso, acción o módulo..."
              aria-label="Buscar permiso, acción o módulo"
            />
          </div>

          {searchTerm && (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => setSearchTerm('')}
            >
              Limpiar búsqueda
            </Button>
          )}
        </div>

        {/* Module Filter Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
          <Button
            type="button"
            onClick={() => setSelectedModuleKey('all')}
            variant={selectedModuleKey === 'all' ? 'primary' : 'secondary'}
            size="sm"
            className="whitespace-nowrap"
          >
            Todos los Módulos
          </Button>

          {GOVERNANCE_MODULES.map((mod) => {
            const isSelected = selectedModuleKey === mod.key;
            return (
              <Button
                key={mod.key}
                type="button"
                onClick={() => setSelectedModuleKey(mod.key)}
                variant={isSelected ? 'primary' : 'secondary'}
                size="sm"
                className="whitespace-nowrap"
              >
                {mod.shortLabel}
              </Button>
            );
          })}
        </div>
      </div>

      {/* Permissions Groups */}
      {Object.keys(groupedByModule).length === 0 ? (
        <div className="bg-white rounded-3xl border border-slate-200/80 p-12 text-center space-y-3">
          <Shield className="w-10 h-10 text-slate-300 mx-auto" />
          <h3 className="text-sm font-bold text-slate-800">
            No se encontraron permisos coincidentes
          </h3>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">
            Prueba ajustando el término de búsqueda o cambiando el filtro de módulo seleccionado.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {GOVERNANCE_MODULES.filter((mod) => groupedByModule[mod.key]).map((mod) => {
            const perms = groupedByModule[mod.key];
            const Icon = getModuleIcon(mod.iconName);
            const grantedCount = perms.filter((p) => p.granted).length;
            const allGranted = grantedCount === perms.length;

            return (
              <div
                key={mod.key}
                className="bg-white rounded-3xl border border-slate-200/90 shadow-sm overflow-hidden"
              >
                {/* Module Section Header */}
                <div className="p-4 sm:p-5 bg-slate-50/80 border-b border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-white border border-slate-200/80 shadow-xs flex items-center justify-center text-[#462371] shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-sm font-black text-slate-900">
                        {mod.name}
                      </h3>
                      <p className="text-[11px] text-slate-500">
                        {mod.description}
                      </p>
                    </div>
                  </div>

                  {/* Bulk Actions for module */}
                  <div className="flex items-center gap-2 self-end sm:self-auto">
                    <span className="text-xs font-bold text-slate-500 mr-1">
                      {grantedCount} / {perms.length} activos
                    </span>

                    <Button
                      type="button"
                      variant="success"
                      size="xs"
                      icon={<CheckCheck className="w-3.5 h-3.5" />}
                      onClick={() => onToggleAllInModule(activeRole.id, mod.key, true)}
                      disabled={allGranted}
                      title="Autorizar todos los permisos de este módulo"
                    >
                      Todos
                    </Button>

                    <Button
                      type="button"
                      variant="outline"
                      size="xs"
                      icon={<XCircle className="w-3.5 h-3.5" />}
                      onClick={() => onToggleAllInModule(activeRole.id, mod.key, false)}
                      disabled={grantedCount === 0}
                      title="Desmarcar todos los permisos de este módulo"
                    >
                      Ninguno
                    </Button>
                  </div>
                </div>

                {/* Permissions Grid */}
                <div className="p-4 sm:p-5 grid grid-cols-1 md:grid-cols-2 gap-3">
                  {perms.map((perm) => (
                    <div
                      key={perm.id}
                      className={`p-3.5 rounded-2xl border transition-all flex items-start justify-between gap-3 ${
                        perm.granted
                          ? 'bg-purple-50/40 border-purple-200 shadow-xs'
                          : 'bg-white border-slate-200/80 hover:border-slate-300'
                      }`}
                    >
                      <div className="space-y-1 min-w-0 pr-2">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-black text-slate-900 text-xs">
                            {perm.label}
                          </span>

                          {perm.isCritical && (
                            <span className="px-1.5 py-0.5 rounded text-[9px] font-black uppercase tracking-wider bg-amber-50 text-amber-700 border border-amber-200 flex items-center gap-1 shrink-0">
                              <AlertTriangle className="w-2.5 h-2.5" />
                              Crítico
                            </span>
                          )}
                        </div>

                        <span className="text-[10px] font-mono font-bold text-slate-400 block pt-0.5">
                          Acción: <code className="text-[#462371] font-semibold">{perm.action}</code>
                        </span>
                      </div>

                      {/* Interactive Permission Toggle */}
                      <div
                        className="shrink-0 mt-0.5"
                        title={perm.granted ? 'Revocar permiso' : 'Conceder permiso'}
                      >
                        <Switch
                          id={`permission-${perm.id}`}
                          size="md"
                          checked={perm.granted}
                          onChange={() => onTogglePermission(activeRole.id, perm.id)}
                          label={
                            <span className="sr-only">
                              {perm.granted ? 'Revocar permiso' : 'Conceder permiso'}: {perm.label}
                            </span>
                          }
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
