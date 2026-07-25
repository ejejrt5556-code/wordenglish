import React, { useState } from 'react';
import { UserState, Avatar, Theme, AvatarId, ThemeId } from '../types';
import { INITIAL_AVATARS, INITIAL_THEMES } from '../data/initialData';
import { Coins, Ticket, Lightbulb, CheckCircle2, ShoppingBag, Palette, UserCheck, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';

interface ShopViewProps {
  user: UserState;
  onBuyAvatar: (avatar: Avatar) => boolean;
  onEquipAvatar: (avatarId: AvatarId) => void;
  onBuyTheme: (theme: Theme) => boolean;
  onEquipTheme: (themeId: ThemeId) => void;
  onBuyConsumable: (type: 'hint' | 'ticket', cost: number, amount: number) => boolean;
}

export const ShopView: React.FC<ShopViewProps> = ({
  user,
  onBuyAvatar,
  onEquipAvatar,
  onBuyTheme,
  onEquipTheme,
  onBuyConsumable,
}) => {
  const [activeTab, setActiveTab] = useState<'avatars' | 'themes' | 'consumables'>('avatars');

  const avatars = INITIAL_AVATARS.map((a) => ({
    ...a,
    unlocked: user.unlockedAvatars.includes(a.id),
  }));

  const themes = INITIAL_THEMES.map((t) => ({
    ...t,
    unlocked: user.unlockedThemes.includes(t.id),
  }));

  const handleBuyAvatar = (avatar: Avatar) => {
    if (avatar.unlocked) {
      onEquipAvatar(avatar.id);
      return;
    }
    const success = onBuyAvatar(avatar);
    if (success) {
      confetti({ particleCount: 60, spread: 60, origin: { y: 0.7 } });
    }
  };

  const handleBuyTheme = (theme: Theme) => {
    if (theme.unlocked) {
      onEquipTheme(theme.id);
      return;
    }
    const success = onBuyTheme(theme);
    if (success) {
      confetti({ particleCount: 60, spread: 60, origin: { y: 0.7 } });
    }
  };

  const handleConsumable = (type: 'hint' | 'ticket', cost: number, amount: number) => {
    const success = onBuyConsumable(type, cost, amount);
    if (success) {
      confetti({ particleCount: 40, spread: 50, origin: { y: 0.7 } });
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-6">
      
      {/* Title */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
            <span>🛍️</span>
            <span>파스텔 상점 & 가방</span>
          </h2>
          <p className="text-xs text-gray-500 mt-0.5">
            퀴즈와 미션으로 모은 코인으로 아바타, 배경 테마, 힌트권을 구매해보세요!
          </p>
        </div>

        {/* Currency summary */}
        <div className="flex items-center gap-3 bg-white border border-amber-200 px-4 py-2 rounded-2xl shadow-xs">
          <div className="flex items-center gap-1.5 text-xs font-bold text-amber-900">
            <Coins className="w-4 h-4 text-amber-500 fill-amber-400" />
            <span>{user.coins.toLocaleString()} 코인</span>
          </div>
        </div>
      </div>

      {/* Category Tabs */}
      <div className="flex items-center gap-2 bg-white/80 p-1.5 rounded-[24px] border-2 border-gray-100 mb-6">
        <button
          onClick={() => setActiveTab('avatars')}
          className={`flex-1 py-2.5 px-3 rounded-[18px] text-xs font-black transition-all flex items-center justify-center gap-1.5 ${
            activeTab === 'avatars'
              ? 'bg-pink-400 text-white shadow-[0_4px_12px_rgba(244,114,182,0.3)]'
              : 'text-gray-500 hover:text-gray-800'
          }`}
        >
          <UserCheck className="w-4 h-4" />
          <span>캐릭터 아바타</span>
        </button>

        <button
          onClick={() => setActiveTab('themes')}
          className={`flex-1 py-2.5 px-3 rounded-[18px] text-xs font-black transition-all flex items-center justify-center gap-1.5 ${
            activeTab === 'themes'
              ? 'bg-purple-500 text-white shadow-[0_4px_12px_rgba(168,85,247,0.3)]'
              : 'text-gray-500 hover:text-gray-800'
          }`}
        >
          <Palette className="w-4 h-4" />
          <span>컬러 테마</span>
        </button>

        <button
          onClick={() => setActiveTab('consumables')}
          className={`flex-1 py-2.5 px-3 rounded-[18px] text-xs font-black transition-all flex items-center justify-center gap-1.5 ${
            activeTab === 'consumables'
              ? 'bg-amber-400 text-amber-950 shadow-[0_4px_12px_rgba(251,191,36,0.3)]'
              : 'text-gray-500 hover:text-gray-800'
          }`}
        >
          <ShoppingBag className="w-4 h-4" />
          <span>소모품 아이템</span>
        </button>
      </div>

      {/* Tab 1: Avatars */}
      {activeTab === 'avatars' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {avatars.map((av) => {
            const isEquipped = user.avatarId === av.id;

            return (
              <div
                key={av.id}
                className={`bg-white border-2 rounded-[28px] p-5 flex flex-col justify-between shadow-xs hover:shadow-md transition-all ${
                  isEquipped
                    ? 'border-pink-400 ring-4 ring-pink-100'
                    : av.unlocked
                    ? 'border-emerald-200'
                    : 'border-orange-100'
                }`}
              >
                <div>
                  <div
                    className={`w-20 h-20 mx-auto rounded-3xl bg-gradient-to-br ${av.bgGradient} flex items-center justify-center text-4xl shadow-xs mb-3 border border-black/5`}
                  >
                    {av.emoji}
                  </div>

                  <h4 className="font-black text-center text-gray-800 text-base">{av.name}</h4>
                  <p className="text-xs text-gray-400 text-center mt-1 min-h-[32px] font-bold">
                    {av.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-gray-100">
                  {isEquipped ? (
                    <button
                      disabled
                      className="w-full py-2.5 bg-pink-50 text-pink-600 font-black text-xs rounded-[16px] border border-pink-200 flex items-center justify-center gap-1"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      <span>착용 중</span>
                    </button>
                  ) : av.unlocked ? (
                    <button
                      onClick={() => handleBuyAvatar(av)}
                      className="w-full py-2.5 bg-emerald-500 text-white font-black text-xs rounded-[16px] shadow-[0_4px_12px_rgba(16,185,129,0.3)] border-b-4 border-emerald-700 active:translate-y-1 active:border-b-0 transition-all"
                    >
                      착용하기
                    </button>
                  ) : (
                    <button
                      onClick={() => handleBuyAvatar(av)}
                      disabled={user.coins < av.price}
                      className={`w-full py-2.5 rounded-[16px] font-black text-xs transition-all flex items-center justify-center gap-1 ${
                        user.coins >= av.price
                          ? 'bg-amber-400 text-amber-950 border-b-4 border-amber-600 active:translate-y-1 active:border-b-0 shadow-xs'
                          : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                      }`}
                    >
                      <Coins className="w-3.5 h-3.5" />
                      <span>{av.price} 코인으로 구매</span>
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Tab 2: Themes */}
      {activeTab === 'themes' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {themes.map((th) => {
            const isEquipped = user.themeId === th.id;

            return (
              <div
                key={th.id}
                className={`bg-white border-2 rounded-3xl p-5 shadow-xs transition-all flex items-center justify-between gap-4 ${
                  isEquipped
                    ? 'border-purple-500 ring-2 ring-purple-200'
                    : th.unlocked
                    ? 'border-emerald-200'
                    : 'border-gray-200'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className="w-12 h-12 rounded-2xl border-2 border-white shadow-md flex items-center justify-center"
                    style={{ backgroundColor: th.previewColor }}
                  >
                    <Palette className="w-6 h-6 text-white" />
                  </div>

                  <div>
                    <h4 className="font-bold text-gray-800 text-base">{th.name}</h4>
                    <p className="text-xs text-gray-500">몽글몽글 파스텔 배경 색상</p>
                  </div>
                </div>

                <div>
                  {isEquipped ? (
                    <span className="text-xs bg-purple-100 text-purple-700 px-3 py-1.5 rounded-xl font-bold">
                      적용 중
                    </span>
                  ) : th.unlocked ? (
                    <button
                      onClick={() => handleBuyTheme(th)}
                      className="px-3.5 py-1.5 bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs rounded-xl shadow-xs"
                    >
                      적용하기
                    </button>
                  ) : (
                    <button
                      onClick={() => handleBuyTheme(th)}
                      disabled={user.coins < th.price}
                      className={`px-3.5 py-1.5 rounded-xl font-bold text-xs flex items-center gap-1 ${
                        user.coins >= th.price
                          ? 'bg-amber-400 hover:bg-amber-500 text-amber-950'
                          : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                      }`}
                    >
                      <Coins className="w-3.5 h-3.5" />
                      <span>{th.price}</span>
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Tab 3: Consumables */}
      {activeTab === 'consumables' && (
        <div className="space-y-4">
          
          {/* Hint Pack */}
          <div className="bg-white border-2 border-amber-200 rounded-3xl p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-xs">
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-600 flex items-center justify-center text-2xl shrink-0">
                💡
              </div>
              <div>
                <h4 className="font-bold text-gray-800 text-base">퀴즈 힌트권 3장 세트</h4>
                <p className="text-xs text-gray-500">퀴즈에서 보기 2개를 지워주는 든든한 힌트권!</p>
                <span className="text-xs font-bold text-amber-700 mt-1 block">현재 보유: {user.hints}개</span>
              </div>
            </div>

            <button
              onClick={() => handleConsumable('hint', 30, 3)}
              disabled={user.coins < 30}
              className={`w-full sm:w-auto px-5 py-2.5 rounded-2xl font-bold text-xs flex items-center justify-center gap-1.5 shadow-xs ${
                user.coins >= 30
                  ? 'bg-amber-400 hover:bg-amber-500 text-amber-950 active:scale-95'
                  : 'bg-gray-100 text-gray-400 cursor-not-allowed'
              }`}
            >
              <Coins className="w-4 h-4" />
              <span>30 코인으로 구매 (3장)</span>
            </button>
          </div>

          {/* Ticket Pack */}
          <div className="bg-white border-2 border-pink-200 rounded-3xl p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-xs">
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-2xl bg-pink-100 text-pink-600 flex items-center justify-center text-2xl shrink-0">
                🎟️
              </div>
              <div>
                <h4 className="font-bold text-gray-800 text-base">럭키 드로우 티켓 1장</h4>
                <p className="text-xs text-gray-500">행운의 뽑기를 1회 진행할 수 있는 전용 티켓</p>
                <span className="text-xs font-bold text-pink-700 mt-1 block">현재 보유: {user.tickets}장</span>
              </div>
            </div>

            <button
              onClick={() => handleConsumable('ticket', 40, 1)}
              disabled={user.coins < 40}
              className={`w-full sm:w-auto px-5 py-2.5 rounded-2xl font-bold text-xs flex items-center justify-center gap-1.5 shadow-xs ${
                user.coins >= 40
                  ? 'bg-pink-500 hover:bg-pink-600 text-white active:scale-95'
                  : 'bg-gray-100 text-gray-400 cursor-not-allowed'
              }`}
            >
              <Coins className="w-4 h-4" />
              <span>40 코인으로 구매 (1장)</span>
            </button>
          </div>

        </div>
      )}

    </div>
  );
};
