import React from 'react';

export interface SwitchProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: React.ReactNode;
  description?: string;
  disabled?: boolean;
  size?: 'sm' | 'md';
  id?: string;
  className?: string;
}

export const Switch: React.FC<SwitchProps> = ({
  checked,
  onChange,
  label,
  description,
  disabled = false,
  size = 'md',
  id,
  className = '',
}) => {
  const isSm = size === 'sm';

  return (
    <label
      htmlFor={id}
      className={`inline-flex items-start gap-3 cursor-pointer select-none group ${
        disabled ? 'opacity-50 cursor-not-allowed' : ''
      } ${className}`}
    >
      <div className="relative inline-flex items-center shrink-0 mt-0.5">
        <input
          id={id}
          type="checkbox"
          checked={checked}
          disabled={disabled}
          onChange={(e) => onChange(e.target.checked)}
          className="sr-only peer"
        />
        <div
          className={`${
            isSm ? 'w-8 h-4.5' : 'w-10 h-5.5'
          } rounded-full transition-colors ${
            checked
              ? 'bg-[#462371] dark:bg-purple-600'
              : 'bg-slate-300 dark:bg-slate-700'
          } peer-focus-visible:ring-2 peer-focus-visible:ring-[#462371]/30`}
        />
        <div
          className={`absolute left-0.5 bg-white rounded-full transition-transform shadow-xs ${
            isSm ? 'w-3.5 h-3.5' : 'w-4.5 h-4.5'
          } ${checked ? (isSm ? 'translate-x-3.5' : 'translate-x-4.5') : 'translate-x-0'}`}
        />
      </div>

      {(label || description) && (
        <div className="text-left leading-tight">
          {label && (
            <span className="block text-xs font-semibold text-slate-800 dark:text-slate-200 group-hover:text-slate-900 dark:group-hover:text-white transition-colors">
              {label}
            </span>
          )}
          {description && (
            <span className="block text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
              {description}
            </span>
          )}
        </div>
      )}
    </label>
  );
};
