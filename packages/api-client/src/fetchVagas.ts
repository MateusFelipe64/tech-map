import type { Vaga } from '@techmap/types';
import { getCached, setCached } from './cache';
import { fetchVagasFromGitHub } from './fetchVagasFromGitHub';
import { loadFallbackVagas } from './loadFallback';

type Repo = 'frontendbr' | 'backend-br';

export interface VagasResult {
  vagas: Omit<Vaga, 'nivel'>[];
  source: 'github' | 'fallback';
}

export async function fetchVagas(repo: Repo): Promise<VagasResult> {
  const cacheKey = `vagas:${repo}`;
  const cached = getCached<VagasResult>(cacheKey);
  if (cached) return cached;

  const result = await fetchVagasFromGitHub(repo);

  if (result.ok) {
    setCached(cacheKey, result.value);
    return result.value;
  }

  console.warn(`GitHub fetch failed for ${repo}:`, result.error.message, '— using fallback');
  const fallback = await loadFallbackVagas(repo);
  return fallback;
}

export async function fetchAllVagas(): Promise<VagasResult> {
  const [front, back] = await Promise.all([fetchVagas('frontendbr'), fetchVagas('backend-br')]);

  return {
    vagas: [...front.vagas, ...back.vagas],
    source: front.source === 'github' && back.source === 'github' ? 'github' : 'fallback',
  };
}
