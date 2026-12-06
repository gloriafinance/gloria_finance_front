import React, { useRef, useState } from 'react';
import { Building2, Eye, FileText, Trash2, UploadCloud } from 'lucide-react';
import { useTranslation } from '../../i18n/useTranslation';
import { Button, Input } from '../ui';

interface VoucherUploadProps {
  file?: File | null;
  onSelect: (file: File) => void;
  onRemove: () => void;
  onPreview?: () => void;
  disabled?: boolean;
  required?: boolean;
  error?: string;
  title?: string;
  helper?: string;
  attachedLabel?: string;
  accept?: string;
  fileInputRef?: React.RefObject<HTMLInputElement | null>;
}

export const VoucherUpload: React.FC<VoucherUploadProps> = ({ file, onSelect, onRemove, onPreview, disabled, required, error, title, helper, attachedLabel, accept = ".pdf,image/*", fileInputRef }) => {
  const { t } = useTranslation();
  const internalRef = useRef<HTMLInputElement>(null);
  const inputRef = fileInputRef || internalRef;
  const uploadTitle = title || t.addRecord.voucherTitle;
  const [dragging, setDragging] = useState(false);
  const [selectionError, setSelectionError] = useState('');
  const choose = (selected?: File) => {
    if (selected) {
      const extension = selected.name.split('.').pop()?.toLowerCase();
      const allowedExtensions = accept.includes('image/*')
        ? selected.type.startsWith('image/') || extension === 'pdf' || selected.type === 'application/pdf'
        : ['pdf', 'jpg', 'jpeg', 'png', 'webp'].includes(extension || '');
      if (selected.size > 10 * 1024 * 1024) setSelectionError(t.addRecord.errFileSize);
      else if (!allowedExtensions) setSelectionError(t.addRecord.errFileType);
      else { setSelectionError(''); onSelect(selected); }
    }
    if (inputRef.current) inputRef.current.value = '';
  };

  return (
    <div className="p-4 rounded-2xl bg-purple-50/50 dark:bg-purple-950/20 border border-purple-100 dark:border-purple-900/40 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="font-bold text-[#462371] dark:text-purple-300 text-xs flex items-center gap-1.5">
          <Building2 className="w-3.5 h-3.5" /> {uploadTitle}{required && ' *'}
        </p>
        <p className="text-[10px] text-slate-400 dark:text-slate-500">{t.addRecord.voucherFormats}</p>
      </div>
      <Input ref={inputRef} type="file" accept={accept} className="sr-only" disabled={disabled} aria-label={uploadTitle} onChange={(event) => choose(event.target.files?.[0])} />
      {!file ? (
        <div
          onDragOver={(event) => { event.preventDefault(); if (!disabled) setDragging(true); }}
          onDragLeave={() => setDragging(false)}
          onDrop={(event) => { event.preventDefault(); setDragging(false); if (!disabled) choose(event.dataTransfer.files[0]); }}
          onClick={() => { if (!disabled) inputRef.current?.click(); }}
          className={`p-5 rounded-2xl border-2 border-dashed transition-all text-center space-y-2 bg-white dark:bg-slate-900/60 ${dragging ? 'border-emerald-500 bg-emerald-50/50 dark:bg-emerald-950/60' : 'border-emerald-500/30 dark:border-emerald-800/40 hover:border-emerald-500 dark:hover:border-emerald-400'} ${disabled ? 'opacity-50' : 'cursor-pointer'}`}
        >
          <div className="w-10 h-10 rounded-full bg-emerald-50 dark:bg-emerald-950/80 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto"><UploadCloud className="w-5 h-5" /></div>
          <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">{helper || t.addRecord.voucherClickOrDrag}</p>
          <Button type="button" variant="outline" size="sm" disabled={disabled} onClick={(event) => { event.stopPropagation(); inputRef.current?.click(); }}>{t.common.search}</Button>
        </div>
      ) : (
        <div className="p-3.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <FileText className="w-4 h-4 text-[#462371] dark:text-purple-300 shrink-0" />
            <div className="min-w-0"><p className="font-semibold text-slate-900 dark:text-white truncate text-xs">{file.name}</p><p className="text-[10px] text-slate-500 dark:text-slate-400">{attachedLabel || t.addRecord.voucherAttached} · {(file.size / 1024).toFixed(1)} KB</p></div>
          </div>
          <div className="flex items-center gap-1">
            {onPreview && <Button type="button" variant="ghost" size="sm" disabled={disabled} aria-label={t.addRecord.voucherPreview} icon={<Eye className="w-4 h-4" />} onClick={onPreview} />}
            <Button type="button" variant="ghost" size="sm" disabled={disabled} aria-label={t.common.cancel} icon={<Trash2 className="w-4 h-4" />} onClick={() => { setSelectionError(''); onRemove(); }} />
          </div>
        </div>
      )}
      {(selectionError || error) && <p role="alert" className="text-[11px] font-semibold text-rose-500 dark:text-rose-400">{selectionError || error}</p>}
    </div>
  );
};
