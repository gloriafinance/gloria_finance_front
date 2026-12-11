import React, { useState } from 'react';
import {
  SearchableSelect,
  type SearchableSelectOption,
} from './SearchableSelect';

export type SelectSize = 'sm' | 'md' | 'lg';

export interface SelectOption {
  value: string | number;
  label: string;
  disabled?: boolean;
}

export interface SelectProps
  extends React.SelectHTMLAttributes<HTMLSelectElement> {
  sizeVariant?: SelectSize;
  leftIcon?: React.ReactNode;
  hasError?: boolean;
  options?: SelectOption[];
  fullWidth?: boolean;
}

function nodeToText(node: React.ReactNode): string {
  if (node === null || node === undefined || typeof node === 'boolean') {
    return '';
  }
  if (typeof node === 'string' || typeof node === 'number') {
    return String(node);
  }
  if (Array.isArray(node)) {
    return node.map(nodeToText).join('');
  }
  if (React.isValidElement(node)) {
    return nodeToText((node.props as { children?: React.ReactNode }).children);
  }
  return '';
}

function extractOptions(children: React.ReactNode): SearchableSelectOption[] {
  const result: SearchableSelectOption[] = [];

  const visit = (node: React.ReactNode) => {
    React.Children.forEach(node, (child) => {
      if (!React.isValidElement(child)) return;

      if (child.type === 'option') {
        const option = child.props as React.OptionHTMLAttributes<HTMLOptionElement>;
        const label = nodeToText(option.children);
        result.push({
          value: String(option.value ?? label),
          label,
          disabled: option.disabled,
        });
        return;
      }

      if (child.type === 'optgroup' || child.type === React.Fragment) {
        visit((child.props as { children?: React.ReactNode }).children);
      }
    });
  };

  visit(children);
  return result;
}

/**
 * Design-system select. The browser-native popup is replaced by the custom
 * SearchableSelect listbox while preserving the native select API
 * (`value`/`defaultValue`/`onChange` with `event.target.value`).
 */
export const Select: React.FC<SelectProps> = ({
  sizeVariant = 'md',
  leftIcon,
  hasError = false,
  options,
  fullWidth = true,
  className = '',
  children,
  disabled,
  value,
  defaultValue,
  onChange,
  id,
  name,
  ...props
}) => {
  const isControlled = value !== undefined && value !== null;
  const initialValue = isControlled
    ? String(value ?? '')
    : defaultValue !== undefined
      ? String(defaultValue)
      : '';
  const [uncontrolledValue, setUncontrolledValue] = useState(initialValue);
  const currentValue = isControlled ? String(value ?? '') : uncontrolledValue;

  const selectOptions: SearchableSelectOption[] = options
    ? options.map((option) => ({
        value: String(option.value),
        label: option.label,
        disabled: option.disabled,
      }))
    : extractOptions(children);

  const handleChange = (nextValue: string) => {
    if (!isControlled) setUncontrolledValue(nextValue);
    if (!onChange) return;

    const event = {
      target: { value: nextValue, name: name ?? '' },
      currentTarget: { value: nextValue, name: name ?? '' },
      preventDefault: () => {},
      stopPropagation: () => {},
    } as unknown as React.ChangeEvent<HTMLSelectElement>;

    onChange(event);
  };

  const ariaLabel =
    typeof props['aria-label'] === 'string' ? props['aria-label'] : undefined;

  return (
    <SearchableSelect
      id={id}
      ariaLabel={ariaLabel}
      options={selectOptions}
      value={currentValue}
      onChange={handleChange}
      placeholder=""
      disabled={disabled}
      hasError={hasError}
      leftIcon={leftIcon}
      sizeVariant={sizeVariant}
      fullWidth={fullWidth}
      searchable={false}
      clearable={false}
      className={className}
    />
  );
};

Select.displayName = 'Select';
