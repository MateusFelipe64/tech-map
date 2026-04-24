import type { ReactNode } from 'react';

interface EmptyStateProps {
  title: string;
  description: string;
  action?: ReactNode;
}

export function EmptyState({ title, description, action }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-20 px-4 text-center">
      <div className="w-16 h-16 mb-4 rounded-full bg-[var(--bg-elevated)] flex items-center justify-center" aria-hidden="true">
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none" className="text-[var(--text-muted)]">
          <circle cx="16" cy="16" r="12" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 3" />
          <path d="M16 10v6M16 20v1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </div>
      <h3 className="text-base font-semibold text-[var(--text-primary)] mb-1">{title}</h3>
      <p className="text-sm text-[var(--text-muted)] mb-4 max-w-xs leading-relaxed">{description}</p>
      {action}
    </div>
  );
}
