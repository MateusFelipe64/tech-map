export type Nivel =
  | 'Jovem Aprendiz'
  | 'Estágio'
  | 'Júnior'
  | 'Trainee'
  | 'Pleno'
  | 'Sênior'
  | 'Especialista'
  | 'A verificar';

export interface Vaga {
  id: number;
  number: number;
  title: string;
  labels: string[];
  createdAt: string;
  htmlUrl: string;
  repo: 'frontendbr' | 'backend-br';
  nivel: Nivel;
}

export interface Filters {
  nivel: Nivel | 'Todos';
  labels: string[];
  query: string;
}

export type FunnelStage = 'awareness' | 'consideration' | 'activation' | 'retention';

export type FunnelEvent =
  | { type: 'landing_viewed'; at: number }
  | { type: 'cta_clicked'; label: string; at: number }
  | { type: 'painel_opened'; at: number }
  | { type: 'filter_applied'; filter: { nivel?: Nivel; labels?: string[]; query?: string }; at: number }
  | { type: 'vaga_viewed'; vagaId: number; nivel: Nivel; at: number }
  | { type: 'vaga_clicked_external'; vagaId: number; at: number }
  | { type: 'preference_saved'; nivel: Nivel; stacks: string[]; at: number }
  | { type: 'session_returned'; sessionCount: number; at: number };

export interface OnboardingProgress {
  nivelDefined: boolean;
  stacksChosen: boolean;
  vagasViewed: number;
  externalClicked: boolean;
}

export type HealthScore = 'engajado' | 'ativo' | 'em risco' | 'churn iminente';
