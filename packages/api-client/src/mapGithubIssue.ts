import type { Vaga } from '@techmap/types';
import { GithubIssueSchema } from '@techmap/types';
import type { z } from 'zod';

type GithubIssue = z.infer<typeof GithubIssueSchema>;

export function mapGithubIssueToVaga(
  issue: GithubIssue,
  repo: Vaga['repo']
): Omit<Vaga, 'nivel'> {
  return {
    id: issue.id,
    number: issue.number,
    title: issue.title,
    labels: issue.labels.map((l) => l.name),
    createdAt: issue.created_at,
    htmlUrl: issue.html_url,
    repo,
  };
}
