import { useMemo } from 'react';
import type { Vaga, Filters } from '@techmap/types';

function vagaMatchesQuery(vaga: Vaga, query: string): boolean {
  if (!query) return true;
  const normalized = query.toLowerCase();
  return (
    vaga.title.toLowerCase().includes(normalized) ||
    vaga.labels.some((l) => l.toLowerCase().includes(normalized))
  );
}

function vagaMatchesNivel(vaga: Vaga, nivel: Filters['nivel']): boolean {
  if (nivel === 'Todos') return true;
  return vaga.nivel === nivel;
}

function vagaMatchesLabels(vaga: Vaga, labels: string[]): boolean {
  if (labels.length === 0) return true;
  return labels.every((l) => vaga.labels.includes(l));
}

export function useFilteredVagas(vagas: Vaga[], filters: Filters): Vaga[] {
  return useMemo(
    () =>
      vagas.filter(
        (v) =>
          vagaMatchesNivel(v, filters.nivel) &&
          vagaMatchesLabels(v, filters.labels) &&
          vagaMatchesQuery(v, filters.query)
      ),
    [vagas, filters]
  );
}

export function deriveAvailableLabels(vagas: Vaga[]): string[] {
  const PRIORITY_LABELS = ['Remoto', 'CLT', 'PJ', 'React', 'Node.js', 'Python', 'Go', 'TypeScript'];
  const allLabels = new Set(vagas.flatMap((v) => v.labels));
  const priority = PRIORITY_LABELS.filter((l) => allLabels.has(l));
  const rest = [...allLabels].filter((l) => !PRIORITY_LABELS.includes(l)).sort();
  return [...priority, ...rest];
}
