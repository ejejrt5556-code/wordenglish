import React, { useState } from 'react';
import { GachaReward, UserState } from '../types';
import { GACHA_REWARDS } from '../data/initialData';
import { Gift, Coins, Ticket, Sparkles, HelpCircle, Trophy } from 'lucide-react';
import confetti from 'canvas-confetti';

interface GachaViewProps {
  user: UserState;
  onDrawGacha: (costType: 'ticket' | 'coins') => GachaReward | null;
  onOpenShop: () => void;
}

export const GachaView: React.FC<GachaViewProps> = ({
  user,
  onDrawGacha,
  onOpenShop,
}) => {
  const [isDrawing, setIsDrawing] = useState(false);
  const [wonReward, setWonReward] = useState<GachaReward | null>(null);

  const handleStartDraw = (costType: 'ticket' | 'coins') => {
    if (isDrawing) return;

    if (costType === 'ticket' && user.tickets <= 0) {
      alert('뽑기 티켓이 부족합니다! 상점에서 구매하거나 일일 미션을 완료해보세요.');
      return;
    }
    if (costType === 'coins' && user.coins < 50) {
      alert('코인이 부족합니다! (50 코인 필요)');
      return;
    }

    setIsDrawing(true);
    setWonReward(null);

    // Simulate cute rolling/opening animation
    setTimeout(() => {
      const reward = onDrawGacha(costType);
      setIsDrawing(false);
      if (reward) {
        setWonReward(reward);
        
        // Trigger confetti celebration
        confetti({
          particleCount: reward.rarity === 'legendary' ? 150 : reward.rarity === 'rare' ? 80 : 40,
          spread: 80,
          origin: { y: 0.6 },
        });
      }
    }, 1800);
  };

  return (
    <div className="max-w-xl mx-auto px-4 py-6">
      
      {/* Title */}
      <div className="text-center mb-6">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-800 flex items-center justify-center gap-2 font-gowun">
          <span>🎁</span>
          <span>파스텔 럭키 드로우</span>
        </h2>
        <p className="text-xs sm:text-sm text-gray-500 mt-1">
          행운의 선물 상자를 열어 코인, 힌트권, 전설의 잭팟을 노려보세요!
        </p>
      </div>

      {/* Main Gacha Box Area */}
      <div className="bg-gradient-to-br from-pink-100 via-purple-100 to-indigo-100 border-2 border-purple-200 rounded-3xl p-6 sm:p-8 text-center shadow-xl relative overflow-hidden mb-6">
        
        {/* Animated Box Image / Emoji */}
        <div className="relative my-6 flex justify-center">
          <div
            className={`w-32 h-32 sm:w-40 sm:h-40 bg-white/90 rounded-3xl border-4 border-pink-300 shadow-xl flex items-center justify-center text-6xl sm:text-7xl transition-all duration-300 ${
              isDrawing ? 'animate-bounce scale-110 rotate-6 border-amber-400' : 'hover:scale-105'
            }`}
          >
            {isDrawing ? '🎰' : wonReward ? wonReward.icon : '🎁'}
          </div>

          {/* Floating Sparkles */}
          <Sparkles className="w-8 h-8 text-amber-400 absolute -top-2 left-1/4 animate-pulse" />
          <Sparkles className="w-6 h-6 text-pink-400 absolute -bottom-2 right-1/4 animate-pulse" />
        </div>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mt-6">
          {/* Ticket Draw Button */}
          <button
            onClick={() => handleStartDraw('ticket')}
            disabled={isDrawing}
            className={`w-full sm:w-auto flex-1 py-3.5 px-5 rounded-2xl font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2 ${
              user.tickets > 0 && !isDrawing
                ? 'bg-gradient-to-r from-pink-500 to-rose-500 text-white hover:from-pink-600 hover:to-rose-600 active:scale-95'
                : 'bg-gray-200 text-gray-400 border border-gray-300 cursor-not-allowed'
            }`}
          >
            <Ticket className="w-5 h-5 text-pink-200" />
            <span>티켓 1장으로 뽑기 (보유: {user.tickets}장)</span>
          </button>

          {/* Coin Draw Button */}
          <button
            onClick={() => handleStartDraw('coins')}
            disabled={isDrawing}
            className={`w-full sm:w-auto flex-1 py-3.5 px-5 rounded-2xl font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2 ${
              user.coins >= 50 && !isDrawing
                ? 'bg-gradient-to-r from-amber-400 to-yellow-500 text-amber-950 hover:from-amber-500 hover:to-yellow-600 active:scale-95'
                : 'bg-gray-200 text-gray-400 border border-gray-300 cursor-not-allowed'
            }`}
          >
            <Coins className="w-5 h-5 text-amber-800" />
            <span>50 코인으로 뽑기 (보유: {user.coins}개)</span>
          </button>
        </div>

      </div>

      {/* Won Reward Modal / Card Popup */}
      {wonReward && (
        <div className="bg-white border-2 border-amber-300 rounded-3xl p-6 text-center shadow-xl animate-pulse-soft mb-6">
          <span className="text-xs font-bold px-3 py-1 rounded-full bg-amber-100 text-amber-800">
            {wonReward.rarity === 'legendary' ? '🔥 전설 등급 획득!' : wonReward.rarity === 'rare' ? '✨ 희귀 등급 획득!' : '🎉 일반 등급 획득'}
          </span>
          
          <div className="text-5xl my-3">{wonReward.icon}</div>
          <h3 className="text-xl font-extrabold text-gray-800">{wonReward.name}</h3>
          <p className="text-xs text-gray-500 mt-1">{wonReward.description}</p>
          
          <button
            onClick={() => setWonReward(null)}
            className="mt-4 px-6 py-2 bg-amber-400 text-amber-950 rounded-xl font-bold text-xs shadow-xs hover:bg-amber-500"
          >
            확인 및 받기
          </button>
        </div>
      )}

      {/* Reward Rate Info */}
      <div className="bg-white/90 border border-gray-200 rounded-2xl p-4 text-xs">
        <h4 className="font-bold text-gray-700 mb-2 flex items-center gap-1">
          <HelpCircle className="w-4 h-4 text-pink-500" />
          <span>뽑기 확률 안내</span>
        </h4>
        <div className="space-y-1.5 text-gray-600">
          <div className="flex justify-between border-b border-gray-100 pb-1">
            <span className="text-gray-500">일반 (70%):</span>
            <span className="font-medium">50 코인 / 힌트권 2장 / 럭키 티켓 1장</span>
          </div>
          <div className="flex justify-between border-b border-gray-100 pb-1">
            <span className="text-purple-600 font-bold">희귀 (25%):</span>
            <span className="font-medium">150 대박 코인 / 힌트 세트 5장</span>
          </div>
          <div className="flex justify-between">
            <span className="text-amber-600 font-extrabold">전설 (5%):</span>
            <span className="font-bold text-amber-600">500 코인 황금 잭팟! 👑</span>
          </div>
        </div>
      </div>

    </div>
  );
};
