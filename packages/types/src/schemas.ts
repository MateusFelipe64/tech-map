import { z } from 'zod';

export const NivelSchema = z.enum([
  'Jovem Aprendiz',
  'Estágio',
  'Júnior',
  'Trainee',
  'Pleno',
  'Sênior',
  'Especialista',
  'A verificar',
]);

export const VagaSchema = z.object({
  id: z.number(),
  number: z.number(),
  title: z.string(),
  labels: z.array(z.string()),
  createdAt: z.string(),
  htmlUrl: z.string().url(),
  repo: z.enum(['frontendbr', 'backend-br']),
  nivel: NivelSchema,
});

export const FiltersSchema = z.object({
  nivel: z.union([NivelSchema, z.literal('Todos')]),
  labels: z.array(z.string()),
  query: z.string(),
});

export const GithubLabelSchema = z.object({
  name: z.string(),
  color: z.string().optional(),
  description: z.string().nullable().optional(),
});

export const GithubIssueSchema = z.object({
  id: z.number(),
  number: z.number(),
  title: z.string(),
  labels: z.array(GithubLabelSchema),
  html_url: z.string().url(),
  created_at: z.string(),
  state: z.string().optional(),
});
