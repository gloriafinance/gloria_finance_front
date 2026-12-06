import React, { useState } from 'react';
import {
  Shield,
  Plus,
  AlertCircle,
  Copy,
} from 'lucide-react';
import { RbacRole } from '../../types/gloria';
import { FormField, Input, Textarea, Select, Button, Modal } from '../ui';

interface CreateRoleModalProps {
  isOpen: boolean;
  onClose: () => void;
  existingRoles: RbacRole[];
  onCreateRole: (data: { name: string; description: string; baseRoleId?: string }) => void;
}

export const CreateRoleModal: React.FC<CreateRoleModalProps> = ({
  isOpen,
  onClose,
  existingRoles,
  onCreateRole,
}) => {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [baseRoleId, setBaseRoleId] = useState<string>('role-leader');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!name.trim()) {
      setError('Por favor ingresa un nombre para el nuevo rol.');
      return;
    }

    if (name.trim().length < 3) {
      setError('El nombre del rol debe tener al menos 3 caracteres.');
      return;
    }

    if (
      existingRoles.some(
        (r) => r.name.toLowerCase() === name.trim().toLowerCase()
      )
    ) {
      setError('Ya existe un rol con ese nombre. Elige un nombre descriptivo único.');
      return;
    }

    onCreateRole({
      name: name.trim(),
      description:
        description.trim() ||
        'Rol de acceso personalizado para colaboradores eclesiásticos.',
      baseRoleId: baseRoleId || undefined,
    });

    setName('');
    setDescription('');
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="md">
      <Modal.Header
        title="Crear Nuevo Rol de Acceso (RBAC)"
        subtitle="Define un perfil con privilegios a medida para tu congregación"
        icon={<Shield className="w-5 h-5 text-[#462371] dark:text-purple-300" />}
        onClose={onClose}
      />

      <form onSubmit={handleSubmit} className="flex flex-col flex-1 overflow-hidden">
        <Modal.Body className="space-y-4">
          {error && (
            <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-800 text-rose-800 dark:text-rose-300 text-xs font-bold flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {/* Role Name */}
          <FormField label="Nombre del Rol / Perfil" required>
            <Input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ej: Diaconisa de Mayordomía, Coordinador de Sonido..."
            />
          </FormField>

          {/* Description */}
          <FormField label="Descripción del Perfil & Alcance Eclesial">
            <Textarea
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe las responsabilidades y atribuciones asignadas a este perfil..."
            />
          </FormField>

          {/* Base Role Template Selector */}
          <FormField
            label="Plantilla de Permisos Iniciales"
            hint="Podrás activar o desactivar cada permiso de forma individual después de crearlo."
          >
            <Select
              leftIcon={<Copy className="w-3.5 h-3.5 text-[#462371]" />}
              value={baseRoleId}
              onChange={(e) => setBaseRoleId(e.target.value)}
            >
              <option value="">Iniciar sin permisos (todos desactivados)</option>
              {existingRoles.map((r) => (
                <option key={r.id} value={r.id}>
                  Clonar permisos de: {r.name} ({r.permissions.filter((p) => p.granted).length} concedidos)
                </option>
              ))}
            </Select>
          </FormField>
        </Modal.Body>

        <Modal.Footer>
          <Button
            type="button"
            variant="outline"
            size="md"
            onClick={onClose}
          >
            Cancelar
          </Button>
          <Button
            type="submit"
            variant="primary"
            size="md"
            icon={<Plus className="w-4 h-4" />}
          >
            Guardar & Configurar Rol
          </Button>
        </Modal.Footer>
      </form>
    </Modal>
  );
};