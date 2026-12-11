import React, { useState } from 'react';
import {
  Package,
  Plus,
  MapPin,
  User,
  Calendar,
} from 'lucide-react';
import { PatrimonyItem, ChurchTenant } from '../types/gloria';
import {
  Badge,
  Button,
  FormField,
  Input,
  Modal,
  MoneyInput,
  PageHeader,
  PageHeaderAction,
  SearchInput,
  Select,
} from './ui';
import { cleanCurrency, resolveCurrencySymbol } from '../lib/formatters';

interface PatrimonyViewProps {
  items: PatrimonyItem[];
  church: ChurchTenant;
  onAddItem: (item: Omit<PatrimonyItem, 'id' | 'code'>) => void;
}

export const PatrimonyView: React.FC<PatrimonyViewProps> = ({
  items,
  church,
  onAddItem,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // Form states
  const [name, setName] = useState('');
  const [category, setCategory] = useState<PatrimonyItem['category']>('sound_multimedia');
  const [acquisitionValue, setAcquisitionValue] = useState('');
  const [valueError, setValueError] = useState('');
  const [location, setLocation] = useState('Cabina de Sonido Central');
  const [condition, setCondition] = useState<PatrimonyItem['condition']>('excellent');
  const [responsiblePerson, setResponsiblePerson] = useState('');

  const currencySymbol = resolveCurrencySymbol(church.currency);

  const totalPatrimonyValue = items.reduce((sum, item) => sum + item.currentValue, 0);

  const filteredItems = items.filter(
    (i) =>
      i.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      i.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
      i.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
      i.responsiblePerson.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const closeAddModal = () => {
    setIsAddModalOpen(false);
    setValueError('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    if (!acquisitionValue.trim()) {
      setValueError('Ingresa el valor de compra.');
      return;
    }

    const val = cleanCurrency(acquisitionValue, currencySymbol);
    onAddItem({
      name: name.trim(),
      category,
      acquisitionDate: new Date().toISOString().slice(0, 10),
      acquisitionValue: val,
      currentValue: val,
      location,
      condition,
      responsiblePerson: responsiblePerson.trim() || 'Encargado de Ministerio',
    });

    setName('');
    setAcquisitionValue('');
    setResponsiblePerson('');
    setValueError('');
    setIsAddModalOpen(false);
  };

  const getConditionBadge = (cond: PatrimonyItem['condition']) => {
    switch (cond) {
      case 'excellent':
        return (
          <Badge variant="success" size="sm">
            Excelente
          </Badge>
        );
      case 'good':
        return (
          <Badge variant="info" size="sm">
            Bueno
          </Badge>
        );
      case 'needs_repair':
        return (
          <Badge variant="warning" size="sm">
            Requiere Mantención
          </Badge>
        );
      default:
        return (
          <Badge variant="danger" size="sm">
            Dañado
          </Badge>
        );
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <PageHeader
        eyebrow="Control de Bienes & Activos"
        title="Administración del Patrimonio"
        subtitle="Inventario físico de instrumentos, equipos de sonido, mobiliario y tecnología"
        icon={<Package className="w-5 h-5" />}
        actions={
          <PageHeaderAction
            variant="primary"
            icon={<Plus className="w-4 h-4" />}
            onClick={() => setIsAddModalOpen(true)}
          >
            Agregar Activo
          </PageHeaderAction>
        }
      />

      {/* KPI banner */}
      <div className="bg-gradient-to-r from-purple-900 to-[#462371] text-white rounded-2xl p-6 shadow-md flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-semibold text-purple-200 uppercase tracking-wider">
            Valoración Total del Patrimonio
          </span>
          <div className="text-2xl sm:text-3xl font-black mt-1">
            {church.currency} {totalPatrimonyValue.toLocaleString('es-CL')}
          </div>
          <span className="text-xs text-purple-200">
            {items.length} activos inventariados y asegurados
          </span>
        </div>

        <div className="p-3 bg-purple-800/80 rounded-2xl border border-purple-400/20">
          <Package className="w-8 h-8 text-[#FF9E01]" />
        </div>
      </div>

      {/* Search */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-sm flex items-center gap-4">
        <SearchInput
          value={searchTerm}
          onChange={setSearchTerm}
          placeholder="Buscar por código, nombre de equipo, ubicación o responsable..."
        />
      </div>

      {/* Grid of Items */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredItems.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between space-y-4 text-xs"
          >
            <div className="space-y-2">
              <div className="flex items-start justify-between gap-2">
                <span className="font-mono text-[11px] font-bold px-2 py-0.5 rounded bg-slate-100 text-purple-900 border border-slate-200">
                  {item.code}
                </span>
                {getConditionBadge(item.condition)}
              </div>

              <h3 className="font-bold text-slate-900 text-sm">{item.name}</h3>

              <div className="space-y-1 text-slate-600 pt-1">
                <div className="flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-slate-400" />
                  <span>{item.location}</span>
                </div>
                <div className="flex items-center gap-2">
                  <User className="w-3.5 h-3.5 text-slate-400" />
                  <span>
                    Custodio: <strong className="text-slate-800">{item.responsiblePerson}</strong>
                  </span>
                </div>
                <div className="flex items-center gap-2 text-[11px] text-slate-400">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>Adquirido: {item.acquisitionDate}</span>
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
              <div>
                <span className="text-[10px] uppercase font-bold text-slate-400 block">
                  Valor Contable
                </span>
                <span className="font-black text-sm text-slate-900">
                  {church.currency} {item.currentValue.toLocaleString('es-CL')}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Add Modal */}
      <Modal isOpen={isAddModalOpen} onClose={closeAddModal} size="md">
        <Modal.Header
          title="Registrar Bien Patrimonial"
          icon={<Package className="w-5 h-5" />}
          onClose={closeAddModal}
        />

        <Modal.Body>
          <form id="patrimony-add-form" onSubmit={handleSubmit} className="space-y-3 text-xs">
            <FormField label="Nombre del Activo" htmlFor="patrimony-name" required>
              <Input
                id="patrimony-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="ej: Micrófono Inalámbrico Shure Beta 58A"
              />
            </FormField>

            <div className="grid grid-cols-2 gap-3">
              <FormField label="Categoría" htmlFor="patrimony-category">
                <Select
                  id="patrimony-category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value as PatrimonyItem['category'])}
                >
                  <option value="sound_multimedia">Audio & Video</option>
                  <option value="instruments">Instrumentos</option>
                  <option value="computers">Computación</option>
                  <option value="furniture">Mobiliario</option>
                  <option value="real_estate">Inmuebles</option>
                </Select>
              </FormField>

              <FormField
                label="Valor Compra"
                htmlFor="patrimony-acquisition-value"
                required
                error={valueError}
              >
                <MoneyInput
                  id="patrimony-acquisition-value"
                  required
                  value={acquisitionValue}
                  onChange={(formatted) => {
                    setAcquisitionValue(formatted);
                    if (formatted) setValueError('');
                  }}
                  currencySymbol={currencySymbol}
                  placeholder="250000"
                />
              </FormField>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <FormField label="Ubicación" htmlFor="patrimony-location" required>
                <Input
                  id="patrimony-location"
                  type="text"
                  required
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="ej: Altar Principal"
                />
              </FormField>

              <FormField label="Estado" htmlFor="patrimony-condition">
                <Select
                  id="patrimony-condition"
                  value={condition}
                  onChange={(e) => setCondition(e.target.value as PatrimonyItem['condition'])}
                >
                  <option value="excellent">Excelente</option>
                  <option value="good">Bueno</option>
                  <option value="needs_repair">Requiere Reparación</option>
                </Select>
              </FormField>
            </div>

            <FormField label="Responsable / Custodio" htmlFor="patrimony-responsible" required>
              <Input
                id="patrimony-responsible"
                type="text"
                required
                value={responsiblePerson}
                onChange={(e) => setResponsiblePerson(e.target.value)}
                placeholder="ej: David Gutiérrez (Sonidista)"
              />
            </FormField>
          </form>
        </Modal.Body>

        <Modal.Footer>
          <Button variant="outline" size="md" onClick={closeAddModal}>
            Cancelar
          </Button>
          <Button variant="primary" size="md" type="submit" form="patrimony-add-form">
            Registrar Activo
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};
