import React from 'react';
import { BookOpen, CheckSquare, FileText, Gift, ShoppingBag, Award, Trophy, Scroll } from 'lucide-react';

export type TabType = 'flashcard' | 'quiz' | 'wrong' | 'quests' | 'gacha' | 'shop' | 'badges' | 'leaderboard';

interface NavbarProps {
  activeTab: TabType;
  onTabChange: (tab: TabType) => void;
  wrongCount: number;
  unclaimedQuestCount: number;
  unlockedBadgeCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  onTabChange,
  wrongCount,
  unclaimedQuestCount,
  unlockedBadgeCount,
}) => {
  const tabs = [
    { id: 'flashcard' as TabType, label: '학습', emoji: '📚' },
    { id: 'quiz' as TabType, label: '배틀', emoji: '⚡', isBattle: true },
    { id: 'wrong' as TabType, label: '오답', emoji: '📝', badge: wrongCount },
    { id: 'quests' as TabType, label: '미션', emoji: '📌', badge: unclaimedQuestCount },
    { id: 'gacha' as TabType, label: '뽑기', emoji: '🎲' },
    { id: 'shop' as TabType, label: '상점', emoji: '🧸' },
    { id: 'badges' as TabType, label: '배지', emoji: '🏆', badge: unlockedBadgeCount },
    { id: 'leaderboard' as TabType, label: '랭킹', emoji: '🥇' },
  ];

  return (
    <nav className="bg-[#FFFDF2]/90 backdrop-blur-md border-t-2 border-amber-100/80 py-2.5 px-2 sm:px-4 shadow-lg sticky bottom-0 z-30 transition-all duration-300">
      <div className="max-w-4xl mx-auto flex items-center justify-around overflow-x-auto no-scrollbar gap-1.5 sm:gap-2">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;

          if (tab.isBattle && isActive) {
            return (
              <button
                key={tab.id}
                onClick={() => onTabChange(tab.id)}
                className="flex items-center gap-1.5 px-4 py-2.5 bg-indigo-500 text-white rounded-[20px] shadow-[0_6px_16px_rgba(99,102,241,0.35)] border-b-4 border-indigo-700 active:translate-y-0.5 active:border-b-0 font-black text-xs sm:text-sm tracking-wider uppercase transition-all"
              >
                <span className="text-base">{tab.emoji}</span>
                <span>{tab.label}</span>
              </button>
            );
          }

          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`flex items-center gap-1.5 px-3 py-2.5 rounded-[20px] transition-all relative font-extrabold text-xs sm:text-sm ${
                isActive
                  ? 'bg-white text-gray-800 border-2 border-pink-200 shadow-sm scale-105'
                  : 'bg-white/70 text-gray-600 border-2 border-transparent hover:bg-pink-50 hover:border-pink-200 shadow-2xs'
              }`}
            >
              <span className="text-base sm:text-lg">{tab.emoji}</span>
              <span className="whitespace-nowrap">{tab.label}</span>
              {tab.badge !== undefined && tab.badge > 0 && (
                <span className="bg-pink-500 text-white text-[9px] font-black px-1.5 py-0.2 rounded-full shadow-2xs">
                  {tab.badge > 9 ? '9+' : tab.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
};
