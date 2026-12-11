import React, { useState } from 'react';
import {
  Package,
  Plus,
  Search,
  MapPin,
  User,
  Shield,
  Calendar,
  DollarSign,
  Tag,
} from 'lucide-react';
import { PatrimonyItem, ChurchTenant } from '../types/gloria';
import { PageHeader, PageHeaderAction, Select } from './ui';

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
  const [location, setLocation] = useState('Cabina de Sonido Central');
  const [condition, setCondition] = useState<PatrimonyItem['condition']>('excellent');
  const [responsiblePerson, setResponsiblePerson] = useState('');

  const totalPatrimonyValue = items.reduce((sum, item) => sum + item.currentValue, 0);

  const filteredItems = items.filter(
    (i) =>
      i.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      i.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
      i.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
      i.responsiblePerson.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !acquisitionValue) return;

    const val = parseFloat(acquisitionValue);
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
    setIsAddModalOpen(false);
  };

  const getConditionBadge = (cond: PatrimonyItem['condition']) => {
    switch (cond) {
      case 'excellent':
        return (
          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase bg-emerald-100 text-emerald-800">
            Excelente
          </span>
        );
      case 'good':
        return (
          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase bg-blue-100 text-blue-800">
            Bueno
          </span>
        );
      case 'needs_repair':
        return (
          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase bg-[#FF9E01]/15 text-[#9e6200] border border-[#FF9E01]/30">
            Requiere Mantención
          </span>
        );
      default:
        return (
          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase bg-red-100 text-red-800">
            Dañado
          </span>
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
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Buscar por código, nombre de equipo, ubicación o responsable..."
            className="w-full pl-9 pr-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl text-slate-800 placeholder-slate-400 focus:outline-none focus:border-[#462371]"
          />
        </div>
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
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-white rounded-2xl p-6 max-w-md w-full shadow-2xl space-y-4">
            <h3 className="text-base font-bold text-slate-900">Registrar Bien Patrimonial</h3>
            <form onSubmit={handleSubmit} className="space-y-3 text-xs">
              <div>
                <label className="font-semibold text-slate-700 block mb-1">Nombre del Activo</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="ej: Micrófono Inalámbrico Shure Beta 58A"
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:outline-none focus:border-[#462371]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Categoría</label>
                  <Select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as any)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:outline-none focus:border-[#462371]"
                  >
                    <option value="sound_multimedia">Audio & Video</option>
                    <option value="instruments">Instrumentos</option>
                    <option value="computers">Computación</option>
                    <option value="furniture">Mobiliario</option>
                    <option value="real_estate">Inmuebles</option>
                  </Select>
                </div>

                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Valor Compra</label>
                  <input
                    type="number"
                    required
                    value={acquisitionValue}
                    onChange={(e) => setAcquisitionValue(e.target.value)}
                    placeholder="250000"
                    className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:outline-none focus:border-[#462371]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Ubicación</label>
                  <input
                    type="text"
                    required
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="ej: Altar Principal"
                    className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:outline-none focus:border-[#462371]"
                  />
                </div>

                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Estado</label>
                  <Select
                    value={condition}
                    onChange={(e) => setCondition(e.target.value as any)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:outline-none focus:border-[#462371]"
                  >
                    <option value="excellent">Excelente</option>
                    <option value="good">Bueno</option>
                    <option value="needs_repair">Requiere Reparación</option>
                  </Select>
                </div>
              </div>

              <div>
                <label className="font-semibold text-slate-700 block mb-1">Responsable / Custodio</label>
                <input
                  type="text"
                  required
                  value={responsiblePerson}
                  onChange={(e) => setResponsiblePerson(e.target.value)}
                  placeholder="ej: David Gutiérrez (Sonidista)"
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:outline-none focus:border-[#462371]"
                />
              </div>

              <div className="pt-3 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-slate-600 hover:bg-slate-100 font-semibold"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-[#462371] hover:bg-[#321856] active:bg-[#321856] text-white font-bold shadow-sm shadow-purple-950/20"
                >
                  Registrar Activo
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
