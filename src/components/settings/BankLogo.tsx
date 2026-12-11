import { Landmark } from 'lucide-react';
import React, { useState } from 'react';

interface BankLogoProps {
  url?: string;
  name: string;
  code?: string;
}

/**
 * Bank logo with a compact COMPE-code fallback when BrasilAPI has no logo or
 * the CDN image fails.
 */
export const BankLogo: React.FC<BankLogoProps> = ({ url, name, code }) => {
  const [failed, setFailed] = useState(false);

  if (!url || failed) {
    return (
      <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400">
        {code ? (
          <p className="text-[8px] font-black leading-none">{code}</p>
        ) : (
          <Landmark className="h-3 w-3" />
        )}
      </div>
    );
  }

  return (
    <img
      src={url}
      alt={name}
      title={name}
      loading="lazy"
      decoding="async"
      className="h-5 w-5 shrink-0 rounded-md object-contain"
      onError={() => setFailed(true)}
    />
  );
};
