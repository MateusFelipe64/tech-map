'use client';

import { useRouter } from 'next/navigation';
import { trackEvent } from '@techmap/funnel';

interface LandingCTAProps {
  size?: 'md' | 'lg';
}

const SIZE_CLASSES: Record<NonNullable<LandingCTAProps['size']>, string> = {
  md: 'px-6 py-3 text-base',
  lg: 'px-8 py-4 text-lg',
};

export function LandingCTA({ size = 'md' }: LandingCTAProps) {
  const router = useRouter();

  function handleClick() {
    trackEvent({ type: 'cta_clicked', label: 'Ver vagas do meu nível', at: Date.now() });
    router.push('/painel');
  }

  return (
    <button
      onClick={handleClick}
      className={[
        'bg-[var(--accent-primary)] hover:bg-[var(--accent-primary-hover)] text-white font-semibold rounded-xl transition-colors duration-150',
        'focus:outline-none focus-visible:outline-2 focus-visible:outline-[var(--accent-primary)] focus-visible:outline-offset-2',
        SIZE_CLASSES[size],
      ].join(' ')}
    >
      Ver vagas do meu nível →
    </button>
  );
}
