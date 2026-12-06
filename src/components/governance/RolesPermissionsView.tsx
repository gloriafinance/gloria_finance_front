import React, { useState } from 'react';
import {
  Shield,
  ShieldCheck,
  Users,
  Lock,
} from 'lucide-react';
import { RbacRole, Member } from '../../types/gloria';
import { RolesOverviewHeader } from './RolesOverviewHeader';
import { RolesListSidebar } from './RolesListSidebar';
import { RolePermissionsMatrix } from './RolePermissionsMatrix';
import { RoleMembersAssignment } from './RoleMembersAssignment';
import { CreateRoleModal } from './CreateRoleModal';
import { formatRoleExportJson } from '../../lib/governanceHelpers';
import { UnderlineTabs } from '../ui';
import type { TabItem } from '../ui';

export type GovernanceTab = 'matrix' | 'members';

interface RolesPermissionsViewProps {
  roles: RbacRole[];
  members: Member[];
  onTogglePermission: (roleId: string, permId: string) => void;
  onToggleAllInModule: (roleId: string, module: string, granted: boolean) => void;
  onCreateRole: (data: { name: string; description: string; baseRoleId?: string }) => void;
  onDeleteRole: (roleId: string) => void;
  onDuplicateRole: (roleId: string, newName: string) => void;
  onUpdateMemberRole: (memberId: string, newRole: string) => void;
}

export const RolesPermissionsView: React.FC<RolesPermissionsViewProps> = ({
  roles,
  members,
  onTogglePermission,
  onToggleAllInModule,
  onCreateRole,
  onDeleteRole,
  onDuplicateRole,
  onUpdateMemberRole,
}) => {
  const [selectedRoleId, setSelectedRoleId] = useState<string>(
    roles[0]?.id || 'role-pastor'
  );
  const [activeGovernanceTab, setActiveGovernanceTab] =
    useState<GovernanceTab>('matrix');
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  // Dialog states (replacing window.alert / window.prompt / window.confirm)
  const [roleToDelete, setRoleToDelete] = useState<RbacRole | null>(null);
  const [roleToDuplicate, setRoleToDuplicate] = useState<{ id: string; name: string } | null>(null);
  const [duplicateNameInput, setDuplicateNameInput] = useState('');
  const [alertMessage, setAlertMessage] = useState<string | null>(null);

  // Active role
  const activeRole = roles.find((r) => r.id === selectedRoleId) || roles[0];

  const handleExportMatrix = () => {
    if (!activeRole) return;
    const jsonStr = formatRoleExportJson(activeRole);
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(jsonStr);
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute(
      'download',
      `rbac-permisos-${activeRole.name.toLowerCase().replace(/[^a-z0-9]/g, '-')}.json`
    );
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const handleStartDuplicate = (roleId: string, roleName: string) => {
    setRoleToDuplicate({ id: roleId, name: roleName });
    setDuplicateNameInput(`${roleName} (Copia)`);
  };

  const handleConfirmDuplicate = (e: React.FormEvent) => {
    e.preventDefault();
    if (roleToDuplicate && duplicateNameInput.trim()) {
      onDuplicateRole(roleToDuplicate.id, duplicateNameInput.trim());
      setRoleToDuplicate(null);
      setDuplicateNameInput('');
    }
  };

  const handleStartDelete = (roleId: string) => {
    const r = roles.find((item) => item.id === roleId);
    if (!r) return;
    if (r.isSystem) {
      setAlertMessage('Los roles de sistema no pueden eliminarse por seguridad contable.');
      return;
    }
    setRoleToDelete(r);
  };

  const handleConfirmDelete = () => {
    if (!roleToDelete) return;
    onDeleteRole(roleToDelete.id);
    if (selectedRoleId === roleToDelete.id) {
      setSelectedRoleId(roles[0]?.id || '');
    }
    setRoleToDelete(null);
  };

  const governanceTabs: TabItem<GovernanceTab>[] = [
    {
      id: 'matrix',
      label: 'Matriz de Permisos & Roles',
      icon: <ShieldCheck className="w-4 h-4" />,
      count: roles.length,
    },
    {
      id: 'members',
      label: 'Colaboradores Asignados',
      icon: <Users className="w-4 h-4" />,
      count: members.length,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Overview Header with KPIs and Global Actions */}
      {activeRole && (
        <RolesOverviewHeader
          activeRole={activeRole}
          totalRolesCount={roles.length}
          assignedUsersTotal={members.length}
          onOpenCreateRole={() => setIsCreateModalOpen(true)}
          onExportMatrix={handleExportMatrix}
        />
      )}

      {/* Governance Sub-Navigation Tabs */}
      <UnderlineTabs
        tabs={governanceTabs}
        activeTab={activeGovernanceTab}
        onChange={setActiveGovernanceTab}
      />

      {/* Main Content Area */}
      {activeGovernanceTab === 'matrix' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: Roles List Sidebar */}
          <div className="lg:col-span-4 xl:col-span-4">
            <RolesListSidebar
              roles={roles}
              selectedRoleId={selectedRoleId}
              members={members}
              onSelectRole={(id) => setSelectedRoleId(id)}
              onDuplicateRole={handleStartDuplicate}
              onDeleteRole={handleStartDelete}
            />
          </div>

          {/* Right Column: Active Role Permissions Matrix */}
          <div className="lg:col-span-8 xl:col-span-8">
            {activeRole ? (
              <RolePermissionsMatrix
                activeRole={activeRole}
                onTogglePermission={onTogglePermission}
                onToggleAllInModule={onToggleAllInModule}
              />
            ) : (
              <div className="bg-white p-12 rounded-3xl border border-slate-200 text-center text-slate-400">
                Selecciona un rol para ver y configurar sus permisos.
              </div>
            )}
          </div>
        </div>
      )}

      {activeGovernanceTab === 'members' && activeRole && (
        <RoleMembersAssignment
          activeRole={activeRole}
          allRoles={roles}
          members={members}
          onUpdateMemberRole={onUpdateMemberRole}
        />
      )}

      {/* Create / Clone Role Modal */}
      <CreateRoleModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        existingRoles={roles}
        onCreateRole={(data) => onCreateRole(data)}
      />

      {/* Duplicate Role Dialog */}
      {roleToDuplicate && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <form
            onSubmit={handleConfirmDuplicate}
            className="bg-white rounded-3xl p-6 max-w-md w-full shadow-2xl space-y-4 text-xs"
          >
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-purple-50 text-[#462371] flex items-center justify-center">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <h3 className="text-sm font-bold text-slate-900">Duplicar Rol</h3>
            </div>
            <p className="text-slate-500">
              Crea una copia de <strong>{roleToDuplicate.name}</strong> con todos sus permisos preconfigurados.
            </p>
            <div>
              <label className="block text-[11px] font-bold text-slate-700 mb-1">
                Nombre del Nuevo Rol:
              </label>
              <input
                type="text"
                value={duplicateNameInput}
                onChange={(e) => setDuplicateNameInput(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:border-[#462371] focus:bg-white"
                autoFocus
                required
              />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setRoleToDuplicate(null)}
                className="px-4 py-2 rounded-xl text-slate-600 hover:bg-slate-100 font-bold"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-[#462371] text-white font-bold hover:bg-[#321856] active:bg-[#321856] shadow-sm shadow-purple-950/20"
              >
                Duplicar Rol
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Delete Role Confirm Dialog */}
      {roleToDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="bg-white rounded-3xl p-6 max-w-md w-full shadow-2xl space-y-4 text-xs">
            <h3 className="text-sm font-bold text-slate-900">¿Eliminar este Rol?</h3>
            <p className="text-slate-600">
              ¿Estás seguro de eliminar el rol <strong>"{roleToDelete.name}"</strong>? Los colaboradores asignados a este rol perderán los privilegios asociados.
            </p>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setRoleToDelete(null)}
                className="px-4 py-2 rounded-xl text-slate-600 hover:bg-slate-100 font-bold"
              >
                Cancelar
              </button>
              <button
                type="button"
                onClick={handleConfirmDelete}
                className="px-4 py-2 rounded-xl bg-rose-600 text-white font-bold hover:bg-rose-700 shadow-sm"
              >
                Sí, Eliminar Rol
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Alert Notice Modal */}
      {alertMessage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="bg-white rounded-3xl p-6 max-w-md w-full shadow-2xl space-y-4 text-xs text-center">
            <p className="text-slate-800 font-medium">{alertMessage}</p>
            <button
              type="button"
              onClick={() => setAlertMessage(null)}
              className="px-5 py-2 rounded-xl bg-[#462371] text-white font-bold hover:bg-purple-900"
            >
              Entendido
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
