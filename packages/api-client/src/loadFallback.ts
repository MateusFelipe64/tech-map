import { GithubIssueSchema } from '@techmap/types';
import type { Vaga } from '@techmap/types';
import { z } from 'zod';
import { mapGithubIssueToVaga } from './mapGithubIssue';

const GithubIssueArraySchema = z.array(GithubIssueSchema);

type Repo = 'frontendbr' | 'backend-br';

interface FallbackResult {
  vagas: Omit<Vaga, 'nivel'>[];
  source: 'fallback';
}

export async function loadFallbackVagas(repo: Repo): Promise<FallbackResult> {
  const file = repo === 'frontendbr' ? 'vagas-front' : 'vagas-back';

  const raw: unknown =
    repo === 'frontendbr'
      ? (await import(`../../../fixtures/vagas-front.json`)).default
      : (await import(`../../../fixtures/vagas-back.json`)).default;

  const parsed = GithubIssueArraySchema.safeParse(raw);
  if (!parsed.success) {
    console.warn(`Fallback parse error for ${file}:`, parsed.error.message);
    return { vagas: [], source: 'fallback' };
  }

  const vagas = parsed.data.map((issue) => mapGithubIssueToVaga(issue, repo));
  return { vagas, source: 'fallback' };
}
