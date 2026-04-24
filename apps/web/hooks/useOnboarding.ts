'use client';

import { useCallback, useEffect, useState } from 'react';
import type { OnboardingProgress } from '@techmap/types';
import {
  readOnboardingProgress,
  writeOnboardingProgress,
  isOnboardingComplete,
  incrementVagasViewed,
} from '@techmap/funnel';

interface OnboardingState {
  progress: OnboardingProgress;
  isComplete: boolean;
  setNivelDefined: () => void;
  setStacksChosen: () => void;
  recordVagaViewed: () => void;
  recordExternalClick: () => void;
}

export function useOnboarding(): OnboardingState {
  const [progress, setProgress] = useState<OnboardingProgress>({
    nivelDefined: false,
    stacksChosen: false,
    vagasViewed: 0,
    externalClicked: false,
  });

  useEffect(() => {
    setProgress(readOnboardingProgress());
  }, []);

  const update = useCallback((updater: (prev: OnboardingProgress) => OnboardingProgress) => {
    setProgress((prev) => {
      const next = updater(prev);
      writeOnboardingProgress(next);
      return next;
    });
  }, []);

  const setNivelDefined = useCallback(() => {
    update((p) => ({ ...p, nivelDefined: true }));
  }, [update]);

  const setStacksChosen = useCallback(() => {
    update((p) => ({ ...p, stacksChosen: true }));
  }, [update]);

  const recordVagaViewed = useCallback(() => {
    update((p) => incrementVagasViewed(p));
  }, [update]);

  const recordExternalClick = useCallback(() => {
    update((p) => ({ ...p, externalClicked: true }));
  }, [update]);

  return {
    progress,
    isComplete: isOnboardingComplete(progress),
    setNivelDefined,
    setStacksChosen,
    recordVagaViewed,
    recordExternalClick,
  };
}
