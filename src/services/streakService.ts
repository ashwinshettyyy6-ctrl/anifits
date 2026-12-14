import AsyncStorage from '@react-native-async-storage/async-storage';

const STREAK_STORAGE_PREFIX = '@anifit_streak_v2_';

export interface DailyActivityRecord {
  visited: boolean;
  trained: boolean;
  rested?: boolean;
  workoutsCount: number;
  totalReps: number;
}

export interface PersistedStreakStore {
  days: Record<string, DailyActivityRecord>;
  longestStreak: number;
  lastUpdatedAt: string;
}

export interface StreakState {
  days: Record<string, DailyActivityRecord>;
  todayKey: string;
  currentStreak: number; // consecutive days visited OR trained
  visitStreak: number; // consecutive days app visited
  trainingStreak: number; // consecutive days workout completed
  longestStreak: number;
  visitedToday: boolean;
  trainedToday: boolean;
  restedToday: boolean;
  workoutsToday: number;
  totalVisitedDays: number;
  totalTrainedDays: number;
  totalWorkouts: number;
}

export interface CalendarDayItem {
  dateKey: string;
  day: string;
  date: string;
  isToday: boolean;
  visited: boolean;
  trained: boolean;
}

export interface GraphPoint {
  label: string;
  value: number; // 0 = rest/missed, 0.5 = visited/partial, 1.0 = trained
  detail: string;
}

const WEEKDAY_SHORT = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTH_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/**
 * Returns local calendar date formatted as YYYY-MM-DD (never shifts across UTC midnight).
 */
export function getLocalDateKey(date: Date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function parseLocalDateKey(dateKey: string): Date {
  const [y, m, d] = dateKey.split('-').map(Number);
  return new Date(y, (m || 1) - 1, d || 1);
}

export function shiftLocalDateKey(dateKey: string, deltaDays: number): string {
  const date = parseLocalDateKey(dateKey);
  date.setDate(date.getDate() + deltaDays);
  return getLocalDateKey(date);
}

export function formatReadableDate(date: Date = new Date()): string {
  const weekday = WEEKDAY_SHORT[date.getDay()];
  const month = MONTH_SHORT[date.getMonth()];
  const day = date.getDate();
  return `${weekday}, ${month} ${day}`;
}

function countConsecutiveDays(
  days: Record<string, DailyActivityRecord>,
  todayKey: string,
  predicate: (rec: DailyActivityRecord | undefined) => boolean
): number {
  let cursor = todayKey;
  if (!predicate(days[todayKey])) {
    const yesterdayKey = shiftLocalDateKey(todayKey, -1);
    if (!predicate(days[yesterdayKey])) {
      return 0;
    }
    cursor = yesterdayKey;
  }

  let streak = 0;
  while (predicate(days[cursor])) {
    streak += 1;
    cursor = shiftLocalDateKey(cursor, -1);
  }
  return streak;
}

function computeMaxHistoricalStreak(
  days: Record<string, DailyActivityRecord>,
  predicate: (rec: DailyActivityRecord | undefined) => boolean
): number {
  const activeKeys = Object.keys(days)
    .filter((k) => predicate(days[k]))
    .sort();
  if (activeKeys.length === 0) return 0;

  let best = 1;
  let current = 1;
  for (let i = 1; i < activeKeys.length; i++) {
    const expectedNext = shiftLocalDateKey(activeKeys[i - 1], 1);
    if (activeKeys[i] === expectedNext) {
      current += 1;
      if (current > best) best = current;
    } else {
      current = 1;
    }
  }
  return best;
}

export function deriveStreakState(
  store: PersistedStreakStore,
  now: Date = new Date()
): StreakState {
  const todayKey = getLocalDateKey(now);
  const days = store.days || {};
  const todayRecord = days[todayKey];

  const isAnyActive = (rec?: DailyActivityRecord) => Boolean(rec && (rec.visited || rec.trained));
  const isVisited = (rec?: DailyActivityRecord) => Boolean(rec && rec.visited);
  const isTrained = (rec?: DailyActivityRecord) => Boolean(rec && (rec.trained || rec.rested));

  const currentStreak = countConsecutiveDays(days, todayKey, isAnyActive);
  const visitStreak = countConsecutiveDays(days, todayKey, isVisited);
  const trainingStreak = countConsecutiveDays(days, todayKey, isTrained);

  const historicalBest = computeMaxHistoricalStreak(days, isAnyActive);
  const longestStreak = Math.max(store.longestStreak || 0, currentStreak, historicalBest);

  const allRecords = Object.values(days);
  const totalVisitedDays = allRecords.filter((r) => r.visited).length;
  const totalTrainedDays = allRecords.filter((r) => r.trained).length;
  const totalWorkouts = allRecords.reduce((acc, r) => acc + (r.workoutsCount || 0), 0);

  return {
    days,
    todayKey,
    currentStreak,
    visitStreak,
    trainingStreak,
    longestStreak,
    visitedToday: Boolean(todayRecord?.visited),
    trainedToday: Boolean(todayRecord?.trained),
    restedToday: Boolean(todayRecord?.rested),
    workoutsToday: todayRecord?.workoutsCount ?? 0,
    totalVisitedDays,
    totalTrainedDays,
    totalWorkouts,
  };
}

function getStorageKey(userId: string): string {
  return `${STREAK_STORAGE_PREFIX}${userId || 'guest'}`;
}

export async function clearStreakData(userId: string): Promise<void> {
  try {
    await AsyncStorage.removeItem(getStorageKey(userId));
  } catch (e) {
    console.warn('Failed to clear streak data:', e);
  }
}

async function readStore(userId: string): Promise<PersistedStreakStore> {
  try {
    const raw = await AsyncStorage.getItem(getStorageKey(userId));
    if (!raw) {
      return { days: {}, longestStreak: 0, lastUpdatedAt: new Date().toISOString() };
    }
    const parsed = JSON.parse(raw);
    return {
      days: parsed.days || {},
      longestStreak: typeof parsed.longestStreak === 'number' ? parsed.longestStreak : 0,
      lastUpdatedAt: parsed.lastUpdatedAt || new Date().toISOString(),
    };
  } catch {
    return { days: {}, longestStreak: 0, lastUpdatedAt: new Date().toISOString() };
  }
}

async function writeStore(userId: string, store: PersistedStreakStore): Promise<void> {
  try {
    await AsyncStorage.setItem(getStorageKey(userId), JSON.stringify(store));
  } catch (err) {
    console.warn('Failed to persist streak store:', err);
  }
}

export async function getStreakState(userId: string, now: Date = new Date()): Promise<StreakState> {
  const store = await readStore(userId);
  return deriveStreakState(store, now);
}

/**
 * Records today's daily visit check-in (idempotent per local calendar day).
 */
export async function recordDailyVisit(userId: string, now: Date = new Date()): Promise<StreakState> {
  const store = await readStore(userId);
  const todayKey = getLocalDateKey(now);
  const existing = store.days[todayKey] || {
    visited: false,
    trained: false,
    workoutsCount: 0,
    totalReps: 0,
  };

  if (!existing.visited) {
    store.days[todayKey] = {
      ...existing,
      visited: true,
    };
    store.lastUpdatedAt = now.toISOString();
  }

  const derived = deriveStreakState(store, now);
  if (derived.longestStreak > store.longestStreak || !existing.visited) {
    store.longestStreak = derived.longestStreak;
    await writeStore(userId, store);
  }
  return derived;
}

/**
 * Records a completed training session for today's local date.
 * Updates workoutsCount, trained flag, visit flag, and recomputes streaks cleanly.
 */
export async function recordWorkoutCompletion(
  userId: string,
  reps: number = 0,
  now: Date = new Date()
): Promise<StreakState> {
  const store = await readStore(userId);
  const todayKey = getLocalDateKey(now);
  const existing = store.days[todayKey] || {
    visited: false,
    trained: false,
    workoutsCount: 0,
    totalReps: 0,
  };

  store.days[todayKey] = {
    visited: true,
    trained: true,
    workoutsCount: (existing.workoutsCount || 0) + 1,
    totalReps: (existing.totalReps || 0) + Math.max(0, reps),
  };
  store.lastUpdatedAt = now.toISOString();

  const derived = deriveStreakState(store, now);
  store.longestStreak = Math.max(store.longestStreak || 0, derived.longestStreak);
  await writeStore(userId, store);

  return derived;
}

/**
 * Records a completed recovery check-in for today's local date (once per day).
 */
export async function recordRecoveryCheckIn(
  userId: string,
  now: Date = new Date()
): Promise<{ streak: StreakState; alreadyRested: boolean }> {
  const store = await readStore(userId);
  const todayKey = getLocalDateKey(now);
  const existing = store.days[todayKey] || {
    visited: false,
    trained: false,
    rested: false,
    workoutsCount: 0,
    totalReps: 0,
  };

  if (existing.rested) {
    return { streak: deriveStreakState(store, now), alreadyRested: true };
  }

  store.days[todayKey] = {
    visited: true,
    trained: Boolean(existing.trained),
    rested: true,
    workoutsCount: existing.workoutsCount || 0,
    totalReps: existing.totalReps || 0,
  };
  store.lastUpdatedAt = now.toISOString();

  const derived = deriveStreakState(store, now);
  store.longestStreak = Math.max(store.longestStreak || 0, derived.longestStreak);
  await writeStore(userId, store);

  return { streak: derived, alreadyRested: false };
}

/**
 * Builds the live 7-day calendar strip for the current week (Sun -> Sat) using device local dates.
 */
export function buildCurrentWeekStrip(
  days: Record<string, DailyActivityRecord> = {},
  now: Date = new Date()
): CalendarDayItem[] {
  const todayKey = getLocalDateKey(now);
  const dayOfWeek = now.getDay(); // 0 = Sun, 6 = Sat
  const sunday = new Date(now.getFullYear(), now.getMonth(), now.getDate() - dayOfWeek);

  const items: CalendarDayItem[] = [];
  for (let i = 0; i < 7; i++) {
    const d = new Date(sunday.getFullYear(), sunday.getMonth(), sunday.getDate() + i);
    const key = getLocalDateKey(d);
    const rec = days[key];
    items.push({
      dateKey: key,
      day: WEEKDAY_SHORT[d.getDay()],
      date: String(d.getDate()),
      isToday: key === todayKey,
      visited: Boolean(rec?.visited),
      trained: Boolean(rec?.trained),
    });
  }
  return items;
}

/**
 * Builds live graph series from persisted daily activity records.
 */
export function buildStreakGraphSeries(
  days: Record<string, DailyActivityRecord> = {},
  timeframe: 'W' | 'M' | 'Y',
  now: Date = new Date()
): GraphPoint[] {
  if (timeframe === 'W') {
    const strip = buildCurrentWeekStrip(days, now);
    return strip.map((item) => {
      const value = item.trained ? 1.0 : item.visited ? 0.5 : 0.0;
      const detail = item.trained
        ? 'Trained + Visited ✓'
        : item.visited
        ? 'Visited App'
        : item.isToday
        ? 'Not checked in yet'
        : 'Rest / Missed';
      return {
        label: `${item.day} ${item.date}`,
        value,
        detail,
      };
    });
  }

  if (timeframe === 'M') {
    const year = now.getFullYear();
    const month = now.getMonth();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const ranges = [
      { label: 'W1', start: 1, end: 7 },
      { label: 'W2', start: 8, end: 14 },
      { label: 'W3', start: 15, end: 21 },
      { label: 'W4', start: 22, end: daysInMonth },
    ];

    return ranges.map((r) => {
      let score = 0;
      let count = 0;
      let trainedDays = 0;
      let visitedDays = 0;
      for (let day = r.start; day <= r.end; day++) {
        const d = new Date(year, month, day);
        if (d.getTime() > now.getTime()) continue;
        count++;
        const rec = days[getLocalDateKey(d)];
        if (rec?.trained) {
          score += 1;
          trainedDays++;
        } else if (rec?.visited) {
          score += 0.5;
          visitedDays++;
        }
      }
      const value = count > 0 ? Number((score / count).toFixed(2)) : 0;
      const detail =
        count === 0
          ? 'Upcoming'
          : `${trainedDays} trained, ${visitedDays} visit-only`;
      return { label: r.label, value, detail };
    });
  }

  // Yearly: Jan .. Dec of current year
  const year = now.getFullYear();
  return MONTH_SHORT.map((label, mIdx) => {
    const daysInMonth = new Date(year, mIdx + 1, 0).getDate();
    let score = 0;
    let elapsedDays = 0;
    let trainedDays = 0;
    for (let day = 1; day <= daysInMonth; day++) {
      const d = new Date(year, mIdx, day);
      if (d.getTime() > now.getTime()) continue;
      elapsedDays++;
      const rec = days[getLocalDateKey(d)];
      if (rec?.trained) {
        score += 1;
        trainedDays++;
      } else if (rec?.visited) {
        score += 0.5;
      }
    }
    const value = elapsedDays > 0 ? Number((score / elapsedDays).toFixed(2)) : 0;
    const detail = elapsedDays === 0 ? 'Upcoming' : `${trainedDays} training days`;
    return { label, value, detail };
  });
}
