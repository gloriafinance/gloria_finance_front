import { Globe } from 'lucide-react';
import React from 'react';
import type { SupportedLang } from '../../i18n/translations';
import { SearchableSelect } from '../ui';

const LANGUAGE_OPTIONS = [
  { value: 'pt-BR', label: '🇧🇷 Português' },
  { value: 'es', label: '🇪🇸 Español' },
  { value: 'en', label: '🇺🇸 English' },
];

interface PublicLanguageSelectorProps {
  language: SupportedLang;
  label: string;
  onChange: (language: SupportedLang) => void;
}

/**
 * Public pages have no session, so they manage their own language selection.
 */
export const PublicLanguageSelector: React.FC<PublicLanguageSelectorProps> = ({
  language,
  label,
  onChange,
}) => {
  return (
    <div className="w-[10.5rem]">
      <SearchableSelect
        sizeVariant="sm"
        searchable={false}
        clearable={false}
        leftIcon={<Globe className="h-3.5 w-3.5" />}
        ariaLabel={label}
        placeholder={label}
        value={language}
        options={LANGUAGE_OPTIONS}
        onChange={(value) => onChange(value as SupportedLang)}
      />
    </div>
  );
};
