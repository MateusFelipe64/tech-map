import type { Nivel, Filters } from './types';

export const ALL_NIVEIS: Nivel[] = [
  'Jovem Aprendiz',
  'Estágio',
  'Júnior',
  'Trainee',
  'Pleno',
  'Sênior',
  'Especialista',
  'A verificar',
];

export const NIVEL_ORDER: Record<Nivel, number> = {
  'Jovem Aprendiz': 0,
  'Estágio': 1,
  'Júnior': 2,
  'Trainee': 3,
  'Pleno': 4,
  'Sênior': 5,
  'Especialista': 6,
  'A verificar': 7,
};

export const DEFAULT_FILTERS: Filters = {
  nivel: 'Todos',
  labels: [],
  query: '',
};
