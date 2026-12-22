import { StreetTone } from '../types/app';

export interface StreetToneTokens {
  accent: string;
  edge: string;
  ground: string;
}

const TONE_MAP: Record<StreetTone, StreetToneTokens> = {
  mango: {
    accent: 'var(--color-mango)',
    edge: 'var(--color-mango-edge)',
    ground: 'var(--color-mango-ground)',
  },
  parrot: {
    accent: 'var(--color-parrot)',
    edge: 'var(--color-parrot-edge)',
    ground: 'var(--color-parrot-ground)',
  },
  peacock: {
    accent: 'var(--color-peacock)',
    edge: 'var(--color-peacock-edge)',
    ground: 'var(--color-peacock-ground)',
  },
  gulabi: {
    accent: 'var(--color-gulabi)',
    edge: 'var(--color-gulabi-edge)',
    ground: 'var(--color-gulabi-ground)',
  },
};

export function resolveStreetTone(tone: StreetTone): StreetToneTokens {
  return TONE_MAP[tone];
}
