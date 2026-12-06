import React, { useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useMountEffect } from '../../hooks/use-mount-effect';

interface TooltipProps {
  label: string;
  children: React.ReactNode;
  className?: string;
}

/** Tooltip rendered outside scroll containers; visible on hover and keyboard focus. */
export const Tooltip: React.FC<TooltipProps> = ({ label, children, className = '' }) => {
  const anchor = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState<{ top: number; left: number } | null>(null);
  const show = () => {
    const rect = anchor.current?.getBoundingClientRect();
    if (rect) setPosition({ top: Math.max(20, Math.min(window.innerHeight - 20, rect.top + rect.height / 2)), left: rect.right + 8 });
  };
  useMountEffect(() => {
    const hide = () => setPosition(null);
    window.addEventListener('scroll', hide, true);
    window.addEventListener('resize', hide);
    return () => { window.removeEventListener('scroll', hide, true); window.removeEventListener('resize', hide); };
  });
  return <div ref={anchor} className={className} onMouseEnter={show} onMouseLeave={() => setPosition(null)} onFocus={show} onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setPosition(null); }}>
    {children}
    {position && createPortal(<div role="tooltip" className="fixed -translate-y-1/2 px-2.5 py-1.5 rounded-lg bg-[#462371] dark:bg-purple-800 border border-[#321856] dark:border-purple-600 text-white text-xs font-semibold whitespace-nowrap shadow-lg shadow-[#321856]/30 dark:shadow-black/50 z-50 pointer-events-none" style={{ top: position.top, left: position.left }}>{label}</div>, document.body)}
  </div>;
};
