import type { HTMLAttributes, ReactNode } from 'react';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  hover?: boolean;
}

export function Card({ children, hover = false, className = '', ...props }: CardProps) {
  return (
    <div
      className={[
        'bg-[var(--bg-elevated)] border border-[var(--border-subtle)] rounded-xl p-4',
        hover && 'hover:bg-[var(--bg-hover)] hover:border-[var(--border-strong)] transition-colors duration-150 cursor-pointer',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      {...props}
    >
      {children}
    </div>
  );
}
