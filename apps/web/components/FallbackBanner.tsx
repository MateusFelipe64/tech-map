export function FallbackBanner() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex items-center gap-2 px-4 py-2.5 bg-[var(--accent-warning)]/10 border border-[var(--accent-warning)]/30 rounded-xl text-sm text-[var(--accent-warning)]"
    >
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path d="M8 2L14 13H2L8 2Z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
        <path d="M8 7V9M8 11V11.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
      </svg>
      Mostrando vagas da última sincronização — sem conexão com o GitHub agora.
    </div>
  );
}
