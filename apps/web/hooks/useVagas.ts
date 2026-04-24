'use client';

import { useQuery } from '@tanstack/react-query';
import type { Vaga } from '@techmap/types';
import { classifyVagaByTitleAndLabels } from '@techmap/classifier';

interface RawVagaResult {
  vagas: Array<Omit<Vaga, 'nivel'>>;
  source: 'github' | 'fallback';
}

const QUERY_KEY = ['vagas'] as const;

async function fetchAndClassifyVagas(): Promise<{ vagas: Vaga[]; source: 'github' | 'fallback' }> {
  const res = await fetch('/api/vagas');
  if (!res.ok) throw new Error(`Failed to fetch vagas: ${res.status}`);

  const data = (await res.json()) as RawVagaResult;

  const vagas: Vaga[] = data.vagas.map((v) => ({
    ...v,
    nivel: classifyVagaByTitleAndLabels({ title: v.title, labels: v.labels }),
  }));

  return { vagas, source: data.source };
}

export function useVagas() {
  return useQuery({
    queryKey: QUERY_KEY,
    queryFn: fetchAndClassifyVagas,
    staleTime: 5 * 60_000,
  });
}
