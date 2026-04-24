import { NextRequest, NextResponse } from 'next/server';
import Anthropic from '@anthropic-ai/sdk';
import { z } from 'zod';
import { NivelSchema } from '@techmap/types';
import type { Nivel } from '@techmap/types';

const RequestBodySchema = z.object({
  vagas: z.array(
    z.object({
      id: z.number(),
      title: z.string(),
      labels: z.array(z.string()),
    })
  ).min(1).max(10),
});

const SYSTEM_PROMPT =
  'Você é um classificador de vagas tech brasileiras. Receba o título e as labels de uma vaga e classifique o nível em UMA destas categorias: Jovem Aprendiz, Estágio, Júnior, Trainee, Pleno, Sênior ou Especialista. Critérios: Jovem Aprendiz — não exige experiência, programa de aprendizagem. Estágio — exige estar cursando graduação. Júnior — 0–2 anos, supervisão. Trainee — programa para recém-formados. Pleno — 2–5 anos, autonomia. Sênior — 5+ anos, liderança técnica. Especialista — referência técnica, 8+ anos. Responda APENAS com o nível. Nada mais.';

function buildUserMessage(title: string, labels: string[]): string {
  return `Título: ${title}\nLabels: ${labels.join(', ') || 'nenhuma'}`;
}

function parseNivelFromText(text: string): Nivel {
  const trimmed = text.trim();
  const parsed = NivelSchema.safeParse(trimmed);
  return parsed.success ? parsed.data : 'A verificar';
}

interface ClassifyResult {
  id: number;
  nivel: Nivel;
}

export async function POST(request: NextRequest): Promise<NextResponse> {
  const apiKey = process.env['ANTHROPIC_API_KEY'];
  if (!apiKey) {
    return NextResponse.json({ error: 'ANTHROPIC_API_KEY not configured' }, { status: 503 });
  }

  const bodyRaw: unknown = await request.json();
  const parsed = RequestBodySchema.safeParse(bodyRaw);
  if (!parsed.success) {
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 });
  }

  const client = new Anthropic({ apiKey });
  const results: ClassifyResult[] = [];

  for (const vaga of parsed.data.vagas) {
    try {
      const message = await client.messages.create({
        model: 'claude-haiku-4-5',
        max_tokens: 20,
        system: SYSTEM_PROMPT,
        messages: [
          { role: 'user', content: buildUserMessage(vaga.title, vaga.labels) },
        ],
      });

      const content = message.content[0];
      const nivel =
        content?.type === 'text' ? parseNivelFromText(content.text) : 'A verificar';

      results.push({ id: vaga.id, nivel });
    } catch {
      results.push({ id: vaga.id, nivel: 'A verificar' });
    }
  }

  return NextResponse.json({ results });
}
