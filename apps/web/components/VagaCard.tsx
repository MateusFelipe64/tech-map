'use client';

import type { Vaga } from '@techmap/types';
import { Badge } from '@techmap/ui';

const MAX_VISIBLE_LABELS = 4;
const NIVEL_LABELS = new Set([
  'Jovem Aprendiz', 'Estágio', 'Júnior', 'Trainee', 'Pleno', 'Sênior', 'Especialista', 'A verificar',
]);

function formatRelativeDate(isoDate: string): string {
  const diff = Date.now() - new Date(isoDate).getTime();
  const days = Math.floor(diff / (24 * 60 * 60_000));
  if (days === 0) return 'hoje';
  if (days === 1) return 'ontem';
  if (days < 30) return `há ${days} dias`;
  const months = Math.floor(days / 30);
  return months === 1 ? 'há 1 mês' : `há ${months} meses`;
}

function getDisplayLabels(labels: string[]): { visible: string[]; overflow: number } {
  const filtered = labels.filter((l) => !NIVEL_LABELS.has(l));
  const visible = filtered.slice(0, MAX_VISIBLE_LABELS);
  const overflow = Math.max(0, filtered.length - MAX_VISIBLE_LABELS);
  return { visible, overflow };
}

interface VagaCardProps {
  vaga: Vaga;
  onView: (vaga: Vaga) => void;
  onExternalClick: (vaga: Vaga) => void;
}

const REPO_LABELS: Record<Vaga['repo'], string> = {
  'frontendbr': 'Frontend BR',
  'backend-br': 'Backend BR',
};

export function VagaCard({ vaga, onView, onExternalClick }: VagaCardProps) {
  const { visible, overflow } = getDisplayLabels(vaga.labels);

  function handleCardClick() {
    onView(vaga);
  }

  function handleExternalClick(e: React.MouseEvent) {
    e.stopPropagation();
    onExternalClick(vaga);
  }

  return (
    <article
      className="bg-[var(--bg-elevated)] border border-[var(--border-subtle)] rounded-xl p-4 flex flex-col gap-3 hover:bg-[var(--bg-hover)] hover:border-[var(--border-strong)] transition-colors duration-150 cursor-pointer"
      onClick={handleCardClick}
      tabIndex={0}
      role="article"
      aria-label={`Vaga: ${vaga.title}, nível ${vaga.nivel}`}
      onKeyDown={(e) => e.key === 'Enter' && handleCardClick()}
    >
      {/* Header */}
      <div className="flex items-start gap-2">
        <Badge nivel={vaga.nivel} />
        <span className="text-xs text-[var(--text-muted)] ml-auto flex-none">
          {REPO_LABELS[vaga.repo]}
        </span>
      </div>

      {/* Title */}
      <h3 className="text-sm font-semibold text-[var(--text-primary)] leading-snug line-clamp-2">
        {vaga.title}
      </h3>

      {/* Labels */}
      {visible.length > 0 && (
        <div className="flex flex-wrap gap-1.5" aria-label="Tags da vaga">
          {visible.map((label) => (
            <span
              key={label}
              className="px-2 py-0.5 rounded-full text-xs bg-[var(--bg-hover)] text-[var(--text-muted)] border border-[var(--border-subtle)]"
            >
              {label}
            </span>
          ))}
          {overflow > 0 && (
            <span className="px-2 py-0.5 rounded-full text-xs bg-[var(--bg-hover)] text-[var(--text-muted)]">
              +{overflow}
            </span>
          )}
        </div>
      )}

      {/* Footer */}
      <div className="flex items-center justify-between mt-auto pt-1">
        <span className="text-xs text-[var(--text-muted)]">
          {formatRelativeDate(vaga.createdAt)}
        </span>
        <a
          href={vaga.htmlUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={handleExternalClick}
          aria-label={`Ver "${vaga.title}" no GitHub (abre em nova aba)`}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-[var(--bg-hover)] border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--border-subtle)] rounded-xl transition-colors duration-150 focus:outline-none focus-visible:outline-2 focus-visible:outline-[var(--accent-primary)] focus-visible:outline-offset-2"
        >
          Ver no GitHub
          <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
            <path d="M1.5 8.5L8.5 1.5M8.5 1.5H4M8.5 1.5V6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>
      </div>
    </article>
  );
}
