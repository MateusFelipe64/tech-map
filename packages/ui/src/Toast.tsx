'use client';

import { useEffect } from 'react';

type ToastVariant = 'info' | 'success' | 'warning' | 'error';

const VARIANT_CLASSES: Record<ToastVariant, string> = {
  info: 'border-[var(--border-strong)] text-[var(--text-primary)]',
  success: 'border-[var(--accent-success)] text-[var(--accent-success)]',
  warning: 'border-[var(--accent-warning)] text-[var(--accent-warning)]',
  error: 'border-[var(--accent-danger)] text-[var(--accent-danger)]',
};

interface ToastProps {
  message: string;
  variant?: ToastVariant;
  onClose: () => void;
  durationMs?: number;
}

const DEFAULT_DURATION_MS = 4000;

export function Toast({ message, variant = 'info', onClose, durationMs = DEFAULT_DURATION_MS }: ToastProps) {
  useEffect(() => {
    const timer = setTimeout(onClose, durationMs);
    return () => clearTimeout(timer);
  }, [durationMs, onClose]);

  return (
    <div
      role="alert"
      aria-live="polite"
      className={`fixed bottom-4 right-4 z-50 flex items-center gap-3 bg-[var(--bg-elevated)] border rounded-xl px-4 py-3 text-sm shadow-lg ${VARIANT_CLASSES[variant]}`}
    >
      <span>{message}</span>
      <button
        onClick={onClose}
        aria-label="Fechar notificação"
        className="ml-1 text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors"
      >
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
          <path d="M2 2L12 12M12 2L2 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </button>
    </div>
  );
}
