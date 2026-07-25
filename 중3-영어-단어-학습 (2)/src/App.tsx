import React, { useState, useEffect } from 'react';
import {
  UserState,
  DailyQuest,
  Badge,
  Avatar,
  Theme,
  AvatarId,
  ThemeId,
  ToastMessage,
  GachaReward,
  Word,
} from './types';
import { GRADE_3_WORDS } from './data/words';
import {
  INITIAL_AVATARS,
  INITIAL_THEMES,
  INITIAL_DAILY_QUESTS,
  INITIAL_BADGES,
  GACHA_REWARDS,
} from './data/initialData';
import {
  loadUserState,
  saveUserState,
  loadDailyQuests,
  saveDailyQuests,
  loadBadges,
  saveBadges,
  loadAvatars,
  loadThemes,
} from './utils/storage';

import { Header } from './components/Header';
import { Navbar, TabType } from './components/Navbar';
import { FlashcardView } from './components/FlashcardView';
import { QuizView } from './components/QuizView';
import { WrongNotesView } from './components/WrongNotesView';
import { DailyQuestsView } from './components/DailyQuestsView';
import { GachaView } from './components/GachaView';
import { ShopView } from './components/ShopView';
import { BadgesView } from './components/BadgesView';
import { LeaderboardView } from './components/LeaderboardView';
import { LevelUpModal } from './components/LevelUpModal';
import { ToastContainer } from './components/Toast';

export default function App() {
  const [user, setUser] = useState<UserState>(() => loadUserState());
  const [quests, setQuests] = useState<DailyQuest[]>(() => loadDailyQuests());
  const [badges, setBadges] = useState<Badge[]>(() => loadBadges());
  const [activeTab, setActiveTab] = useState<TabType>('flashcard');
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [levelUpData, setLevelUpData] = useState<{ newLevel: number; coins: number; tickets: number } | null>(null);

  // Derive current Theme & Avatar objects
  const currentTheme = INITIAL_THEMES.find((t) => t.id === user.themeId) || INITIAL_THEMES[0];
  const currentAvatar = INITIAL_AVATARS.find((a) => a.id === user.avatarId) || INITIAL_AVATARS[0];

  // Auto save to localStorage
  useEffect(() => {
    saveUserState(user);
  }, [user]);

  useEffect(() => {
    saveDailyQuests(quests);
  }, [quests]);

  useEffect(() => {
    saveBadges(badges);
  }, [badges]);

  // Toast Helper
  const addToast = (message: string, icon = '✨', type: ToastMessage['type'] = 'info') => {
    const id = Date.now().toString() + Math.random().toString().slice(2, 5);
    const newToast: ToastMessage = { id, message, icon, type };
    setToasts((prev) => [...prev, newToast]);

    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3500);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Evaluate Badges
  const checkBadges = (updatedUser: UserState) => {
    setBadges((prevBadges) => {
      let changed = false;
      const nextBadges = prevBadges.map((b) => {
        if (b.unlocked) return b;

        let shouldUnlock = false;
        if (b.id === 'badge_first_step' && updatedUser.quizHistoryCount >= 1) shouldUnlock = true;
        if (b.id === 'badge_perfect_score' && updatedUser.quiz100Count >= 1) shouldUnlock = true;
        if (b.id === 'badge_quiz_master' && updatedUser.quizHistoryCount >= 5) shouldUnlock = true;
        if (b.id === 'badge_gacha_king' && updatedUser.gachaCount >= 3) shouldUnlock = true;
        if (b.id === 'badge_level_5' && updatedUser.level >= 5) shouldUnlock = true;
        if (b.id === 'badge_vocab_collector' && updatedUser.learnedWordIds.length >= 15) shouldUnlock = true;
        if (b.id === 'badge_streak_3' && updatedUser.streak >= 3) shouldUnlock = true;
        if (
          b.id === 'badge_shop_frequent' &&
          (updatedUser.unlockedAvatars.length > 1 || updatedUser.unlockedThemes.length > 1)
        )
          shouldUnlock = true;

        if (shouldUnlock) {
          changed = true;
          addToast(`축하합니다! [${b.title}] 배지를 해금했습니다!`, b.icon, 'reward');
          return { ...b, unlocked: true, unlockedAt: new Date().toISOString() };
        }
        return b;
      });

      return changed ? nextBadges : prevBadges;
    });
  };

  // Add EXP & Handle Level Up
  const addExp = (amount: number) => {
    setUser((prev) => {
      let newExp = prev.exp + amount;
      let newLevel = prev.level;
      let newMaxExp = prev.maxExp;
      let newCoins = prev.coins;
      let newTickets = prev.tickets;
      let leveledUp = false;
      let totalBonusCoins = 0;
      let totalBonusTickets = 0;

      while (newExp >= newMaxExp) {
        newLevel += 1;
        newExp -= newMaxExp;
        newMaxExp = newLevel * 50;

        const bonusCoins = newLevel * 20;
        const bonusTickets = 1;

        newCoins += bonusCoins;
        newTickets += bonusTickets;
        totalBonusCoins += bonusCoins;
        totalBonusTickets += bonusTickets;
        leveledUp = true;
      }

      if (leveledUp) {
        setLevelUpData({
          newLevel,
          coins: totalBonusCoins,
          tickets: totalBonusTickets,
        });
      }

      const updated = {
        ...prev,
        level: newLevel,
        exp: newExp,
        maxExp: newMaxExp,
        coins: newCoins,
        tickets: newTickets,
      };

      checkBadges(updated);
      return updated;
    });
  };

  // Name Update
  const handleUpdateName = (newName: string) => {
    setUser((prev) => ({ ...prev, name: newName }));
    addToast(`이름이 '${newName}'(으)로 변경되었습니다.`, '✏️');
  };

  // Word Learned Handler
  const handleToggleLearned = (wordId: string) => {
    setUser((prev) => {
      const alreadyLearned = prev.learnedWordIds.includes(wordId);
      const nextLearned = alreadyLearned
        ? prev.learnedWordIds.filter((id) => id !== wordId)
        : [...prev.learnedWordIds, wordId];

      const updated = { ...prev, learnedWordIds: nextLearned };
      checkBadges(updated);
      return updated;
    });
  };

  const handleWordLearnedProgress = () => {
    addExp(5);
    // Update Daily Quest 1
    updateDailyQuestProgress('quest_1', 1);
  };

  // Update Daily Quests helper
  const updateDailyQuestProgress = (questId: string, delta: number) => {
    setQuests((prevQuests) =>
      prevQuests.map((q) => {
        if (q.id === questId && !q.completed) {
          const nextCurrent = Math.min(q.target, q.current + delta);
          const completed = nextCurrent >= q.target;
          if (completed && !q.completed) {
            addToast(`[${q.title}] 미션을 달성했습니다! 미션 탭에서 보상을 수령하세요.`, '🎉');
          }
          return { ...q, current: nextCurrent, completed };
        }
        return q;
      })
    );
  };

  // Claim Quest Reward
  const handleClaimQuestReward = (questId: string) => {
    const quest = quests.find((q) => q.id === questId);
    if (!quest || quest.claimed) return;

    setUser((prev) => ({
      ...prev,
      coins: prev.coins + quest.rewardCoin,
    }));
    addExp(quest.rewardExp);

    setQuests((prev) =>
      prev.map((q) => (q.id === questId ? { ...q, claimed: true } : q))
    );

    addToast(
      `미션 완료 보상 수령! (+${quest.rewardCoin} 코인, +${quest.rewardExp} EXP)`,
      '🎁'
    );
  };

  // Quiz Complete Handler
  const handleQuizComplete = (
    score: number,
    totalQuestions: number,
    correctCount: number,
    earnedExp: number,
    earnedCoins: number,
    wrongWords: Word[]
  ) => {
    setUser((prev) => {
      const is100 = correctCount === totalQuestions;
      const nextWrongIds = Array.from(
        new Set([...prev.wrongWordIds, ...wrongWords.map((w) => w.id)])
      );

      const updated = {
        ...prev,
        coins: prev.coins + earnedCoins,
        weeklyScore: prev.weeklyScore + score + correctCount * 10,
        quizHistoryCount: prev.quizHistoryCount + 1,
        quiz100Count: is100 ? prev.quiz100Count + 1 : prev.quiz100Count,
        wrongWordIds: nextWrongIds,
      };

      checkBadges(updated);
      return updated;
    });

    addExp(earnedExp);
    updateDailyQuestProgress('quest_2', 1);

    addToast(
      `퀴즈 보상 지급! (+${earnedCoins} 코인, +${earnedExp} EXP)`,
      '✏️'
    );
  };

  // Use Hint
  const handleUseHint = () => {
    if (user.hints <= 0) return false;
    setUser((prev) => ({ ...prev, hints: prev.hints - 1 }));
    addToast('퀴즈 힌트권을 사용했습니다! (오답 2개 제거)', '💡');
    return true;
  };

  // Wrong Notes handlers
  const handleRemoveFromWrong = (wordId: string) => {
    setUser((prev) => ({
      ...prev,
      wrongWordIds: prev.wrongWordIds.filter((id) => id !== wordId),
    }));
    addToast('복습 완료! 오답 노트에서 삭제되었습니다.', '✅');
  };

  const handleClearAllWrong = () => {
    setUser((prev) => ({ ...prev, wrongWordIds: [] }));
    addToast('오답 노트의 모든 단어를 비웠습니다.', '🧹');
  };

  // Gacha Draw Handler
  const handleDrawGacha = (costType: 'ticket' | 'coins'): GachaReward | null => {
    if (costType === 'ticket' && user.tickets <= 0) return null;
    if (costType === 'coins' && user.coins < 50) return null;

    // Deduct cost
    setUser((prev) => ({
      ...prev,
      tickets: costType === 'ticket' ? prev.tickets - 1 : prev.tickets,
      coins: costType === 'coins' ? prev.coins - 50 : prev.coins,
      gachaCount: prev.gachaCount + 1,
    }));

    // Random roll
    const rand = Math.random();
    let selectedReward: GachaReward;

    if (rand < 0.05) {
      // Legendary (5%)
      selectedReward = GACHA_REWARDS.find((r) => r.rarity === 'legendary') || GACHA_REWARDS[0];
    } else if (rand < 0.30) {
      // Rare (25%)
      const rares = GACHA_REWARDS.filter((r) => r.rarity === 'rare');
      selectedReward = rares[Math.floor(Math.random() * rares.length)];
    } else {
      // Common (70%)
      const commons = GACHA_REWARDS.filter((r) => r.rarity === 'common');
      selectedReward = commons[Math.floor(Math.random() * commons.length)];
    }

    // Apply reward
    if (selectedReward.type === 'coins') {
      setUser((prev) => ({ ...prev, coins: prev.coins + (selectedReward.value as number) }));
    } else if (selectedReward.type === 'hint') {
      setUser((prev) => ({ ...prev, hints: prev.hints + (selectedReward.value as number) }));
    } else if (selectedReward.type === 'ticket') {
      setUser((prev) => ({ ...prev, tickets: prev.tickets + (selectedReward.value as number) }));
    }

    updateDailyQuestProgress('quest_3', 1);

    setUser((prev) => {
      checkBadges(prev);
      return prev;
    });

    return selectedReward;
  };

  // Shop Handlers
  const handleBuyAvatar = (avatar: Avatar) => {
    if (user.coins < avatar.price) {
      addToast('코인이 부족합니다!', '⚠️');
      return false;
    }

    setUser((prev) => {
      const updated = {
        ...prev,
        coins: prev.coins - avatar.price,
        unlockedAvatars: Array.from(new Set([...prev.unlockedAvatars, avatar.id])),
        avatarId: avatar.id,
      };
      checkBadges(updated);
      return updated;
    });

    addToast(`[${avatar.name}] 아바타를 신규 구매하고 착용했습니다!`, avatar.emoji);
    return true;
  };

  const handleEquipAvatar = (avatarId: AvatarId) => {
    setUser((prev) => ({ ...prev, avatarId }));
    const av = INITIAL_AVATARS.find((a) => a.id === avatarId);
    addToast(`[${av?.name || avatarId}] 아바타로 변경했습니다!`, av?.emoji || '🐱');
  };

  const handleBuyTheme = (theme: Theme) => {
    if (user.coins < theme.price) {
      addToast('코인이 부족합니다!', '⚠️');
      return false;
    }

    setUser((prev) => {
      const updated = {
        ...prev,
        coins: prev.coins - theme.price,
        unlockedThemes: Array.from(new Set([...prev.unlockedThemes, theme.id])),
        themeId: theme.id,
      };
      checkBadges(updated);
      return updated;
    });

    addToast(`[${theme.name}] 테마를 구매하여 적용했습니다!`, '🎨');
    return true;
  };

  const handleEquipTheme = (themeId: ThemeId) => {
    setUser((prev) => ({ ...prev, themeId }));
    const th = INITIAL_THEMES.find((t) => t.id === themeId);
    addToast(`[${th?.name || themeId}] 테마가 적용되었습니다!`, '🎨');
  };

  const handleBuyConsumable = (type: 'hint' | 'ticket', cost: number, amount: number) => {
    if (user.coins < cost) {
      addToast('코인이 부족합니다!', '⚠️');
      return false;
    }

    setUser((prev) => ({
      ...prev,
      coins: prev.coins - cost,
      hints: type === 'hint' ? prev.hints + amount : prev.hints,
      tickets: type === 'ticket' ? prev.tickets + amount : prev.tickets,
    }));

    addToast(
      `${type === 'hint' ? `힌트권 ${amount}장` : `뽑기 티켓 ${amount}장`}을(를) 구매했습니다!`,
      type === 'hint' ? '💡' : '🎟️'
    );
    return true;
  };

  const unclaimedQuestCount = quests.filter((q) => q.completed && !q.claimed).length;
  const unlockedBadgeCount = badges.filter((b) => b.unlocked).length;

  return (
    <div className={`min-h-screen flex flex-col ${currentTheme.bgClass} transition-colors duration-500 font-gowun text-gray-800`}>
      
      {/* Toast Notifications */}
      <ToastContainer toasts={toasts} onDismiss={removeToast} />

      {/* Level Up Celebration Modal */}
      {levelUpData && (
        <LevelUpModal
          newLevel={levelUpData.newLevel}
          bonusCoins={levelUpData.coins}
          bonusTickets={levelUpData.tickets}
          onClose={() => setLevelUpData(null)}
        />
      )}

      {/* App Header */}
      <Header
        user={user}
        currentTheme={currentTheme}
        currentAvatar={currentAvatar}
        onUpdateName={handleUpdateName}
        onOpenShop={() => setActiveTab('shop')}
        onOpenQuests={() => setActiveTab('quests')}
      />

      {/* Main Content Area */}
      <main className="flex-1 pb-20 pt-2">
        {activeTab === 'flashcard' && (
          <FlashcardView
            words={GRADE_3_WORDS}
            learnedWordIds={user.learnedWordIds}
            onToggleLearned={handleToggleLearned}
            onWordLearnedProgress={handleWordLearnedProgress}
          />
        )}

        {activeTab === 'quiz' && (
          <QuizView
            words={GRADE_3_WORDS}
            userHints={user.hints}
            onUseHint={handleUseHint}
            onQuizComplete={handleQuizComplete}
            onOpenShop={() => setActiveTab('shop')}
          />
        )}

        {activeTab === 'wrong' && (
          <WrongNotesView
            wrongWordIds={user.wrongWordIds}
            allWords={GRADE_3_WORDS}
            onRemoveFromWrong={handleRemoveFromWrong}
            onClearAllWrong={handleClearAllWrong}
            onGoToQuiz={() => setActiveTab('quiz')}
          />
        )}

        {activeTab === 'quests' && (
          <DailyQuestsView
            quests={quests}
            onClaimReward={handleClaimQuestReward}
          />
        )}

        {activeTab === 'gacha' && (
          <GachaView
            user={user}
            onDrawGacha={handleDrawGacha}
            onOpenShop={() => setActiveTab('shop')}
          />
        )}

        {activeTab === 'shop' && (
          <ShopView
            user={user}
            onBuyAvatar={handleBuyAvatar}
            onEquipAvatar={handleEquipAvatar}
            onBuyTheme={handleBuyTheme}
            onEquipTheme={handleEquipTheme}
            onBuyConsumable={handleBuyConsumable}
          />
        )}

        {activeTab === 'badges' && (
          <BadgesView badges={badges} />
        )}

        {activeTab === 'leaderboard' && (
          <LeaderboardView user={user} />
        )}
      </main>

      {/* Bottom Navigation */}
      <Navbar
        activeTab={activeTab}
        onTabChange={setActiveTab}
        wrongCount={user.wrongWordIds.length}
        unclaimedQuestCount={unclaimedQuestCount}
        unlockedBadgeCount={unlockedBadgeCount}
      />

    </div>
  );
}
