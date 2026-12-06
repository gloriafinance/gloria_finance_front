import React, { useState, useMemo } from 'react';
import {
  Shield,
  ShieldCheck,
  AlertTriangle,
  Search,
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
import { RbacRole, RbacPermission } from '../../types/gloria';
import {
  GOVERNANCE_MODULES,
  filterPermissions,
  groupPermissionsByModule,
} from '../../lib/governanceHelpers';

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
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Buscar permiso, acción o módulo..."
              className="w-full pl-9 pr-4 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#462371] focus:bg-white transition-colors"
            />
          </div>

          {searchTerm && (
            <button
              type="button"
              onClick={() => setSearchTerm('')}
              className="text-xs font-bold text-slate-500 hover:text-slate-800 px-3 py-2"
            >
              Limpiar búsqueda
            </button>
          )}
        </div>

        {/* Module Filter Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
          <button
            type="button"
            onClick={() => setSelectedModuleKey('all')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-colors ${
              selectedModuleKey === 'all'
                ? 'bg-[#462371] text-white shadow-xs'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            Todos los Módulos
          </button>

          {GOVERNANCE_MODULES.map((mod) => {
            const isSelected = selectedModuleKey === mod.key;
            return (
              <button
                key={mod.key}
                type="button"
                onClick={() => setSelectedModuleKey(mod.key)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-colors ${
                  isSelected
                    ? 'bg-[#462371] text-white shadow-xs'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {mod.shortLabel}
              </button>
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

                    <button
                      type="button"
                      onClick={() => onToggleAllInModule(activeRole.id, mod.key, true)}
                      disabled={allGranted}
                      className="px-2.5 py-1 text-[11px] font-bold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 disabled:opacity-40 rounded-lg border border-emerald-200 flex items-center gap-1 transition-colors"
                      title="Autorizar todos los permisos de este módulo"
                    >
                      <CheckCheck className="w-3.5 h-3.5" />
                      <span>Todos</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => onToggleAllInModule(activeRole.id, mod.key, false)}
                      disabled={grantedCount === 0}
                      className="px-2.5 py-1 text-[11px] font-bold text-slate-600 bg-slate-100 hover:bg-slate-200 disabled:opacity-40 rounded-lg border border-slate-200 flex items-center gap-1 transition-colors"
                      title="Desmarcar todos los permisos de este módulo"
                    >
                      <XCircle className="w-3.5 h-3.5" />
                      <span>Ninguno</span>
                    </button>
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

                      {/* Interactive Toggle Button */}
                      <button
                        type="button"
                        onClick={() => onTogglePermission(activeRole.id, perm.id)}
                        className={`w-12 h-6 flex items-center rounded-full p-1 transition-colors shrink-0 mt-0.5 ${
                          perm.granted ? 'bg-[#462371]' : 'bg-slate-300'
                        }`}
                        title={perm.granted ? 'Revocar permiso' : 'Conceder permiso'}
                      >
                        <div
                          className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform ${
                            perm.granted ? 'translate-x-6' : 'translate-x-0'
                          }`}
                        />
                      </button>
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
