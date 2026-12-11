import React from 'react';
import { CurrencyFormatter } from '../../lib/formatters';

export interface MoneyInputProps {
  value: string;
  onChange: (formattedValue: string, numericValue: number) => void;
  currencySymbol?: string;
  label?: string;
  required?: boolean;
  disabled?: boolean;
  placeholder?: string;
  error?: string;
  className?: string;
  id?: string;
  onKeyDown?: React.KeyboardEventHandler<HTMLInputElement>;
}

export const MoneyInput: React.FC<MoneyInputProps> = ({
  value,
  onChange,
  currencySymbol = 'R$',
  label,
  required = false,
  disabled = false,
  placeholder,
  error,
  className = '',
  id,
  onKeyDown,
}) => {
  const dynamicPlaceholder = placeholder || CurrencyFormatter.getPlaceholder(currencySymbol);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawDigits = e.target.value.replace(/\D/g, '');
    if (!rawDigits) {
      onChange('', 0);
      return;
    }
    const formatted = CurrencyFormatter.formatInput(rawDigits, currencySymbol);
    const numeric = CurrencyFormatter.cleanCurrency(formatted, currencySymbol);
    onChange(formatted, numeric);
  };

  return (
    <div className={`space-y-1 ${className}`}>
      {label && (
        <label
          htmlFor={id}
          className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider"
        >
          {label} {required && <span className="text-rose-500">*</span>}
        </label>
      )}

      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
          <span className="text-xs font-bold text-slate-400 dark:text-slate-500 select-none">
            {currencySymbol}
          </span>
        </div>
        <input
          id={id}
          type="text"
          inputMode="numeric"
          disabled={disabled}
          required={required}
          value={value}
          onChange={handleChange}
          onKeyDown={onKeyDown}
          placeholder={dynamicPlaceholder}
          className={`w-full pl-10 pr-3.5 py-2.5 bg-slate-50 dark:bg-slate-800/80 border ${
            error
              ? 'border-rose-400 dark:border-rose-600 focus:ring-rose-200'
              : 'border-slate-200 dark:border-slate-700 focus:ring-[#462371]/20 focus:border-[#462371]'
          } rounded-xl text-xs font-mono font-bold text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed`}
        />
      </div>

      {error && <p className="text-[11px] text-rose-500 font-medium">{error}</p>}
    </div>
  );
};
