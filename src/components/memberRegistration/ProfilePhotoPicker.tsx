import { Camera, UserRound } from 'lucide-react';
import React, { useRef } from 'react';
import type { MemberRegistrationCopy } from '../../i18n/translations';
import { Button, Input } from '../ui';

interface ProfilePhotoPickerProps {
  copy: MemberRegistrationCopy;
  previewUrl: string | null;
  isPreparing: boolean;
  error?: string;
  disabled?: boolean;
  onSelect: (file: File) => void;
}

const ACCEPTED_PHOTO_TYPES = 'image/jpeg,image/png,image/webp';

/**
 * Avatar preview plus a document-picker trigger. The actual validation and
 * compression happen in the page through `prepareProfilePhoto`.
 */
export const ProfilePhotoPicker: React.FC<ProfilePhotoPickerProps> = ({
  copy,
  previewUrl,
  isPreparing,
  error,
  disabled = false,
  onSelect,
}) => {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (file) onSelect(file);
  };

  return (
    <div className="flex flex-col items-center gap-3 text-center">
      <div className="relative">
        <div className="flex h-28 w-28 items-center justify-center overflow-hidden rounded-full border-4 border-white bg-slate-100 text-slate-400 shadow-lg shadow-slate-200/70 dark:border-slate-800 dark:bg-slate-800 dark:text-slate-500 dark:shadow-none">
          {previewUrl ? (
            <img
              src={previewUrl}
              alt={copy.photoSectionTitle}
              className="h-full w-full object-cover"
            />
          ) : (
            <UserRound className="h-11 w-11" strokeWidth={1.6} />
          )}
        </div>
        <div className="absolute -bottom-1 -right-1 flex h-9 w-9 items-center justify-center rounded-full bg-[#462371] text-white shadow-lg ring-4 ring-white dark:ring-slate-900">
          <Camera className="h-4 w-4" />
        </div>
      </div>

      <Input
        ref={inputRef}
        type="file"
        accept={ACCEPTED_PHOTO_TYPES}
        className="sr-only"
        tabIndex={-1}
        aria-hidden="true"
        onChange={handleFileChange}
      />

      <Button
        variant="outline"
        size="md"
        icon={<Camera className="h-4 w-4" />}
        isLoading={isPreparing}
        disabled={disabled || isPreparing}
        onClick={() => inputRef.current?.click()}
      >
        {previewUrl ? copy.photoChange : copy.photoAdd}
      </Button>

      <p
        className={`max-w-xs text-[11px] leading-relaxed ${
          error
            ? 'font-semibold text-rose-500 dark:text-rose-400'
            : 'text-slate-500 dark:text-slate-400'
        }`}
        role={error ? 'alert' : undefined}
      >
        {error || copy.photoHint}
      </p>
    </div>
  );
};
