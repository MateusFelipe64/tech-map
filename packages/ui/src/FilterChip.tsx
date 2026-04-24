import type { ButtonHTMLAttributes } from 'react';

interface FilterChipProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  label: string;
  active?: boolean;
}

export function FilterChip({ label, active = false, className = '', ...props }: FilterChipProps) {
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={active}
      aria-label={`Filtrar por ${label}`}
      className={[
        'px-3 py-1.5 rounded-full text-sm font-medium transition-colors duration-150',
        'focus:outline-none focus-visible:outline-2 focus-visible:outline-[var(--accent-primary)] focus-visible:outline-offset-2',
        active
          ? 'bg-[var(--accent-primary)] text-white'
          : 'bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)]',
        className,
      ].join(' ')}
      {...props}
    >
      {label}
    </button>
  );
}
