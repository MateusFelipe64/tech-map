import type { Nivel } from '@techmap/types';

interface ClassifyInput {
  title: string;
  labels: string[];
}

const NIVEL_LABEL_SET = new Set<string>([
  'Jovem Aprendiz',
  'Estágio',
  'Júnior',
  'Trainee',
  'Pleno',
  'Sênior',
  'Especialista',
]);

type PatternRule = [RegExp, Nivel];

const PATTERN_RULES: PatternRule[] = [
  [/jovem\s*aprendiz/i, 'Jovem Aprendiz'],
  [/estagi[aá]ri[oa]|est[aá]gio|intern\b/i, 'Estágio'],
  [/j[uú]nior|junior|\bjr\.?\b/i, 'Júnior'],
  [/\btrainee\b/i, 'Trainee'],
  [/\bpleno\b|mid[\s-]level|mid\s*level/i, 'Pleno'],
  [/s[eê]nior|senior|\bsr\.?\b|5\+\s*anos?|5\+\s*years?|10\+\s*yoe/i, 'Sênior'],
  [/especialista\b|staff\s*engineer|\bstaff\b|principal\b|lead\s*t[eé]cnico?/i, 'Especialista'],
];

function matchPatternRules(text: string): Nivel | null {
  for (const [pattern, nivel] of PATTERN_RULES) {
    if (pattern.test(text)) return nivel;
  }
  return null;
}

function findNivelInLabels(labels: string[]): Nivel | null {
  for (const label of labels) {
    const trimmed = label.trim();
    if (NIVEL_LABEL_SET.has(trimmed)) return trimmed as Nivel;
  }
  return null;
}

export function classifyVagaByTitleAndLabels({ title, labels }: ClassifyInput): Nivel {
  const combined = `${title} ${labels.join(' ')}`;
  const fromPatterns = matchPatternRules(combined);
  if (fromPatterns) return fromPatterns;

  const fromLabel = findNivelInLabels(labels);
  if (fromLabel) return fromLabel;

  return 'A verificar';
}
