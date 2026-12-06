import React from 'react';
import {
  ShieldCheck,
  Plus,
  FileDown,
  Users,
  AlertTriangle,
  Lock,
} from 'lucide-react';
import { RbacRole } from '../../types/gloria';
import { getRoleStats } from '../../lib/governanceHelpers';
import { PageHeader, PageHeaderAction } from '../ui';

interface RolesOverviewHeaderProps {
  activeRole: RbacRole;
  totalRolesCount: number;
  assignedUsersTotal: number;
  onOpenCreateRole: () => void;
  onExportMatrix: () => void;
}

export const RolesOverviewHeader: React.FC<RolesOverviewHeaderProps> = ({
  activeRole,
  totalRolesCount,
  assignedUsersTotal,
  onOpenCreateRole,
  onExportMatrix,
}) => {
  const stats = getRoleStats(activeRole);

  return (
    <div className="space-y-4">
      {/* Top Banner */}
      <PageHeader
        eyebrow="Gobernanza & Auditoría"
        title="Roles, Permisos & Custodia Eclesiástica"
        subtitle="Configura privilegios granulares para pastores, tesoreros, diáconos y auditores según las normas canónicas y fiscales."
        icon={<ShieldCheck className="w-5 h-5" />}
        actions={
          <>
            <PageHeaderAction
              variant="outline"
              icon={<FileDown className="w-4 h-4" />}
              onClick={onExportMatrix}
              title="Exportar matriz de permisos en JSON/Auditoría"
            >
              Exportar Matriz
            </PageHeaderAction>
            <PageHeaderAction
              variant="primary"
              icon={<Plus className="w-4 h-4" />}
              onClick={onOpenCreateRole}
            >
              Nuevo Rol
            </PageHeaderAction>
          </>
        }
      />

      {/* KPI Stats Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
              Roles Configurados
            </span>
            <Lock className="w-4 h-4 text-purple-600" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-2xl font-black text-slate-900">{totalRolesCount}</span>
            <span className="text-[10px] text-slate-400">perfiles activos</span>
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
              Permisos del Rol Activo
            </span>
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-2xl font-black text-emerald-700">{stats.granted}</span>
            <span className="text-xs text-slate-400">/ {stats.total} ({stats.percentage}%)</span>
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
              Acciones Críticas
            </span>
            <AlertTriangle className="w-4 h-4 text-amber-500" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-2xl font-black text-amber-600">{stats.criticalGranted}</span>
            <span className="text-xs text-slate-400">/ {stats.criticalTotal} autorizadas</span>
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
              Colaboradores Asignados
            </span>
            <Users className="w-4 h-4 text-blue-600" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-2xl font-black text-blue-700">{assignedUsersTotal}</span>
            <span className="text-[10px] text-slate-400">usuarios en el sistema</span>
          </div>
        </div>
      </div>
    </div>
  );
};
