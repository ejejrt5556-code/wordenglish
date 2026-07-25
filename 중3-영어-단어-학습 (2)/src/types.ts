export interface Word {
  id: string;
  word: string;
  phonetics: string;
  partOfSpeech: string;
  meaning: string;
  exampleEn: string;
  exampleKo: string;
  category: string;
  difficulty: '중3-기초' | '중3-핵심' | '중3-심화';
}

export type AvatarId = 'cat' | 'rabbit' | 'bear' | 'penguin' | 'chick' | 'fox' | 'panda' | 'unicorn';

export interface Avatar {
  id: AvatarId;
  name: string;
  emoji: string;
  price: number;
  unlocked: boolean;
  bgGradient: string;
  description: string;
}

export type ThemeId = 'pink' | 'yellow' | 'mint' | 'lavender' | 'sky';

export interface Theme {
  id: ThemeId;
  name: string;
  price: number;
  unlocked: boolean;
  bgClass: string;
  cardClass: string;
  accentColor: string;
  buttonClass: string;
  headerBg: string;
  previewColor: string;
}

export interface UserState {
  name: string;
  level: number;
  exp: number;
  maxExp: number;
  coins: number;
  tickets: number;
  hints: number;
  streak: number;
  lastLoginDate: string; // YYYY-MM-DD
  avatarId: AvatarId;
  themeId: ThemeId;
  unlockedAvatars: AvatarId[];
  unlockedThemes: ThemeId[];
  wrongWordIds: string[];
  learnedWordIds: string[];
  quizHistoryCount: number;
  quiz100Count: number;
  gachaCount: number;
  wordsLearnedToday: number;
  quizDoneToday: number;
  gachaDoneToday: number;
  weeklyScore: number;
}

export interface DailyQuest {
  id: string;
  title: string;
  description: string;
  target: number;
  current: number;
  rewardCoin: number;
  rewardExp: number;
  completed: boolean;
  claimed: boolean;
  icon: string;
}

export interface Badge {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlocked: boolean;
  unlockedAt?: string;
  category: 'quiz' | 'gacha' | 'learning' | 'streak' | 'level';
}

export interface LeaderboardUser {
  id: string;
  rank: number;
  name: string;
  avatarEmoji: string;
  avatarBg: string;
  level: number;
  weeklyScore: number;
  isUser: boolean;
  badgeTitle: string;
}

export interface GachaReward {
  id: string;
  name: string;
  rarity: 'common' | 'rare' | 'legendary';
  type: 'coins' | 'hint' | 'ticket' | 'avatar' | 'badge';
  value: number | string;
  icon: string;
  color: string;
  description: string;
}

export interface ToastMessage {
  id: string;
  message: string;
  type: 'info' | 'success' | 'level' | 'reward';
  icon?: string;
}
