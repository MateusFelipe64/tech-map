import type { Nivel } from '@techmap/types';

interface NivelStyle {
  bg: string;
  text: string;
}

const NIVEL_STYLES: Record<Nivel, NivelStyle> = {
  'Jovem Aprendiz': { bg: '#1E3A5F', text: '#93C5FD' },
  'Estágio': { bg: '#1E3A5F', text: '#93C5FD' },
  'Júnior': { bg: '#14532D', text: '#86EFAC' },
  'Trainee': { bg: '#14532D', text: '#86EFAC' },
  'Pleno': { bg: '#713F12', text: '#FCD34D' },
  'Sênior': { bg: '#7F1D1D', text: '#FCA5A5' },
  'Especialista': { bg: '#581C87', text: '#D8B4FE' },
  'A verificar': { bg: '#374151', text: '#D1D5DB' },
};

interface BadgeProps {
  nivel: Nivel;
  className?: string;
}

export function Badge({ nivel, className = '' }: BadgeProps) {
  const { bg, text } = NIVEL_STYLES[nivel];
  return (
    <span
      style={{ backgroundColor: bg, color: text }}
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${className}`}
      aria-label={`Nível: ${nivel}`}
    >
      {nivel}
    </span>
  );
}
