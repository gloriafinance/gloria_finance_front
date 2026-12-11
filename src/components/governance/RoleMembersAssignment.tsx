import React, { useState } from 'react';
import {
  Users,
  UserPlus,
  Search,
  CheckCircle2,
  Mail,
  Phone,
  Church,
} from 'lucide-react';
import { Member, RbacRole } from '../../types/gloria';
import { Button, Select } from '../ui';

interface RoleMembersAssignmentProps {
  activeRole: RbacRole;
  allRoles: RbacRole[];
  members: Member[];
  onUpdateMemberRole: (memberId: string, newRole: string) => void;
}

export const RoleMembersAssignment: React.FC<RoleMembersAssignmentProps> = ({
  activeRole,
  allRoles,
  members,
  onUpdateMemberRole,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedMemberToAdd, setSelectedMemberToAdd] = useState('');
  const [assignedSuccess, setAssignedSuccess] = useState<string | null>(null);

  // Members currently assigned to this role (matching either role id, role name, or normalized role code)
  const assignedMembers = members.filter((m) => {
    const roleMatch =
      m.role === activeRole.id ||
      m.role.toLowerCase() === activeRole.name.toLowerCase() ||
      (activeRole.id === 'role-pastor' && m.role === 'pastor') ||
      (activeRole.id === 'role-treasurer' && m.role === 'treasurer') ||
      (activeRole.id === 'role-leader' && m.role === 'leader');
    return roleMatch;
  });

  const filteredAssigned = assignedMembers.filter((m) => {
    if (!searchTerm) return true;
    const q = searchTerm.toLowerCase();
    return (
      m.name.toLowerCase().includes(q) ||
      m.email.toLowerCase().includes(q) ||
      m.ministry.toLowerCase().includes(q)
    );
  });

  // Members not currently assigned to this role
  const unassignedMembers = members.filter((m) => !assignedMembers.some((am) => am.id === m.id));

  const handleAssignNewMember = () => {
    if (!selectedMemberToAdd) return;
    onUpdateMemberRole(selectedMemberToAdd, activeRole.id);
    const mem = members.find((m) => m.id === selectedMemberToAdd);
    setAssignedSuccess(`Se asignó el rol "${activeRole.name}" a ${mem?.name || 'el colaborador'}.`);
    setSelectedMemberToAdd('');
    setTimeout(() => setAssignedSuccess(null), 3000);
  };

  return (
    <div className="space-y-5">
      {/* Overview & Add Member Card */}
      <div className="bg-white p-6 rounded-3xl border border-slate-200/90 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
          <div>
            <span className="text-[10px] font-black uppercase tracking-wider text-slate-400">
              Asignación de Usuarios & Colaboradores
            </span>
            <h2 className="text-xl font-black text-slate-900 tracking-tight">
              Colaboradores con el Rol: {activeRole.name}
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Administra qué personas de la congregación tienen investidura y credenciales para operar con este perfil.
            </p>
          </div>

          <span className="px-3 py-1 rounded-xl text-xs font-bold bg-purple-50 text-[#462371] border border-purple-200 self-start sm:self-auto">
            {assignedMembers.length} {assignedMembers.length === 1 ? 'Colaborador' : 'Colaboradores'}
          </span>
        </div>

        {assignedSuccess && (
          <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>{assignedSuccess}</span>
          </div>
        )}

        {/* Add Member Bar */}
        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 flex flex-col sm:flex-row items-center gap-3">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-700 w-full sm:w-auto">
            <UserPlus className="w-4 h-4 text-[#462371]" />
            <span>Asignar Miembro a este Rol:</span>
          </div>

          <div className="flex-1 w-full flex items-center gap-2">
            <Select
              value={selectedMemberToAdd}
              onChange={(e) => setSelectedMemberToAdd(e.target.value)}
              className="flex-1 px-3 py-2 text-xs bg-white border border-slate-300 rounded-xl text-slate-800 focus:outline-none focus:border-[#462371]"
            >
              <option value="">Selecciona un miembro del padrón...</option>
              {unassignedMembers.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.name} ({m.ministry || 'Sin ministerio asignado'})
                </option>
              ))}
            </Select>

            <button
              type="button"
              disabled={!selectedMemberToAdd}
              onClick={handleAssignNewMember}
              className="px-4 py-2 bg-[#462371] hover:bg-[#321856] active:bg-[#321856] disabled:opacity-40 text-white rounded-xl text-xs font-bold transition-colors whitespace-nowrap shadow-xs shadow-purple-950/20"
            >
              Asignar Rol
            </button>
          </div>
        </div>
      </div>

      {/* Filter and List of Members */}
      <div className="bg-white p-6 rounded-3xl border border-slate-200/90 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Buscar colaborador por nombre, email o ministerio..."
              className="w-full pl-9 pr-4 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#462371] focus:bg-white transition-colors"
            />
          </div>
        </div>

        {filteredAssigned.length === 0 ? (
          <div className="p-8 text-center text-slate-400 space-y-2">
            <Users className="w-8 h-8 mx-auto text-slate-300" />
            <p className="text-xs font-medium">
              No hay colaboradores asignados actualmente a este rol con el criterio de búsqueda.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {filteredAssigned.map((member) => (
              <div
                key={member.id}
                className="p-4 rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/60 hover:bg-white dark:hover:bg-slate-850 dark:hover:bg-slate-800 hover:shadow-xs transition-all space-y-3"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-[#462371] text-[#FF9E01] font-black text-xs flex items-center justify-center shrink-0">
                      {member.name.substring(0, 2).toUpperCase()}
                    </div>
                    <div>
                      <h4 className="text-xs font-black text-slate-900">
                        {member.name}
                      </h4>
                      <p className="text-[11px] text-slate-500 flex items-center gap-1 mt-0.5">
                        <Church className="w-3 h-3 text-[#462371]" />
                        {member.ministry || 'Membresía General'}
                      </p>
                    </div>
                  </div>

                  <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                    Activo
                  </span>
                </div>

                <div className="pt-2 border-t border-slate-200/60 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500">
                  <div className="flex items-center gap-3">
                    <span className="flex items-center gap-1">
                      <Mail className="w-3 h-3 text-slate-400" />
                      {member.email}
                    </span>
                    {member.phone && (
                      <span className="flex items-center gap-1">
                        <Phone className="w-3 h-3 text-slate-400" />
                        {member.phone}
                      </span>
                    )}
                  </div>

                  {/* Reassign Role Dropdown */}
                  <div className="flex items-center gap-1.5">
                    <span className="text-[10px] font-bold text-slate-400">Cambiar a:</span>
                    <Select
                      value={member.role}
                      onChange={(e) => onUpdateMemberRole(member.id, e.target.value)}
                      className="px-2 py-1 text-[11px] font-bold bg-white border border-slate-300 rounded-lg text-slate-700 focus:outline-none focus:border-[#462371]"
                    >
                      {allRoles.map((r) => (
                        <option key={r.id} value={r.id}>
                          {r.name}
                        </option>
                      ))}
                    </Select>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
