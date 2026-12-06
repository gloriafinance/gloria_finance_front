import React from 'react';
import { useGloriaStore } from '../store/useGloriaStore';
import { RolesPermissionsView } from '../components/governance/RolesPermissionsView';

export const RolesPermissionsPage: React.FC = () => {
  const roles = useGloriaStore((s) => s.roles);
  const members = useGloriaStore((s) => s.members);

  const updateRolePermissions = useGloriaStore((s) => s.updateRolePermissions);
  const toggleAllPermissionsInModule = useGloriaStore(
    (s) => s.toggleAllPermissionsInModule
  );
  const createRole = useGloriaStore((s) => s.createRole);
  const deleteRole = useGloriaStore((s) => s.deleteRole);
  const duplicateRole = useGloriaStore((s) => s.duplicateRole);
  const updateMember = useGloriaStore((s) => s.updateMember);

  const handleTogglePermission = (roleId: string, permId: string) => {
    const role = roles.find((r) => r.id === roleId);
    const perm = role?.permissions.find((p) => p.id === permId);
    if (!perm) return;
    updateRolePermissions(roleId, permId, !perm.granted);
  };

  return (
    <RolesPermissionsView
      roles={roles}
      members={members}
      onTogglePermission={handleTogglePermission}
      onToggleAllInModule={(roleId, module, granted) =>
        toggleAllPermissionsInModule(roleId, module, granted)
      }
      onCreateRole={(data) => createRole(data)}
      onDeleteRole={(roleId) => deleteRole(roleId)}
      onDuplicateRole={(roleId, newName) => duplicateRole(roleId, newName)}
      onUpdateMemberRole={(memberId, newRole) =>
        updateMember(memberId, { role: newRole })
      }
    />
  );
};
