import React from 'react';
import {
  Shield,
  ShieldAlert,
  Copy,
  Trash2,
  Users,
  CheckCircle2,
} from 'lucide-react';
import { RbacRole, Member } from '../../types/gloria';
import { getRoleStats } from '../../lib/governanceHelpers';
import { Button } from '../ui';

interface RolesListSidebarProps {
  roles: RbacRole[];
  selectedRoleId: string;
  members?: Member[];
  onSelectRole: (roleId: string) => void;
  onDuplicateRole: (roleId: string, roleName: string) => void;
  onDeleteRole: (roleId: string) => void;
}

export const RolesListSidebar: React.FC<RolesListSidebarProps> = ({
  roles,
  selectedRoleId,
  members,
  onSelectRole,
  onDuplicateRole,
  onDeleteRole,
}) => {
  const getAssignedCount = (role: RbacRole) => {
    if (!members) return 0;
    return members.filter(
      (m) =>
        m.role === role.id ||
        m.role.toLowerCase() === role.name.toLowerCase() ||
        (role.id === 'role-pastor' && m.role === 'pastor') ||
        (role.id === 'role-treasurer' && m.role === 'treasurer') ||
        (role.id === 'role-leader' && m.role === 'leader')
    ).length;
  };
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between px-1">
        <h3 className="text-xs font-black uppercase tracking-wider text-slate-500">
          Perfiles Eclesiásticos ({roles.length})
        </h3>
        <span className="text-[10px] text-slate-400 font-medium">
          Selecciona para gestionar
        </span>
      </div>

      <div className="space-y-2">
        {roles.map((role) => {
          const isSelected = role.id === selectedRoleId;
          const stats = getRoleStats(role);

          return (
            <div
              key={role.id}
              onClick={() => onSelectRole(role.id)}
              className={`p-4 rounded-2xl border transition-all cursor-pointer relative group ${
                isSelected
                  ? 'bg-purple-50/70 border-[#462371] shadow-md shadow-purple-900/10 ring-1 ring-[#462371]'
                  : 'bg-white border-slate-200/90 hover:border-purple-300 hover:bg-slate-50/60 shadow-xs'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div
                    className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
                      isSelected
                        ? 'bg-[#462371] text-[#FF9E01]'
                        : 'bg-slate-100 text-slate-500 group-hover:bg-purple-100 group-hover:text-[#462371]'
                    }`}
                  >
                    {role.isSystem ? (
                      <Shield className="w-4 h-4" />
                    ) : (
                      <ShieldAlert className="w-4 h-4" />
                    )}
                  </div>
                  <div className="min-w-0">
                    <h4
                      className={`text-xs font-bold truncate ${
                        isSelected ? 'text-[#462371]' : 'text-slate-900'
                      }`}
                    >
                      {role.name}
                    </h4>
                    <div className="flex items-center gap-2 mt-0.5">
                      {role.isSystem ? (
                        <span className="text-[9px] font-black uppercase tracking-wider bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded">
                          Sistema
                        </span>
                      ) : (
                        <span className="text-[9px] font-black uppercase tracking-wider bg-purple-100 text-[#462371] px-1.5 py-0.5 rounded">
                          Personalizado
                        </span>
                      )}

                      <span className="text-[10px] text-slate-400 flex items-center gap-1">
                        <Users className="w-3 h-3" />
                        {getAssignedCount(role)}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Card Action Buttons */}
                <div
                  className="flex items-center gap-1 opacity-80 group-hover:opacity-100"
                  onClick={(e) => e.stopPropagation()}
                >
                  <Button
                    type="button"
                    variant="ghost"
                    size="xs"
                    icon={<Copy className="w-3.5 h-3.5" />}
                    onClick={() => onDuplicateRole(role.id, role.name)}
                    title="Duplicar este rol como plantilla"
                    aria-label="Duplicar este rol como plantilla"
                  />

                  {!role.isSystem && (
                    <Button
                      type="button"
                      variant="ghost"
                      size="xs"
                      icon={<Trash2 className="w-3.5 h-3.5" />}
                      onClick={() => onDeleteRole(role.id)}
                      title="Eliminar rol personalizado"
                      aria-label="Eliminar rol personalizado"
                      className="text-rose-600 hover:text-rose-700"
                    />
                  )}
                </div>
              </div>

              {/* Description snippet */}
              <p className="text-[11px] text-slate-500 mt-2 line-clamp-2 leading-relaxed">
                {role.description}
              </p>

              {/* Progress bar of granted permissions */}
              <div className="mt-3 pt-2.5 border-t border-slate-100 space-y-1">
                <div className="flex items-center justify-between text-[10px]">
                  <span className="font-bold text-slate-600 flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                    {stats.granted} de {stats.total} autorizados
                  </span>
                  <span className="font-mono font-bold text-slate-500">
                    {stats.percentage}%
                  </span>
                </div>
                <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className={`h-full transition-all duration-300 rounded-full ${
                      stats.percentage === 100
                        ? 'bg-emerald-500'
                        : stats.percentage > 50
                        ? 'bg-[#462371]'
                        : 'bg-[#FF9E01]'
                    }`}
                    style={{ width: `${stats.percentage}%` }}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
