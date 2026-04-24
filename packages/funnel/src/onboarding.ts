import type { OnboardingProgress } from '@techmap/types';
import { STORAGE_KEY_ONBOARDING } from './constants';

const VAGAS_VIEWED_TARGET = 3;

const DEFAULT_PROGRESS: OnboardingProgress = {
  nivelDefined: false,
  stacksChosen: false,
  vagasViewed: 0,
  externalClicked: false,
};

export function readOnboardingProgress(): OnboardingProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_ONBOARDING);
    if (!raw) return { ...DEFAULT_PROGRESS };
    return JSON.parse(raw) as OnboardingProgress;
  } catch {
    return { ...DEFAULT_PROGRESS };
  }
}

export function writeOnboardingProgress(progress: OnboardingProgress): void {
  localStorage.setItem(STORAGE_KEY_ONBOARDING, JSON.stringify(progress));
}

export function isOnboardingComplete(progress: OnboardingProgress): boolean {
  return (
    progress.nivelDefined &&
    progress.stacksChosen &&
    progress.vagasViewed >= VAGAS_VIEWED_TARGET &&
    progress.externalClicked
  );
}

export function incrementVagasViewed(progress: OnboardingProgress): OnboardingProgress {
  return { ...progress, vagasViewed: progress.vagasViewed + 1 };
}
