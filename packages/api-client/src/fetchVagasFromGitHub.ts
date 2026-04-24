import { z } from 'zod';
import { GithubIssueSchema } from '@techmap/types';
import type { Vaga } from '@techmap/types';
import { GITHUB_API_BASE, REPOS, VAGAS_PER_PAGE } from './constants';
import { mapGithubIssueToVaga } from './mapGithubIssue';

type Repo = keyof typeof REPOS;

const GithubIssueArraySchema = z.array(GithubIssueSchema);

interface FetchResult {
  vagas: Omit<Vaga, 'nivel'>[];
  source: 'github';
}

type FetchError =
  | { kind: 'network'; message: string }
  | { kind: 'rate_limit'; message: string }
  | { kind: 'parse'; message: string };

type Result<T, E> = { ok: true; value: T } | { ok: false; error: E };

export async function fetchVagasFromGitHub(repo: Repo): Promise<Result<FetchResult, FetchError>> {
  const url = `${GITHUB_API_BASE}/repos/${REPOS[repo]}/issues?state=open&per_page=${VAGAS_PER_PAGE}`;
  const headers: HeadersInit = { Accept: 'application/vnd.github.v3+json' };

  const token =
    typeof process !== 'undefined' ? process.env['GITHUB_TOKEN'] : undefined;
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  let response: Response;
  try {
    response = await fetch(url, { headers, next: { revalidate: 300 } } as RequestInit);
  } catch (err) {
    return {
      ok: false,
      error: { kind: 'network', message: String(err) },
    };
  }

  if (response.status === 403 || response.status === 429) {
    return {
      ok: false,
      error: { kind: 'rate_limit', message: `GitHub API rate limit: ${response.status}` },
    };
  }

  if (!response.ok) {
    return {
      ok: false,
      error: { kind: 'network', message: `GitHub API error: ${response.status}` },
    };
  }

  const raw: unknown = await response.json();
  const parsed = GithubIssueArraySchema.safeParse(raw);

  if (!parsed.success) {
    return {
      ok: false,
      error: { kind: 'parse', message: parsed.error.message },
    };
  }

  const vagas = parsed.data.map((issue) => mapGithubIssueToVaga(issue, repo));
  return { ok: true, value: { vagas, source: 'github' } };
}
