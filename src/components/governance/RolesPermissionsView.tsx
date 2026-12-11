import React, { useState } from 'react';
import {
  ShieldCheck,
  Users,
} from 'lucide-react';
import { RbacRole, Member } from '../../types/gloria';
import { RolesOverviewHeader } from './RolesOverviewHeader';
import { RolesListSidebar } from './RolesListSidebar';
import { RolePermissionsMatrix } from './RolePermissionsMatrix';
import { RoleMembersAssignment } from './RoleMembersAssignment';
import { CreateRoleModal } from './CreateRoleModal';
import { formatRoleExportJson } from '../../lib/governanceHelpers';
import {
  Button,
  ConfirmDialog,
  FormField,
  Input,
  Modal,
  UnderlineTabs,
} from '../ui';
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
      <Modal
        isOpen={Boolean(roleToDuplicate)}
        onClose={() => setRoleToDuplicate(null)}
        size="md"
      >
        <Modal.Header
          title="Duplicar Rol"
          subtitle="Crea una copia con todos sus permisos preconfigurados."
          icon={<ShieldCheck className="h-5 w-5" />}
          onClose={() => setRoleToDuplicate(null)}
        />
        <Modal.Body>
          <form
            id="duplicate-role-form"
            onSubmit={handleConfirmDuplicate}
            className="space-y-4"
          >
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Crea una copia de <strong>{roleToDuplicate?.name}</strong> con todos
              sus permisos preconfigurados.
            </p>
            <FormField
              label="Nombre del Nuevo Rol"
              htmlFor="duplicate-role-name"
              required
            >
              <Input
                id="duplicate-role-name"
                type="text"
                value={duplicateNameInput}
                onChange={(e) => setDuplicateNameInput(e.target.value)}
                autoFocus
                required
              />
            </FormField>
          </form>
        </Modal.Body>
        <Modal.Footer>
          <Button
            type="button"
            variant="outline"
            size="md"
            onClick={() => setRoleToDuplicate(null)}
          >
            Cancelar
          </Button>
          <Button
            type="submit"
            form="duplicate-role-form"
            variant="primary"
            size="md"
          >
            Duplicar Rol
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Delete Role Confirm Dialog */}
      <ConfirmDialog
        isOpen={Boolean(roleToDelete)}
        onClose={() => setRoleToDelete(null)}
        onConfirm={handleConfirmDelete}
        title="¿Eliminar este Rol?"
        description={
          <span>
            ¿Estás seguro de eliminar el rol{' '}
            <strong>"{roleToDelete?.name}"</strong>? Los colaboradores asignados
            a este rol perderán los privilegios asociados.
          </span>
        }
        confirmText="Sí, Eliminar Rol"
        cancelText="Cancelar"
        variant="danger"
      />

      {/* Alert Notice Modal */}
      <Modal
        isOpen={Boolean(alertMessage)}
        onClose={() => setAlertMessage(null)}
        size="md"
      >
        <Modal.Header
          title="Aviso"
          icon={<ShieldCheck className="h-5 w-5" />}
          onClose={() => setAlertMessage(null)}
        />
        <Modal.Body>
          <p className="text-sm font-medium text-slate-800 dark:text-slate-200">
            {alertMessage}
          </p>
        </Modal.Body>
        <Modal.Footer>
          <Button
            type="button"
            variant="primary"
            size="md"
            onClick={() => setAlertMessage(null)}
          >
            Entendido
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};
