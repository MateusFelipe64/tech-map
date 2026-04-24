import type { HealthScore } from '@techmap/types';

const SCORE_STYLES: Record<HealthScore, { dot: string; label: string; text: string }> = {
  engajado: { dot: 'bg-[var(--accent-success)]', label: 'Engajado', text: 'text-[var(--accent-success)]' },
  ativo: { dot: 'bg-blue-400', label: 'Ativo', text: 'text-blue-400' },
  'em risco': { dot: 'bg-[var(--accent-warning)]', label: 'Em risco', text: 'text-[var(--accent-warning)]' },
  'churn iminente': { dot: 'bg-[var(--accent-danger)]', label: 'Volte logo!', text: 'text-[var(--accent-danger)]' },
};

interface HealthScoreIndicatorProps {
  score: HealthScore;
}

export function HealthScoreIndicator({ score }: HealthScoreIndicatorProps) {
  const styles = SCORE_STYLES[score];
  return (
    <span
      className={`inline-flex items-center gap-1.5 text-xs ${styles.text}`}
      aria-label={`Status de engajamento: ${styles.label}`}
      title={`Engajamento: ${styles.label}`}
    >
      <span className={`w-2 h-2 rounded-full ${styles.dot}`} aria-hidden="true" />
      {styles.label}
    </span>
  );
}
