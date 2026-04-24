import type { InputHTMLAttributes } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export function Input({ label, error, className = '', id, ...props }: InputProps) {
  return (
    <div className="flex flex-col gap-1">
      {label && (
        <label htmlFor={id} className="text-sm font-medium text-[var(--text-secondary)]">
          {label}
        </label>
      )}
      <input
        id={id}
        className={[
          'bg-[var(--bg-elevated)] border border-[var(--border-subtle)] rounded-xl px-3 py-2',
          'text-[var(--text-primary)] placeholder:text-[var(--text-muted)] text-sm',
          'focus:outline-none focus-visible:outline-2 focus-visible:outline-[var(--accent-primary)] focus-visible:outline-offset-2',
          'transition-colors duration-150',
          error && 'border-[var(--accent-danger)]',
          className,
        ]
          .filter(Boolean)
          .join(' ')}
        {...props}
      />
      {error && <p className="text-xs text-[var(--accent-danger)]">{error}</p>}
    </div>
  );
}
