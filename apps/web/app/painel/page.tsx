'use client';

import { useEffect, useCallback } from 'react';
import Link from 'next/link';
import type { Nivel, Vaga } from '@techmap/types';
import { ThemeToggle, FilterChip, SearchInput, EmptyState, Button, VagaCardSkeleton } from '@techmap/ui';
import { useVagas } from '../../hooks/useVagas';
import { useVagasStore } from '../../hooks/useVagasStore';
import { useFilteredVagas, deriveAvailableLabels } from '../../hooks/useFilteredVagas';
import { useFunnel } from '../../hooks/useFunnel';
import { useOnboarding } from '../../hooks/useOnboarding';
import { VagaCard } from '../../components/VagaCard';
import { OnboardingCard } from '../../components/OnboardingCard';
import { HealthScoreIndicator } from '../../components/HealthScoreIndicator';
import { FallbackBanner } from '../../components/FallbackBanner';

const NIVEL_CHIPS: Array<Nivel | 'Todos'> = ['Todos', 'Estágio', 'Júnior', 'Pleno', 'Sênior'];
const DEBOUNCE_MS = 250;
const SKELETON_COUNT = 6;

function useDebounce(fn: (value: string) => void, delay: number): (value: string) => void {
  const timerRef = { current: null as ReturnType<typeof setTimeout> | null };
  return (value: string) => {
    if (timerRef.current !== null) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => fn(value), delay);
  };
}

export default function PainelPage() {
  const { data, isLoading, isError } = useVagas();
  const { filters, setNivel, toggleLabel, setQuery, resetFilters } = useVagasStore();
  const { track, healthScore } = useFunnel();
  const {
    progress,
    isComplete: onboardingComplete,
    setNivelDefined,
    setStacksChosen,
    recordVagaViewed,
    recordExternalClick,
  } = useOnboarding();

  const vagas: Vaga[] = data?.vagas ?? [];
  const availableLabels = deriveAvailableLabels(vagas);
  const filtered = useFilteredVagas(vagas, filters);

  useEffect(() => {
    track({ type: 'painel_opened', at: Date.now() });
  }, [track]);

  const handleSearch = useCallback(
    (value: string) => {
      setQuery(value);
      if (value) {
        track({ type: 'filter_applied', filter: { query: value }, at: Date.now() });
      }
    },
    [setQuery, track]
  );

  const debouncedSearch = useDebounce(handleSearch, DEBOUNCE_MS);

  function handleNivelFilter(nivel: Nivel | 'Todos') {
    setNivel(nivel);
    track({
      type: 'filter_applied',
      filter: { nivel: nivel === 'Todos' ? undefined : nivel },
      at: Date.now(),
    });
  }

  function handleLabelFilter(label: string) {
    toggleLabel(label);
    track({ type: 'filter_applied', filter: { labels: [label] }, at: Date.now() });
  }

  function handleVagaView(vaga: Vaga) {
    track({ type: 'vaga_viewed', vagaId: vaga.id, nivel: vaga.nivel, at: Date.now() });
    recordVagaViewed();
  }

  function handleExternalClick(vaga: Vaga) {
    track({ type: 'vaga_clicked_external', vagaId: vaga.id, at: Date.now() });
    recordExternalClick();
  }

  function handleNivelDefined(nivel: Nivel) {
    setNivelDefined();
    track({ type: 'preference_saved', nivel, stacks: [], at: Date.now() });
    setNivel(nivel);
  }

  function handleStacksChosen(stacks: string[]) {
    setStacksChosen();
    track({
      type: 'preference_saved',
      nivel: filters.nivel === 'Todos' ? 'Júnior' : filters.nivel,
      stacks,
      at: Date.now(),
    });
  }

  const isFiltered =
    filters.nivel !== 'Todos' || filters.labels.length > 0 || filters.query !== '';

  return (
    <div className="min-h-screen bg-[var(--bg-base)]">
      {/* Topbar */}
      <header className="sticky top-0 z-10 bg-[var(--bg-base)]/80 backdrop-blur-sm border-b border-[var(--border-subtle)]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
          <Link
            href="/"
            className="font-bold text-base tracking-tight flex-none focus:outline-none focus-visible:outline-2 focus-visible:outline-[var(--accent-primary)] focus-visible:outline-offset-2 rounded"
            aria-label="TechMap — Página inicial"
          >
            Tech<span className="text-[var(--accent-primary)]">Map</span>
          </Link>

          <div className="flex items-center gap-3">
            <HealthScoreIndicator score={healthScore} />
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-6 space-y-6">
        {/* Fallback banner */}
        {data?.source === 'fallback' && <FallbackBanner />}

        {/* Onboarding CSM */}
        {!onboardingComplete ? (
          <OnboardingCard
            progress={progress}
            onNivelDefined={handleNivelDefined}
            onStacksChosen={handleStacksChosen}
          />
        ) : (
          <div className="bg-[var(--bg-elevated)] border border-[var(--border-subtle)] rounded-xl px-5 py-4 flex items-center gap-3">
            <span className="text-[var(--accent-success)]" aria-hidden="true">✓</span>
            <p className="text-sm text-[var(--text-secondary)]">
              Você concluiu o onboarding! Volte em 3 dias — novas vagas aparecem toda semana.
            </p>
          </div>
        )}

        {/* Filters */}
        <section aria-label="Filtros de vagas" className="space-y-3">
          {/* Nivel chips */}
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrar por nível">
            {NIVEL_CHIPS.map((nivel) => (
              <FilterChip
                key={nivel}
                label={nivel}
                active={filters.nivel === nivel}
                onClick={() => handleNivelFilter(nivel)}
              />
            ))}
          </div>

          {/* Label chips */}
          {availableLabels.length > 0 && (
            <div
              className="flex flex-wrap gap-2"
              role="group"
              aria-label="Filtrar por modalidade e tecnologia"
            >
              {availableLabels.slice(0, 12).map((label) => (
                <FilterChip
                  key={label}
                  label={label}
                  active={filters.labels.includes(label)}
                  onClick={() => handleLabelFilter(label)}
                />
              ))}
            </div>
          )}

          {/* Search + counter */}
          <div className="flex items-center gap-3">
            <div className="flex-1 max-w-sm">
              <SearchInput
                placeholder="Buscar por título ou tecnologia..."
                onChange={(e) => debouncedSearch(e.target.value)}
                onClear={() => {
                  setQuery('');
                  handleSearch('');
                }}
              />
            </div>
            {!isLoading && (
              <span className="text-sm text-[var(--text-muted)] flex-none" aria-live="polite" aria-atomic="true">
                {filtered.length} {filtered.length === 1 ? 'vaga' : 'vagas'} visíveis
              </span>
            )}
          </div>
        </section>

        {/* Grid */}
        <section aria-label="Lista de vagas" aria-busy={isLoading}>
          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4" aria-label="Carregando vagas">
              {Array.from({ length: SKELETON_COUNT }, (_, i) => (
                <VagaCardSkeleton key={i} />
              ))}
            </div>
          ) : isError ? (
            <EmptyState
              title="Erro ao carregar vagas"
              description="Não foi possível buscar as vagas. Recarregue a página para tentar novamente."
              action={
                <Button variant="primary" onClick={() => window.location.reload()}>
                  Recarregar
                </Button>
              }
            />
          ) : filtered.length === 0 ? (
            <EmptyState
              title="Nenhuma vaga com esses filtros"
              description="Tente tirar um filtro ou ampliar a busca."
              action={
                isFiltered ? (
                  <Button variant="secondary" onClick={resetFilters}>
                    Limpar filtros
                  </Button>
                ) : undefined
              }
            />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filtered.map((vaga) => (
                <VagaCard
                  key={vaga.id}
                  vaga={vaga}
                  onView={handleVagaView}
                  onExternalClick={handleExternalClick}
                />
              ))}
            </div>
          )}
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-[var(--border-subtle)] py-6 px-4 sm:px-6 mt-12">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[var(--text-muted)]">
          <div className="flex gap-4">
            <a
              href="https://github.com/frontendbr/vagas"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--text-secondary)] transition-colors"
            >
              frontendbr/vagas
            </a>
            <a
              href="https://github.com/backend-br/vagas"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--text-secondary)] transition-colors"
            >
              backend-br/vagas
            </a>
          </div>
          <HealthScoreIndicator score={healthScore} />
        </div>
      </footer>
    </div>
  );
}
