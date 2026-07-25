import React, { useEffect } from 'react';
import { Sparkles, Trophy, Coins, Ticket, Check } from 'lucide-react';
import confetti from 'canvas-confetti';

interface LevelUpModalProps {
  newLevel: number;
  bonusCoins: number;
  bonusTickets: number;
  onClose: () => void;
}

export const LevelUpModal: React.FC<LevelUpModalProps> = ({
  newLevel,
  bonusCoins,
  bonusTickets,
  onClose,
}) => {
  useEffect(() => {
    confetti({
      particleCount: 120,
      spread: 90,
      origin: { y: 0.5 },
    });
  }, []);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs animate-fadeIn">
      <div className="bg-white border-4 border-amber-300 rounded-3xl p-6 sm:p-8 max-w-sm w-full text-center shadow-2xl relative overflow-hidden transform animate-bounce-cute">
        
        {/* Decorative Top Sparkles */}
        <div className="w-20 h-20 mx-auto mb-3 rounded-3xl bg-gradient-to-tr from-amber-300 via-yellow-200 to-amber-400 border-2 border-white text-white flex items-center justify-center text-4xl shadow-lg">
          ⭐
        </div>

        <span className="text-xs font-extrabold px-3 py-1 bg-amber-100 text-amber-800 rounded-full">
          축하합니다! LEVEL UP!
        </span>

        <h3 className="text-3xl font-extrabold text-gray-800 mt-2 font-gowun">
          레벨 {newLevel} 달성!
        </h3>
        <p className="text-xs text-gray-500 mt-1">
          열심히 영어 단어를 학습하여 새로운 레벨에 도달했습니다!
        </p>

        {/* Bonus Rewards Box */}
        <div className="my-5 p-4 bg-gradient-to-r from-amber-50 to-pink-50 rounded-2xl border border-amber-200 space-y-2 text-left">
          <p className="text-xs font-bold text-gray-700 text-center mb-2">🎁 레벨업 보상 지급</p>
          
          <div className="flex items-center justify-between bg-white/80 p-2 rounded-xl text-xs font-bold text-amber-900 border border-amber-100">
            <span className="flex items-center gap-1.5">
              <Coins className="w-4 h-4 text-amber-500 fill-amber-400" />
              보너스 코인
            </span>
            <span className="text-amber-600 font-extrabold">+{bonusCoins} 코인</span>
          </div>

          <div className="flex items-center justify-between bg-white/80 p-2 rounded-xl text-xs font-bold text-pink-900 border border-pink-100">
            <span className="flex items-center gap-1.5">
              <Ticket className="w-4 h-4 text-pink-500 fill-pink-300" />
              뽑기 티켓
            </span>
            <span className="text-pink-600 font-extrabold">+{bonusTickets} 장</span>
          </div>
        </div>

        <button
          onClick={onClose}
          className="w-full py-3 bg-gradient-to-r from-amber-400 to-yellow-500 text-amber-950 rounded-2xl font-extrabold text-sm shadow-md hover:from-amber-500 hover:to-yellow-600 active:scale-95 transition-transform flex items-center justify-center gap-1.5"
        >
          <Check className="w-4 h-4" />
          <span>보상 받고 학습 계속하기</span>
        </button>

      </div>
    </div>
  );
};
