export type ParticleStyle = 'dots' | 'sparks' | 'rings';

export interface AuraUnlock {
  id: string;
  name: string;
  unlockLevel: number;
  color: string | 'character';
  particleStyle: ParticleStyle;
}

export interface ArenaUnlock {
  id: string;
  name: string;
  unlockLevel: number;
  backgroundColor: string;
  glowColor: string;
}

export interface EmoteUnlock {
  id: 'flex' | 'spin' | 'leap';
  name: string;
  unlockLevel: number;
}

export interface TitleUnlock {
  id: string;
  name: string;
  unlockLevel: number;
}

export interface ChallengeUnlock {
  id: string;
  name: string;
  unlockLevel: number;
}

export const AURAS: AuraUnlock[] = [
  { id: 'ember', name: 'Ember', unlockLevel: 1, color: 'character', particleStyle: 'dots' },
  { id: 'frost', name: 'Frost', unlockLevel: 3, color: '#5AC8FA', particleStyle: 'dots' },
  { id: 'storm', name: 'Storm', unlockLevel: 6, color: '#0A84FF', particleStyle: 'sparks' },
  { id: 'void', name: 'Void', unlockLevel: 10, color: '#BF5AF2', particleStyle: 'rings' },
  { id: 'solar', name: 'Solar', unlockLevel: 15, color: '#FFD60A', particleStyle: 'sparks' },
];

export const ARENAS: ArenaUnlock[] = [
  { id: 'dojo', name: 'Dojo', unlockLevel: 1, backgroundColor: '#0A0A0C', glowColor: 'rgba(255, 94, 30, 0.08)' },
  { id: 'neon-city', name: 'Neon City', unlockLevel: 4, backgroundColor: '#0B1020', glowColor: 'rgba(10, 132, 255, 0.16)' },
  { id: 'rooftop', name: 'Rooftop', unlockLevel: 8, backgroundColor: '#120E1D', glowColor: 'rgba(191, 90, 242, 0.16)' },
  { id: 'summit', name: 'Summit', unlockLevel: 12, backgroundColor: '#1B110A', glowColor: 'rgba(255, 214, 10, 0.16)' },
];

export const EMOTES: EmoteUnlock[] = [
  { id: 'flex', name: 'Flex', unlockLevel: 1 },
  { id: 'spin', name: 'Spin', unlockLevel: 5 },
  { id: 'leap', name: 'Leap', unlockLevel: 9 },
];

export const TITLES: TitleUnlock[] = [
  { id: 'rookie', name: 'Rookie', unlockLevel: 1 },
  { id: 'fighter', name: 'Fighter', unlockLevel: 5 },
  { id: 'veteran', name: 'Veteran', unlockLevel: 10 },
  { id: 'legend', name: 'Legend', unlockLevel: 18 },
];

export const CHALLENGE_UNLOCKS: ChallengeUnlock[] = [
  { id: 'storm-wraith', name: 'Boss: Storm Wraith', unlockLevel: 3 },
  { id: 'stone-colossus', name: 'Boss: Stone Colossus', unlockLevel: 5 },
];

export interface UnlockedRewardItem {
  category: 'Aura' | 'Arena' | 'Emote' | 'Title' | 'Challenge';
  id: string;
  name: string;
  unlockLevel: number;
}

export function getNewUnlocksBetweenLevels(
  levelBefore: number,
  levelAfter: number
): UnlockedRewardItem[] {
  if (levelAfter <= levelBefore) return [];

  const inRange = (lvl: number) => lvl > levelBefore && lvl <= levelAfter;
  const results: UnlockedRewardItem[] = [];

  for (const a of AURAS) {
    if (inRange(a.unlockLevel)) results.push({ category: 'Aura', id: a.id, name: a.name, unlockLevel: a.unlockLevel });
  }
  for (const ar of ARENAS) {
    if (inRange(ar.unlockLevel)) results.push({ category: 'Arena', id: ar.id, name: ar.name, unlockLevel: ar.unlockLevel });
  }
  for (const em of EMOTES) {
    if (inRange(em.unlockLevel)) results.push({ category: 'Emote', id: em.id, name: em.name, unlockLevel: em.unlockLevel });
  }
  for (const t of TITLES) {
    if (inRange(t.unlockLevel)) results.push({ category: 'Title', id: t.id, name: t.name, unlockLevel: t.unlockLevel });
  }
  for (const ch of CHALLENGE_UNLOCKS) {
    if (inRange(ch.unlockLevel)) results.push({ category: 'Challenge', id: ch.id, name: ch.name, unlockLevel: ch.unlockLevel });
  }

  return results;
}
