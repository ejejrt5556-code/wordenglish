import { UserState, DailyQuest, Badge, Avatar, Theme, AvatarId, ThemeId } from '../types';
import { INITIAL_AVATARS, INITIAL_THEMES, INITIAL_DAILY_QUESTS, INITIAL_BADGES } from '../data/initialData';

const STORAGE_KEYS = {
  USER_STATE: 'voca_app_user_state',
  DAILY_QUESTS: 'voca_app_daily_quests',
  BADGES: 'voca_app_badges',
  SHOP_AVATARS: 'voca_app_shop_avatars',
  SHOP_THEMES: 'voca_app_shop_themes',
};

const getTodayString = () => new Date().toISOString().slice(0, 10);

export const DEFAULT_USER_STATE: UserState = {
  name: '열공학생',
  level: 1,
  exp: 0,
  maxExp: 50,
  coins: 100, // Initial welcome coin
  tickets: 2, // Initial 2 free lucky draw tickets
  hints: 3, // Initial 3 free quiz hints
  streak: 1,
  lastLoginDate: getTodayString(),
  avatarId: 'cat',
  themeId: 'pink',
  unlockedAvatars: ['cat'],
  unlockedThemes: ['pink'],
  wrongWordIds: [],
  learnedWordIds: [],
  quizHistoryCount: 0,
  quiz100Count: 0,
  gachaCount: 0,
  wordsLearnedToday: 0,
  quizDoneToday: 0,
  gachaDoneToday: 0,
  weeklyScore: 0,
};

export function loadUserState(): UserState {
  try {
    const saved = localStorage.getItem(STORAGE_KEYS.USER_STATE);
    if (!saved) return DEFAULT_USER_STATE;
    const parsed: UserState = JSON.parse(saved);

    // Check streak & daily reset
    const today = getTodayString();
    if (parsed.lastLoginDate !== today) {
      const last = new Date(parsed.lastLoginDate);
      const curr = new Date(today);
      const diffDays = Math.round((curr.getTime() - last.getTime()) / (1000 * 3600 * 24));

      if (diffDays === 1) {
        parsed.streak += 1;
      } else if (diffDays > 1) {
        parsed.streak = 1;
      }

      parsed.lastLoginDate = today;
      parsed.wordsLearnedToday = 0;
      parsed.quizDoneToday = 0;
      parsed.gachaDoneToday = 0;
      saveUserState(parsed);
    }

    return parsed;
  } catch (e) {
    console.error('Failed to load user state from localStorage', e);
    return DEFAULT_USER_STATE;
  }
}

export function saveUserState(state: UserState) {
  try {
    localStorage.setItem(STORAGE_KEYS.USER_STATE, JSON.stringify(state));
  } catch (e) {
    console.error('Failed to save user state', e);
  }
}

export function loadDailyQuests(): DailyQuest[] {
  try {
    const saved = localStorage.getItem(STORAGE_KEYS.DAILY_QUESTS);
    if (!saved) return INITIAL_DAILY_QUESTS;
    return JSON.parse(saved);
  } catch (e) {
    return INITIAL_DAILY_QUESTS;
  }
}

export function saveDailyQuests(quests: DailyQuest[]) {
  try {
    localStorage.setItem(STORAGE_KEYS.DAILY_QUESTS, JSON.stringify(quests));
  } catch (e) {
    console.error('Failed to save daily quests', e);
  }
}

export function loadBadges(): Badge[] {
  try {
    const saved = localStorage.getItem(STORAGE_KEYS.BADGES);
    if (!saved) return INITIAL_BADGES;
    const parsed: Badge[] = JSON.parse(saved);
    // Ensure new badges from code exist
    return INITIAL_BADGES.map(ib => {
      const existing = parsed.find(b => b.id === ib.id);
      return existing || ib;
    });
  } catch (e) {
    return INITIAL_BADGES;
  }
}

export function saveBadges(badges: Badge[]) {
  try {
    localStorage.setItem(STORAGE_KEYS.BADGES, JSON.stringify(badges));
  } catch (e) {
    console.error('Failed to save badges', e);
  }
}

export function loadAvatars(unlockedIds: AvatarId[]): Avatar[] {
  return INITIAL_AVATARS.map(av => ({
    ...av,
    unlocked: unlockedIds.includes(av.id),
  }));
}

export function loadThemes(unlockedIds: ThemeId[]): Theme[] {
  return INITIAL_THEMES.map(th => ({
    ...th,
    unlocked: unlockedIds.includes(th.id),
  }));
}
