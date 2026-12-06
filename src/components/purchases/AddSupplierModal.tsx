import React, { useState } from 'react';
import { Building2, Phone, Mail, MapPin, AlertCircle } from 'lucide-react';
import { useTranslation } from '../../i18n/useTranslation';
import { Supplier, SupplierType } from '../../types/gloria';
import { Modal } from '../ui/Modal';
import { FormField } from '../ui/FormField';
import { Input } from '../ui/Input';
import { Select } from '../ui/Select';
import { Button } from '../ui/Button';
import { useRegisterSupplierMutation } from '../../hooks/usePurchaseApiQueries';
import { useAuthStore } from '../../store/useAuthStore';
import { useGloriaStore } from '../../store/useGloriaStore';

interface AddSupplierModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddSupplier?: (supplier: Omit<Supplier, 'id' | 'createdAt'>) => void;
}

export const AddSupplierModal: React.FC<AddSupplierModalProps> = ({
  isOpen,
  onClose,
  onAddSupplier,
}) => {
  const { t } = useTranslation();
  const registerMutation = useRegisterSupplierMutation();

  const sessionChurchId = useAuthStore((s) => s.churchSession?.churchId);
  const localChurchId = useGloriaStore((s) => s.church?.id);
  const churchId = sessionChurchId || localChurchId || '';

  const [name, setName] = useState('');
  const [dni, setDni] = useState('');
  const [type, setType] = useState<SupplierType>('SUPPLIER');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [street, setStreet] = useState('');
  const [number, setNumber] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [zipCode, setZipCode] = useState('');
  const [error, setError] = useState<string | null>(null);

  const resetForm = () => {
    setName('');
    setDni('');
    setType('SUPPLIER');
    setPhone('');
    setEmail('');
    setStreet('');
    setNumber('');
    setCity('');
    setState('');
    setZipCode('');
    setError(null);
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const trimmedName = name.trim();
    const trimmedDni = dni.trim();
    const trimmedPhone = phone.trim();
    const trimmedStreet = street.trim();
    const trimmedNumber = number.trim();
    const trimmedCity = city.trim();
    const trimmedState = state.trim();
    const trimmedZipCode = zipCode.trim();

    if (!trimmedName) {
      setError(t.purchases.suppliers.name);
      return;
    }
    if (!trimmedDni) {
      setError(t.purchases.suppliers.dni);
      return;
    }
    if (!trimmedPhone) {
      setError(t.purchases.suppliers.modal.phoneRequired);
      return;
    }
    if (
      !trimmedStreet ||
      !trimmedNumber ||
      !trimmedCity ||
      !trimmedState ||
      !trimmedZipCode
    ) {
      setError(t.purchases.suppliers.modal.addressRequired);
      return;
    }

    if (!churchId) {
      setError('Identificação da igreja não encontrada na sessão.');
      return;
    }

    try {
      await registerMutation.mutateAsync({
        churchId,
        type,
        dni: trimmedDni,
        name: trimmedName,
        phone: trimmedPhone,
        email: email.trim() || undefined,
        address: {
          street: trimmedStreet,
          number: trimmedNumber,
          city: trimmedCity,
          state: trimmedState,
          zipCode: trimmedZipCode,
        },
      });

      onAddSupplier?.({
        name: trimmedName,
        dni: trimmedDni,
        type,
        phone: trimmedPhone,
        email: email.trim() || undefined,
        address: {
          street: trimmedStreet,
          number: trimmedNumber,
          city: trimmedCity,
          state: trimmedState,
          zipCode: trimmedZipCode,
        },
      });

      handleClose();
    } catch (err: any) {
      const apiErrorMessage =
        err?.body?.message ||
        err?.message ||
        t.purchases.suppliers.modal.errorCreating;
      setError(apiErrorMessage);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={handleClose} size="lg">
      <Modal.Header
        title={t.purchases.suppliers.modal.title}
        subtitle={t.purchases.suppliers.subtitle}
        icon={<Building2 className="w-5 h-5 text-[#462371] dark:text-purple-300" />}
        onClose={handleClose}
      />

      <form onSubmit={handleSubmit} className="flex flex-col flex-1 overflow-hidden">
        <Modal.Body className="space-y-4">
          {error && (
            <div className="p-3 bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-800 rounded-xl flex items-center gap-2 text-rose-800 dark:text-rose-300 text-xs">
              <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
              <span>{error}</span>
            </div>
          )}

          {/* Name */}
          <FormField label={t.purchases.suppliers.modal.name} required>
            <Input
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ex: Comercial Eléctrica Ltda."
            />
          </FormField>

          {/* DNI & Type */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <FormField label={t.purchases.suppliers.modal.dni} required>
              <Input
                required
                value={dni}
                onChange={(e) => setDni(e.target.value)}
                placeholder="Ex: 12.345.678/0001-90"
                className="font-mono"
              />
            </FormField>

            <FormField label={t.purchases.suppliers.modal.type} required>
              <Select
                value={type}
                onChange={(e) => setType(e.target.value as SupplierType)}
              >
                <option value="SUPPLIER">{t.purchases.suppliers.types.supplier}</option>
                <option value="TECHNOLOGY_PROVIDER">{t.purchases.suppliers.types.technology}</option>
                <option value="FINANCIAL_PROVIDER">{t.purchases.suppliers.types.financial}</option>
                <option value="LOGISTICS_PROVIDER">{t.purchases.suppliers.types.logistics}</option>
                <option value="CONSULTING_PROVIDER">{t.purchases.suppliers.types.consulting}</option>
                <option value="MAINTENANCE_PROVIDER">{t.purchases.suppliers.types.maintenance}</option>
                <option value="INDIVIDUAL">{t.purchases.suppliers.types.individual}</option>
              </Select>
            </FormField>
          </div>

          {/* Phone & Email */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <FormField label={t.purchases.suppliers.modal.phone} required>
              <Input
                required
                leftIcon={<Phone className="w-4 h-4" />}
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="(11) 98765-4321"
              />
            </FormField>

            <FormField label={t.purchases.suppliers.modal.email}>
              <Input
                type="email"
                leftIcon={<Mail className="w-4 h-4" />}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="contato@empresa.com"
              />
            </FormField>
          </div>

          {/* Address Section */}
          <div className="p-3.5 bg-slate-50/70 dark:bg-slate-800/40 rounded-2xl border border-slate-200/80 dark:border-slate-700/80 space-y-2.5">
            <span className="text-[11px] font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#462371] dark:text-purple-400" />
              <span>{t.purchases.suppliers.modal.address} *</span>
            </span>

            <div className="grid grid-cols-3 gap-2">
              <div className="col-span-2">
                <Input
                  required
                  value={street}
                  onChange={(e) => setStreet(e.target.value)}
                  placeholder={t.purchases.suppliers.modal.street}
                />
              </div>
              <div>
                <Input
                  required
                  value={number}
                  onChange={(e) => setNumber(e.target.value)}
                  placeholder={t.purchases.suppliers.modal.number}
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2">
              <div>
                <Input
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder={t.purchases.suppliers.modal.city}
                />
              </div>
              <div>
                <Input
                  required
                  value={state}
                  onChange={(e) => setState(e.target.value)}
                  placeholder={t.purchases.suppliers.modal.state}
                />
              </div>
              <div>
                <Input
                  required
                  value={zipCode}
                  onChange={(e) => setZipCode(e.target.value)}
                  placeholder={t.purchases.suppliers.modal.zipCode}
                  className="font-mono"
                />
              </div>
            </div>
          </div>
        </Modal.Body>

        <Modal.Footer>
          <Button
            variant="outline"
            size="md"
            type="button"
            onClick={handleClose}
            disabled={registerMutation.isPending}
          >
            {t.purchases.suppliers.modal.cancel}
          </Button>
          <Button
            variant="primary"
            size="md"
            type="submit"
            isLoading={registerMutation.isPending}
          >
            {registerMutation.isPending
              ? t.purchases.suppliers.modal.saving
              : t.purchases.suppliers.modal.save}
          </Button>
        </Modal.Footer>
      </form>
    </Modal>
  );
};
