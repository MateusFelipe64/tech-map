'use client';

import { useState } from 'react';
import type { OnboardingProgress, Nivel } from '@techmap/types';
import { ProgressBar } from '@techmap/ui';

const VAGAS_VIEWED_TARGET = 3;

const AVAILABLE_STACKS = ['React', 'Vue', 'Angular', 'Node.js', 'Python', 'Go', 'Java', 'TypeScript', 'PHP', 'Ruby', 'Kotlin', 'Rust'];
const NIVEL_OPTIONS: Array<Nivel> = ['Estágio', 'Júnior', 'Trainee', 'Pleno', 'Sênior'];

interface OnboardingCardProps {
  progress: OnboardingProgress;
  onNivelDefined: (nivel: Nivel) => void;
  onStacksChosen: (stacks: string[]) => void;
}

function CheckItem({ done, label }: { done: boolean; label: string }) {
  return (
    <li className={`flex items-center gap-2 text-sm ${done ? 'text-[var(--text-muted)] line-through' : 'text-[var(--text-primary)]'}`}>
      <span
        className={`w-4 h-4 rounded-full border flex items-center justify-center flex-none ${done ? 'bg-[var(--accent-success)] border-[var(--accent-success)]' : 'border-[var(--border-strong)]'}`}
        aria-hidden="true"
      >
        {done && (
          <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
            <path d="M1.5 4L3 5.5L6.5 2" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
      </span>
      {label}
    </li>
  );
}

export function OnboardingCard({ progress, onNivelDefined, onStacksChosen }: OnboardingCardProps) {
  const [collapsed, setCollapsed] = useState(false);
  const [selectedNivel, setSelectedNivel] = useState<Nivel | null>(null);
  const [selectedStacks, setSelectedStacks] = useState<string[]>([]);

  const completedSteps = [
    progress.nivelDefined,
    progress.stacksChosen,
    progress.vagasViewed >= VAGAS_VIEWED_TARGET,
    progress.externalClicked,
  ].filter(Boolean).length;

  const vagasLabel = `Veja ${VAGAS_VIEWED_TARGET} vagas do seu nível (${Math.min(progress.vagasViewed, VAGAS_VIEWED_TARGET)}/${VAGAS_VIEWED_TARGET})`;

  function handleNivelSave() {
    if (!selectedNivel) return;
    onNivelDefined(selectedNivel);
  }

  function toggleStack(stack: string) {
    setSelectedStacks((prev) =>
      prev.includes(stack) ? prev.filter((s) => s !== stack) : prev.length < 3 ? [...prev, stack] : prev
    );
  }

  function handleStacksSave() {
    if (selectedStacks.length === 0) return;
    onStacksChosen(selectedStacks);
  }

  return (
    <div className="bg-[var(--bg-elevated)] border border-[var(--border-subtle)] rounded-xl overflow-hidden">
      {/* Header */}
      <button
        onClick={() => setCollapsed((v) => !v)}
        className="w-full flex items-center justify-between px-5 py-4 hover:bg-[var(--bg-hover)] transition-colors text-left focus:outline-none focus-visible:outline-2 focus-visible:outline-[var(--accent-primary)]"
        aria-expanded={!collapsed}
        aria-controls="onboarding-content"
      >
        <div className="flex items-center gap-3">
          <span className="font-semibold text-sm">Primeiros passos</span>
          <span className="text-xs text-[var(--text-muted)]">{completedSteps}/4 concluídos</span>
        </div>
        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          className={`text-[var(--text-muted)] transition-transform duration-150 ${collapsed ? '' : 'rotate-180'}`}
          aria-hidden="true"
        >
          <path d="M4 6L8 10L12 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {/* Progress bar always visible */}
      <div className="px-5 pb-3">
        <ProgressBar value={completedSteps} max={4} />
      </div>

      {!collapsed && (
        <div id="onboarding-content" className="px-5 pb-5 space-y-5">
          {/* Checklist */}
          <ul className="space-y-2">
            <CheckItem done={progress.nivelDefined} label="Defina seu nível" />
            <CheckItem done={progress.stacksChosen} label="Escolha até 3 stacks favoritas" />
            <CheckItem done={progress.vagasViewed >= VAGAS_VIEWED_TARGET} label={vagasLabel} />
            <CheckItem done={progress.externalClicked} label="Abra 1 vaga no GitHub" />
          </ul>

          {/* Step 1: Nivel */}
          {!progress.nivelDefined && (
            <div className="space-y-2">
              <p className="text-xs font-medium text-[var(--text-muted)] uppercase tracking-wide">Seu nível</p>
              <div className="flex flex-wrap gap-2">
                {NIVEL_OPTIONS.map((n) => (
                  <button
                    key={n}
                    onClick={() => setSelectedNivel(n)}
                    aria-pressed={selectedNivel === n}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${selectedNivel === n ? 'bg-[var(--accent-primary)] text-white' : 'bg-[var(--bg-hover)] border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'}`}
                  >
                    {n}
                  </button>
                ))}
              </div>
              <button
                onClick={handleNivelSave}
                disabled={!selectedNivel}
                className="text-xs px-3 py-1.5 bg-[var(--accent-primary)] hover:bg-[var(--accent-primary-hover)] text-white rounded-lg disabled:opacity-40 transition-colors"
              >
                Confirmar nível
              </button>
            </div>
          )}

          {/* Step 2: Stacks */}
          {progress.nivelDefined && !progress.stacksChosen && (
            <div className="space-y-2">
              <p className="text-xs font-medium text-[var(--text-muted)] uppercase tracking-wide">
                Stacks favoritas (máx. 3)
              </p>
              <div className="flex flex-wrap gap-2">
                {AVAILABLE_STACKS.map((stack) => (
                  <button
                    key={stack}
                    onClick={() => toggleStack(stack)}
                    aria-pressed={selectedStacks.includes(stack)}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${selectedStacks.includes(stack) ? 'bg-[var(--accent-primary)] text-white' : 'bg-[var(--bg-hover)] border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'} ${!selectedStacks.includes(stack) && selectedStacks.length >= 3 ? 'opacity-40 cursor-not-allowed' : ''}`}
                  >
                    {stack}
                  </button>
                ))}
              </div>
              <button
                onClick={handleStacksSave}
                disabled={selectedStacks.length === 0}
                className="text-xs px-3 py-1.5 bg-[var(--accent-primary)] hover:bg-[var(--accent-primary-hover)] text-white rounded-lg disabled:opacity-40 transition-colors"
              >
                Salvar stacks
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
