import { ShieldCheck } from 'lucide-react';
import React from 'react';
import type {
  MemberRegistrationCopy,
  SupportedLang,
} from '../../i18n/translations';
import { PublicLanguageSelector } from './PublicLanguageSelector';

interface MemberRegistrationShellProps {
  copy: MemberRegistrationCopy;
  language: SupportedLang;
  onLanguageChange: (language: SupportedLang) => void;
  children: React.ReactNode;
}

/**
 * Branded, responsive frame for the public registration page. It is rendered
 * outside the authenticated ERP shell: no sidebar, no session controls.
 */
export const MemberRegistrationShell: React.FC<
  MemberRegistrationShellProps
> = ({ copy, language, onLanguageChange, children }) => {
  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-100 font-sans text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <div className="relative mx-auto flex min-h-screen w-full max-w-6xl flex-col lg:my-6 lg:min-h-[calc(100vh-3rem)] lg:flex-row lg:overflow-hidden lg:rounded-[2rem] lg:bg-slate-50 lg:shadow-2xl lg:shadow-slate-300/50 lg:dark:bg-slate-950 lg:dark:shadow-black/40">
        {/* Brand panel (desktop only) */}
        <aside className="relative hidden shrink-0 overflow-hidden bg-gradient-to-br from-[#462371] via-[#321856] to-[#1b0c2e] p-10 text-white lg:flex lg:w-[44%] lg:flex-col lg:justify-between xl:p-12">
          <div className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-purple-500/25 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-28 -right-20 h-80 w-80 rounded-full bg-[#3bd501]/15 blur-3xl" />

          <div className="relative z-10">
            <img
              src="/images/whiteLogoHorizontal.png"
              alt="Gloria Finance"
              className="h-9 w-auto object-contain"
              onError={(event) => {
                const target = event.target as HTMLImageElement;
                if (!target.src.includes('logoHorizontal')) {
                  target.src = '/images/logoHorizontal.png';
                }
              }}
            />
          </div>

          <div className="relative z-10 space-y-5">
            <p className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#FF9E01]">
              {copy.eyebrow}
            </p>
            <p className="max-w-sm text-3xl font-black leading-tight tracking-tight xl:text-4xl">
              {copy.title}
            </p>
            <p className="max-w-sm text-sm leading-relaxed text-purple-200">
              {copy.brandTagline}
            </p>
          </div>

          <div className="relative z-10 space-y-2 border-t border-white/10 pt-5 text-[11px] text-purple-200/90">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-400" />
              <p>{copy.secureNote}</p>
            </div>
            <p className="text-purple-300/60">Gloria Finance</p>
          </div>
        </aside>

        {/* Content */}
        <main className="flex min-w-0 flex-1 flex-col">
          <div className="flex items-center justify-between gap-3 px-4 pt-5 sm:px-8 lg:justify-end lg:px-12 lg:pt-8">
            <img
              src="/images/logoHorizontal.png"
              alt="Gloria Finance"
              className="h-8 w-auto object-contain lg:hidden"
            />
            <PublicLanguageSelector
              language={language}
              label={copy.language}
              onChange={onLanguageChange}
            />
          </div>

          <div className="flex flex-1 items-start justify-center px-4 pb-10 pt-6 sm:px-8 lg:px-12 lg:py-10">
            <div className="w-full max-w-xl">{children}</div>
          </div>

          <footer className="px-4 pb-6 text-center text-[10px] text-slate-400 dark:text-slate-500 sm:px-8 lg:hidden">
            {copy.secureNote} · Gloria Finance
          </footer>
        </main>
      </div>
    </div>
  );
};
