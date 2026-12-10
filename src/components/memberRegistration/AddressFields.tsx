import { ChevronDown, MapPin } from 'lucide-react';
import React from 'react';
import type { MemberRegistrationCopy } from '../../i18n/translations';
import type { MemberRegistrationAddressValues } from '../../lib/memberRegistrationForm';
import { Button, FormField, Input } from '../ui';

interface AddressFieldsProps {
  copy: MemberRegistrationCopy;
  values: MemberRegistrationAddressValues;
  isOpen: boolean;
  onToggle: () => void;
  onChange: (
    field: keyof MemberRegistrationAddressValues,
    value: string
  ) => void;
}

interface AddressFieldConfig {
  field: keyof MemberRegistrationAddressValues;
  label: string;
  placeholder?: string;
  inputMode?: React.HTMLAttributes<HTMLInputElement>['inputMode'];
  autoComplete?: string;
}

/** Optional address block, collapsed by default to keep the form short. */
export const AddressFields: React.FC<AddressFieldsProps> = ({
  copy,
  values,
  isOpen,
  onToggle,
  onChange,
}) => {
  const fields: AddressFieldConfig[] = [
    {
      field: 'zipCode',
      label: copy.addressZipCode,
      inputMode: 'numeric',
      autoComplete: 'postal-code',
    },
    {
      field: 'street',
      label: copy.addressStreet,
      autoComplete: 'address-line1',
    },
    { field: 'number', label: copy.addressNumber, autoComplete: 'off' },
    {
      field: 'complement',
      label: copy.addressComplement,
      autoComplete: 'address-line2',
    },
    {
      field: 'district',
      label: copy.addressDistrict,
      autoComplete: 'address-level3',
    },
    {
      field: 'city',
      label: copy.addressCity,
      autoComplete: 'address-level2',
    },
    {
      field: 'state',
      label: copy.addressState,
      autoComplete: 'address-level1',
    },
  ];

  return (
    <div className="space-y-4 border-t border-slate-100 pt-5 dark:border-slate-800">
      <Button
        type="button"
        variant="outline"
        size="md"
        fullWidth
        icon={<MapPin className="h-4 w-4" />}
        rightIcon={
          <ChevronDown
            className={`h-4 w-4 transition-transform ${
              isOpen ? 'rotate-180' : ''
            }`}
          />
        }
        aria-expanded={isOpen}
        aria-controls="member-registration-address"
        onClick={onToggle}
      >
        {`${copy.addressTitle} ${copy.addressOptional}`}
      </Button>

      {isOpen && (
        <div
          id="member-registration-address"
          className="grid gap-4 sm:grid-cols-2"
        >
          {fields.map((config) => {
            const inputId = `member-registration-address-${config.field}`;

            return (
              <FormField
                key={config.field}
                label={config.label}
                htmlFor={inputId}
                className={
                  config.field === 'state' ? 'sm:col-span-2' : undefined
                }
              >
                <Input
                  id={inputId}
                  sizeVariant="lg"
                  value={values[config.field]}
                  placeholder={config.placeholder}
                  inputMode={config.inputMode}
                  autoComplete={config.autoComplete}
                  onChange={(event) =>
                    onChange(config.field, event.target.value)
                  }
                />
              </FormField>
            );
          })}
        </div>
      )}
    </div>
  );
};
